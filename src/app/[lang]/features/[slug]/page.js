import { notFound } from 'next/navigation';
import { getDictionary } from '../../../i18n';
import ContentPageLayout from '@/components/layouts/ContentPageLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import FeaturePageContent from '@/components/features/FeaturePageContent';
import PixelAttributionPage from '@/components/pixel/PixelAttributionPage';
import CustomerServiceAIPage from '@/components/inbox/CustomerServiceAIPage';
import { FEATURE_SLUGS, featureClip, featureGuide, slugToFeatureKey } from '@/lib/feature-page-visuals';
import { buildLocalizedAlternates } from '@/lib/localized-metadata';
import { buildFaqSchema } from '@/lib/faq-schema';
import { getGuideConfig } from '@/lib/guide-pages';
import { featureLink, relatedFeatures } from '@/lib/navigation';
import { localizedUrl } from '@/lib/site';
import { INBOX_PUBLIC } from '@/lib/public-release-flags';
import { resolvePublicLaunchContent } from '@/lib/public-launch-content';

export const dynamicParams = false;

export async function generateStaticParams() {
    const langs = ['fr', 'en', 'de'];
    return langs.flatMap(lang => FEATURE_SLUGS.map(slug => ({ lang, slug })));
}

export async function generateMetadata({ params }) {
    const { lang, slug } = await params;
    const dict = await getDictionary(lang);
    const rawPage = dict.featurePages?.[slugToFeatureKey(slug)];
    const page = slug === 'ai-customer-service'
        ? resolvePublicLaunchContent(rawPage)
        : rawPage;
    return {
        title: page?.meta?.title || `Scaliente - ${slug}`,
        description: page?.meta?.description || dict.metadata.description,
        keywords: page?.meta?.keywords,
        alternates: buildLocalizedAlternates(lang, `/features/${slug}`),
        openGraph: {
            title: page?.meta?.title,
            description: page?.meta?.description,
            url: localizedUrl(lang, `/features/${slug}`),
            siteName: "Scaliente",
            type: "article",
            images: [{ url: `/film/partage-${lang}.jpg`, width: 1200, height: 630 }],
        },
        twitter: {
            card: "summary_large_image",
            title: page?.meta?.title,
            description: page?.meta?.description,
            images: [`/film/partage-${lang}.jpg`],
        },
    };
}

function featureTrail(dict, lang, slug) {
    return [
        { label: dict.navbar.features, href: `/${lang}/#profit-truth` },
        { label: featureLink(dict.navbar, lang, slug).label, href: `/${lang}/features/${slug}` },
    ];
}

function relatedLinks(dict, lang, slug) {
    const guideSlug = featureGuide(slug);
    const guide = dict.guides.pages[getGuideConfig(guideSlug).dictionaryKey];
    return [
        ...relatedFeatures(slug).map((other) => featureLink(dict.navbar, lang, other)),
        { slug: 'guides', href: `/${lang}/guides/${guideSlug}`, label: guide.title, text: guide.summary },
    ];
}

export default async function FeaturePage({ params }) {
    const { lang, slug } = await params;
    const dict = await getDictionary(lang);
    const rawPage = dict.featurePages?.[slugToFeatureKey(slug)];
    const page = slug === 'ai-customer-service'
        ? resolvePublicLaunchContent(rawPage)
        : rawPage;

    if (!page) {
        notFound();
    }

    const { home, breadcrumb } = dict.featureCommon;
    const breadcrumbs = <Breadcrumbs label={breadcrumb} steps={[{ label: home, href: `/${lang}` }, ...featureTrail(dict, lang, slug)]} />;

    if (slug === 'pixel-attribution' || slug === 'ai-customer-service') {
        const faqSchema = buildFaqSchema(lang, (page.faq?.items || []).map(({ question, answer }) => ({ q: question, a: answer })));
        const inboxApplicationSchema = slug === 'ai-customer-service' ? {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: page.meta?.entityName || "Scaliente AI Inbox",
            description: page.meta?.description,
            url: localizedUrl(lang, `/features/${slug}`),
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            inLanguage: lang,
            provider: { "@id": "https://www.scaliente.com/#organization" },
            featureList: (page.hero?.proof || []).map((item) => `${item.value}: ${item.label}`),
            ...(INBOX_PUBLIC ? {
                offers: {
                    "@type": "Offer",
                    price: "39",
                    priceCurrency: "EUR",
                    url: "https://app.scaliente.com/inbox/discover",
                    category: "Add-on",
                },
            } : {}),
        } : null;

        return (
            <>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
                {inboxApplicationSchema && (
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(inboxApplicationSchema) }} />
                )}
                {slug === 'pixel-attribution'
                    ? <PixelAttributionPage breadcrumbs={breadcrumbs} page={page} dict={dict} clip={featureClip(slug, dict)} lang={lang} />
                    : <CustomerServiceAIPage breadcrumbs={breadcrumbs} page={page} navbar={dict.navbar} footer={dict.footer} lang={lang} />}
            </>
        );
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(lang, [page.answer, ...page.faq])) }}
            />
            <ContentPageLayout
                lang={lang}
                dict={dict}
                heroTitle={page.hero?.title || page.title}
                heroSubtitle={page.hero?.subtitle || page.subtitle}
                heroClip={featureClip(slug, dict)}
                heroLocation={`feature_${slug}`}
                trail={featureTrail(dict, lang, slug)}
                cta={page.finalCta && { title: page.finalCta.title, subtitle: page.finalCta.subtitle }}
            >
                <FeaturePageContent page={page} common={dict.featureCommon} related={relatedLinks(dict, lang, slug)} />
            </ContentPageLayout>
        </>
    );
}
