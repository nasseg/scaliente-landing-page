'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

/**
 * Le film de présentation. Seule l'affiche se charge avec la page ; les 9 Mo de vidéo ne partent
 * qu'au clic, qui autorise aussi le son.
 */
export default function ProductFilm({ content, lang }) {
    const [playing, setPlaying] = useState(false);
    if (!content) return null;

    return (
        <section className="px-5 py-16 text-white sm:px-8 sm:py-24" aria-labelledby="film-title">
            <div className="mx-auto max-w-5xl">
                <h2 id="film-title" className="text-balance text-center font-brand text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                    {content.title}
                </h2>
                <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black sm:mt-12">
                    {playing ? (
                        <video
                            className="absolute inset-0 h-full w-full"
                            src={`/film/scaliente-${lang}.mp4`}
                            poster={`/film/scaliente-${lang}.jpg`}
                            controls
                            autoPlay
                            playsInline
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setPlaying(true)}
                            data-analytics="product_film_play"
                            data-analytics-location="home"
                            className="group absolute inset-0 h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-orange-500"
                        >
                            <Image
                                src={`/film/scaliente-${lang}.jpg`}
                                alt={content.posterAlt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 1024px"
                                className="object-cover"
                            />
                            <span className="absolute right-3 top-3 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-[10px] bg-orange-500 font-semibold text-white transition-colors group-hover:bg-orange-400 sm:bottom-8 sm:left-8 sm:right-auto sm:top-auto sm:h-14 sm:w-auto sm:px-7">
                                <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                                <span className="sr-only sm:not-sr-only">{content.play}</span>
                            </span>
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}
