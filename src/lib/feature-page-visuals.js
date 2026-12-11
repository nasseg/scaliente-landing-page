/**
 * The clip each feature page opens on, with the alt text it already has on the home page. All of them
 * show the demo shop: no page may carry a merchant's figures. The Inbox page has its own hero.
 */
const CLIP_ALT = {
    profit: (dict) => dict.home.profit.clipAlt,
    pubs: (dict) => dict.home.ads.clipAlt,
    produits: (dict) => dict.home.more.products.alt,
    roas: (dict) => dict.home.more.roas.alt,
    factures: (dict) => dict.home.more.invoices.alt,
    ia: (dict) => dict.home.ai.clipAlt,
    usage: (dict) => dict.hero.clipAlt,
};

/** `guide`: the article that explains the subject; it closes the page's "see next" links. */
const FEATURES = {
    'profit-dashboard': { key: 'profitDashboard', clip: 'usage', guide: 'shopify-revenue-vs-net-profit' },
    'ad-tracking': { key: 'adTracking', clip: 'pubs', guide: 'roas-vs-poas' },
    'product-analytics': { key: 'productAnalytics', clip: 'produits', guide: 'shopify-costs' },
    'multi-shop': { key: 'multiShop', clip: 'usage', guide: 'shopify-profit-tracker' },
    'multi-currency': { key: 'multiCurrency', clip: 'profit', guide: 'shopify-profit-methodology' },
    reports: { key: 'reports', clip: 'profit', guide: 'shopify-profit-methodology' },
    'stock-forecast': { key: 'stockForecast', clip: 'factures', guide: 'shopify-costs' },
    'ai-connection': { key: 'aiConnection', clip: 'ia', guide: 'shopify-profit-tracker' },
    'pixel-attribution': { key: 'pixelAttribution', clip: 'roas' },
    'ai-customer-service': { key: 'aiCustomerService', clip: null },
};

export const FEATURE_SLUGS = Object.keys(FEATURES);

export function slugToFeatureKey(slug) {
    return FEATURES[slug]?.key || slug;
}

export function featureClip(slug, dict) {
    const name = FEATURES[slug]?.clip;
    return name ? { name, alt: CLIP_ALT[name](dict) } : null;
}

export function featureGuide(slug) {
    return FEATURES[slug]?.guide;
}
