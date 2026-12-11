// Where the hero clip turns to another page of the app, in seconds. Measured on the rendered files
// (peaks of the difference between frames): the same in every language and in both formats. 0 is
// the restart of the loop.
export const HERO_BEATS = [0, 2.5, 6.2, 8.67, 11.37, 14.2];

/** Whether the clip went through a beat between two readings of its time. A restart counts. */
export function beatBetween(before, now, beats = HERO_BEATS) {
    if (!(before >= 0) || !(now >= 0)) return false;
    if (now < before) return true;
    return beats.some((beat) => beat > before && beat <= now);
}
