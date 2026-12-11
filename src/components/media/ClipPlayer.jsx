'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { canAutoplay, claimClip, registerClip, reportClip } from '@/lib/clipPlayback';

const NEAR_VIEWPORT = '400px 0px';
const RATIO_STEPS = [0, 0.25, 0.5, 0.75, 1];

function subscribeToMotionPreference(onChange) {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    query?.addEventListener?.('change', onChange);
    return () => query?.removeEventListener?.('change', onChange);
}

function whenPageIsIdle(run) {
    const idle = () => (window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 2000 }) : window.setTimeout(run, 200));
    if (document.readyState === 'complete') {
        idle();
        return () => {};
    }
    window.addEventListener('load', idle, { once: true });
    return () => window.removeEventListener('load', idle);
}

/**
 * A silent looping clip over its poster. The poster is the only thing the page loads; the video
 * sources are attached once the page is idle (`priority`), the clip nears the viewport, or the
 * visitor presses play. With `autoplay`, it starts by itself unless the visitor asked for reduced
 * motion or data saving.
 */
export default function ClipPlayer({
    name,
    lang,
    alt,
    labels,
    width = 1280,
    height = 720,
    autoplay = true,
    priority = false,
    sizes = '(min-width: 1024px) 50vw, 100vw',
    className = '',
}) {
    const id = useId();
    const rootRef = useRef(null);
    const videoRef = useRef(null);
    const claimRef = useRef(false);
    const motionAllowed = useSyncExternalStore(subscribeToMotionPreference, canAutoplay, () => null);
    const [attached, setAttached] = useState(false);
    const [started, setStarted] = useState(false);
    const [userPaused, setUserPaused] = useState(false);
    const [refused, setRefused] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [revealed, setRevealed] = useState(false);

    const auto = autoplay && motionAllowed === true;
    const wanted = (auto || started) && !userPaused && !refused;
    const base = `/film/${name}-${lang}`;

    useEffect(() => registerClip(id, {
        play: () => {
            const video = videoRef.current;
            if (!video || !video.paused) return;
            // A browser that refuses autoplay leaves the poster and its play button.
            video.play()?.catch(() => setRefused(true));
        },
        pause: () => videoRef.current?.pause(),
    }), [id]);

    useEffect(() => {
        const root = rootRef.current;
        if (!root || typeof IntersectionObserver === 'undefined') return undefined;
        const visibility = new IntersectionObserver(([entry]) => {
            reportClip(id, { ratio: entry.isIntersecting ? entry.intersectionRatio : 0 });
        }, { threshold: RATIO_STEPS });
        visibility.observe(root);
        return () => visibility.disconnect();
    }, [id]);

    useEffect(() => {
        if (!auto || attached) return undefined;
        if (priority) return whenPageIsIdle(() => setAttached(true));
        const root = rootRef.current;
        if (!root || typeof IntersectionObserver === 'undefined') return undefined;
        const proximity = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setAttached(true);
        }, { rootMargin: NEAR_VIEWPORT });
        proximity.observe(root);
        return () => proximity.disconnect();
    }, [auto, attached, priority]);

    useEffect(() => {
        reportClip(id, { eligible: wanted && attached });
        if (wanted && attached && claimRef.current) {
            claimRef.current = false;
            claimClip(id);
        }
    }, [id, wanted, attached]);

    const toggle = () => {
        if (playing) {
            setUserPaused(true);
            return;
        }
        claimRef.current = true;
        setUserPaused(false);
        setRefused(false);
        setStarted(true);
        setAttached(true);
    };

    const needsVisitor = !auto || refused;
    const showControl = motionAllowed !== null && (revealed || needsVisitor);
    const idle = !revealed && needsVisitor;

    return (
        <div ref={rootRef} className={`relative aspect-video overflow-hidden bg-navy-900 ${className}`}>
            <Image
                src={`${base}.jpg`}
                alt={alt}
                width={width}
                height={height}
                priority={priority}
                sizes={sizes}
                className="absolute inset-0 h-full w-full object-cover"
            />
            {attached && (
                <video
                    ref={videoRef}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${revealed ? 'opacity-100' : 'opacity-0'}`}
                    width={width}
                    height={height}
                    muted
                    loop
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    aria-hidden="true"
                    tabIndex={-1}
                    onPlaying={() => { setPlaying(true); setRevealed(true); }}
                    onPause={() => setPlaying(false)}
                >
                    <source src={`${base}.webm`} type="video/webm" />
                    <source src={`${base}.mp4`} type="video/mp4" />
                </video>
            )}
            {showControl && (
                <button
                    type="button"
                    onClick={toggle}
                    aria-label={playing ? labels?.pause : labels?.play}
                    data-analytics={playing ? 'clip_pause' : 'clip_play'}
                    data-analytics-location={name}
                    className={idle
                        ? 'group absolute inset-0 flex h-full w-full items-end justify-end p-3 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white'
                        : 'absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-navy-950/80 text-white transition-colors hover:bg-navy-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'}
                >
                    {idle ? (
                        // The whole poster starts the clip; the mark sits in the corner, off the figure it shows.
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-950 shadow-[0_6px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
                            <Play className="h-4 w-4 translate-x-px fill-current" aria-hidden="true" />
                        </span>
                    ) : playing ? (
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                    ) : (
                        <Play className="h-4 w-4 translate-x-px fill-current" aria-hidden="true" />
                    )}
                </button>
            )}
        </div>
    );
}
