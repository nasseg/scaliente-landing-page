import Link from 'next/link';
import FeatureIcon from './FeatureIcon';

/** One page in a menu: its icon, its name, what it answers. */
export default function MenuLink({ link, badge, dark, current, onNavigate }) {
    return (
        <Link
            href={link.href}
            onClick={onNavigate}
            aria-current={current ? 'page' : undefined}
            className={`group flex items-center gap-3.5 rounded-xl p-2.5 transition-colors ${dark ? 'hover:bg-white/[0.06] aria-[current=page]:bg-white/[0.06]' : 'hover:bg-paper aria-[current=page]:bg-paper'}`}
        >
            <FeatureIcon slug={link.slug} dark={dark} />
            <span className="min-w-0">
                <span className={`flex items-center gap-2 text-sm font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
                    {link.label}
                    {badge && <span className={`rounded-md px-1.5 py-0.5 text-xs font-medium ${dark ? 'bg-white/10 text-zinc-200' : 'bg-orange-50 text-orange-700'}`}>{badge}</span>}
                </span>
                {link.text && <span className={`mt-0.5 block text-[0.8125rem] leading-5 ${dark ? 'text-mist' : 'text-ink-soft'}`}>{link.text}</span>}
            </span>
        </Link>
    );
}
