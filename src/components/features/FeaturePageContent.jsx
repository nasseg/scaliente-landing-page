import Link from 'next/link';
import {
    Activity, AlertTriangle, ArrowRight, BarChart3, CalendarRange, CircleDollarSign, Clock, Coins, Crosshair,
    DollarSign, Download, FileText, Globe, LayoutGrid, Layers, MessageSquareText, Package, Percent, PieChart,
    RefreshCw, Shield, Sparkles, Target, TrendingUp, Users, Zap,
} from 'lucide-react';
import FAQ from '@/components/FAQ';
import DirectAnswer from '@/components/ui/DirectAnswer';
import FeatureIcon from '@/components/navigation/FeatureIcon';

const ICONS = {
    Activity, AlertTriangle, BarChart3, CalendarRange, CircleDollarSign, Clock, Coins, Crosshair, DollarSign,
    Download, FileText, Globe, LayoutGrid, Layers, MessageSquareText, Package, Percent, PieChart, RefreshCw,
    Shield, Sparkles, Target, TrendingUp, Users, Zap,
};

const TITLE = 'text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]';
const WIDTH = 'mx-auto w-full max-w-[1400px] px-5 sm:px-8';

function Problem({ problem }) {
    return (
        <section aria-labelledby="problem-title" className="border-t border-line py-16 sm:py-24">
            <div className={WIDTH}>
                <h2 id="problem-title" className={`max-w-3xl ${TITLE}`}>{problem.title}</h2>
                <p className="mt-4 max-w-2xl text-pretty text-lg leading-8 text-ink-soft">{problem.subtitle}</p>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {problem.points.map(({ title, description }) => (
                        <article key={title} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
                            <h3 className="text-lg font-semibold tracking-[-0.015em]">{title}</h3>
                            <p className="mt-3 text-pretty leading-7 text-ink-soft">{description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Solution({ solution, features }) {
    return (
        <section data-header-theme="dark" aria-labelledby="solution-title" className="relative isolate overflow-hidden bg-navy-950 py-16 text-white sm:py-24">
            <div className={WIDTH}>
                <h2 id="solution-title" className={`max-w-3xl ${TITLE}`}>{solution.title} <span className="text-signal">{solution.titleHighlight}</span></h2>
                <p className="mt-4 max-w-3xl text-pretty text-lg leading-8 text-mist">{solution.description}</p>
                <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map(({ icon, title, description }) => {
                        const Icon = ICONS[icon] || Zap;
                        return (
                            <article key={title} className="border-t border-white/10 pt-6">
                                <Icon className="h-5 w-5 text-signal" strokeWidth={1.75} aria-hidden="true" />
                                <h3 className="mt-4 text-lg font-semibold tracking-[-0.015em]">{title}</h3>
                                <p className="mt-2 text-pretty leading-7 text-mist">{description}</p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function Steps({ content }) {
    return (
        <section aria-labelledby="steps-title" className="py-16 sm:py-24">
            <div className={WIDTH}>
                <h2 id="steps-title" className={`max-w-3xl ${TITLE}`}>{content.title} {content.titleHighlight}</h2>
                <ol className="mt-10 grid gap-x-8 gap-y-4 md:grid-cols-3">
                    {content.steps.map(({ title, description }, index) => (
                        <li key={title} className="border-t-2 border-flame py-6">
                            <p className="text-sm font-semibold tabular-nums text-flame-solid" aria-hidden="true">{index + 1}</p>
                            <h3 className="mt-3 text-lg font-semibold tracking-[-0.015em]">{title}</h3>
                            <p className="mt-2 text-pretty leading-7 text-ink-soft">{description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

function Related({ title, links }) {
    return (
        <section aria-labelledby="related-title" className="border-t border-line py-16 sm:py-24">
            <div className={WIDTH}>
                <h2 id="related-title" className={TITLE}>{title}</h2>
                <div className="rise-each mt-8 grid gap-5 md:grid-cols-3">
                    {links.map(({ slug, href, label, text }) => (
                        <Link key={href} href={href} className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-orange-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950">
                            <FeatureIcon slug={slug} dark={false} />
                            <span className="mt-5 text-lg font-semibold tracking-[-0.015em]">{label}</span>
                            <span className="mt-2 leading-7 text-ink-soft">{text}</span>
                            <ArrowRight className="mt-5 h-4 w-4 text-flame-solid transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

/** Body of a feature page: the question it settles, what goes wrong without it, what it does, how to start, objections, next pages. */
export default function FeaturePageContent({ page, common, related }) {
    return (
        <>
            <DirectAnswer question={page.answer.q} answer={page.answer.a} />
            <Problem problem={page.problem} />
            <Solution solution={page.solution} features={page.features} />
            <Steps content={page.howItWorks} />
            <FAQ content={{ title: common.faqTitle, subtitle: common.faqSubtitle, questions: page.faq }} />
            <Related title={common.relatedTitle} links={related} />
        </>
    );
}
