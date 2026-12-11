'use client';

import { useEffect, useRef, useState } from 'react';
import { beatBetween } from '@/lib/filmBeats';

// The halo is redrawn this often, in milliseconds: its colours follow the film, not its every frame.
const GLOW_EVERY = 100;

// What the halo is drawn from: the clip once it shows a frame, its poster before.
function sourceIn(root) {
    const video = root.querySelector('video');
    if (video && video.readyState >= 2) return video;
    const poster = root.querySelector('img');
    return poster?.complete && poster.naturalWidth > 0 ? poster : null;
}

/**
 * The hero clip set in a lit frame. Behind it, a halo drawn from the clip's own frames, so its
 * colours are the film's; at each page the film turns to, its dots answer: a wave beside the frame, or
 * on a phone a border of dots around it. Neither
 * moves where the visitor asked for reduced motion: the halo then holds the poster's colours.
 */
export default function FilmStage({ children }) {
    const rootRef = useRef(null);
    const glowRef = useRef(null);
    const [beat, setBeat] = useState(0);

    useEffect(() => {
        const root = rootRef.current;
        const canvas = glowRef.current;
        const ctx = canvas?.getContext('2d');
        if (!root || !ctx) return undefined;

        const paint = () => {
            const source = sourceIn(root);
            if (!source) return;
            try {
                ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
            } catch {
                // A frame not decoded yet: the next one will do.
            }
        };

        let video = null;
        let frame = 0;
        let painted = 0;
        let time = 0;
        const tick = (now) => {
            frame = requestAnimationFrame(tick);
            if (beatBetween(time, video.currentTime)) setBeat((count) => count + 1);
            time = video.currentTime;
            if (now - painted >= GLOW_EVERY) {
                painted = now;
                paint();
            }
        };
        const start = () => {
            cancelAnimationFrame(frame);
            time = video.currentTime;
            frame = requestAnimationFrame(tick);
        };
        const stop = () => {
            cancelAnimationFrame(frame);
            frame = 0;
        };

        const watch = () => {
            const found = root.querySelector('video');
            if (!found || found === video) return;
            video = found;
            video.addEventListener('playing', start);
            video.addEventListener('pause', stop);
            video.addEventListener('loadeddata', paint);
            if (!video.paused) start();
        };
        const poster = root.querySelector('img');
        poster?.addEventListener('load', paint);
        paint();
        watch();
        const mounts = new MutationObserver(watch);
        mounts.observe(root, { childList: true, subtree: true });

        return () => {
            stop();
            mounts.disconnect();
            poster?.removeEventListener('load', paint);
            if (video) {
                video.removeEventListener('playing', start);
                video.removeEventListener('pause', stop);
                video.removeEventListener('loadeddata', paint);
            }
        };
    }, []);

    return (
        <div ref={rootRef} className="relative isolate">
            <div aria-hidden="true" className="film-beat-room">
                {beat > 0 && <span key={beat} className="film-beat" />}
            </div>
            {beat > 0 && <span key={`fringe-${beat}`} aria-hidden="true" className="film-fringe" />}
            <canvas ref={glowRef} aria-hidden="true" width={24} height={14} className="film-glow" />
            <div className="film-frame">{children}</div>
        </div>
    );
}
