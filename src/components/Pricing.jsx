'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import InstallButton from './home/InstallButton';

// Prices and included lines mirror customerPro/src/config/plans.js (annual = 20 % off).
const FREE_PLAN = { key: 'discovery', included: ['orders', 'shop', 'history', 'adPlatform', 'collaborators'] };
const PAID_PLANS = [
    { key: 'lite', monthly: 39, annual: 374, included: ['orders', 'shop', 'history', 'adPlatforms', 'export', 'collaborators'] },
    { key: 'starter', monthly: 89, annual: 854, included: ['orders', 'shop', 'history', 'adPlatforms', 'comparison', 'export', 'collaborators'] },
    { key: 'growth', monthly: 149, annual: 1430, included: ['orders', 'shops', 'history', 'adPlatforms', 'multiShop', 'comparison', 'collaborators'] },
    { key: 'scale', monthly: 249, annual: 2390, included: ['orders', 'shops', 'history', 'adPlatforms', 'priority', 'collaborators'] },
];

const euros = (amount, lang) => (lang === 'en' ? `€${amount}` : `${amount} €`);

function Included({ plan, copy, className = '' }) {
    return (
        <ul className={className}>
            {plan.included.map((featureKey) => {
                const feature = copy?.features?.[featureKey];
                if (!feature) return null;
                return (
                    <li key={featureKey} className="flex items-start gap-2.5 text-sm leading-6 text-ink-soft">
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2.5} aria-hidden="true" />
                        {feature}
                    </li>
                );
            })}
        </ul>
    );
}

export default function Pricing({ content, common, lang }) {
    const [isAnnual, setIsAnnual] = useState(true);
    const billing = isAnnual ? 'annual' : 'monthly';
    const freeCopy = content?.plans?.[FREE_PLAN.key] || {};
    const toggleClass = (active) => `min-h-11 rounded-md px-4 text-sm font-medium transition-colors ${active ? 'bg-navy-950 text-white' : 'text-ink-soft hover:text-ink'}`;

    return (
        <section id="pricing" aria-labelledby="pricing-title" className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div className="max-w-2xl">
                        <h2 id="pricing-title" className="text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                            {content?.header?.title?.main} {content?.header?.title?.highlight}
                        </h2>
                        <p className="mt-4 text-pretty leading-7 text-ink-soft">{content?.header?.quote}</p>
                    </div>
                    <div className="inline-flex rounded-lg border border-line bg-white p-1" role="group" aria-label={content?.billingLabel}>
                        <button type="button" aria-pressed={!isAnnual} onClick={() => setIsAnnual(false)} className={toggleClass(!isAnnual)}>
                            {content?.toggle?.monthly}
                        </button>
                        <button type="button" aria-pressed={isAnnual} onClick={() => setIsAnnual(true)} className={toggleClass(isAnnual)}>
                            {content?.toggle?.annual} <span className={isAnnual ? 'text-zinc-300' : 'text-ink-soft'}>{content?.toggle?.discount}</span>
                        </button>
                    </div>
                </div>

                <article data-plan={FREE_PLAN.key} className="mt-10 grid gap-6 rounded-2xl border border-line bg-white p-6 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-10">
                    <div className="lg:col-span-4">
                        <h3 className="text-xl font-semibold tracking-[-0.02em]">{freeCopy.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-ink-soft">{freeCopy.desc}</p>
                        <p className="mt-4 flex items-baseline gap-2">
                            <span className="text-3xl font-semibold tracking-[-0.03em] tabular-nums">{euros(0, lang)}</span>
                            <span className="text-sm text-ink-soft">{common?.noCard}</span>
                        </p>
                    </div>
                    <Included plan={FREE_PLAN} copy={freeCopy} className="gap-x-8 space-y-1.5 sm:columns-2 lg:col-span-5 [&>li]:break-inside-avoid" />
                    <div className="lg:col-span-3 lg:justify-self-end">
                        <InstallButton location="pricing" tone="onLight" plan={FREE_PLAN.key} billing={billing} className="w-full">{freeCopy.cta}</InstallButton>
                    </div>
                </article>

                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {PAID_PLANS.map((plan) => {
                        const copy = content?.plans?.[plan.key] || {};
                        const price = isAnnual ? Math.round(plan.annual / 12) : plan.monthly;
                        return (
                            <article key={plan.key} data-plan={plan.key} className="flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
                                <h3 className="text-xl font-semibold tracking-[-0.02em]">{copy.name}</h3>
                                <p className="mt-1 min-h-12 text-sm leading-6 text-ink-soft">{copy.desc}</p>
                                <p className="mt-4 flex items-baseline gap-1.5">
                                    <span data-price className="text-3xl font-semibold tracking-[-0.03em] tabular-nums">{euros(price, lang)}</span>
                                    <span className="text-sm text-ink-soft">/{common?.month}</span>
                                </p>
                                <p className="mt-1 min-h-5 text-xs text-ink-soft">
                                    {isAnnual ? `${common?.billed} ${euros(plan.annual, lang)}/${common?.year}` : ''}
                                </p>
                                <InstallButton location="pricing" tone="onLight" plan={plan.key} billing={billing} className="mt-5 w-full px-4 text-sm">{copy.cta}</InstallButton>
                                <Included plan={plan} copy={copy} className="mt-6 space-y-1.5 border-t border-line pt-5" />
                            </article>
                        );
                    })}
                </div>

                <div className="mt-8 grid gap-6 text-sm leading-6 text-ink-soft lg:grid-cols-2 lg:gap-14">
                    <p>
                        <span className="font-semibold text-ink">{content?.paidNote}</span> {content?.trial}.
                    </p>
                    <p>
                        <span className="font-semibold text-ink">{content?.antiObjection?.title}.</span> {content?.antiObjection?.description}
                    </p>
                </div>
            </div>
        </section>
    );
}
