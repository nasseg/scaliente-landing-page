/**
 * The clip each feature page opens on, with the alt text it already has on the home page. All of them
 * show the demo shop: no page may carry a merchant's figures. The Inbox page has its own hero.
 */
const CLIP_ALT = {
    profit: (dict) => dict.home.profit.clipAlt,
    pubs: (dict) => dict.home.ads.clipAlt,
    produits: (dict) => dict.home.more.products.alt,
    roas: (dict) => dict.home.more.roas.alt,
    usage: (dict) => dict.hero.clipAlt,
};

const FEATURES = {
    'profit-dashboard': { key: 'profitDashboard', clip: 'usage' },
    'ad-tracking': { key: 'adTracking', clip: 'pubs' },
    'product-analytics': { key: 'productAnalytics', clip: 'produits' },
    'multi-shop': { key: 'multiShop', clip: 'usage' },
    'multi-currency': { key: 'multiCurrency', clip: 'profit' },
    reports: { key: 'reports', clip: 'profit' },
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
