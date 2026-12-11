import { getDictionary } from '../i18n';
import Navbar from '@/components/Navbar';
import HomeHero from '@/components/home/HomeHero';
import FeatureSection from '@/components/home/FeatureSection';
import MoreFeatures from '@/components/home/MoreFeatures';
import InboxSection from '@/components/home/InboxSection';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import { CONTENT_UPDATED, FILM_PUBLISHED, FILM_YOUTUBE_IDS, SITE_URL, localizedUrl } from '@/lib/site';
import { FREE_PLAN, PAID_PLANS } from '@/lib/plans';
import { RATING } from '@/lib/rating';
import { resolvePublicLaunchContent } from '@/lib/public-launch-content';

export default async function Home({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const home = dict.home;
  const inboxStoryContent = resolvePublicLaunchContent(dict.inboxStory);
  const faqContent = resolvePublicLaunchContent(dict.faq);

  const faqQuestions = faqContent?.questions ? Object.values(faqContent.questions) : [];

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Scaliente",
    description: dict.metadata.description,
    "@id": `${localizedUrl(lang)}/#software`,
    url: localizedUrl(lang),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: lang,
    author: { "@id": `${SITE_URL}/#organization` },
    datePublished: "2024-01-01",
    dateModified: CONTENT_UPDATED,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(RATING.value),
      ratingCount: String(RATING.count),
      bestRating: String(RATING.best),
    },
    review: (dict.testimonials?.reviews || []).map((review) => ({
      "@type": "Review",
      reviewBody: review.text,
      author: { "@type": "Person", name: review.author },
    })),
    offers: [FREE_PLAN, ...PAID_PLANS].map(({ name, monthly }) => ({
      "@type": "Offer", name, price: String(monthly), priceCurrency: "EUR", url: `${localizedUrl(lang)}#pricing`,
    })),
  };

  const filmSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: home.player.filmTitle,
    description: dict.hero.description,
    thumbnailUrl: `${SITE_URL}/film/scaliente-${lang}.jpg`,
    uploadDate: FILM_PUBLISHED,
    duration: "PT1M10S",
    inLanguage: lang,
    contentUrl: `${SITE_URL}/film/scaliente-${lang}.mp4`,
    embedUrl: `https://www.youtube.com/embed/${FILM_YOUTUBE_IDS[lang]}`,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: dict.howItWorks?.title?.part1 + " " + dict.howItWorks?.title?.part2,
    description: dict.howItWorks?.description,
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: dict.howItWorks?.steps?.shopify?.title,
        text: dict.howItWorks?.steps?.shopify?.desc,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: dict.howItWorks?.steps?.ads?.title,
        text: dict.howItWorks?.steps?.ads?.desc,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: dict.howItWorks?.steps?.mode?.title,
        text: dict.howItWorks?.steps?.mode?.desc,
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: dict.howItWorks?.steps?.expenses?.title,
        text: dict.howItWorks?.steps?.expenses?.desc,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqQuestions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="home min-h-screen font-sans selection:bg-white/25">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(filmSchema) }}
      />
      <Navbar content={dict.navbar} common={dict.common} lang={lang} />

      {/* The product, on the film's navy ground */}
      <div data-header-theme="dark">
        <HomeHero content={dict.hero} player={home.player} lang={lang} />
        <div data-hero-end />
        <FeatureSection
          id="profit-truth"
          content={home.profit}
          clip="profit"
          link={{ href: `/${lang}/features/profit-dashboard`, label: home.profit.link }}
          player={home.player}
          lang={lang}
        />
        <FeatureSection
          id="attribution"
          content={home.ads}
          clip="pubs"
          link={{ href: `/${lang}/features/ad-tracking`, label: home.ads.link }}
          player={home.player}
          lang={lang}
          flip
        />
        <MoreFeatures content={home.more} player={home.player} lang={lang} />
        <FeatureSection id="ai-connection" content={home.ai} clip="ia" player={home.player} lang={lang} />
        <InboxSection content={inboxStoryContent} lang={lang} />
        <HowItWorks content={dict.howItWorks} cta={dict.hero.ctaStart} note={dict.hero.microText} />
      </div>

      {/* Proof, price and objections, on paper */}
      <div data-header-theme="light" className="bg-paper text-ink">
        <Testimonials content={dict.testimonials} founderStory={dict.founderStory} lang={lang} />
        <Pricing content={dict.pricing} common={dict.common} lang={lang} />
        <FAQ content={faqContent} />
      </div>

      <div data-header-theme="dark">
        <CTA content={dict.cta} />
      </div>

      <Footer content={dict.footer} lang={lang} />
      <StickyMobileCTA label={dict.hero.ctaStart} />
    </div>
  );
}
