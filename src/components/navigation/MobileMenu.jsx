'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { APP_LOGIN_URL, APP_STORE_URL } from '@/lib/site';
import MenuLink from './MenuLink';

const FOCUSABLE = 'a[href], button:not([disabled])';

/** Full-screen menu under the bar. It holds the focus while open; the install button stays in reach. */
export default function MobileMenu({ open, onClose, toggleRef, content, groups, pages, badges, pathname }) {
    const ref = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        const previousOverflow = document.body.style.overflow;
        const toggle = toggleRef.current;
        document.body.style.overflow = 'hidden';
        const focusFirst = window.requestAnimationFrame(() => ref.current?.querySelector(FOCUSABLE)?.focus());

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
                return;
            }
            if (event.key !== 'Tab' || !ref.current) return;
            const focusable = [...ref.current.querySelectorAll(FOCUSABLE)];
            const edge = event.shiftKey ? focusable[0] : focusable.at(-1);
            if (document.activeElement === edge) {
                event.preventDefault();
                (event.shiftKey ? focusable.at(-1) : focusable[0]).focus();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.cancelAnimationFrame(focusFirst);
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
            toggle?.focus();
        };
    }, [open, onClose, toggleRef]);

    return (
        <div
            ref={ref}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={content?.mobileMenuLabel}
            aria-hidden={!open}
            inert={open ? undefined : true}
            className={`fixed inset-0 z-40 flex flex-col bg-navy-950 pt-16 text-white transition-[opacity,visibility] duration-200 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
        >
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-6 pt-3 sm:px-6">
                <div className="flex gap-2 px-2 pb-4">
                    {pages.map(({ href, label }) => (
                        <Link key={href} href={href} onClick={onClose} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[10px] border border-white/[0.14] text-sm font-semibold">{label}</Link>
                    ))}
                </div>
                {groups.map((group) => (
                    <section key={group.key} className="border-t border-white/[0.08] py-4">
                        <p className="px-2.5 pb-1 text-sm font-medium text-mist">{group.title}</p>
                        <div className="grid sm:grid-cols-2">
                            {group.links.map((link) => (
                                <MenuLink key={link.href} link={link} badge={badges[link.slug]} dark current={pathname === link.href} onNavigate={onClose} />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-white/10 bg-navy-950 p-3 sm:px-6">
                <a href={APP_LOGIN_URL} data-analytics="login_click" data-analytics-location="mobile_menu" className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-white/[0.16] text-sm font-semibold">{content?.login}</a>
                <a href={APP_STORE_URL} data-analytics="primary_cta_click" data-analytics-location="mobile_menu" className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-flame-solid px-2 text-center text-sm font-semibold">{content?.freeTrial}</a>
            </div>
        </div>
    );
}
