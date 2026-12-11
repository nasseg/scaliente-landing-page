'use client';

import { useSyncExternalStore } from 'react';

function subscribe(onChange) {
    window.addEventListener('scroll', onChange, { passive: true });
    return () => window.removeEventListener('scroll', onChange);
}

/** Whether the page has left its top. */
export default function useScrolled(distance = 12) {
    return useSyncExternalStore(subscribe, () => window.scrollY > distance, () => false);
}
