import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import HeroClip from '@/components/media/HeroClip';
import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

/** A content page: where it sits, hero with the install button, body, the home page's closing call, footer. */
export default function ContentPageLayout({ lang, dict, trail, heroTitle, heroSubtitle, heroDescription, heroClip, heroLocation, cta, children }) {
    const { home, breadcrumb } = dict.featureCommon;
    return (
        <div className="min-h-screen bg-navy-950 font-sans">
            <Navbar content={dict.navbar} lang={lang} />
            <PageHero
                before={<Breadcrumbs label={breadcrumb} steps={[{ label: home, href: `/${lang}` }, ...trail]} />}
                title={heroTitle}
                subtitle={heroSubtitle}
                description={heroDescription}
                media={heroClip && <HeroClip clip={heroClip} player={dict.home.player} lang={lang} />}
                action={{ label: dict.hero.ctaStart, note: dict.hero.microText, location: heroLocation }}
            />
            <div data-header-theme="light" className="flow bg-paper pb-[var(--sheet-radius)] text-ink">{children}</div>
            <div data-header-theme="dark">
                <CTA content={{ ...dict.cta, ...cta }} />
            </div>
            <Footer content={dict.footer} navContent={dict.navbar} lang={lang} />
            <StickyMobileCTA label={dict.hero.ctaStart} />
        </div>
    );
}
