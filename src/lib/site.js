export const SITE_URL = 'https://www.scaliente.com';
export const LANGUAGES = ['fr', 'en', 'de'];
export const DEFAULT_LANGUAGE = 'fr';

export function localizedUrl(lang, path = '') {
    const normalizedPath = path && !path.startsWith('/') ? `/${path}` : path;
    return `${SITE_URL}/${lang}${normalizedPath}`;
}

export const APP_STORE_URL = 'https://apps.shopify.com/scaliente';
export const APP_LOGIN_URL = 'https://app.scaliente.com';
