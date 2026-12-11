'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const CLOSE_DELAY = 140; // time for the pointer to cross the gap between the trigger and the panel

/** A header entry that opens a panel on hover, focus or click. Escape or a press elsewhere closes it. */
export default function DropdownMenu({ id, label, dark, itemClass, panelClass = '', children }) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);
    const timerRef = useRef(null);

    const show = () => {
        window.clearTimeout(timerRef.current);
        setOpen(true);
    };
    const hide = () => setOpen(false);
    const hideSoon = () => {
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY);
    };

    useEffect(() => {
        const onPointerDown = (event) => {
            if (!rootRef.current?.contains(event.target)) setOpen(false);
        };
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('keydown', onKeyDown);
            window.clearTimeout(timerRef.current);
        };
    }, []);

    return (
        <div
            ref={rootRef}
            data-testid={`menu-${id}`}
            className="relative"
            onPointerEnter={show}
            onPointerLeave={hideSoon}
            onFocusCapture={show}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) hideSoon();
            }}
        >
            <button type="button" aria-expanded={open} aria-controls={`menu-${id}`} className={`gap-1.5 ${itemClass}`}>
                {label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <div
                id={`menu-${id}`}
                role="group"
                aria-label={label}
                inert={open ? undefined : true}
                className={`absolute left-0 top-full pt-3 transition-[opacity,visibility,transform] duration-200 ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1.5 opacity-0'}`}
            >
                <div className={`overflow-hidden rounded-2xl border shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ${dark ? 'border-white/10 bg-navy-900' : 'border-line bg-white'} ${panelClass}`}>
                    {children(hide)}
                </div>
            </div>
        </div>
    );
}
