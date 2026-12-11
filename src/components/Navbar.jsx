'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import DropdownMenu from './navigation/DropdownMenu';
import MenuLink from './navigation/MenuLink';
import MobileMenu from './navigation/MobileMenu';
import useHeaderTheme from '@/hooks/useHeaderTheme';
import useScrolled from '@/hooks/useScrolled';
import { CLOSED_BETA_SLUG, NEW_SLUGS, comparisonLinks, featureGroups, toolLinks } from '@/lib/navigation';
import { INBOX_PUBLIC } from '@/lib/public-release-flags';
import { APP_LOGIN_URL, APP_STORE_URL } from '@/lib/site';

function GroupTitle({ dark, children }) {
    return <p className={`px-2.5 pb-1.5 pt-1 text-[0.8125rem] font-medium ${dark ? 'text-mist' : 'text-ink-soft'}`}>{children}</p>;
}

export default function Navbar({ content, lang }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const closeMobile = useCallback(() => setMobileOpen(false), []);
    const toggleRef = useRef(null);
    const pathname = usePathname();
    const headerTheme = useHeaderTheme();
    const scrolled = useScrolled();

    const groups = featureGroups(content, lang);
    const [ai, main] = [groups.find(({ key }) => key === 'ai'), groups.filter(({ key }) => key !== 'ai')];
    const tools = { key: 'tools', title: content?.groups?.tools, links: toolLinks(content, lang) };
    const comparisons = { key: 'compare', title: content?.groups?.compare, links: comparisonLinks(lang) };
    const pages = [
        { href: `/${lang}/#pricing`, label: content?.pricing },
        { href: `/${lang}/#faq`, label: content?.faq },
    ];
    const badges = {
        ...Object.fromEntries(NEW_SLUGS.map((slug) => [slug, content?.new])),
        ...(INBOX_PUBLIC ? {} : { [CLOSED_BETA_SLUG]: content?.closedBeta }),
    };

    // The bar takes the tone of the section under it, and has no ground of its own at the top of the page.
    const dark = headerTheme === 'dark' || mobileOpen;
    const ground = !scrolled && dark
        ? 'border-transparent'
        : dark ? 'border-white/[0.08] bg-navy-950/85 backdrop-blur-md' : 'border-line bg-white/90 backdrop-blur-md';
    const itemClass = `inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors ${dark ? 'text-zinc-200 hover:bg-white/[0.07] hover:text-white aria-expanded:bg-white/[0.07] aria-expanded:text-white' : 'text-ink-soft hover:bg-paper hover:text-ink aria-expanded:bg-paper aria-expanded:text-ink'}`;
    const menuLink = (link, close) => (
        <MenuLink key={link.href} link={link} badge={badges[link.slug]} dark={dark} current={pathname === link.href} onNavigate={close} />
    );

    return (
        <>
            <nav
                data-theme={dark ? 'dark' : 'light'}
                aria-label={content?.navigationLabel}
                className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${ground} ${dark ? 'text-white' : 'text-ink'}`}
            >
                <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-5 px-5 sm:px-8">
                    <Link href={`/${lang}`} data-analytics="nav_logo_click" data-analytics-location="header" className="inline-flex h-11 shrink-0 items-center" aria-label="Scaliente">
                        {/* The PNG carries its own margin: it is pulled left so both marks sit on the content edge. */}
                        <span className="relative block h-7 w-[92px]" aria-hidden="true">
                            <Image src="/scaliente_horizontale.png" alt="" width={132} height={44} style={{ width: 'auto' }} className={`absolute -left-[10px] top-1/2 h-[35px] max-w-none -translate-y-1/2 object-contain transition-opacity duration-300 ${dark ? 'opacity-100' : 'opacity-0'}`} priority />
                            <Image src="/scaliente-horizontal-dark.svg" alt="" width={132} height={31} style={{ width: 'auto' }} className={`absolute left-0 top-1/2 h-[21px] max-w-none -translate-y-1/2 object-contain transition-opacity duration-300 ${dark ? 'opacity-0' : 'opacity-100'}`} priority />
                        </span>
                    </Link>

                    <div className="hidden items-center gap-1 lg:flex">
                        <DropdownMenu id="features" label={content?.features} dark={dark} itemClass={itemClass} panelClass="w-[720px]">
                            {(close) => (
                                <>
                                    <div className="grid grid-cols-2 gap-x-2 p-3">
                                        <div>
                                            <GroupTitle dark={dark}>{main[0].title}</GroupTitle>
                                            {main[0].links.map((link) => menuLink(link, close))}
                                        </div>
                                        <div>
                                            {main.slice(1).map((group, index) => (
                                                <div key={group.key} className={index > 0 ? 'mt-2' : ''}>
                                                    <GroupTitle dark={dark}>{group.title}</GroupTitle>
                                                    {group.links.map((link) => menuLink(link, close))}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={`border-t p-3 ${dark ? 'border-white/[0.08] bg-white/[0.02]' : 'border-line bg-paper/60'}`}>
                                        <GroupTitle dark={dark}>{ai.title}</GroupTitle>
                                        <div className="grid grid-cols-2 gap-x-2">{ai.links.map((link) => menuLink(link, close))}</div>
                                    </div>
                                </>
                            )}
                        </DropdownMenu>
                        <DropdownMenu id="resources" label={content?.resources} dark={dark} itemClass={itemClass} panelClass="w-[620px]">
                            {(close) => (
                                <div className="grid grid-cols-[1.15fr_1fr] gap-x-2 p-3">
                                    {[tools, comparisons].map((group) => (
                                        <div key={group.key}>
                                            <GroupTitle dark={dark}>{group.title}</GroupTitle>
                                            {group.links.map((link) => menuLink(link, close))}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </DropdownMenu>
                        {pages.map(({ href, label }) => <Link key={href} href={href} className={itemClass}>{label}</Link>)}
                    </div>

                    <div className="ml-auto hidden items-center gap-1 lg:flex">
                        <LanguageSelector currentLang={lang} position="bottom" theme={dark ? 'dark' : 'light'} />
                        <a href={APP_LOGIN_URL} data-analytics="login_click" data-analytics-location="header" className={itemClass}>{content?.login}</a>
                        <a href={APP_STORE_URL} data-analytics="primary_cta_click" data-analytics-location="header" className="ml-2 inline-flex min-h-10 items-center rounded-[10px] bg-flame-solid px-4 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-flame-deep active:scale-[0.98]">
                            {content?.freeTrial}
                        </a>
                    </div>

                    <div className="ml-auto flex items-center gap-1 lg:hidden">
                        <LanguageSelector currentLang={lang} position="bottom" theme={dark ? 'dark' : 'light'} />
                        <button
                            ref={toggleRef}
                            type="button"
                            onClick={() => setMobileOpen((open) => !open)}
                            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg"
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-menu"
                            aria-label={mobileOpen ? content?.closeMenu : content?.openMenu}
                        >
                            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </nav>
            <MobileMenu open={mobileOpen} onClose={closeMobile} toggleRef={toggleRef} content={content} groups={[...groups, tools, comparisons]} pages={pages} badges={badges} pathname={pathname} />
        </>
    );
}
