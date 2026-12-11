/**
 * Playback of the silent clips: a clip starts as it enters the screen and stops once it has left it.
 * None plays while the tab is hidden or the full film is open.
 */

export const START_RATIO = 0.25;

const players = new Map();
let suspended = false;
let listening = false;

/** Motion the visitor has not asked for: refused under reduced motion and data saver. */
export function canAutoplay() {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const saveData = window.navigator?.connection?.saveData === true;
    return !reduced && !saveData;
}

function refresh() {
    const blocked = suspended || (typeof document !== 'undefined' && document.hidden);
    for (const player of players.values()) {
        // Once started, a clip keeps playing until its last pixel is gone: no stutter at the edges.
        player.active = player.eligible && (player.ratio >= START_RATIO || (player.active && player.ratio > 0));
        if (player.active && !blocked) player.play();
        else player.pause();
    }
}

function listen() {
    if (listening || typeof document === 'undefined') return;
    listening = true;
    document.addEventListener('visibilitychange', refresh);
}

/** @param {{ play: () => void, pause: () => void }} handlers */
export function registerClip(id, handlers) {
    listen();
    players.set(id, { ...handlers, ratio: 0, eligible: false, active: false });
    return () => {
        players.delete(id);
    };
}

/** `eligible` is false while the visitor has paused the clip or it has not been started. */
export function reportClip(id, { ratio, eligible }) {
    const player = players.get(id);
    if (!player) return;
    if (ratio !== undefined) player.ratio = ratio;
    if (eligible !== undefined) player.eligible = eligible;
    refresh();
}

/** A clip the visitor starts by hand plays even when less of it shows than an automatic start needs. */
export function startClip(id) {
    const player = players.get(id);
    if (!player) return;
    player.active = true;
    refresh();
}

/** The full film has sound: every silent clip stops while it is open. */
export function suspendClips(value) {
    suspended = value;
    refresh();
}

export function resetClipPlayback() {
    players.clear();
    suspended = false;
}
