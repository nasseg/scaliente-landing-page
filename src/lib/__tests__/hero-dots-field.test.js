// copie-voulue: témoins du fond repris de google-ads-automated, dépôt distinct.
import { dotsOf, fieldOf, glow, grainOf, LIFE, PITCH, RINGS, ringsAt, STILL, shine, } from "@/lib/heroDotsField";
const desk = fieldOf(1440, 760);
const phone = fieldOf(390, 620, 484);
const FIELDS = [desk, phone, fieldOf(1024, 540)];
const FRAME = 1 / 60;
// The dots brighter than `floor` at that time, as places in the field.
function lit(field, seconds, floor = 0) {
    const dots = dotsOf(field);
    const rings = ringsAt(seconds, field);
    const out = [];
    for (let i = 0; i < dots.count; i++) {
        const reach = dots.reach[i];
        const clear = dots.clear[i];
        const value = shine(reach, dots.grain[i], clear, rings);
        if (value > floor)
            out.push({ x: dots.x[i], y: dots.y[i], reach, clear, glow: value });
    }
    return out;
}
// How many separate rings show beside the title, past a reach of 0.3: mean brightness by reach,
// in slices of 0.02, of the dots near the horizontal axis, where the grain averages away and the
// rings are left.
function ringsShown(field, seconds) {
    const sum = new Array(50).fill(0);
    const seen = new Array(50).fill(0);
    const dots = dotsOf(field);
    const rings = ringsAt(seconds, field);
    for (let i = 0; i < dots.count; i++) {
        if (Math.abs(dots.y[i] - field.cy) > 0.25 * field.ry)
            continue;
        const slice = Math.floor(dots.reach[i] / 0.02);
        const value = shine(dots.reach[i], dots.grain[i], dots.clear[i], rings);
        sum[slice] = sum[slice] + value;
        seen[slice] = seen[slice] + 1;
    }
    const shown = sum.map((total, k) => k >= 15 && (seen[k] ? total / seen[k] : 0) > 0.05);
    return shown.filter((on, k) => on && !shown[k - 1]).length;
}
const span = (dots, pick) => Math.max(...dots.map(pick)) - Math.min(...dots.map(pick));
describe("the dots behind the hero", () => {
    it("draws what it says: a laid-out dot shines as the same place asked alone", () => {
        for (const field of FIELDS) {
            const dots = dotsOf(field);
            expect(dots.count).toBeGreaterThan(800);
            const rings = ringsAt(STILL, field);
            for (let i = 0; i < dots.count; i += 37) {
                const drawn = shine(dots.reach[i], dots.grain[i], dots.clear[i], rings);
                expect(drawn).toBeCloseTo(glow(dots.x[i], dots.y[i], STILL, field), 4);
            }
        }
    });
    it("shows two rings at a time beside the title, one while the next comes out", () => {
        for (const field of FIELDS) {
            expect(ringsShown(field, STILL)).toBe(2);
            let two = 0;
            let all = 0;
            for (let seconds = 8; seconds < 8 + 2 * LIFE; seconds += 0.25) {
                const shown = ringsShown(field, seconds);
                expect(shown).toBeGreaterThanOrEqual(1);
                expect(shown).toBeLessThanOrEqual(2);
                if (shown === 2)
                    two++;
                all++;
            }
            expect(two / all).toBeGreaterThan(0.7);
        }
    });
    it("opens dark, then with one ring on its way out from behind the title", () => {
        for (const field of FIELDS) {
            expect(lit(field, 0)).toEqual([]);
            const first = lit(field, LIFE / 6, 0.1);
            expect(first.length).toBeGreaterThan(20);
            expect(Math.max(...first.map((dot) => dot.reach))).toBeLessThan(0.55);
            expect(ringsShown(field, LIFE / 6)).toBe(1);
        }
    });
    it("gives birth to every ring at the centre, too faint to see at first", () => {
        let births = 0;
        let before = ringsAt(1, desk)[0]?.radius ?? 0;
        for (let seconds = 1; seconds < 3 * LIFE; seconds += FRAME) {
            const youngest = ringsAt(seconds, desk)[0];
            if (!youngest)
                continue;
            if (youngest.radius < before) {
                births++;
                expect(youngest.radius).toBeLessThan(0.01);
                expect(youngest.strength).toBeLessThan(0.01);
            }
            before = youngest.radius;
        }
        expect(births).toBeGreaterThanOrEqual(2 * RINGS);
        // Seen from the dots: soon after a birth the innermost ring is a small figure about the centre.
        for (const field of FIELDS) {
            const young = lit(field, STILL).filter((dot) => dot.reach < 0.25);
            expect(young.length).toBeGreaterThan(10);
            const mean = (pick) => young.reduce((total, dot) => total + pick(dot), 0) / young.length;
            expect(Math.abs(mean((dot) => dot.x) - field.cx)).toBeLessThan(3 * PITCH);
            expect(Math.abs(mean((dot) => dot.y) - field.cy)).toBeLessThan(3 * PITCH);
        }
    });
    it("widens toward the sides: the farther a place, the later it lights", () => {
        const lights = (distance) => {
            for (let seconds = 0; seconds < LIFE; seconds += FRAME) {
                for (let k = 0; k < 25; k++) {
                    const x = desk.cx + distance + (k % 5) * PITCH;
                    const y = desk.cy + Math.floor(k / 5) * PITCH;
                    if (glow(x, y, seconds, desk) > 0.3)
                        return seconds;
                }
            }
            return Number.POSITIVE_INFINITY;
        };
        const times = [300, 380, 460, 540].map(lights);
        expect(times.every(Number.isFinite)).toBe(true);
        expect(times).toEqual([...times].sort((a, b) => a - b));
        expect(new Set(times).size).toBe(times.length);
    });
    it("goes out before the edges of a wide field", () => {
        for (const field of FIELDS.filter((one) => one !== phone)) {
            const margin = 0.02 * field.width;
            let edge = 0;
            let near = 0;
            for (let seconds = 0; seconds < 3 * LIFE; seconds += 0.11) {
                for (let y = 0; y <= field.height; y += PITCH) {
                    edge = Math.max(edge, glow(margin, y, seconds, field));
                    edge = Math.max(edge, glow(field.width - margin, y, seconds, field));
                    near = Math.max(near, glow(0.06 * field.width, y, seconds, field));
                }
                for (let x = 0; x <= field.width; x += PITCH) {
                    edge = Math.max(edge, glow(x, 0, seconds, field));
                    edge = Math.max(edge, glow(x, field.height, seconds, field));
                }
            }
            expect(edge).toBe(0);
            // A ring is all but gone by the time it comes near them.
            expect(near).toBeLessThan(0.2);
        }
    });
    it("draws rings wider than tall, flatter still on a phone", () => {
        for (const field of FIELDS) {
            for (const seconds of [STILL, STILL + LIFE / 7, STILL + LIFE / 4]) {
                const ring = lit(field, seconds, 0.2).filter((dot) => dot.reach > 0.3);
                expect(ring.length).toBeGreaterThan(20);
                const shape = span(ring, (dot) => dot.x) / span(ring, (dot) => dot.y);
                expect(shape).toBeGreaterThan(1.5);
                expect(span(ring, (dot) => dot.y)).toBeGreaterThan(40);
            }
        }
    });
    it("keeps the same grain from one frame to the next", () => {
        expect(glow(403, 211, 9.2, desk)).toBe(glow(403, 211, 9.2, desk));
        expect(grainOf(12, -7)).toBe(grainOf(12, -7));
        // Irregular: the two sides of a ring are not mirror images of each other.
        const ring = lit(desk, STILL, 0.05);
        const uneven = ring.filter((dot) => Math.abs(glow(2 * desk.cx - dot.x, dot.y, STILL, desk) - dot.glow) > 0.05);
        expect(uneven.length).toBeGreaterThan(ring.length / 4);
        // No flicker: a dot moves by a small step each frame, and only a ring's passage turns it.
        for (const [x, y] of [
            [desk.cx + 300, desk.cy],
            [desk.cx - 420, desk.cy + 60],
            [desk.cx + 135, desk.cy - 20],
            [desk.cx - 520, desk.cy - 90],
        ]) {
            for (let near = 0; near < 12; near++) {
                const trace = [];
                for (let seconds = 0; seconds < 2 * LIFE; seconds += FRAME) {
                    trace.push(glow(x + near * PITCH, y, seconds, desk));
                }
                const steps = trace.slice(1).map((value, k) => value - trace[k]);
                expect(Math.max(...steps.map(Math.abs))).toBeLessThan(0.15);
                const moves = steps.filter((step) => Math.abs(step) > 1e-3);
                const turns = moves.filter((step, k) => k > 0 && Math.sign(step) !== Math.sign(moves[k - 1]));
                expect(turns.length).toBeLessThanOrEqual(2 * 2 * RINGS + 1);
            }
        }
    });
    it("stays quiet behind the text and is clearest beside it", () => {
        const peak = (field, keep) => {
            let best = 0;
            for (let seconds = 0; seconds < 2 * LIFE; seconds += 0.1) {
                for (const dot of lit(field, seconds))
                    if (keep(dot))
                        best = Math.max(best, dot.glow);
            }
            return best;
        };
        expect(peak(desk, (dot) => dot.reach < 0.25)).toBeLessThan(0.55);
        expect(peak(desk, (dot) => dot.reach > 0.55 && dot.reach < 0.75)).toBeGreaterThan(0.9);
        // Nothing straight above or below the title: a ring shows as an arc on each side.
        let above = 0;
        for (let seconds = 0; seconds < 2 * LIFE; seconds += 0.1) {
            for (let y = 0; y <= desk.height; y += PITCH) {
                for (const x of [desk.cx - 40, desk.cx, desk.cx + 40]) {
                    if (Math.abs(y - desk.cy) > 120)
                        above = Math.max(above, glow(x, y, seconds, desk));
                }
            }
        }
        expect(above).toBe(0);
        expect(dotsOf(fieldOf(0, 0)).count).toBe(0);
        // A phone has no room beside the text: its waves leave from the button, softer, and the title stays clear.
        expect(peak(phone, () => true)).toBeLessThan(0.7);
        expect(peak(phone, () => true)).toBeGreaterThan(0.5);
        expect(peak(phone, (dot) => dot.y < 0.45 * phone.height)).toBe(0);
    });
});
