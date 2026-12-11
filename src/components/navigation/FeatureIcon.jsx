import { BarChart3, BookOpen, Bot, Calculator, CircleDollarSign, Coins, Crosshair, FileChartColumn, Handshake, Megaphone, MessageSquareText, PackageSearch, Scale, Store } from 'lucide-react';

const ICONS = {
    'profit-dashboard': CircleDollarSign,
    reports: FileChartColumn,
    'multi-shop': Store,
    'multi-currency': Coins,
    'ad-tracking': Megaphone,
    'pixel-attribution': Crosshair,
    'product-analytics': BarChart3,
    'stock-forecast': PackageSearch,
    'ai-connection': Bot,
    'ai-customer-service': MessageSquareText,
    guides: BookOpen,
    'roas-calculator': Calculator,
    affiliate: Handshake,
};

/** The icon of a page, on its tile. One icon per page, the same wherever the page is linked. */
export default function FeatureIcon({ slug, dark = true }) {
    const Icon = ICONS[slug] || Scale;
    return (
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border transition-colors ${dark ? 'border-white/10 bg-white/[0.05] text-signal group-hover:border-signal/40' : 'border-line bg-orange-50 text-flame-solid group-hover:border-orange-300'}`}>
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
        </span>
    );
}
