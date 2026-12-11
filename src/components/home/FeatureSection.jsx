import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import ClipPlayer from '@/components/media/ClipPlayer';
import WaterRipple from '@/components/media/WaterRipple';

/**
 * One product capability: what it settles, in words, beside the clip that shows it.
 * On a phone the clip comes right after the heading, before the details.
 */
export default function FeatureSection({ id, content, clip, link, player, lang, flip = false }) {
    const points = Object.values(content?.points || {});
    const detailed = points.every((point) => typeof point === 'object');
    const textColumn = flip ? 'lg:col-start-8' : 'lg:col-start-1';

    return (
        <section id={id} data-ripple-stage="" aria-labelledby={`${id}-title`} className="relative isolate overflow-hidden border-t border-white/[0.08] py-20 text-white sm:py-28">
            <WaterRipple reach={1.25} force={0.8} />
            <div className="mx-auto grid w-full max-w-[1400px] gap-y-8 px-5 sm:px-8 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-14 lg:gap-y-0">
                <div className={`rise lg:col-span-5 lg:row-start-1 lg:self-end ${textColumn}`}>
                    {content?.badge && (
                        <p className="mb-5 inline-flex rounded-md bg-flame-solid px-2 py-1 text-xs font-semibold text-white">{content.badge}</p>
                    )}
                    <h2 id={`${id}-title`} className="text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{content?.title}</h2>
                    <p className="mt-5 text-pretty text-base leading-7 text-mist sm:text-lg sm:leading-8">{content?.description}</p>
                </div>

                <div className={`surface min-w-0 lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:self-center ${flip ? 'lg:col-start-1' : 'lg:col-start-6'}`}>
                    <ClipPlayer
                        name={clip}
                        lang={lang}
                        alt={content?.clipAlt}
                        labels={player}
                        sizes="(min-width: 1024px) 700px, 100vw"
                        className="rounded-2xl border border-white/10"
                    />
                </div>

                <div className={`lg:col-span-5 lg:row-start-2 lg:pt-8 ${textColumn}`}>
                    {detailed ? (
                        <dl className="rise-each border-b border-white/[0.08]">
                            {points.map((point) => (
                                <div key={point.title} className="border-t border-white/[0.08] py-4">
                                    <dt className="font-semibold">{point.title}</dt>
                                    <dd className="mt-1 text-sm leading-6 text-mist">{point.text}</dd>
                                </div>
                            ))}
                        </dl>
                    ) : (
                        <ul className="rise-each space-y-3">
                            {points.map((point) => (
                                <li key={point} className="flex items-start gap-3 leading-7 text-zinc-100">
                                    <Check className="mt-1.5 h-4 w-4 shrink-0 text-signal" strokeWidth={2.5} aria-hidden="true" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    )}

                    {link && (
                        <Link href={link.href} className="group mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline">
                            {link.label}
                            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                    )}
                </div>
            </div>
        </section>
    );
}
