// Prices and included lines mirror customerPro/src/config/plans.js (annual = 20 % off).
export const FREE_PLAN = { key: 'discovery', name: 'Discovery', monthly: 0, included: ['orders', 'shop', 'history', 'adPlatform', 'collaborators'] };
export const PAID_PLANS = [
    { key: 'lite', name: 'Lite', monthly: 39, annual: 374, included: ['orders', 'shop', 'history', 'adPlatforms', 'export', 'collaborators'] },
    { key: 'starter', name: 'Starter', monthly: 89, annual: 854, included: ['orders', 'shop', 'history', 'adPlatforms', 'comparison', 'export', 'collaborators'] },
    { key: 'growth', name: 'Growth', monthly: 149, annual: 1430, included: ['orders', 'shops', 'history', 'adPlatforms', 'multiShop', 'comparison', 'collaborators'] },
    { key: 'scale', name: 'Scale', monthly: 249, annual: 2390, included: ['orders', 'shops', 'history', 'adPlatforms', 'priority', 'collaborators'] },
];
