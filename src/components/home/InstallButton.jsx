import { ArrowUpRight } from 'lucide-react';
import { APP_STORE_URL } from '@/lib/site';

const TONES = {
    // On the navy ground the action is white, as on the film's end card.
    onDark: 'bg-white text-navy-950 hover:bg-zinc-200 focus-visible:outline-white',
    onLight: 'bg-navy-950 text-white hover:bg-navy-700 focus-visible:outline-navy-950',
};

/** The page's one primary action: install from the Shopify App Store. */
export default function InstallButton({ children, location, tone = 'onDark', plan, billing, className = '' }) {
    return (
        <a
            href={APP_STORE_URL}
            data-analytics={plan ? 'pricing_cta_click' : 'primary_cta_click'}
            data-analytics-location={location}
            data-analytics-plan={plan}
            data-analytics-billing={billing}
            className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-6 text-base font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 ${TONES[tone]} ${className}`}
        >
            <span className="whitespace-nowrap">{children}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
    );
}
