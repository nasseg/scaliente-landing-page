import Link from 'next/link';
import { ArrowRight, Clock3, Package, ShieldCheck, UserRound } from 'lucide-react';

const CONTEXT_ICONS = [Package, UserRound, Clock3];

/** The AI Inbox: a customer message, the Shopify context gathered, the draft a person approves. */
export default function InboxSection({ content, lang }) {
    const context = Object.values(content?.context || {});
    const flow = content?.flow || {};

    return (
        <section id="inbox-beta" aria-labelledby="inbox-title" className="border-t border-white/[0.08] py-20 text-white sm:py-28">
            <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-14">
                    <div className="lg:col-span-7">
                        {content?.beta && (
                            <p className="mb-5 inline-flex rounded-md border border-white/20 px-2 py-1 text-xs font-semibold text-mist">{content.beta}</p>
                        )}
                        <h2 id="inbox-title" className="text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                            {content?.title?.main} {content?.title?.highlight}
                        </h2>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="text-pretty leading-7 text-mist">{content?.description}</p>
                        <Link href={`/${lang}/features/ai-customer-service`} className="group mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
                            {content?.cta}
                            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                    </div>
                </div>

                <ol className="mt-12 grid overflow-hidden rounded-2xl border border-white/10 bg-navy-900 lg:grid-cols-3">
                    <li className="border-b border-white/[0.08] p-6 sm:p-8 lg:border-b-0 lg:border-r">
                        <p className="text-sm font-medium text-haze">{flow.requestLabel}</p>
                        <blockquote className="mt-4 text-xl font-medium leading-snug tracking-[-0.015em]">{flow.request}</blockquote>
                    </li>
                    <li className="border-b border-white/[0.08] p-6 sm:p-8 lg:border-b-0 lg:border-r">
                        <p className="text-sm font-medium text-haze">{flow.contextLabel}</p>
                        <ul className="mt-4 space-y-3">
                            {context.map((item, index) => {
                                const Icon = CONTEXT_ICONS[index] || Package;
                                return (
                                    <li key={item} className="flex items-center gap-3 text-sm text-zinc-100">
                                        <Icon className="h-4 w-4 shrink-0 text-mist" aria-hidden="true" />
                                        {item}
                                    </li>
                                );
                            })}
                        </ul>
                    </li>
                    <li className="p-6 sm:p-8">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-medium text-haze">{flow.draftLabel}</p>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mist">
                                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                {flow.guard}
                            </span>
                        </div>
                        <p className="mt-4 text-sm leading-6 text-zinc-100">{flow.draft}</p>
                        <p className="mt-4 border-t border-white/[0.08] pt-4 text-sm leading-6 text-mist">{flow.approval}</p>
                    </li>
                </ol>
            </div>
        </section>
    );
}
