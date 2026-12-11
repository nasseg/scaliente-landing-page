'use client';

// copie-voulue: le même fond que google-ads-automated (_home/hero-dots.tsx), dépôt et langage distincts.
import { useEffect, useRef } from 'react';
import { dotsOf, fieldOf, ringsAt, STILL, shine } from '@/lib/heroDotsField';

// Sixty images a second at most, whatever the screen's own rate; the slack absorbs a frame's jitter.
const FRAME = 1000 / 60;
const SLACK = 4;
// Brightness is drawn in this many flat steps: one opacity a step, never one a dot.
const STEPS = 6;
// Side of a dot, in CSS pixels.
const DOT = 1.5;
// Device pixels drawn for one CSS pixel, at most.
const SHARPEST = 2;

const ratioNow = () => Math.min(devicePixelRatio || 1, SHARPEST);

// Where the opening's button sits in the canvas: the waves of a phone leave from it.
function buttonIn(canvas) {
    const button = canvas.parentElement?.querySelector('[data-primary-action]');
    if (!button) return undefined;
    const { top, height } = button.getBoundingClientRect();
    return top + height / 2 - canvas.getBoundingClientRect().top;
}

// Sizes the canvas to its box, which clears it, and lays the dots out on whole device pixels.
function sheetOf(canvas) {
    const ratio = ratioNow();
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    const dots = dotsOf(fieldOf(canvas.clientWidth, canvas.clientHeight, buttonIn(canvas)));
    const size = Math.max(1, Math.round(ratio * DOT));
    const left = new Int16Array(dots.count);
    const top = new Int16Array(dots.count);
    for (let i = 0; i < dots.count; i++) {
        left[i] = Math.round(dots.x[i] * ratio - size / 2);
        top[i] = Math.round(dots.y[i] * ratio - size / 2);
    }
    const lit = new Uint32Array(dots.count);
    return { dots, left, top, lit, step: new Uint8Array(dots.count), ratio, size };
}

function draw(ctx, sheet, color, seconds) {
    const { dots, left, top, lit, step, size } = sheet;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const rings = ringsAt(seconds, dots.field);
    if (rings.length === 0) return;
    let count = 0;
    for (let i = 0; i < dots.count; i++) {
        const glow = shine(
            dots.reach[i],
            dots.grain[i],
            dots.clear[i],
            rings,
        );
        if (glow <= 0) continue;
        lit[count] = i;
        step[count++] = Math.ceil(glow * STEPS);
    }
    ctx.fillStyle = color;
    for (let level = 1; level <= STEPS; level++) {
        ctx.globalAlpha = level / STEPS;
        for (let k = 0; k < count; k++) {
            if (step[k] !== level) continue;
            const i = lit[k];
            ctx.fillRect(left[i], top[i], size, size);
        }
    }
}

// Runs the field on a canvas until the returned function is called. It draws only while the
// canvas is on screen in a visible tab, and a single still image where motion is unwanted.
function play(canvas, ctx, speed) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let sheet = sheetOf(canvas);
    const color = getComputedStyle(canvas).color;
    let onScreen = false;
    let frame = 0;
    let last = 0;
    let opened = 0;

    const tick = (now) => {
        frame = requestAnimationFrame(tick);
        if (now - last < FRAME - SLACK) return;
        last = now;
        opened ||= now;
        if (ratioNow() !== sheet.ratio) sheet = sheetOf(canvas);
        draw(ctx, sheet, color, ((now - opened) / 1000) * speed);
    };
    const settle = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        if (calm.matches) draw(ctx, sheet, color, STILL);
        else if (onScreen && !document.hidden) frame = requestAnimationFrame(tick);
    };
    // A resize clears the canvas after the frame's drawing is done, and a stopped field has no
    // frame on its way: the image it showed is drawn again at once.
    const redraw = () => {
        if (calm.matches) draw(ctx, sheet, color, STILL);
        else if (opened) draw(ctx, sheet, color, ((last - opened) / 1000) * speed);
    };

    const size = new ResizeObserver(() => {
        sheet = sheetOf(canvas);
        redraw();
    });
    size.observe(canvas);
    const sight = new IntersectionObserver(([entry]) => {
        onScreen = entry?.isIntersecting ?? false;
        settle();
    });
    sight.observe(canvas);
    calm.addEventListener('change', settle);
    document.addEventListener('visibilitychange', settle);
    settle();

    return () => {
        cancelAnimationFrame(frame);
        size.disconnect();
        sight.disconnect();
        calm.removeEventListener('change', settle);
        document.removeEventListener('visibilitychange', settle);
    };
}

/**
 * Backdrop of the dark openings: flat dots lit by rings that leave the title toward the sides, in the
 * colour of the text it inherits. It fills its parent, which is `relative isolate`, under its content.
 * Without script the canvas stays empty. `speed` runs its clock faster: the home, whose film moves
 * fast, plays it at twice the pace of the other openings.
 */
export default function DotRings({ speed = 1 }) {
    const ref = useRef(null);
    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx || typeof ResizeObserver === 'undefined') return undefined;
        return play(canvas, ctx, speed);
    }, [speed]);
    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full text-flame [mask-image:linear-gradient(transparent,#000_12%,#000_84%,transparent)]" />;
}
