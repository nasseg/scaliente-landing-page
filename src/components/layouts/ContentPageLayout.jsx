import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import PageHero from '@/components/ui/PageHero';

/** A content page: hero with the install button, body, the home page's closing call, footer. */
export default function ContentPageLayout({ lang, dict, heroTitle, heroSubtitle, heroDescription, heroEyebrow, heroClip, heroLocation, cta, children }) {
    return (
        <div className="min-h-screen bg-navy-950 font-sans">
            <Navbar content={dict.navbar} lang={lang} isHomePage={false} />
            <PageHero
                title={heroTitle}
                subtitle={heroSubtitle}
                description={heroDescription}
                eyebrow={heroEyebrow}
                clip={heroClip && { ...heroClip, labels: dict.home.player }}
                action={{ label: dict.hero.ctaStart, note: dict.hero.microText, location: heroLocation }}
                lang={lang}
            />
            <div data-header-theme="light" className="flow bg-paper text-ink">{children}</div>
            <div data-header-theme="dark">
                <CTA content={{ ...dict.cta, ...cta }} />
            </div>
            <Footer content={dict.footer} lang={lang} />
            <StickyMobileCTA label={dict.hero.ctaStart} />
        </div>
    );
}
