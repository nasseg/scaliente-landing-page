import fs from 'fs';
import path from 'path';
import { FEATURE_SLUGS, featureClip, slugToFeatureKey } from '@/lib/feature-page-visuals';

const ROOT = path.join(__dirname, '..', '..', '..');
const dictionary = (lang) => JSON.parse(fs.readFileSync(path.join(ROOT, 'src/dictionaries', `${lang}.json`), 'utf8'));

describe('feature page visuals', () => {
    test.each(['fr', 'en', 'de'])('every feature opens on a demo clip that exists, described in %s', (lang) => {
        const dict = dictionary(lang);
        FEATURE_SLUGS.filter((slug) => slug !== 'ai-customer-service').forEach((slug) => {
            const clip = featureClip(slug, dict);
            expect(clip.alt).toBeTruthy();
            ['mp4', 'webm', 'jpg'].forEach((type) => {
                expect(fs.existsSync(path.join(ROOT, 'public/film', `${clip.name}-${lang}.${type}`))).toBe(true);
            });
            expect(dict.featurePages[slugToFeatureKey(slug)]).toBeDefined();
        });
    });

    test('the closed-beta Inbox has no clip: it would show it as available', () => {
        expect(featureClip('ai-customer-service', dictionary('fr'))).toBeNull();
    });

    test('no dashboard capture of a merchant account is served', () => {
        expect(fs.readdirSync(path.join(ROOT, 'public')).filter((file) => /dashboard.*\.png$/.test(file))).toEqual([]);
    });
});
