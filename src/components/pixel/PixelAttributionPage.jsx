import ClipPlayer from '@/components/media/ClipPlayer';
import CTA from '@/components/CTA';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import Link from 'next/link';
import {
    Activity,
    ArrowDownRight,
    ArrowRight,
    BadgeCheck,
    BarChart3,
    Check,
    ChevronRight,
    CircleDollarSign,
    Crosshair,
    DatabaseZap,
    Fingerprint,
    Gauge,
    MousePointerClick,
    PackageCheck,
    RadioTower,
    Route,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WaterRipple from '@/components/media/WaterRipple';

const ICONS = {
    Activity,
    BarChart3,
    CircleDollarSign,
    Crosshair,
    DatabaseZap,
    Fingerprint,
    Gauge,
    MousePointerClick,
    PackageCheck,
    RadioTower,
    Route,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
};

const SHOPIFY_APP_URL = 'https://apps.shopify.com/scaliente';

function Kicker({ children, dark = false }) {
    return (
        <p className={`text-sm font-semibold ${dark ? 'text-orange-400' : 'text-orange-700'}`}>
            {children}
        </p>
    );
}

function SectionIntro({ eyebrow, title, description, dark = false }) {
    return (
        <div className="grid gap-7 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <Kicker dark={dark}>{eyebrow}</Kicker>
            <div>
                <h2 className="max-w-4xl text-balance text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                    {title}
                </h2>
                {description && (
                    <p className={`mt-6 max-w-2xl text-pretty text-base leading-7 sm:text-lg sm:leading-8 ${dark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

function PixelHero({ content, clip, player, lang }) {
    return (
        <section data-header-theme="dark" data-ripple-stage="" className="relative isolate overflow-hidden bg-navy-950 text-white">
            <WaterRipple reach={1.8} />

            <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:min-h-[760px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pt-28">
                <div className="relative z-10 max-w-[760px]">
                    <Kicker dark>{content.eyebrow}</Kicker>
                    <h1 className="mt-6 text-balance text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
                        {content.title}
                    </h1>
                    <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-zinc-300 sm:text-xl">{content.subtitle}</p>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-mist sm:text-base">{content.note}</p>
                    <p className="mt-5 inline-flex items-center gap-2 border-l-2 border-orange-500 pl-3 text-sm font-semibold text-orange-200">
                        <BadgeCheck className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                        {content.offer}
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a href={SHOPIFY_APP_URL} data-analytics="primary_cta_click" data-analytics-location="pixel_hero" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-[12px] bg-flame-solid px-6 font-semibold text-white shadow-[0_16px_44px_rgba(255,77,0,.24)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-flame-deep">
                            {content.primaryCta}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <Link href="#how-it-works" className="inline-flex min-h-13 items-center justify-center rounded-[12px] border border-white/[0.15] px-6 font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.05] hover:text-white">
                            {content.secondaryCta}
                        </Link>
                    </div>
                </div>

                <ClipPlayer name={clip.name} lang={lang} alt={clip.alt} labels={player} priority sizes="(min-width: 1024px) 55vw, 100vw" className="rounded-2xl border border-white/10" />
            </div>

            <div className="relative border-t border-white/[0.09]">
                <div className="mx-auto grid max-w-[1400px] divide-y divide-white/[0.09] px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 lg:grid-cols-4">
                    {content.proof.map((item) => (
                        <div key={item.label} className="py-5 sm:px-6 first:pl-0 last:pr-0">
                            <p className="text-xl font-semibold tracking-[-0.025em] text-white">{item.value}</p>
                            <p className="mt-1 text-xs leading-5 text-mist">{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Architecture({ content }) {
    return (
        <section id="how-it-works" data-header-theme="light" className="rounded-[26px] bg-paper px-5 py-20 text-zinc-950 sm:rounded-[38px] sm:px-8 sm:py-28">
            <div className="mx-auto max-w-[1240px]">
                <SectionIntro eyebrow={content.eyebrow} title={content.title} description={content.description} />
                <div className="mt-16 grid overflow-hidden border-y border-zinc-200 lg:grid-cols-4">
                    {content.steps.map((step, index) => {
                        const Icon = ICONS[step.icon] || Crosshair;
                        return (
                            <article key={step.title} className="relative border-b border-zinc-200 py-8 last:border-b-0 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
                                <div className="flex items-center justify-between">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-zinc-950 text-orange-400"><Icon className="h-5 w-5" strokeWidth={1.6} /></span>
                                    <span className="font-mono text-xs text-zinc-400">0{index + 1}</span>
                                </div>
                                <h3 className="mt-14 text-2xl font-semibold tracking-[-0.035em]">{step.title}</h3>
                                <p className="mt-3 text-sm leading-6 text-zinc-600">{step.description}</p>
                                {index < content.steps.length - 1 && <ChevronRight className="absolute -right-3.5 top-12 z-10 hidden h-7 w-7 rounded-full border border-zinc-200 bg-paper p-1.5 text-orange-600 lg:block" />}
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function EventLedger({ content }) {
    return (
        <section data-header-theme="dark" className="bg-navy-950 px-5 py-20 text-white sm:px-8 sm:py-28">
            <div className="mx-auto max-w-[1240px]">
                <SectionIntro dark eyebrow={content.eyebrow} title={content.title} description={content.description} />
                <div className="mt-16 grid border-t border-white/[0.12] sm:grid-cols-2 lg:grid-cols-5">
                    {content.items.map((item, index) => (
                        <div key={item} className={`flex min-h-24 items-center gap-3 border-b border-white/[0.1] py-5 sm:px-5 lg:border-r ${index % 5 === 0 ? 'lg:pl-0' : ''} ${index % 5 === 4 ? 'lg:border-r-0 lg:pr-0' : ''}`}>
                            <span className="font-mono text-[0.65rem] text-orange-400">{String(index + 1).padStart(2, '0')}</span>
                            <p className="text-sm font-medium text-zinc-200">{item}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-8 flex items-start gap-3 border-l-2 border-orange-500 pl-5 text-sm leading-6 text-mist">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                    <p>{content.privacyNote}</p>
                </div>
            </div>
        </section>
    );
}

function ModelSection({ content }) {
    return (
        <section data-header-theme="light" className="rounded-[26px] bg-paper px-5 py-20 text-zinc-950 sm:rounded-[38px] sm:px-8 sm:py-28">
            <div className="mx-auto max-w-[1240px]">
                <SectionIntro eyebrow={content.eyebrow} title={content.title} description={content.description} />
                <div className="mt-16 grid border-t border-zinc-200 md:grid-cols-2 lg:grid-cols-3">
                    {content.items.map((item, index) => (
                        <article key={item.title} className={`min-h-56 border-b border-zinc-200 py-7 md:px-8 ${index % 2 === 0 ? 'md:border-r md:pl-0' : ''} ${index % 3 === 0 ? 'lg:pl-0' : ''} ${index % 3 === 2 ? 'lg:border-r-0 lg:pr-0' : 'lg:border-r'}`}>
                            <div className="flex items-center justify-between">
                                <Route className="h-5 w-5 text-orange-600" strokeWidth={1.6} aria-hidden="true" />
                                <span className="font-mono text-xs text-zinc-400">0{index + 1}</span>
                            </div>
                            <h3 className="mt-12 text-2xl font-semibold tracking-[-0.035em]">{item.title}</h3>
                            <p className="mt-3 text-sm leading-6 text-zinc-600">{item.description}</p>
                        </article>
                    ))}
                </div>
                <div className="mt-8 grid gap-5 border border-orange-200 bg-orange-50 p-6 sm:grid-cols-[auto_1fr] sm:items-start">
                    <Gauge className="h-6 w-6 text-orange-700" aria-hidden="true" />
                    <div>
                        <h3 className="font-semibold">{content.coverageTitle}</h3>
                        <p className="mt-2 max-w-4xl text-sm leading-6 text-zinc-700">{content.coverageDescription}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ProfitDifference({ content }) {
    return (
        <section data-header-theme="dark" className="bg-navy-950 px-5 py-20 text-white sm:px-8 sm:py-28">
            <div className="mx-auto max-w-[1240px]">
                <SectionIntro dark eyebrow={content.eyebrow} title={content.title} description={content.description} />
                <div className="mt-16 grid border-y border-white/[0.12] lg:grid-cols-2">
                    <div className="py-8 lg:border-r lg:border-white/[0.12] lg:pr-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mist">{content.inputLabel}</p>
                        <ul className="mt-7 space-y-4">
                            {content.inputs.map((item) => <li key={item} className="flex items-center gap-3 text-sm text-zinc-300"><Check className="h-4 w-4 text-orange-400" />{item}</li>)}
                        </ul>
                    </div>
                    <div className="py-8 lg:pl-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mist">{content.outputLabel}</p>
                        <ul className="mt-7 space-y-4">
                            {content.outputs.map((item) => <li key={item} className="flex items-center gap-3 text-sm text-zinc-100"><BadgeCheck className="h-4 w-4 text-emerald-400" />{item}</li>)}
                        </ul>
                    </div>
                </div>
                <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium text-mist">
                    {content.platforms.map((platform) => <span key={platform} className="border-b border-white/[0.12] pb-1">{platform}</span>)}
                </div>
            </div>
        </section>
    );
}

function SetupAndFaq({ setup, faq }) {
    return (
        <section data-header-theme="light" className="rounded-[26px] bg-paper px-5 py-20 text-zinc-950 sm:rounded-[38px] sm:px-8 sm:py-28">
            <div className="mx-auto max-w-[1240px]">
                <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                    <div>
                        <Kicker>{setup.eyebrow}</Kicker>
                        <h2 className="mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl">{setup.title}</h2>
                        <ol className="mt-10 border-t border-zinc-200">
                            {setup.steps.map((step, index) => (
                                <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-zinc-200 py-6">
                                    <span className="font-mono text-xs text-orange-700">0{index + 1}</span>
                                    <div><h3 className="font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-zinc-600">{step.description}</p></div>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div>
                        <Kicker>{faq.eyebrow}</Kicker>
                        <h2 className="mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl">{faq.title}</h2>
                        <div className="mt-10 border-t border-zinc-200">
                            {faq.items.map((item) => (
                                <details key={item.question} className="group border-b border-zinc-200 py-1">
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                                        {item.question}<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-transform group-open:rotate-90"><ChevronRight className="h-3.5 w-3.5" /></span>
                                    </summary>
                                    <p className="max-w-2xl pb-6 pr-10 text-sm leading-6 text-zinc-600">{item.answer}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function PixelAttributionPage({ page, dict, clip, lang }) {
    return (
        <div className="min-h-screen bg-navy-950 font-sans selection:bg-orange-500/30">
            <Navbar content={dict.navbar} lang={lang} />
            <PixelHero content={page.hero} clip={clip} player={dict.home.player} lang={lang} />
            <div data-hero-end="" />
            <main className="flow space-y-3 bg-navy-950 pb-3">
                <Architecture content={page.architecture} />
                <EventLedger content={page.events} />
                <ModelSection content={page.models} />
                <ProfitDifference content={page.difference} />
                <SetupAndFaq setup={page.setup} faq={page.faq} />
            </main>
            <CTA content={{ ...dict.cta, title: page.finalCta.title, subtitle: page.finalCta.subtitle }} />
            <Footer content={dict.footer} lang={lang} />
            <StickyMobileCTA label={dict.hero.ctaStart} />
        </div>
    );
}
