const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const { RATING, ratingLine } = require('../rating');

const SRC_ROOT = path.join(__dirname, '..', '..');
const PUBLIC_ROOT = path.join(SRC_ROOT, '..', 'public');
const LANGS = ['fr', 'en', 'de'];
const CLIPS = ['usage', 'usage-carre', 'profit', 'pubs', 'roas', 'produits', 'factures', 'ia'];

function loadDictionary(lang) {
    return JSON.parse(fs.readFileSync(path.join(SRC_ROOT, 'dictionaries', `${lang}.json`), 'utf8'));
}

function read(relativePath) {
    return fs.readFileSync(path.join(SRC_ROOT, relativePath), 'utf8');
}

const pageSource = read('app/[lang]/page.js');
const heroSource = read('components/home/HomeHero.jsx');

describe('homepage sales funnel', () => {
    test('runs product, then proof, price and objections, then the last call', () => {
        const order = [
            '<HomeHero',
            'id="profit-truth"',
            'id="attribution"',
            '<MoreFeatures',
            'id="ai-connection"',
            '<InboxSection',
            '<HowItWorks',
            '<Testimonials',
            '<Pricing',
            '<FAQ',
            '<CTA',
            '<Footer',
        ];
        const positions = order.map((marker) => pageSource.indexOf(marker));
        expect(positions.every((position) => position >= 0)).toBe(true);
        expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    });

    test('the film opens the page: the hero clip is the priority image and replaces the carousel', () => {
        expect(heroSource).toMatch(/<ClipPlayer[\s\S]*?name="usage"[\s\S]*?phoneName="usage-carre"[\s\S]*?priority/);
        expect(heroSource).toContain('<FilmButton');
        expect(fs.existsSync(path.join(SRC_ROOT, 'components', 'HeroProductCarousel.jsx'))).toBe(false);
    });

    test('playback rules live in one player: no section mounts its own video', () => {
        const sections = fs.readdirSync(path.join(SRC_ROOT, 'components', 'home'))
            .map((file) => read(`components/home/${file}`))
            .concat(pageSource)
            .join('\n');
        expect(sections).not.toMatch(/<video|autoPlay/);
    });

    test('only the hero and three sections play by themselves; the card clips wait for the visitor', () => {
        expect(pageSource.match(/clip="(profit|pubs|ia)"/g)).toHaveLength(3);
        expect(read('components/home/MoreFeatures.jsx')).toContain('autoplay={false}');
    });

    test.each(LANGS)('every clip, its poster and the full film exist in %s', (lang) => {
        CLIPS.forEach((clip) => {
            ['webm', 'mp4', 'jpg'].forEach((extension) => {
                expect(fs.existsSync(path.join(PUBLIC_ROOT, 'film', `${clip}-${lang}.${extension}`))).toBe(true);
            });
        });
        ['mp4', 'jpg'].forEach((extension) => {
            expect(fs.existsSync(path.join(PUBLIC_ROOT, 'film', `scaliente-${lang}.${extension}`))).toBe(true);
        });
    });

    test.each(LANGS)('the rating is stated once, with its figures from one place and how it was collected, in %s', (lang) => {
        const dict = loadDictionary(lang);
        expect(dict.testimonials.rating).toMatch(/\{value\}\/\{best\}.*\{count\}/);
        expect(ratingLine(dict.testimonials.rating, lang)).toContain(`${RATING.value.toLocaleString(lang)}/${RATING.best}`);
        expect(JSON.stringify(dict.testimonials)).not.toMatch(/4[.,]9/);
        expect(pageSource).toContain('ratingValue: String(RATING.value)');
    });

    test('the stale dashboard screenshots are gone from the home page', () => {
        const homeSources = [pageSource, heroSource, read('components/home/FeatureSection.jsx'), read('components/home/MoreFeatures.jsx')].join('\n');
        expect(homeSources).not.toMatch(/desktop_dashboard|mobile_dashboard/);
    });

    test.each(LANGS)('one label for the primary action everywhere in %s', (lang) => {
        const dict = loadDictionary(lang);
        const labels = new Set([
            dict.hero.ctaStart,
            dict.navbar.freeTrial,
            dict.common.getStarted,
            dict.cta.button,
            dict.pricing.plans.discovery.cta,
        ]);
        expect(labels.size).toBe(1);
    });

    test.each(LANGS)('the free plan is stated beside the action in %s: Discovery, 50 orders, no card', (lang) => {
        const { microText } = loadDictionary(lang).hero;
        expect(microText).toContain('Discovery');
        expect(microText).toContain('50');
        expect(microText).toMatch(/sans carte|no credit card|ohne Kreditkarte/);
    });

    test('signing in stays in the navigation and is not a second hero action', () => {
        expect(heroSource).not.toMatch(/login|APP_LOGIN_URL|app\.scaliente\.com/);
        expect(read('components/Navbar.jsx')).toContain('APP_LOGIN_URL');
    });

    test.each(LANGS)('the AI Inbox stays out of the hero in %s and keeps its own section', (lang) => {
        const hero = JSON.stringify(loadDictionary(lang).hero);
        expect(hero).not.toMatch(/Inbox|service client|customer service|Kundenservice/i);
        expect(pageSource).toContain('resolvePublicLaunchContent(dict.inboxStory)');
        expect(read('components/home/InboxSection.jsx')).toContain('/features/ai-customer-service');
    });

    test.each(LANGS)('keeps AI Inbox out of public pricing in %s', (lang) => {
        const pricing = JSON.stringify(loadDictionary(lang).pricing);
        expect(pricing).not.toMatch(/Inbox|bo[iî]te de r[ée]ception|Posteingang/i);
    });

    test('the home page still links to the feature pages it used to reach', () => {
        const sources = [pageSource, read('components/home/MoreFeatures.jsx'), read('components/home/InboxSection.jsx')].join('\n');
        ['profit-dashboard', 'ad-tracking', 'pixel-attribution', 'product-analytics', 'ai-customer-service'].forEach((slug) => {
            expect(sources).toContain(`/features/${slug}`);
        });
    });
});

describe('verified review content is immutable during the redesign', () => {
    const expectedHashes = {
        fr: '80e932d02b9611393adc743d12856f9ed3415817bd47aff73c8a7d702a1cd3c5',
        en: '25dfada99fd66cacd8c4ff980de3567cf59e756ce586eef165dfbe49a1db6d4f',
        de: '9888dab5a4db91e0d53f1efbb0ed2c1f58605063972ffbc4d44c0f95fe126f77',
    };

    test.each(LANGS)('preserves the exact sourced %s review payload', (lang) => {
        const reviews = loadDictionary(lang).testimonials.reviews;
        const hash = crypto.createHash('sha256').update(JSON.stringify(reviews)).digest('hex');
        expect(hash).toBe(expectedHashes[lang]);
    });

    test('preserves the indexed aggregate rating and maps the exact sourced review payload', () => {
        expect(pageSource).toContain('aggregateRating:');
        expect(RATING).toEqual({ value: 4.9, count: 150, best: 5 });
        expect(pageSource).toContain('ratingCount: String(RATING.count)');
        expect(pageSource).toContain('review: (dict.testimonials?.reviews || []).map');
        expect(pageSource).toContain('reviewBody: review.text');
        expect(pageSource).toContain('name: review.author');
    });

    test('keeps the three structured-data blocks of the home page', () => {
        ['"@type": "SoftwareApplication"', '"@type": "HowTo"', 'buildFaqSchema(lang, faqQuestions)'].forEach((block) => {
            expect(pageSource).toContain(block);
        });
    });
});
