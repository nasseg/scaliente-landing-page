'use client';

import { useEffect, useState } from 'react';

const BAR_HEIGHT = 56;

/** The tone of the section under the header. A themed section inside another one wins while it is there. */
export default function useHeaderTheme() {
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        const regions = [...document.querySelectorAll('[data-header-theme]')];
        if (!regions.length || typeof IntersectionObserver === 'undefined') return undefined;

        const under = new Set();
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(({ target, isIntersecting }) => under[isIntersecting ? 'add' : 'delete'](target));
            // Document order puts an inner section after the one around it.
            const active = regions.filter((region) => under.has(region)).at(-1);
            if (active) setTheme(active.dataset.headerTheme === 'light' ? 'light' : 'dark');
        }, { rootMargin: `0px 0px -${Math.max(0, window.innerHeight - BAR_HEIGHT)}px 0px`, threshold: 0 });

        regions.forEach((region) => observer.observe(region));
        return () => observer.disconnect();
    }, []);

    return theme;
}
