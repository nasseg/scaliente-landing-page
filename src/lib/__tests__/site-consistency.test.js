import fs from 'fs';
import path from 'path';
import sitemap from '@/app/sitemap';
import { FREE_PLAN, PAID_PLANS } from '@/lib/plans';

const SRC = path.join(__dirname, '..', '..');
const PUBLIC = path.join(SRC, '..', 'public');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === '__tests__' ? [] : walk(full);
    return [full];
});
const pages = walk(path.join(SRC, 'components')).concat(walk(path.join(SRC, 'app')))
    .filter((file) => /\.(jsx?|css)$/.test(file) && !file.includes(`${path.sep}api${path.sep}`));
const dictionary = (lang) => JSON.parse(fs.readFileSync(path.join(SRC, 'dictionaries', `${lang}.json`), 'utf8'));

describe('one look across the site', () => {
    test('no page goes back to the black ground, the old orange or the second typeface', () => {
        const strays = pages.filter((file) => /#09090b|#f97316|font-brand|Poppins/i.test(fs.readFileSync(file, 'utf8')));
        expect(strays.map((file) => path.relative(SRC, file))).toEqual([]);
    });
});

describe('what search engines and AI answers read', () => {
    test('dates are those of the change, not of the build', () => {
        expect(sitemap().every(({ lastModified }) => /^\d{4}-\d{2}-\d{2}$/.test(lastModified))).toBe(true);
        expect(fs.readFileSync(path.join(SRC, 'app/[lang]/page.js'), 'utf8')).not.toContain('new Date()');
    });

    test.each(['fr', 'en', 'de'])('the %s FAQ opens on a definition short enough to be quoted, and prices match the plans', (lang) => {
        const { questions } = dictionary(lang).faq;
        expect(Object.keys(questions)[0]).toBe('definition');
        const words = questions.definition.a.split(/\s+/).length;
        expect(words).toBeGreaterThanOrEqual(40);
        expect(words).toBeLessThanOrEqual(70);
        PAID_PLANS.forEach(({ monthly, name }) => {
            expect(questions.freePlan.a).toContain(String(monthly));
            expect(questions.freePlan.a).toContain(name);
        });
    });

    test('llms.txt carries the same plans and never sells the closed-beta Inbox', () => {
        const text = fs.readFileSync(path.join(PUBLIC, 'llms.txt'), 'utf8');
        [FREE_PLAN, ...PAID_PLANS].forEach(({ name, monthly }) => expect(text).toMatch(new RegExp(`\\| ${name} \\| €${monthly}`)));
        expect(text.match(/inbox/gi)).toHaveLength(1);
        expect(text).toContain('closed-beta AI Inbox is not part of any plan');
    });

    test.each(['fr', 'en', 'de'])('every %s page shares an image that exists', (lang) => {
        expect(fs.existsSync(path.join(PUBLIC, 'film', `partage-${lang}.jpg`))).toBe(true);
    });
});
