'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { suspendClips } from '@/lib/clipPlayback';

/**
 * Opens the full film, with sound, in a dialog. The 9 MB file is requested only once the
 * visitor asks for it, and the silent clips stop while it plays.
 */
export default function FilmButton({ lang, label, title, closeLabel, className = '' }) {
    const [open, setOpen] = useState(false);
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) {
            if (typeof dialog.showModal === 'function') dialog.showModal();
            else dialog.setAttribute('open', '');
        }
        suspendClips(true);
        return () => suspendClips(false);
    }, [open]);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                data-analytics="product_film_play"
                data-analytics-location="hero"
                className={`group inline-flex min-h-11 items-center gap-2.5 text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
            >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:border-white">
                    <Play className="h-3 w-3 translate-x-px fill-current" aria-hidden="true" />
                </span>
                {label}
            </button>
            {open && (
                <dialog
                    ref={dialogRef}
                    aria-label={title}
                    onClose={() => setOpen(false)}
                    onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}
                    className="film-dialog m-auto w-[min(92vw,calc((100dvh-7rem)*16/9),1280px)] overflow-visible bg-transparent p-0"
                >
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label={closeLabel}
                            className="absolute -top-13 right-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-navy-950 text-white transition-colors hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <video
                            className="aspect-video w-full rounded-xl bg-black"
                            src={`/film/scaliente-${lang}.mp4`}
                            poster={`/film/scaliente-${lang}.jpg`}
                            width={1600}
                            height={900}
                            controls
                            autoPlay
                            playsInline
                        />
                    </div>
                </dialog>
            )}
        </>
    );
}
