'use client';
import { useState, useRef, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Globe, Check } from 'lucide-react';

const languages = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'de', label: 'Deutsch' },
];

const LanguageSelector = ({ currentLang, position = 'bottom', theme = 'dark' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const dropdownRef = useRef(null);

    const isLight = theme === 'light';

    const handleLanguageChange = (langCode) => {
        setIsOpen(false);
        if (langCode === currentLang) return;
        router.push(pathname.replace(`/${currentLang}`, `/${langCode}`));
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors ${
                    isLight ? 'text-zinc-600 hover:text-zinc-950' : 'text-zinc-300 hover:text-white'
                }`}
            >
                <Globe size={16} aria-hidden="true" />
                <span className="uppercase">{currentLang}</span>
            </button>

            {isOpen && (
                <ul
                    className={`absolute ${position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'} right-0 z-50 w-40 overflow-hidden rounded-xl border py-1 shadow-xl ${
                        isLight ? 'border-zinc-200 bg-white' : 'border-white/10 bg-[var(--nav-dark,#111113)]'
                    }`}
                >
                    {languages.map((language) => (
                        <li key={language.code}>
                            <button
                                type="button"
                                lang={language.code}
                                onClick={() => handleLanguageChange(language.code)}
                                aria-current={currentLang === language.code ? 'true' : undefined}
                                className={`flex min-h-11 w-full items-center justify-between px-4 text-left text-sm transition-colors ${
                                    isLight ? 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950' : 'text-zinc-200 hover:bg-white/[0.06] hover:text-white'
                                }`}
                            >
                                {language.label}
                                {currentLang === language.code && <Check size={14} aria-hidden="true" />}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default LanguageSelector;
