import { getDictionary } from '../i18n';
import NotFoundContent from '@/components/NotFoundContent';

export const metadata = { robots: { index: false, follow: true } };

/** A not-found page receives no params: it carries the three translations and the client picks one. */
export default async function NotFound() {
    const [fr, en, de] = await Promise.all(['fr', 'en', 'de'].map(async (lang) => (await getDictionary(lang)).notFound));
    return <NotFoundContent translations={{ fr, en, de }} />;
}
