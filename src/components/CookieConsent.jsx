'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const CHOICE_CLASS = 'min-h-11 flex-1 rounded-lg border border-white/25 px-2 text-[0.8125rem] font-semibold leading-4 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

const CookieConsent = ({ content, lang }) => {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        if (localStorage.getItem('cookie-consent')) return undefined;
        const timer = setTimeout(() => setShowBanner(true), 1000);
        return () => clearTimeout(timer);
    }, []);

    const choose = (value) => {
        localStorage.setItem('cookie-consent', value);
        localStorage.setItem('cookie-consent-date', new Date().toISOString());
        setShowBanner(false);
    };

    if (!showBanner || !content) return null;

    // A corner card: it never covers the first screen's headline, clip or action.
    return (
        <section aria-label={content?.title} className="fixed inset-x-3 bottom-3 z-50 rounded-xl border border-white/15 bg-navy-800 p-3 text-white shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[23rem] sm:p-4">
            <p className="text-[0.8125rem] leading-5 text-zinc-200 sm:text-sm">
                {content?.text}{' '}
                <Link href={`/${lang}/cookies`} className="text-white underline underline-offset-2">
                    {content?.learnMore}
                </Link>
            </p>
            {/* Both choices carry the same weight. */}
            <div className="mt-2.5 flex gap-2 sm:mt-3">
                <button type="button" onClick={() => choose('declined')} className={CHOICE_CLASS}>
                    {content?.essentialOnly}
                </button>
                <button type="button" onClick={() => choose('accepted')} className={CHOICE_CLASS}>
                    {content?.acceptAll}
                </button>
            </div>
        </section>
    );
};

export default CookieConsent;
