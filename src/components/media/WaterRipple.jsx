'use client';

import { useEffect, useRef } from 'react';
import { canAutoplay } from '@/lib/clipPlayback';
import { RIPPLE_FRAGMENT, RIPPLE_LOOP, RIPPLE_VERTEX } from '@/lib/rippleShader';

const MAX_WIDTH = 1100; // soft rings: the canvas stays small and CSS stretches it
const STILL_AT = 2.1; // a moment with rings well open, for visitors who refuse motion

function createPainter(canvas) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, RIPPLE_VERTEX], [gl.FRAGMENT_SHADER, RIPPLE_FRAGMENT]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const [centre, height, time, loop, drops, force, reach] = ['uCentre', 'uHauteur', 'uTemps', 'uBoucle', 'uGouttes', 'uForce', 'uPortee']
        .map((name) => gl.getUniformLocation(program, name));
    gl.uniform1f(loop, RIPPLE_LOOP.seconds);
    gl.uniform1f(drops, RIPPLE_LOOP.drops);
    return (frame) => {
        if (canvas.width !== frame.width || canvas.height !== frame.height) {
            canvas.width = frame.width;
            canvas.height = frame.height;
            gl.viewport(0, 0, frame.width, frame.height);
        }
        gl.uniform2f(centre, frame.x, frame.y);
        gl.uniform1f(height, frame.reference);
        gl.uniform1f(force, frame.force);
        gl.uniform1f(reach, frame.reach);
        gl.uniform1f(time, frame.at);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
}

/**
 * The brand's orange as rings on water, behind a section (`data-ripple-stage`). The drop falls behind
 * the element marked `data-ripple-source`, or at `origin`, a fraction of the section. With `follow`,
 * the water keeps the time of the clip playing there. It draws only while on screen, and holds one
 * still frame under reduced motion or data saving.
 */
export default function WaterRipple({ follow = false, origin = [0.5, 0.5], reach = 1.9, force = 1, className = '' }) {
    const ref = useRef(null);
    const [originX, originY] = origin;

    useEffect(() => {
        const canvas = ref.current;
        const paint = canvas && createPainter(canvas);
        if (!paint) return undefined;
        const stage = canvas.closest('[data-ripple-stage]');
        const source = stage?.querySelector('[data-ripple-source]');
        const began = performance.now();
        let frame = 0;

        const draw = (still) => {
            const box = canvas.getBoundingClientRect();
            if (!box.width || !box.height) return;
            const scale = Math.min(1, MAX_WIDTH / box.width);
            const drop = source?.getBoundingClientRect();
            const x = drop ? drop.left + drop.width / 2 - box.left : box.width * originX;
            const y = drop ? drop.top + drop.height / 2 - box.top : box.height * originY;
            const video = follow ? source?.querySelector('video') : null;
            const followed = video && !video.paused && video.currentTime > 0;
            paint({
                width: Math.round(box.width * scale),
                height: Math.round(box.height * scale),
                x: x * scale,
                y: (box.height - y) * scale,
                reference: (drop ? drop.height : box.height) * scale,
                at: still ? STILL_AT : followed ? video.currentTime : ((performance.now() - began) / 1000) % RIPPLE_LOOP.seconds,
                reach,
                force,
            });
            canvas.dataset.ready = 'true';
        };
        if (!canAutoplay() || typeof IntersectionObserver === 'undefined') {
            draw(true);
            return undefined;
        }
        const tick = () => {
            draw(false);
            frame = requestAnimationFrame(tick);
        };
        const visibility = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting) tick();
        });
        visibility.observe(canvas);
        return () => {
            visibility.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [follow, originX, originY, reach, force]);

    return <canvas ref={ref} aria-hidden="true" className={`water pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`} />;
}
