import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import { AFFILIATE_TERMS } from '@/lib/affiliate-application';

export default function AffiliateHero({ content, lang }) {
    const stats = [
        { value: `${AFFILIATE_TERMS.minimumCommissionPercent}-${AFFILIATE_TERMS.maximumCommissionPercent}%`, label: content?.stats?.commissionLabel },
        { value: `${AFFILIATE_TERMS.referralDiscountPercent}%`, label: content?.stats?.discountLabel },
        { value: content?.stats?.cookieValue, label: content?.stats?.cookieLabel },
        { value: content?.stats?.durationValue, label: content?.stats?.durationLabel },
    ];

    return (
        <PageHero
            eyebrow={content?.hero?.badge}
            title={`${content?.hero?.titleWhite} ${content?.hero?.titleOrange}`}
            subtitle={content?.hero?.subtitle}
            lang={lang}
        >
            <a href="#application-form" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-flame-solid px-6 font-semibold text-white transition-colors hover:bg-flame-deep">
                {content?.hero?.cta}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-4">
                {stats.map(({ value, label }) => (
                    <div key={label} className="flex flex-col-reverse justify-end">
                        <dt className="mt-1 text-sm leading-5 text-mist">{label}</dt>
                        <dd className="text-2xl font-semibold tracking-[-0.03em]">{value}</dd>
                    </div>
                ))}
            </dl>
        </PageHero>
    );
}
