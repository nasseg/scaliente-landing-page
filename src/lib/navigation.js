import { COMPARISON_PAGES } from '@/lib/comparison-pages';

/** The site map the visitor sees: header, mobile menu, footer and "see next" links all read it. */
export const FEATURE_GROUPS = [
    { key: 'profit', slugs: ['profit-dashboard', 'reports', 'multi-shop', 'multi-currency'] },
    { key: 'acquisition', slugs: ['ad-tracking', 'pixel-attribution'] },
    { key: 'products', slugs: ['product-analytics', 'stock-forecast'] },
    { key: 'ai', slugs: ['ai-connection', 'ai-customer-service'] },
];

export const CLOSED_BETA_SLUG = 'ai-customer-service';
export const NEW_SLUGS = ['ai-connection'];

const TOOLS = [
    { slug: 'guides', path: '/guides' },
    { slug: 'roas-calculator', path: '/tools/roas-calculator' },
    { slug: 'affiliate', path: '/affiliate' },
];

const item = (content, lang, slug, path) => ({
    slug,
    href: `/${lang}${path}`,
    label: content?.items?.[slug]?.label || slug,
    text: content?.items?.[slug]?.text,
});

export function featureLink(content, lang, slug) {
    return item(content, lang, slug, `/features/${slug}`);
}

export function featureGroups(content, lang) {
    return FEATURE_GROUPS.map(({ key, slugs }) => ({
        key,
        title: content?.groups?.[key] || key,
        links: slugs.map((slug) => featureLink(content, lang, slug)),
    }));
}

export function toolLinks(content, lang) {
    return TOOLS.map(({ slug, path }) => item(content, lang, slug, path));
}

export function comparisonLinks(lang) {
    return Object.entries(COMPARISON_PAGES).map(([slug, { competitorName }]) => ({
        slug,
        href: `/${lang}/compare/${slug}`,
        label: `Scaliente vs ${competitorName}`,
    }));
}

/** The other pages of the feature's group, then the neighbouring groups, closed beta left out. */
export function relatedFeatures(slug, count = 2) {
    const own = FEATURE_GROUPS.findIndex(({ slugs }) => slugs.includes(slug));
    return [...FEATURE_GROUPS.slice(own), ...FEATURE_GROUPS.slice(0, own)]
        .flatMap(({ slugs }) => slugs)
        .filter((candidate) => candidate !== slug && candidate !== CLOSED_BETA_SLUG)
        .slice(0, count);
}
