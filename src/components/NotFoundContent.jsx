'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import PageHero from '@/components/ui/PageHero';

export default function NotFoundContent({ translations }) {
    const { lang: requested } = useParams();
    const lang = translations[requested] ? requested : 'fr';
    const { title, text, home } = translations[lang];
    return (
        <main className="flex min-h-screen flex-col justify-center bg-navy-950 font-sans">
            <PageHero
                before={<Link href={`/${lang}`} className="mb-10"><Image src="/scaliente_horizontale.png" alt="Scaliente" width={150} height={50} priority /></Link>}
                title={title}
                subtitle={text}
            >
                <Link href={`/${lang}`} data-primary-action="" className="mt-8 rounded-xl bg-white px-6 py-3 text-base font-semibold text-navy-950 transition-colors hover:bg-paper">{home}</Link>
            </PageHero>
        </main>
    );
}
