---
name: landing-theming
description: Section theming rules for the Scaliente landing page. Use before adding, removing or reordering a homepage section, editing any component in src/components/, touching globals.css, or when the light/dark alternation looks wrong, the header takes the wrong tone, or colours are hardcoded instead of using the tone tokens.
---

# Section theming — Scaliente landing page

## Home page: bands

`src/app/[lang]/page.js` alternates navy and paper. Each band is
`<div data-header-theme="dark|light" className="band">`: the attribute sets the
ground and the text colours, and tells the header which tone to take.
A section inside a band writes `text-tone`, `text-soft`, `text-faint`,
`text-mark`, `border-rule`, `bg-card`, never `text-white` or `border-white/…`:
it then reads on both grounds and can change place. Tokens: `globals.css`.

Where the ground changes, the next region rises over the last one as a sheet
with rounded top corners: a `globals.css` rule on
`[data-header-theme] + [data-header-theme]` of the other tone, on every page.
The region before a sheet keeps `var(--sheet-radius)` of padding at its foot
(`.band` does it, `PageHero` and `ContentPageLayout` too); Lightning CSS drops a
`:has(+ …)` rule, so this padding is written, not derived.

Testimonials, Pricing and FAQ are written for paper only (`text-ink-soft`,
`border-line`, `bg-white`): keep them in a light band.

The dots (`DotRings.jsx`, `lib/heroDotsField.js`) belong to the openings and to
the closing call. Speed is `LIFE`, size is `DOT`, strength is `HOLD` and `UNDER`;
on a phone flat waves leave from the opening's `data-primary-action` button.

Every opening is lit from above (`.hero-light`; straight on a phone, nothing round behind the title).
The home opening has no dots: planes of light fall from above (`PageHero depth`, `.hero-planes`,
two layers drifting against each other over 24 and 38 s; `--plane` is the one dial). `FilmStage`
sets the clip in a lit frame. Tried and refused on 2026-12-11: the rings (even at twice the pace), a
halo drawn from the film, a still grey field, a wave of dots on each page change of the film, a still
orange band of dots. Never add an effect around the film.

## Affiliate page: `.alternating-sections`

## Insert sections in PAIRS

**Inserting a section shifts the parity of every section below it** — each one
flips light↔dark, and its `frosted` prop becomes wrong.

**Adding an even number of sections preserves every downstream parity.** This is
why `operations` and `teamwork` were introduced together at positions 3-4:
everything below simply shifted by two and kept its theme.

If you must add an odd number, you have to flip the `frosted` prop on every
section below the insertion point, and re-check them all visually. Prefer pairs.

## The 10 CSS variables

`.alternating-sections` sets these per position, in `globals.css`:

```
--section-bg, --text-primary, --text-secondary, --text-muted,
--card-bg, --card-bg-alt, --card-border, --card-border-hover,
--card-hover, --divider
```

Use them instead of hardcoded colours:

| Hardcoded (dark) | Hardcoded (light) | Use |
|---|---|---|
| `text-white` | `text-zinc-900` | `text-[var(--text-primary)]` |
| `text-zinc-300/400` | `text-zinc-500` | `text-[var(--text-secondary)]` |
| `text-zinc-500` | `text-zinc-600/700` | `text-[var(--text-muted)]` |
| `bg-white/[0.02-0.05]` | `bg-white` | `bg-[var(--card-bg)]` |
| `border-white/[0.05-0.10]` | `border-zinc-100/200` | `border-[var(--card-border)]` |
| `hover:border-white/[0.1]` | `hover:border-zinc-200` | `hover:border-[var(--card-border-hover)]` |
| n/a | `bg-zinc-100/50` | `bg-[var(--card-bg-alt)]` |
| `border-white/10` | `border-zinc-200` | `border-[var(--divider)]` |

## The `<Section>` wrapper (`ui/Section.jsx`)

| Prop | Effect |
|---|---|
| (default) | `<section>` with `bg-[var(--section-bg)]` |
| `frosted` | frosted glass card: frame edges + box-shadow + backdrop-blur |

There is **no `theme=` prop** and there must never be one — the CSS decides.
For a one-off override use `data-theme="dark|light"`.

## Never

- Use corner-fill squares on frosted sections — they leave rectangular artefacts.
- Hardcode `text-white` or `text-zinc-900` in a section component.
- Make InlineCTA a separate child of `.alternating-sections` — it shifts the
  odd/even counter and inverts every section below it.
- Add a manual `theme=` prop to `<Section>`.

## Do not migrate to variables

These have deliberately fixed colours: mockups (browser chrome, spreadsheet,
dashboard), brand accents (orange highlights, badges, CTA buttons), dark result
cards (`bg-zinc-900` + glow), the per-feature `colorMap` icon backgrounds,
inverted buttons (active toggle, dark CTA), and the Enterprise block in Pricing.

## Stack notes

Tailwind **v4**: there is no `tailwind.config.js`. Configuration is CSS-first
via `@import "tailwindcss"` and `@theme` in `src/app/globals.css`. Do not create
a config file; add tokens to `globals.css`.
