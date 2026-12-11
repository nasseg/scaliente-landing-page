import { CONTENT_UPDATED, DEFAULT_LANGUAGE, LANGUAGES, LEGAL_UPDATED, SITE_URL } from '@/lib/site';
import { COMPARISON_PAGES } from '@/lib/comparison-pages';
import { FEATURE_SLUGS } from '@/lib/feature-page-visuals';
import { GUIDE_SLUGS, GUIDES_UPDATED } from '@/lib/guide-pages';

const pages = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/affiliate', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/tools/roas-calculator', priority: 0.8, changeFrequency: 'monthly' },
  ...FEATURE_SLUGS.map((slug) => ({ path: `/features/${slug}`, priority: 0.8, changeFrequency: 'monthly' })),
  ...Object.keys(COMPARISON_PAGES).map((slug) => ({ path: `/compare/${slug}`, priority: 0.7, changeFrequency: 'monthly' })),
  { path: '/guides', priority: 0.8, changeFrequency: 'weekly' },
  ...GUIDE_SLUGS.map((slug) => ({ path: `/guides/${slug}`, priority: 0.8, changeFrequency: 'monthly', updated: GUIDES_UPDATED })),
  { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly', updated: LEGAL_UPDATED },
  { path: '/terms-of-service', priority: 0.3, changeFrequency: 'yearly', updated: LEGAL_UPDATED },
  { path: '/terms-of-sale', priority: 0.3, changeFrequency: 'yearly', updated: LEGAL_UPDATED },
  { path: '/cookies', priority: 0.3, changeFrequency: 'yearly', updated: LEGAL_UPDATED },
  { path: '/legal-mentions', priority: 0.3, changeFrequency: 'yearly', updated: LEGAL_UPDATED },
];

export default function sitemap() {
  const entries = [];

  for (const page of pages) {
    for (const lang of LANGUAGES) {
      const url = `${SITE_URL}/${lang}${page.path}`;

      const languages = {};
      for (const altLang of LANGUAGES) {
        languages[altLang] = `${SITE_URL}/${altLang}${page.path}`;
      }
      languages['x-default'] = `${SITE_URL}/${DEFAULT_LANGUAGE}${page.path}`;

      entries.push({
        url,
        lastModified: page.updated || CONTENT_UPDATED,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
