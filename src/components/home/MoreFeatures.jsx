import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ClipPlayer from '@/components/media/ClipPlayer';

const CARDS = [
    { key: 'roas', clip: 'roas', href: '/features/pixel-attribution' },
    { key: 'products', clip: 'produits', href: '/features/product-analytics' },
    { key: 'invoices', clip: 'factures' },
];

/** Three more capabilities. Their clips wait for the visitor: nothing here plays by itself. */
export default function MoreFeatures({ content, player, lang }) {
    return (
        <section id="more" aria-labelledby="more-title" className="border-t border-white/[0.08] py-20 text-white sm:py-28">
            <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
                <h2 id="more-title" className="rise max-w-3xl text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{content?.title}</h2>

                <ul className="rise-each mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
                    {CARDS.map(({ key, clip, href }) => {
                        const card = content?.[key];
                        return (
                            <li key={key} className="flex min-w-0 flex-col">
                                <ClipPlayer
                                    name={clip}
                                    lang={lang}
                                    alt={card?.alt}
                                    labels={player}
                                    autoplay={false}
                                    sizes="(min-width: 768px) 400px, 100vw"
                                    className="rounded-xl border border-white/10"
                                />
                                <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em]">{card?.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-mist">{card?.text}</p>
                                {href && card?.link && (
                                    <Link href={`/${lang}${href}`} className="group mt-auto inline-flex min-h-11 items-center gap-2 pt-2 text-sm font-semibold underline-offset-4 hover:underline">
                                        {card.link}
                                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>
                <p className="mt-10 text-sm text-haze">{content?.note}</p>
            </div>
        </section>
    );
}
