'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowUpRight,
    BarChart3,
    BookOpen,
    Calculator,
    ChevronDown,
    CircleDollarSign,
    Coins,
    Crosshair,
    FileChartColumn,
    Menu,
    MessageSquareText,
    RadioTower,
    Store,
    X,
} from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import useHeaderTheme from '@/hooks/useHeaderTheme';
import { INBOX_PUBLIC } from '@/lib/public-release-flags';
import { APP_LOGIN_URL, APP_STORE_URL } from '@/lib/site';

const Navbar = ({ content, lang }) => {
    const [megaMenuOpen, setMegaMenuOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const headerTheme = useHeaderTheme();
    const desktopMenuRef = useRef(null);
    const megaMenuCloseTimerRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const mobileToggleRef = useRef(null);
    const dropdown = content?.dropdown || {};

    const featureGroups = [
        {
            title: dropdown.overviewGroup || 'Pilotage',
            links: [
                { label: dropdown.profitDashboard || 'Dashboard Profit', description: dropdown.profitDashboardDescription, href: `/${lang}/features/profit-dashboard`, icon: CircleDollarSign },
                { label: dropdown.productAnalytics || 'Analyse Produits', description: dropdown.productAnalyticsDescription, href: `/${lang}/features/product-analytics`, icon: BarChart3 },
                { label: dropdown.multiShop || 'Multi-Boutiques', description: dropdown.multiShopDescription, href: `/${lang}/features/multi-shop`, icon: Store },
            ],
        },
        {
            title: dropdown.acquisitionGroup || 'Acquisition',
            links: [
                { label: dropdown.adTracking || 'Suivi Ads', description: dropdown.adTrackingDescription, href: `/${lang}/features/ad-tracking`, icon: RadioTower },
                { label: dropdown.pixelAttribution || 'Pixel & attribution', description: dropdown.pixelAttributionDescription, href: `/${lang}/features/pixel-attribution`, icon: Crosshair },
                { label: dropdown.multiCurrency || 'Multi-Devises', description: dropdown.multiCurrencyDescription, href: `/${lang}/features/multi-currency`, icon: Coins },
            ],
        },
        {
            title: dropdown.operationsGroup || 'Opérations',
            links: [
                { label: dropdown.reports || 'Rapports', description: dropdown.reportsDescription, href: `/${lang}/features/reports`, icon: FileChartColumn },
                {
                    label: dropdown.aiCustomerService || 'Service client IA',
                    description: dropdown.aiCustomerServiceDescription,
                    href: `/${lang}/features/ai-customer-service`,
                    icon: MessageSquareText,
                    badge: INBOX_PUBLIC ? undefined : (dropdown.closedBeta || 'Bêta fermée'),
                },
            ],
        },
    ];

    useEffect(() => {
        const onPointerDown = (event) => {
            if (desktopMenuRef.current && !desktopMenuRef.current.contains(event.target)) setMegaMenuOpen(false);
        };
        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMegaMenuOpen(false);
            }
        };
        document.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('keydown', onKeyDown);
            if (megaMenuCloseTimerRef.current) window.clearTimeout(megaMenuCloseTimerRef.current);
        };
    }, []);

    useEffect(() => {
        if (!mobileMenuOpen) return undefined;
        const previousOverflow = document.body.style.overflow;
        const toggleElement = mobileToggleRef.current;
        document.body.style.overflow = 'hidden';
        const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const focusFirst = window.requestAnimationFrame(() => {
            mobileMenuRef.current?.querySelector(focusableSelector)?.focus();
        });

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setMobileMenuOpen(false);
                return;
            }
            if (event.key !== 'Tab' || !mobileMenuRef.current) return;

            const focusable = [...mobileMenuRef.current.querySelectorAll(focusableSelector)];
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.cancelAnimationFrame(focusFirst);
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            toggleElement?.focus();
        };
    }, [mobileMenuOpen]);

    const closeMobileMenu = () => setMobileMenuOpen(false);
    const openMegaMenu = () => {
        if (megaMenuCloseTimerRef.current) window.clearTimeout(megaMenuCloseTimerRef.current);
        setMegaMenuOpen(true);
    };
    const closeMegaMenu = () => {
        if (megaMenuCloseTimerRef.current) window.clearTimeout(megaMenuCloseTimerRef.current);
        setMegaMenuOpen(false);
    };
    const scheduleMegaMenuClose = () => {
        if (megaMenuCloseTimerRef.current) window.clearTimeout(megaMenuCloseTimerRef.current);
        megaMenuCloseTimerRef.current = window.setTimeout(() => setMegaMenuOpen(false), 140);
    };

    // The bar follows the section under it. While the mobile menu is open it stays dark, like the menu.
    const dark = headerTheme === 'dark' || mobileMenuOpen;
    const tone = dark
        ? {
            bar: 'border-white/[0.08] bg-[color-mix(in_srgb,var(--nav-dark,#09090b)_88%,transparent)] text-white',
            item: 'text-zinc-300 hover:text-white',
            itemOpen: 'text-white',
            action: 'bg-white text-navy-950 hover:bg-zinc-200',
            panel: 'border-white/10 bg-[var(--nav-dark,#111113)]',
            panelRule: 'border-white/[0.08]',
            panelHover: 'hover:bg-white/[0.06]',
            panelTitle: 'text-zinc-100',
            panelMuted: 'text-zinc-400',
        }
        : {
            bar: 'border-zinc-200 bg-white/90 text-zinc-950',
            item: 'text-zinc-600 hover:text-zinc-950',
            itemOpen: 'text-zinc-950',
            action: 'bg-navy-950 text-white hover:bg-navy-700',
            panel: 'border-zinc-200 bg-white',
            panelRule: 'border-zinc-200',
            panelHover: 'hover:bg-zinc-100',
            panelTitle: 'text-zinc-950',
            panelMuted: 'text-zinc-600',
        };
    const navItemClass = `inline-flex min-h-11 items-center px-3 text-sm font-medium transition-colors ${tone.item}`;

    return (
        <>
            <nav
                data-theme={dark ? 'dark' : 'light'}
                className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${tone.bar}`}
                aria-label={content?.navigationLabel || 'Navigation principale'}
            >
                <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-5 sm:px-8">
                    <Link href={`/${lang}`} data-analytics="nav_logo_click" data-analytics-location="header" className="inline-flex h-11 shrink-0 items-center" aria-label="Scaliente">
                        {/* The PNG carries its own margin: it is pulled left so both marks sit on the content edge. */}
                        <span className="relative block h-7 w-[84px]" aria-hidden="true">
                            <Image src="/scaliente_horizontale.png" alt="" width={132} height={44} style={{ width: 'auto' }} className={`absolute -left-[9px] top-1/2 h-8 max-w-none -translate-y-1/2 object-contain transition-opacity duration-300 ${dark ? 'opacity-100' : 'opacity-0'}`} priority />
                            <Image src="/scaliente-horizontal-dark.svg" alt="" width={132} height={31} style={{ width: 'auto' }} className={`absolute left-0 top-1/2 h-[19px] max-w-none -translate-y-1/2 object-contain transition-opacity duration-300 ${dark ? 'opacity-0' : 'opacity-100'}`} priority />
                        </span>
                    </Link>

                    <div
                        className="hidden items-center lg:flex"
                        ref={desktopMenuRef}
                        data-testid="desktop-product-menu"
                        onPointerEnter={openMegaMenu}
                        onPointerLeave={scheduleMegaMenuClose}
                        onFocusCapture={openMegaMenu}
                        onBlurCapture={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) scheduleMegaMenuClose();
                        }}
                    >
                        <button
                            type="button"
                            className={`inline-flex min-h-11 items-center gap-1.5 px-3 text-sm font-medium transition-colors ${megaMenuOpen ? tone.itemOpen : tone.item}`}
                            aria-expanded={megaMenuOpen}
                            aria-controls="desktop-mega-menu"
                        >
                            {content?.features || 'Produit'}
                            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                        </button>
                        <Link href={`/${lang}/#pricing`} className={navItemClass}>
                            {content?.pricing || 'Tarifs'}
                        </Link>
                        <Link href={`/${lang}/compare/scaliente-vs-trueprofit`} className={navItemClass}>
                            {content?.comparison || 'Comparaison'}
                        </Link>
                        <Link href={`/${lang}/#faq`} className={navItemClass}>
                            {content?.faq || 'FAQ'}
                        </Link>

                        <div
                            id="desktop-mega-menu"
                            aria-hidden={!megaMenuOpen}
                            inert={megaMenuOpen ? undefined : true}
                            className={`fixed left-1/2 top-16 w-[min(94vw,1040px)] -translate-x-1/2 overflow-hidden rounded-b-2xl border border-t-0 shadow-[0_30px_70px_rgba(0,0,0,0.35)] transition-[opacity,visibility,transform] duration-200 ${megaMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'} ${tone.panel}`}
                            role="group"
                            aria-label={content?.features || 'Produit'}
                        >
                            <div className="grid grid-cols-3">
                                {featureGroups.map((group, index) => (
                                    <div key={group.title} className={`p-5 ${index > 0 ? `border-l ${tone.panelRule}` : ''}`}>
                                        <p className={`px-2 text-xs font-semibold ${tone.panelMuted}`}>{group.title}</p>
                                        <div className="mt-2 space-y-1">
                                            {group.links.map(({ label, description, href, icon: Icon, badge }) => (
                                                <Link key={href} href={href} onClick={closeMegaMenu} className={`grid grid-cols-[1.25rem_1fr] gap-3 rounded-lg p-2 transition-colors ${tone.panelHover}`}>
                                                    <Icon className={`mt-0.5 h-4 w-4 ${tone.panelMuted}`} aria-hidden="true" />
                                                    <span className="min-w-0">
                                                        <span className={`flex items-center gap-2 text-sm font-medium ${tone.panelTitle}`}>
                                                            {label}
                                                            {badge && <span className={`rounded border px-1.5 py-0.5 text-[0.6875rem] font-semibold ${tone.panelRule} ${tone.panelMuted}`}>{badge}</span>}
                                                        </span>
                                                        {description && <span className={`mt-0.5 block text-xs leading-5 ${tone.panelMuted}`}>{description}</span>}
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className={`grid grid-cols-2 border-t ${tone.panelRule}`}>
                                <Link href={`/${lang}/tools/roas-calculator`} onClick={closeMegaMenu} className={`group flex items-center justify-between px-7 py-4 transition-colors ${tone.panelHover}`}>
                                    <span className="flex items-center gap-3">
                                        <Calculator className={`h-4 w-4 ${tone.panelMuted}`} aria-hidden="true" />
                                        <span>
                                            <span className={`block text-sm font-medium ${tone.panelTitle}`}>{dropdown.roasCalculator || 'Calculateur ROAS'}</span>
                                            {dropdown.roasCalculatorDescription && <span className={`mt-0.5 block text-xs ${tone.panelMuted}`}>{dropdown.roasCalculatorDescription}</span>}
                                        </span>
                                    </span>
                                    <ArrowUpRight className={`h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${tone.panelMuted}`} aria-hidden="true" />
                                </Link>
                                <Link href={`/${lang}/guides`} onClick={closeMegaMenu} className={`group flex items-center justify-between border-l px-7 py-4 transition-colors ${tone.panelRule} ${tone.panelHover}`}>
                                    <span className="flex items-center gap-3">
                                        <BookOpen className={`h-4 w-4 ${tone.panelMuted}`} aria-hidden="true" />
                                        <span className={`text-sm font-medium ${tone.panelTitle}`}>{content?.guides || 'Guides'}</span>
                                    </span>
                                    <ArrowUpRight className={`h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${tone.panelMuted}`} aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="ml-auto hidden items-center gap-1 lg:flex">
                        <LanguageSelector currentLang={lang} position="bottom" theme={dark ? 'dark' : 'light'} />
                        <a href={APP_LOGIN_URL} data-analytics="login_click" data-analytics-location="header" className={navItemClass}>
                            {content?.login || 'Connexion'}
                        </a>
                        <a href={APP_STORE_URL} data-analytics="primary_cta_click" data-analytics-location="header" className={`ml-2 inline-flex min-h-10 items-center rounded-lg px-4 text-sm font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] ${tone.action}`}>
                            {content?.freeTrial || 'Essai Gratuit'}
                        </a>
                    </div>

                    <div className="ml-auto flex items-center gap-1 lg:hidden">
                        <LanguageSelector currentLang={lang} position="bottom" theme={dark ? 'dark' : 'light'} />
                        <button
                            ref={mobileToggleRef}
                            type="button"
                            onClick={() => setMobileMenuOpen((open) => !open)}
                            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg"
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-menu"
                            aria-label={mobileMenuOpen ? (content?.closeMenu || 'Fermer le menu') : (content?.openMenu || 'Ouvrir le menu')}
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            <div
                ref={mobileMenuRef}
                id="mobile-menu"
                aria-hidden={!mobileMenuOpen}
                inert={mobileMenuOpen ? undefined : true}
                className={`fixed inset-0 z-40 overflow-y-auto bg-[var(--nav-dark,#09090b)] px-5 pb-8 pt-20 text-white transition-[opacity,visibility] duration-200 lg:hidden ${mobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
                role="dialog"
                aria-modal="true"
                aria-label={content?.mobileMenuLabel || 'Menu mobile'}
            >
                <div className="mx-auto flex min-h-full max-w-2xl flex-col">
                    <div className="grid gap-2 sm:grid-cols-2">
                        <a href={APP_STORE_URL} data-analytics="primary_cta_click" data-analytics-location="mobile_menu" className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-white font-semibold text-navy-950">{content?.freeTrial}</a>
                        <a href={APP_LOGIN_URL} data-analytics="login_click" data-analytics-location="mobile_menu" className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-white/[0.16] font-medium text-zinc-100">{content?.login}</a>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-x-4 border-t border-white/[0.08]">
                        <Link href={`/${lang}/#pricing`} onClick={closeMobileMenu} className="flex min-h-12 items-center border-b border-white/[0.08] text-sm text-zinc-100">{content?.pricing}</Link>
                        <Link href={`/${lang}/#faq`} onClick={closeMobileMenu} className="flex min-h-12 items-center border-b border-white/[0.08] text-sm text-zinc-100">{content?.faq}</Link>
                        <Link href={`/${lang}/compare/scaliente-vs-trueprofit`} onClick={closeMobileMenu} className="flex min-h-12 items-center border-b border-white/[0.08] text-sm text-zinc-100">{content?.comparison}</Link>
                        <Link href={`/${lang}/guides`} onClick={closeMobileMenu} className="flex min-h-12 items-center border-b border-white/[0.08] text-sm text-zinc-100">{content?.guides}</Link>
                        <Link href={`/${lang}/tools/roas-calculator`} onClick={closeMobileMenu} className="col-span-2 flex min-h-12 items-center border-b border-white/[0.08] text-sm text-zinc-100">{dropdown.roasCalculator}</Link>
                    </div>

                    <p className="mt-6 text-sm font-semibold text-zinc-400">{content?.features || 'Produit'}</p>
                    <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
                        {featureGroups.flatMap((group) => group.links).map(({ label, href, icon: Icon, badge }) => (
                            <Link key={href} href={href} onClick={closeMobileMenu} className="flex min-h-12 items-center gap-3 border-b border-white/[0.08] text-sm text-zinc-100">
                                <Icon className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                                <span>{label}</span>
                                {badge && <span className="ml-auto rounded border border-white/20 px-1.5 py-0.5 text-[0.6875rem] font-semibold text-zinc-300">{badge}</span>}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
