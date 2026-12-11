import Image from 'next/image';
import Link from 'next/link';
import LanguageSelector from './LanguageSelector';
import { comparisonLinks, featureGroups, toolLinks } from '@/lib/navigation';
import { APP_LOGIN_URL } from '@/lib/site';

const Footer = ({ content, navContent, lang }) => {
    const features = featureGroups(navContent, lang).flatMap(({ links }) => links);
    const groups = [
        { title: content?.links?.features, links: features.map(({ label, href }) => [label, href]) },
        {
            title: content?.resources,
            links: [
                [content?.links?.pricing, `/${lang}/#pricing`],
                ...toolLinks(navContent, lang).map(({ label, href }) => [label, href]),
                ...comparisonLinks(lang).map(({ label, href }) => [label, href]),
                [content?.links?.login, APP_LOGIN_URL],
            ],
        },
        {
            title: content?.legal || 'Légal',
            links: [
                [content?.links?.privacy || 'Vie privée', `/${lang}/privacy-policy`],
                [content?.links?.terms || 'CGU', `/${lang}/terms-of-service`],
                [content?.links?.termsOfSale || 'CGV', `/${lang}/terms-of-sale`],
                [content?.links?.cookies || 'Cookies', `/${lang}/cookies`],
                [content?.links?.legalMentions || 'Mentions légales', `/${lang}/legal-mentions`],
            ],
        },
    ];

    return (
        <footer data-header-theme="dark" className="relative z-20 border-t border-white/[0.08] bg-navy-950 text-white">
            <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-16">
                <div className="grid gap-12 lg:grid-cols-[1.1fr_1.9fr]">
                    <div className="max-w-sm">
                        <Image src="/scaliente_horizontale.png" alt="Scaliente" width={132} height={44} className="-ml-1.5 h-8 w-auto" />
                        <p className="mt-5 text-sm leading-6 text-mist">{content?.tagline}</p>
                        <p className="mt-4 text-xs text-mist">{content?.madeInUsa || 'Made in USA'}</p>
                    </div>

                    <nav aria-label={content?.product} className="grid gap-9 sm:grid-cols-3">
                        {groups.map((group) => (
                            <div key={group.title}>
                                <p className="text-sm font-semibold">{group.title}</p>
                                <ul className="mt-4 space-y-3">
                                    {group.links.map(([label, href]) => (
                                        <li key={href}><Link href={href} className="text-sm text-mist transition-colors hover:text-white">{label}</Link></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>
            </div>

            <div className="border-t border-white/[0.08]">
                <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 py-5 text-sm text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <p>{content?.copyright?.replace('{{year}}', new Date().getFullYear())}</p>
                    <div className="flex items-center gap-6">
                        <a href="mailto:contact@scaliente.com" className="transition-colors hover:text-white">Contact</a>
                        <LanguageSelector currentLang={lang} position="top" theme="dark" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
