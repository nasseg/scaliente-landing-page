export const SITE_URL = 'https://www.scaliente.com';
export const LANGUAGES = ['fr', 'en', 'de'];
export const DEFAULT_LANGUAGE = 'fr';

export function localizedUrl(lang, path = '') {
    const normalizedPath = path && !path.startsWith('/') ? `/${path}` : path;
    return `${SITE_URL}/${lang}${normalizedPath}`;
}

export const APP_STORE_URL = 'https://apps.shopify.com/scaliente';
export const APP_LOGIN_URL = 'https://app.scaliente.com';

/** Last time the copy or the design of the site changed. Bump it with the change, never at build time: search engines and AI answers read it as freshness. */
export const CONTENT_UPDATED = '2026-12-11';

/** The full product film on YouTube, one upload per language. */
export const FILM_YOUTUBE_IDS = { fr: '_AZD0fVJOH0', en: '_257D_7Rj2c', de: 'JsU3ES-c_VY' };
export const FILM_PUBLISHED = '2026-12-11';

/** Last time the text of a legal page changed. */
export const LEGAL_UPDATED = '2026-07-23';
