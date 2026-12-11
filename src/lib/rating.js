/** Ratings collected by our own team from merchants who installed the app; they are not Shopify App Store reviews. */
export const RATING = { value: 4.9, count: 150, best: 5 };

export function ratingLine(template, lang) {
    return (template || '')
        .replace('{value}', RATING.value.toLocaleString(lang))
        .replace('{best}', String(RATING.best))
        .replace('{count}', String(RATING.count));
}
