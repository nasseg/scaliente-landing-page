import { act, fireEvent, render, screen } from '@testing-library/react';
import ClipPlayer from '@/components/media/ClipPlayer';
import FilmButton from '@/components/media/FilmButton';
import { resetClipPlayback } from '@/lib/clipPlayback';

const labels = { play: 'Play the animation', pause: 'Pause the animation' };

let observers;
let reducedMotion;
let playResult;

/** Fires every observer of `element` whose kind matches: 'proximity' has a rootMargin, 'visibility' has thresholds. */
function intersect(element, kind, entry) {
    observers
        .filter((observer) => observer.elements.includes(element) && observer.kind === kind)
        .forEach((observer) => observer.callback([{ target: element, isIntersecting: true, intersectionRatio: 1, ...entry }]));
}

function show(container, ratio = 1) {
    const root = container.firstChild;
    act(() => {
        intersect(root, 'proximity', {});
        intersect(root, 'visibility', { isIntersecting: ratio > 0, intersectionRatio: ratio });
    });
    return root;
}

beforeEach(() => {
    resetClipPlayback();
    observers = [];
    reducedMotion = false;
    playResult = () => Promise.resolve();

    global.IntersectionObserver = class {
        constructor(callback, options = {}) {
            this.callback = callback;
            this.kind = options.rootMargin ? 'proximity' : 'visibility';
            this.elements = [];
            observers.push(this);
        }
        observe = (element) => this.elements.push(element);
        disconnect = () => { this.elements = []; };
    };
    window.matchMedia = (query) => ({
        matches: query.includes('prefers-reduced-motion') ? reducedMotion : false,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
    });
    Object.defineProperty(window.navigator, 'connection', { configurable: true, value: undefined });
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });

    Object.defineProperty(HTMLMediaElement.prototype, 'paused', {
        configurable: true,
        get() { return !this.isPlaying; },
    });
    HTMLMediaElement.prototype.play = jest.fn(function play() {
        const result = playResult();
        this.playRequested = true;
        result.then(() => {
            // As in a browser, a pause() issued meanwhile cancels the pending play().
            if (!this.playRequested) return;
            this.isPlaying = true;
            fireEvent.playing(this);
        }, () => {});
        return result;
    });
    HTMLMediaElement.prototype.pause = jest.fn(function pause() {
        this.playRequested = false;
        if (!this.isPlaying) return;
        this.isPlaying = false;
        fireEvent.pause(this);
    });
});

const flush = () => act(async () => { await Promise.resolve(); });

describe('ClipPlayer', () => {
    test('loads only the poster until the clip nears the viewport, then both sources', async () => {
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        expect(screen.getByAltText('Poster')).toBeInTheDocument();
        expect(container.querySelector('video')).toBeNull();

        show(container);
        await flush();
        const sources = [...container.querySelectorAll('video source')].map((source) => source.getAttribute('src'));
        expect(sources).toEqual(['/film/profit-fr.mp4', '/film/profit-fr.webm', '/film/profit-fr.mp4']);
        expect(container.querySelector('video').muted).toBe(true);
        expect(container.querySelector('video')).toHaveAttribute('playsinline');
        expect(container.querySelector('video').isPlaying).toBe(true);
    });

    test('reserves the frame so the page does not shift when the video arrives', () => {
        const { container } = render(<ClipPlayer name="hero" lang="fr" alt="Poster" labels={labels} width={1600} height={900} />);
        expect(container.firstChild).toHaveClass('aspect-video');
        expect(screen.getByAltText('Poster')).toHaveAttribute('width', '1600');
        expect(screen.getByAltText('Poster')).toHaveAttribute('height', '900');
    });

    test('serves the square cut to phones, poster and video, and the wide one above', async () => {
        const { container } = render(<ClipPlayer name="usage" phoneName="usage-carre" lang="fr" alt="Poster" labels={labels} />);
        expect(container.firstChild).toHaveClass('aspect-square', 'sm:aspect-video');
        expect(decodeURIComponent(container.querySelector('picture source').getAttribute('srcset'))).toContain('/film/usage-carre-fr.jpg');
        expect(decodeURIComponent(screen.getByAltText('Poster').getAttribute('src'))).toContain('/film/usage-fr.jpg');

        show(container);
        await flush();
        const sources = [...container.querySelectorAll('video source')].map((source) => [source.getAttribute('media'), source.getAttribute('src')]);
        expect(sources).toEqual([
            ['(max-width: 639px)', '/film/usage-carre-fr.mp4'],
            [null, '/film/usage-fr.webm'],
            [null, '/film/usage-fr.mp4'],
        ]);
    });

    test('the hero clip waits for the page to be idle before it requests the video', () => {
        jest.useFakeTimers();
        const { container } = render(<ClipPlayer name="hero" lang="fr" alt="Poster" labels={labels} priority />);
        expect(container.querySelector('video')).toBeNull();
        act(() => jest.advanceTimersByTime(250));
        expect(container.querySelector('video')).not.toBeNull();
        jest.useRealTimers();
    });

    test('does not start by itself under reduced motion, and offers a play control', async () => {
        reducedMotion = true;
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        show(container);
        await flush();
        expect(container.querySelector('video')).toBeNull();

        fireEvent.click(screen.getByRole('button', { name: labels.play }));
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(true);
        expect(screen.getByRole('button', { name: labels.pause })).toBeInTheDocument();
    });

    test('does not start by itself when the visitor saves data', async () => {
        Object.defineProperty(window.navigator, 'connection', { configurable: true, value: { saveData: true } });
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        show(container);
        await flush();
        expect(container.querySelector('video')).toBeNull();
        expect(screen.getByRole('button', { name: labels.play })).toBeInTheDocument();
    });

    test('falls back to the poster and a play control when the browser refuses autoplay', async () => {
        playResult = () => Promise.reject(Object.assign(new Error('refused'), { name: 'NotAllowedError' }));
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        show(container);
        await flush();
        expect(container.querySelector('video').isPlaying).toBeFalsy();
        expect(container.querySelector('video')).toHaveClass('opacity-0');

        playResult = () => Promise.resolve();
        fireEvent.click(screen.getByRole('button', { name: labels.play }));
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(true);
    });

    test('the pause control stops the clip and it stays stopped', async () => {
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        const root = show(container);
        await flush();

        fireEvent.click(screen.getByRole('button', { name: labels.pause }));
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(false);

        act(() => intersect(root, 'visibility', { intersectionRatio: 1 }));
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(false);
        expect(screen.getByRole('button', { name: labels.play })).toBeInTheDocument();
    });

    test('every clip on screen plays, and stops once it has left', async () => {
        const first = render(<ClipPlayer name="profit" lang="fr" alt="First" labels={labels} />);
        const second = render(<ClipPlayer name="pubs" lang="fr" alt="Second" labels={labels} />);
        show(first.container, 0.6);
        show(second.container, 0.9);
        await flush();
        expect(first.container.querySelector('video').isPlaying).toBe(true);
        expect(second.container.querySelector('video').isPlaying).toBe(true);

        show(first.container, 0);
        await flush();
        expect(first.container.querySelector('video').isPlaying).toBe(false);
        expect(second.container.querySelector('video').isPlaying).toBe(true);
    });

    test('starts when a quarter shows and keeps playing until it is gone', async () => {
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        show(container, 0.1);
        await flush();
        expect(container.querySelector('video').isPlaying).toBeFalsy();
        show(container, 0.25);
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(true);
        show(container, 0.1);
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(true);
    });

    test('a clip scrolled past while loading starts by itself on the way back', async () => {
        playResult = () => Promise.reject(Object.assign(new Error('interrupted'), { name: 'AbortError' }));
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        show(container);
        show(container, 0);
        await flush();

        playResult = () => Promise.resolve();
        show(container);
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(true);
    });

    test('a refused clip starts at the first touch of the page', async () => {
        playResult = () => Promise.reject(Object.assign(new Error('refused'), { name: 'NotAllowedError' }));
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        show(container);
        await flush();
        playResult = () => Promise.resolve();
        fireEvent.touchEnd(document.body);
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(true);
    });

    test('pauses while the tab is hidden and resumes when it is back', async () => {
        const { container } = render(<ClipPlayer name="profit" lang="fr" alt="Poster" labels={labels} />);
        show(container);
        await flush();

        Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
        act(() => { document.dispatchEvent(new Event('visibilitychange')); });
        expect(container.querySelector('video').isPlaying).toBe(false);

        Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
        act(() => { document.dispatchEvent(new Event('visibilitychange')); });
        await flush();
        expect(container.querySelector('video').isPlaying).toBe(true);
    });
});

describe('FilmButton', () => {
    const film = { lang: 'de', label: 'Watch the full film', title: 'Scaliente in 70 seconds', closeLabel: 'Close the film' };

    test('requests the full film only once the visitor asks for it', () => {
        const { container } = render(<FilmButton {...film} />);
        expect(container.querySelector('video')).toBeNull();

        fireEvent.click(screen.getByRole('button', { name: film.label }));
        const video = container.querySelector('video');
        expect(video).toHaveAttribute('src', '/film/scaliente-de.mp4');
        expect(video).toHaveAttribute('controls');
        expect(video.muted).toBe(false);

        fireEvent.click(screen.getByRole('button', { name: film.closeLabel, hidden: true }));
        expect(container.querySelector('video')).toBeNull();
    });

    test('stops the silent clips while the film plays', async () => {
        const clip = render(<ClipPlayer name="hero" lang="de" alt="Poster" labels={labels} />);
        show(clip.container);
        await flush();
        expect(clip.container.querySelector('video').isPlaying).toBe(true);

        render(<FilmButton {...film} />);
        fireEvent.click(screen.getByRole('button', { name: film.label }));
        expect(clip.container.querySelector('video').isPlaying).toBe(false);

        fireEvent.click(screen.getByRole('button', { name: film.closeLabel, hidden: true }));
        await flush();
        expect(clip.container.querySelector('video').isPlaying).toBe(true);
    });
});
