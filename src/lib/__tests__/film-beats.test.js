import { beatBetween, HERO_BEATS } from '@/lib/filmBeats';

describe('hero film beats', () => {
    test('a page turn between two readings is a beat', () => {
        expect(beatBetween(2.4, 2.55)).toBe(true);
        expect(beatBetween(6.1, 6.2)).toBe(true);
    });

    test('readings between two page turns are not', () => {
        expect(beatBetween(2.6, 6.1)).toBe(false);
        expect(beatBetween(3, 3)).toBe(false);
    });

    test('the restart of the loop is a beat', () => {
        expect(beatBetween(16.2, 0.02)).toBe(true);
    });

    test('a clip with no time yet gives no beat', () => {
        expect(beatBetween(Number.NaN, 1)).toBe(false);
        expect(beatBetween(0, undefined)).toBe(false);
    });

    test('beats are in order and inside the 16.3 s clip', () => {
        expect([...HERO_BEATS].sort((a, b) => a - b)).toEqual(HERO_BEATS);
        expect(Math.max(...HERO_BEATS)).toBeLessThan(16.3);
    });
});
