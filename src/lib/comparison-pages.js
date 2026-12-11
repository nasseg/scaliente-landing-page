import { buildLocalizedAlternates } from '@/lib/localized-metadata';
import { localizedUrl } from '@/lib/site';

export const COMPARISON_PAGES = {
    'scaliente-vs-trueprofit': { dictionaryKey: 'compare', competitorName: 'TrueProfit' },
    'scaliente-vs-lifetimely': { dictionaryKey: 'compareLifetimely', competitorName: 'Lifetimely' },
    'scaliente-vs-triple-whale': { dictionaryKey: 'compareTripleWhale', competitorName: 'Triple Whale' },
};

export function buildComparisonMetadata({ lang, slug, page, fallbackDescription }) {
    const path = `/compare/${slug}`;
    const url = localizedUrl(lang, path);
    return {
        title: page?.meta?.title,
        description: page?.meta?.description || fallbackDescription,
        alternates: buildLocalizedAlternates(lang, path),
        openGraph: {
            title: page?.meta?.title,
            description: page?.meta?.description,
            url,
            siteName: 'Scaliente',
            type: 'article',
            images: [{ url: `/film/partage-${lang}.jpg`, width: 1200, height: 630 }],
        },
        twitter: {
            card: 'summary_large_image',
            title: page?.meta?.title,
            description: page?.meta?.description,
            images: [`/film/partage-${lang}.jpg`],
        },
    };
}
