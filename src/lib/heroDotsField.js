// The field of dots behind the hero,s: a regular grid, and rings that are born at its
// centre, widen toward the sides and go out before the edges. A dot shines while a ring crosses
// it. Nothing here touches the page: DotRings.jsx draws what these functions say.

/** CSS pixels between two dots. */
export const PITCH = 5;
/** Seconds a ring lives. */
export const LIFE = 15;
/** Rings out at once: the youngest is still faint under the text, two show beside it. */
export const RINGS = 3;

const BIRTH = LIFE / RINGS;
// The field opens with its first ring about to leave the title, not with seconds of nothing, and
// takes OPEN seconds to come up.
const HEAD = LIFE * 0.36;
const OPEN = 1.2;
/** The still image shown where nothing may move: a ring leaving the text, one near the sides. */
export const STILL = LIFE * 0.84 - HEAD;
// Reach runs from 0 at the centre to 1 at the field's nearest edge; no ring gets past EDGE.
const EDGE = 0.94;
// The centre sits behind the title, a little above the middle of the field.
const ORIGIN = 0.46;
// A ring is at least this much wider than tall.
const ASPECT = 1.6;
// A ring's half widths, in reach, ahead of its crest and behind it; both grow as it goes.
const FRONT = [0.05, 0.08];
const WAKE = [0.05, 0.1];
// The fewest dots across a band, ahead of the crest and behind it, for it to read as a ring: a
// narrow field's rings are thickened to it.
const THIN = [3.5, 4.5];
// A ring's strength over its life: it shows early but stays at UNDER while behind the text, is
// whole once beside it, and fades from FALL on.
const UNDER = 0.25;
const BORN = 0.1;
const RISE = [0.28, 0.52];
const FALL = 0.84;
// A ring shows as two arcs, one on each side of the text, and nothing above or below it. BESIDE
// is where an arc starts and where it is whole, as the squared cosine of the angle from the
// horizontal.
const BESIDE = [0.25, 0.8];
// A field too narrow to leave room beside the text lies under it everywhere: its rings keep the
// share NARROW of their brightness. ROOM is the width where that starts to lift and where it is
// over.
const NARROW = 0.65;
const ROOM = [480, 1024];
// How much of a ring's profile the grain can hold back, and how softly a dot comes on.
const HOLD = 0.7;
const SOFT = 0.5;
// Dots of the coarsest grain stay this much dimmer than the finest.
const DIM = 0.25;
// Dots across which the grain's patches run.
const PATCH = 7;

const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

export function fieldOf(width, height) {
    const cx = width / 2;
    const cy = height * ORIGIN;
    const ry = Math.min(cx / ASPECT, cy, height - cy);
    const [narrow, wide] = ROOM;
    const room = NARROW + (1 - NARROW) * smooth((width - narrow) / (wide - narrow));
    return { width, height, cx, cy, rx: cx, ry, room };
}

export function reachOf(x, y, field) {
    return Math.hypot((x - field.cx) / field.rx, (y - field.cy) / field.ry);
}

/** How clear a dot may get, 0 to 1: nothing above and below the centre, the most beside it. */
export function clearOf(x, y, field) {
    const dx = ((x - field.cx) / field.rx) ** 2;
    const dy = ((y - field.cy) / field.ry) ** 2;
    if (dx + dy === 0) return 0;
    const [from, to] = BESIDE;
    return smooth((dx / (dx + dy) - from) / (to - from));
}

function hash(col, row) {
    let h = Math.imul(col, 0x9e3779b1) ^ Math.imul(row, 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
    h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
    return ((h ^ (h >>> 15)) >>> 0) / 2 ** 32;
}

/** A dot's grain, 0 to 1, from its place in the grid alone: half its own, half its patch's. */
export function grainOf(col, row) {
    const u = col / PATCH;
    const v = row / PATCH;
    const c = Math.floor(u);
    const r = Math.floor(v);
    const fu = smooth(u - c);
    const fv = smooth(v - r);
    const top = hash(c, r) + (hash(c + 1, r) - hash(c, r)) * fu;
    const bottom = hash(c, r + 1) + (hash(c + 1, r + 1) - hash(c, r + 1)) * fu;
    return 0.5 * hash(col + 7919, row - 104729) + 0.5 * (top + (bottom - top) * fv);
}

/** The rings out that many seconds after the field opened, the youngest first. */
export function ringsAt(seconds, field) {
    const rings = [];
    const least = (PITCH * THIN[0]) / field.rx;
    const front = [Math.max(FRONT[0], least), Math.max(FRONT[1], least)];
    const wake = (PITCH * THIN[1]) / field.rx;
    const open = smooth(seconds / OPEN);
    const clock = seconds + HEAD;
    const youngest = Math.floor(clock / BIRTH);
    for (let n = youngest; n >= 0 && n > youngest - RINGS; n--) {
        const life = (clock - n * BIRTH) / LIFE;
        const rise =
            UNDER * smooth(life / BORN) + (1 - UNDER) * smooth((life - RISE[0]) / (RISE[1] - RISE[0]));
        const strength = open * rise * (1 - smooth((life - FALL) / (1 - FALL)));
        if (strength <= 0) continue;
        rings.push({
            radius: (EDGE - front[1]) * life,
            front: front[0] + (front[1] - front[0]) * life,
            wake: Math.max(wake, WAKE[0] + (WAKE[1] - WAKE[0]) * life),
            strength,
            share: field.room,
        });
    }
    return rings;
}

/** How bright a dot is, 0 to 1, from its reach, its grain, how clear it may get and the rings. */
export function shine(reach, grain, clear, rings) {
    let glow = 0;
    for (let k = 0; k < rings.length; k++) {
        const ring = rings[k];
        const off = reach - ring.radius;
        const u = off / (off > 0 ? ring.front : ring.wake);
        if (u >= 1 || u <= -1) continue;
        const body = Math.sqrt(ring.strength * clear);
        // A faint ring is thin as well as dim: the grain holds back more and more of its dots.
        const lit = smooth(((1 - u * u) ** 2 * body - grain * HOLD) / SOFT);
        glow = Math.max(glow, ring.share * lit * body * (1 - DIM * grain));
    }
    return glow;
}

/** The brightness of the dot nearest (x, y), in CSS pixels from the field's corner. */
export function glow(x, y, seconds, field) {
    const col = Math.round((x - field.cx) / PITCH);
    const row = Math.round((y - field.cy) / PITCH);
    const px = field.cx + col * PITCH;
    const py = field.cy + row * PITCH;
    return shine(
        reachOf(px, py, field),
        grainOf(col, row),
        clearOf(px, py, field),
        ringsAt(seconds, field),
    );
}

/** Every dot a ring can light, laid out from the centre so both sides mirror each other. */
export function dotsOf(field) {
    const cols = Math.floor(field.cx / PITCH);
    const up = Math.floor(field.cy / PITCH);
    const down = Math.floor((field.height - field.cy) / PITCH);
    const room = (2 * cols + 1) * (up + down + 1);
    const x = new Float32Array(room);
    const y = new Float32Array(room);
    const reach = new Float32Array(room);
    const grain = new Float32Array(room);
    const clear = new Float32Array(room);
    let count = 0;
    for (let row = -up; row <= down; row++) {
        for (let col = -cols; col <= cols; col++) {
            const px = field.cx + col * PITCH;
            const py = field.cy + row * PITCH;
            const far = reachOf(px, py, field);
            const open = clearOf(px, py, field);
            // Written so that a field with no size yet, whose reaches are not numbers, lays out nothing.
            if (!(far < EDGE && open > 0)) continue;
            x[count] = px;
            y[count] = py;
            reach[count] = far;
            grain[count] = grainOf(col, row);
            clear[count] = open;
            count++;
        }
    }
    return { field, count, x, y, reach, grain, clear };
}
