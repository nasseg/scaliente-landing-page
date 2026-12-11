import ContentPageLayout from '@/components/layouts/ContentPageLayout';
import ComparisonContent from '@/components/ComparisonContent';
import { COMPARISON_PAGES } from '@/lib/comparison-pages';

export default function ComparisonPage({ dict, lang, slug }) {
    const config = COMPARISON_PAGES[slug];
    const content = dict[config.dictionaryKey];

    return (
            <ContentPageLayout
                lang={lang}
                dict={dict}
                trail={[{ label: dict.navbar.groups.compare, href: `/${lang}/compare/${slug}` }, { label: `Scaliente vs ${config.competitorName}`, href: `/${lang}/compare/${slug}` }]}
                heroTitle={content?.hero?.title}
                heroSubtitle={content?.hero?.subtitle}
                heroDescription={content?.hero?.description}
                heroLocation={`compare_${slug}`}
            >
                <ComparisonContent content={content} competitorName={config.competitorName} lang={lang} slug={slug} />
            </ContentPageLayout>
    );
}
