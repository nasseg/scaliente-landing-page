/**
 * A drop falls at a steady pace and orange rings widen on night-blue water. The hero clip is rendered on
 * the same water (motion library, `saas/goutte.glsl`): with the same centre, height and time, the rings
 * leave the clip and go on across the page. Change both together.
 * uPortee (site only): distance, in clip heights, at which the rings are gone.
 */
export const RIPPLE_FRAGMENT = `precision highp float;
uniform vec2 uCentre;
uniform float uPortee, uHauteur, uTemps, uBoucle, uGouttes, uForce;

vec3 rampe(float v) {
    vec3 c = mix(vec3(.039, .071, .149), vec3(.235, .040, .130), smoothstep(.02, .30, v));
    c = mix(c, vec3(.900, .150, .070), smoothstep(.22, .48, v));
    c = mix(c, vec3(1., .302, .0), smoothstep(.40, .64, v));
    return mix(c, vec3(1., .700, .420), smoothstep(.84, 1.25, v));
}

void main() {
    vec2 q = (gl_FragCoord.xy - uCentre) / uHauteur;
    float r = length(q), onde = 0., choc = 0.;
    for (int i = 0; i < 6; i++) {
        if (float(i) >= uGouttes) break;
        float age = mod(uTemps - float(i) * uBoucle / uGouttes, uBoucle);
        float x = r - .36 * age - .02;
        onde += exp(-pow((x + .19) / .17, 2.)) * exp(-age * .26) * smoothstep(0., .35, age) * cos(x * 46.);
        choc += exp(-age * 1.9);
    }
    float reflet = .74 + .26 * dot(q / max(r, .001), normalize(vec2(-.45, .9)));
    float crete = pow(max(onde, 0.), 1.5) * reflet;
    float v = .33 * exp(-r * r * 1.9) * (.82 + .34 * choc) + crete * 1.22 - .10 * max(-onde, 0.);
    v *= 1. - smoothstep(uPortee * .45, uPortee, r);
    gl_FragColor = vec4(rampe(v * uForce), 1.);
}
`;

export const RIPPLE_VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

/** Length of the hero clip and drops in it (`DUREE`, `GOUTTES` in its source, seq_usage.py). */
export const RIPPLE_LOOP = { seconds: 16.271, drops: 6 };
