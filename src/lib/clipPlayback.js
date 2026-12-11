/**
 * Playback arbitration for the silent clips: one clip plays at a time, the most visible one,
 * and none while the tab is hidden or the full film is open.
 */

const MIN_VISIBLE_RATIO = 0.5;

const players = new Map();
let suspended = false;
let claimedId = null;
let listening = false;

/** Motion the visitor has not asked for: refused under reduced motion and data saver. */
export function canAutoplay() {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const saveData = window.navigator?.connection?.saveData === true;
    return !reduced && !saveData;
}

function elect() {
    const hidden = typeof document !== 'undefined' && document.hidden;
    let winner = null;
    if (!suspended && !hidden) {
        const claimed = claimedId ? players.get(claimedId) : null;
        if (claimed && claimed.ratio > 0 && claimed.eligible) {
            winner = claimedId;
        } else {
            let best = MIN_VISIBLE_RATIO;
            for (const [id, player] of players) {
                if (player.eligible && player.ratio >= best) {
                    best = player.ratio;
                    winner = id;
                }
            }
        }
    }
    for (const [id, player] of players) {
        if (id === winner) player.play();
        else player.pause();
    }
}

function listen() {
    if (listening || typeof document === 'undefined') return;
    listening = true;
    document.addEventListener('visibilitychange', elect);
}

/** @param {{ play: () => void, pause: () => void }} handlers */
export function registerClip(id, handlers) {
    listen();
    players.set(id, { ...handlers, ratio: 0, eligible: false });
    return () => {
        players.delete(id);
        if (claimedId === id) claimedId = null;
    };
}

/** `eligible` is false while the visitor has paused the clip or it has not been started. */
export function reportClip(id, { ratio, eligible }) {
    const player = players.get(id);
    if (!player) return;
    if (ratio !== undefined) player.ratio = ratio;
    if (eligible !== undefined) player.eligible = eligible;
    if (claimedId === id && (player.ratio === 0 || !player.eligible)) claimedId = null;
    elect();
}

/** A clip the visitor started by hand wins over the more visible one until it leaves the screen. */
export function claimClip(id) {
    claimedId = id;
    elect();
}

/** The full film has sound: every silent clip stops while it is open. */
export function suspendClips(value) {
    suspended = value;
    elect();
}

export function resetClipPlayback() {
    players.clear();
    suspended = false;
    claimedId = null;
}
