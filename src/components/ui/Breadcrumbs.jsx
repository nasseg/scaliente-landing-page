import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SITE_URL } from '@/lib/site';

/** Where the page sits, for the visitor and, as a BreadcrumbList, for search engines. The last step is the page itself. */
export default function Breadcrumbs({ label, steps }) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: steps.map(({ label: name, href }, index) => ({
            '@type': 'ListItem', position: index + 1, name, ...(href ? { item: `${SITE_URL}${href}` } : {}),
        })),
    };
    return (
        <nav aria-label={label} className="mb-6 text-sm text-mist">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <ol className="flex flex-wrap items-center justify-center gap-x-1.5">
                {steps.map(({ label: name, href }, index) => (
                    <li key={name} className="inline-flex items-center gap-1.5">
                        {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-haze" aria-hidden="true" />}
                        {href && index < steps.length - 1
                            ? <Link href={href} className="inline-flex min-h-9 items-center transition-colors hover:text-white">{name}</Link>
                            : <span aria-current="page" className="inline-flex min-h-9 items-center text-zinc-200">{name}</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
