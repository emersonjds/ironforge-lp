# IRON-138 visual direction

Scope: look and motion of the landing page. Copy stays in `docs/content.md` section 2 and the claim ledger; every pt-BR string below is a proposal that content.md overrides. Hard limits from IRON-138 apply to everything here: Lighthouse 100 mobile and desktop, WCAG 2.2 AA, no JS beyond one tiny vanilla script (this direction needs none), no WebGL, no third-party request, self-hosted fonts, motion on `transform` and `opacity` only, all of it inside `prefers-reduced-motion: no-preference`, CLS 0.

## 0. References

Awwwards pages give metadata (award, date, palette, tags), not design detail. Verdicts below judge the tagged techniques, not pixel-level reading; the owner should open each URL once.

| # | Site | Award | What stands out | Verdict |
|---|---|---|---|---|
| 1 | Fitonist, https://fitonist-app.webflow.io/ | SOTD 2024-08-25, #000000 + #C8ACF0 | Fitness app, only two colors: pure black and one lavender accent. Color blocking does the work, no photo noise. | Adaptable: same one-accent-on-dark rule, our accent is lime on Forest. |
| 2 | Essor Fitness, https://coachsportifecublens.com/ | Honorable Mention 2026-01-03, black/white, Framer | Performance studio, monochrome, video-led, transitions, "Wall of Fame" gallery. | Adaptable: the monochrome discipline and wall of proof copy; the video becomes screenshots. |
| 3 | La Huella Club, https://lahuella.club | Nominee 2025-10-07, GSAP + Next | Typography-led, microinteractions, club rates section, testimonials as designed blocks. | Adaptable: rates and testimonial layout; GSAP choreography is not (JS). |
| 4 | Splan, https://www.splanfitness.com.br/ | Nominee 2025-11-12, Framer | Big background images, parallax, flip scroll, product comparison, pt-BR market. | Adaptable: flip scroll becomes the sticky scene (section 4); parallax via `view()` translate. |
| 5 | Togethxr, https://togethxr.com | SOTD 2021-09-02, #2779a7 #D14836 #ECD06F | Athlete brand, saturated color blocks, uppercase type, blurry-text hover. | Adaptable: uppercase and block color; blur hover is a `filter`, not reproducible under our rule. |
| 6 | 21 TSI, https://21tsi.com (Codrops case study) | Awwwards, CSSDA WOTD, FWA | Swiss grid, strict monochrome, tight type system. | Grid and restraint reproducible; WebGL (OGL) and Locomotive smooth scroll not reproducible. |
| 7 | day one run, https://day1-run.webflow.io/ | Honorable Mention 2026-06-29, #0E0D0D + #FFFFFF | Near-black and white, loader reveal, SVG drawing, page transition. | Adaptable: reveal as words-reveal; SVG drawing and page transition not (stroke-dashoffset is not transform/opacity, and no router JS). |

Common thread of the winners: one accent, giant uppercase type, near-black or hard color blocks, almost no stock photography, proof as a designed object. We copy that.

## 1. Concept

**"Placar": the page is a scoreboard in a dark gym at night. Forest black, giant condensed uppercase numerals, one lime that appears only where the eye must click.**

Borrows from: Fitonist (one accent on dark), Togethxr (uppercase block color), Splan (flip scroll to a pinned scene).

## 2. Typography

- **Display: Anton** (SIL OFL 1.1), source https://github.com/google/fonts/tree/main/ofl/anton (download `Anton-Regular.ttf`, no Google request at runtime). Subset to pt-BR Latin and convert to woff2:
  `pyftsubset Anton-Regular.ttf --unicodes="U+0020-007E,U+00C0-00FF,U+2013,U+2014,U+2018-201D,U+2022,U+2026" --flavor=woff2 --layout-features='kern,liga' --output-file=anton-latin.woff2` (expect about 12 KB).
- **Body: Inter**, already local. Display only for h1, h2, numerals, button labels. Never for paragraphs.
- Load with `next/font/local` (`display: "swap"`, `adjustFontFallback` on) so the fallback is size-adjusted and CLS stays 0. Preload only the display woff2 and the Inter regular used above the fold.
- Scale (fluid, 375 to 1440):

```css
--text-hero: clamp(2.75rem, 1rem + 7vw, 6.5rem);       /* 44px -> 104px, line-height 1.1 (IRON-188: CTAs above the fold) */
--text-h2:   clamp(2.5rem, 1.4rem + 4.9vw, 6rem);     /* 40px -> 96px, line-height .95 */
--text-num:  clamp(3.5rem, 2rem + 7vw, 8rem);         /* stats, prices */
--text-h3:   clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem);
--text-lead: clamp(1.125rem, 1.05rem + .35vw, 1.375rem);
--text-body: 1rem;                                    /* 16px minimum */
```

- Treatment: display is `text-transform: uppercase; letter-spacing: .01em; line-height: .9`. Body is sentence case, `letter-spacing: 0`, max 62ch.
- Outline text, AA-safe: only on dark sections, only on large display words (over 24px), lime stroke on Forest black (14.6:1): `.outline { color: transparent; -webkit-text-stroke: 2px var(--lime); }`. Use for one word per headline ("alunos"). Real text in the DOM, so screen readers read it. Never for body, never on light sections. `paint-order: stroke fill` is not needed.

## 3. Color

Forest stays the brand. One accent: **Lime Forge #C6F432**. It is a fill and an outline, and only appears as text on dark.

```css
--ink:   #01160e;  /* brand-950, dark sections */
--forest:#1b4332;  /* brand-500, dark-mid sections, cards on ink */
--lime:  #c6f432;  /* accent, new */
--lime-hover: #d9ff5a;
--paper: #f3f9f5;  /* brand-25, light sections */
--mist:  #86af99;  /* brand-300, muted text on ink only */
```

Contrast (WCAG ratio, computed from relative luminance):

| Text on background | Use | Ratio | AA |
|---|---|---|---|
| white #fff on ink #01160e | body on dark | 18.7:1 | pass |
| white on forest #1b4332 | body on dark cards | 11.1:1 | pass |
| lime #c6f432 on ink | accent text, outline stroke, numerals | 14.6:1 | pass |
| lime on forest | accent numerals on cards | 8.7:1 | pass |
| mist #86af99 on ink | secondary text on dark | 7.7:1 | pass |
| mist on forest | do not use | 4.5:1 | borderline, banned |
| ink on lime | primary button label | 14.6:1 | pass |
| gray-900 #11150f on paper #f3f9f5 | body on light | 17:1 | pass |
| gray-700 #2b322d on paper | secondary on light | 12.3:1 | pass |
| forest on paper | headings, links on light | 10.3:1 | pass |
| lime on paper or white | never as text (about 1.3:1) | fail | banned |

Focus ring: 3px lime on dark sections (14.6:1 against ink), 3px forest on light (10.3:1 against paper); 2px offset. Both exceed 3:1 for non-text.

Section rhythm (dark carries emotion, light carries reading and proof):

| Section | Background |
|---|---|
| header | ink, transparent over hero |
| hero | ink |
| problem | paper |
| how it works (sticky scene) | forest |
| app preview | ink |
| differentiators | paper |
| comparison | ink |
| testimonials | paper |
| pricing | forest |
| FAQ | paper |
| final CTA | lime block (ink text), the only full-lime surface |
| footer | ink |

## 4. Layout and scroll choreography

Shared primitives (all from Virtia, ported to pure CSS, no client component): `.reveal` (`reveal-up`, translateY 40px to 0, `view()` entry 0 to 60%, linear), `.words-reveal .word` (`word-up`, translateY 110% rotate 6deg to 0, `view()`, stagger 4% per word), `.scroll-progress` (scaleX 0 to 1, `scroll(root)`), spotlight card. Virtia's `Reveal` and `WordsReveal` TSX are server-safe (no hooks); copy `words-reveal.tsx` as is, `reveal.tsx` only if it carries no `"use client"`. Check its header before copying.

Common: 12-column grid, 24px gutters at 375 (padding 20px), max width 1280px. Vertical rhythm `clamp(4rem, 3rem + 6vw, 9rem)` per section. Anchored sections get `scroll-margin-top: 72px`.

1. **Header.** 375: logo left, one lime button "Quero testar" (44px high), no hamburger (one link only). 1440: logo, three anchors (Como funciona, Planos, Perguntas), lime button right. Ink with `backdrop` none (no blur). `.scroll-progress` 3px lime bar under it. Sticky, `top: 0`.

2. **Hero (ink).** 375: stacked. Eyebrow "Para personal trainers", h1 at 52px in three lines, lead, primary CTA full width, secondary link, then the panel screenshot in a laptop frame cropped to the top (LCP image, `fetchpriority="high"`, no lazy) with a phone frame overlapping bottom right. 1440: h1 spans columns 1 to 7 at 160px (three uppercase lines, last word `.outline`); frames at columns 7 to 12, laptop tilted `rotateY(-12deg) rotateX(4deg)` with phone in front at `translateZ(60px)`. Motion: h1 uses `words-reveal` (entry 0 to 45%, linear, `view()`; hero is already in view at load, so run it as a 700ms `cubic-bezier(.2,.7,.1,1)` time animation instead, 60ms stagger), frames `reveal` plus a parallax (below). Background: radial lime glow at 8% opacity top right, a pseudo-element, static. Proposed h1: "Seus alunos treinam. Você escala." Content.md wins.

3. **Problem (paper).** 375: giant stat stack, one per screen width: "WhatsApp", "planilha", "PDF" as three uppercase 40px words crossed by a forest strike line (`scaleX` 0 to 1 on `view()`, 400ms equivalent range, transform-origin left). 1440: three columns, words at 96px, each strike staggers by 15% range. Background paper flat, no image. Motion: `reveal` on the lead paragraph.

4. **How it works (forest): the sticky scene.** Section height `300svh` at both sizes; inner `.scene-stage` is `position: sticky; top: 0; height: 100svh`. 375: phone frame centered in the upper 60% of the stage, the step text below, one at a time. 1440: left column step list (01, 02, 03 in lime numerals at 128px), right column phone. A named view timeline on the section drives three steps (Montar o treino, Atribuir à turma, O aluno registra em um toque): each step's text fades in and out, the phone swaps between three screenshots stacked with opacity crossfade, and a 2px lime rail grows `scaleY` along the stage. Details in section 7. Fallback without `animation-timeline`: stage is `position: static`, section height auto, the three steps and screenshots show stacked in order.

5. **App preview (ink).** The IRON-138 scroll-snap strip. 375: strip of phone frames, each 72vw wide, `scroll-snap-type: x mandatory`, peek 14vw of the next. 1440: five phones across, the center one scaled 1.08, none cropped. Motion: each phone `reveal`, plus a vertical parallax offset alternating between `-24px` and `24px` via `view()` translateY. Caption "Dados de exemplo". Marquee band directly under the strip (see below).

   **Marquee band (full width, forest on ink, rotated -2deg).** Items: "Treino montado em minutos", "Registro em um toque", "Turmas inteiras de uma vez", "Progresso de verdade", each separated by a lime star glyph drawn by CSS (a rotated square, `aria-hidden`). Display type at `--text-h3` uppercase. Duplicate the item list once inside `aria-hidden="true"` for the loop; the real list is read once. Speed: 30s per loop at 1440, 22s at 375, `linear infinite`, `translateX(0)` to `translateX(-50%)`. Under `prefers-reduced-motion: reduce` there is no animation: the band is a static wrapped row (the duplicate is `display: none`). No pause-on-hover JS; add `:hover { animation-play-state: paused }` for pointer users (WCAG 2.2.2).

6. **Differentiators (paper).** 375: single column of four spotlight cards. 1440: bento grid, cards spanning 2x1, 1x1, 1x1, 2x1. Each card: forest on paper heading at `--text-h3`, one 80px lime-on-forest numeral or glyph, one sentence. Spotlight: a pseudo-element with a 320px radial gradient (lime at 18% opacity) that translates horizontally from `-40%` to `140%` as the card crosses the viewport (`view()`, range `cover`, linear). CSS only. Hover raises the card `translateY(-4px)` over 200ms ease-out. Cards `reveal` with `--reveal-delay` 0, .08, .16, .24.

7. **Comparison (ink).** Content.md forbids naming competitors, so compare the old way against IronForge: "Planilha e WhatsApp" versus "IronForge". Two stacked panels at 375 (old way first, muted in mist, struck-through numerals; IronForge second, lime numerals), side by side at 1440 with the IronForge panel `forest`, 4px lime top border. Rows of 3 to 5 facts, each with text "Sim" or "Não" (never color alone). Motion: rows `reveal` staggered, the IronForge panel scales from `.96` to `1` over the range.

8. **Testimonials (paper).** 375: horizontal scroll-snap strip of cards (84vw each). 1440: three cards in a row, the middle one offset down 32px. Each card: initials avatar (forest circle, white Anton initials), quote at `--text-h3` in Inter 600, role, city, student count, and one lime-on-forest stat chip. Motion: `reveal`, no carousel JS. Page keeps `noindex` while personas are live.

9. **Pricing (forest).** 375: four stacked cards, recommended first on screen via order unchanged but visually largest. 1440: four columns. Prices from the business decision: Até 15 alunos R$ 12,90/mês, Até 40 alunos R$ 19,90/mês, Até 100 alunos R$ 39,90/mês, Até 250 alunos R$ 69,90/mês; annual R$ 129, R$ 199, R$ 399, R$ 699. Numerals at `--text-num` in lime. Header line: "Todos os recursos em qualquer plano." Trial line: "30 dias grátis, sem cartão" only if the owner confirms the business decision. Motion: cards `reveal` staggered, numerals `words-reveal`. See section 5 for the highlighted tier.

10. **FAQ (paper).** Native `<details name="faq">`. Summary at `--text-h3`, 56px min-height, a plus drawn by two CSS bars, the vertical bar rotates 90deg on open (transform, 200ms ease-out). Content opens with no height animation (height is not allowed). 375 and 1440 same single column, max 760px, centered.

11. **Final CTA (lime block, `#acesso-antecipado`).** The only full-lime surface. 375: h2 at 56px ink uppercase, sub, a button inverted (ink fill, lime text 14.6:1). 1440: h2 at 120px across the width, `words-reveal`, button right-aligned under it. A giant "IRON" outline word in `#01160e` at 6% opacity behind, cropped by overflow hidden (decorative, `aria-hidden`), with a slow `view()` translateX parallax of 8%. Lead form from IRON-139 drops in here.

12. **Footer (ink).** 375: stacked, 44px link targets. 1440: three columns. The wordmark at `--text-hero`, `.outline` lime stroke, cropped at the bottom edge. No motion.

## 5. CTA design

- **Primary button** "Quero testar com meus alunos": 56px high at 375 and 1440 (min 44), padding `0 28px`, radius 14px (not a pill: it reads as a sports-label block), fill lime `#c6f432`, ink label in Anton 20px uppercase `letter-spacing: .03em`. On mobile it is full width. A 2px ink inner highlight is not needed; keep one flat color.
- **Hover** (only under `hover: hover`): fill `#d9ff5a`, `transform: translateY(-2px)`, a hard offset shadow `0 4px 0 #01160e` appearing by opacity on a pseudo-element, arrow glyph translates 6px right. 160ms `cubic-bezier(.2,.7,.1,1)`. **Active:** `translateY(1px) scale(.98)`, 80ms. **Focus-visible:** 3px lime ring on dark, forest on light, 3px offset, no animation. **Disabled** not used.
- **Micro-interaction on transform:** every 8s the arrow nudges 4px (a 600ms keyframe, `animation-iteration-count: infinite` with 90% idle), only inside no-preference, paused on hover.
- **Secondary** "Ver como funciona": text link with a 2px underline drawn by a `scaleX` pseudo-element, 44px target.
- **Sticky mobile bar** (under 768px, `position: sticky; bottom: 0` at the end of `<main>`, per IRON-138): ink bar, 12px padding plus `env(safe-area-inset-bottom)`, one lime button at 52px with the label "Quero testar com meus alunos", plus the line "30 dias grátis" only if confirmed. A 1px forest top border. Reserve its height at the end of the footer so it never covers content or focus (`scroll-padding-bottom: 88px` on html). No slide-in animation (position sticky is already in flow, CLS 0).
- **Pricing cards:** equal height, forest on forest-950 border. The recommended tier "Até 40 alunos" gets: lime 3px border, a tag "Mais escolhido" in text (ink on lime, 14.6:1), `transform: scale(1.04)` at 1440 (no scale at 375, it gets the lime border and the tag only), a lime-filled button; the other tiers get an outline button (lime stroke, white label, 11.1:1 on forest). Annual price shown as "ou R$ 199 por ano" under the monthly numeral.

## 6. Device mockups

- **Frames in CSS only:** laptop = a 1440x900 screenshot inside a rounded rect (radius 14px, 8px ink bezel, a 14px bottom bezel plus a 2px lighter lip drawn with a pseudo-element); phone = 390x844 inside radius 44px, 10px ink bezel, a 96x26px dynamic-island pill. No device images or SVG art.
- **Images:** `<picture>` AVIF and WebP from `public/screens/`, width and height attributes set, `sizes` tuned (laptop `min(100vw, 720px)`, phone `min(60vw, 280px)`), hero only is eager.
- **Tilt:** static `transform: perspective(1400px) rotateY(-12deg) rotateX(4deg)` on the laptop at 1440; `rotateY(-6deg)` at 375. Not mouse-driven (no JS). On `view()`, the tilt eases to `rotateY(0)` as the frame reaches center: keyframes `from { transform: ... rotateY(-12deg) } to { ... rotateY(0) }`, range `entry 0% cover 50%`.
- **Parallax:** the phone moves `translateY(48px)` to `translateY(-48px)` over `cover 0% 100%`; the laptop moves a third of that. Use `transform` only; give the moving frame `will-change: transform` only while it is on screen is not needed with timeline animations, so omit `will-change`.
- **Soft depth** without filter: a pre-baked 24px blur is not allowed, so use a static `box-shadow` (shadows are painted once, not animated).
- **Captions:** "Dados de exemplo" under each frame, 14px mist on ink (7.7:1).

## 7. Implementation notes

Technique snippets (put in `globals.css`, inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`):

```css
@media (prefers-reduced-motion: no-preference) {
  /* sticky scene */
  .scene { height: 300svh; view-timeline: --scene block; }
  .scene-stage { position: sticky; top: 0; height: 100svh; display: grid; align-items: center; }
  @supports (animation-timeline: view()) {
    .scene-step { opacity: 0; animation: step-in linear both; animation-timeline: --scene; }
    .scene-step:nth-child(1) { animation-range: contain 0% contain 28%; }
    .scene-step:nth-child(2) { animation-range: contain 33% contain 61%; }
    .scene-step:nth-child(3) { animation-range: contain 66% contain 94%; }
    .scene-rail { transform-origin: top; animation: grow-y linear both; animation-timeline: --scene; animation-range: contain 0% contain 100%; }
  }
  @keyframes step-in { 0%,100% { opacity: 0 } 15%,85% { opacity: 1 } }
  @keyframes grow-y  { from { transform: scaleY(0) } }

  /* marquee */
  .marquee { overflow: hidden; }
  .marquee-track { display: flex; width: max-content; animation: marquee 30s linear infinite; }
  .marquee:hover .marquee-track { animation-play-state: paused; }
  @keyframes marquee { to { transform: translateX(-50%) } }

  /* spotlight sweep */
  @supports (animation-timeline: view()) {
    .spot::after { animation: sweep linear both; animation-timeline: view(); animation-range: cover 0% cover 100%; }
  }
  @keyframes sweep { from { transform: translateX(-40%) } to { transform: translateX(140%) } }

  /* hero parallax */
  @supports (animation-timeline: view()) {
    .frame-phone { animation: lift linear both; animation-timeline: view(); animation-range: cover 0% cover 100%; }
  }
  @keyframes lift { from { transform: translateY(48px) } to { transform: translateY(-48px) } }
}
```

Rules that keep the score at 100:

- Content is visible by default. Every animated element starts at its natural state; only `from` keyframes set the offset, and they live inside `@supports` and no-preference (Virtia pattern). If the media query or the support fails, the page is complete and static. Do not use `opacity: 0` in base CSS except `.scene-step`, which is also inside the `@supports` block.
- Animate `transform` and `opacity` only. No `filter`, `backdrop-filter`, `box-shadow`, `background-position`, `clip-path`, `width`, `height`, or `stroke-dashoffset` animation. Glows are pseudo-elements moved by `transform`.
- Do not use `position: fixed` for overlays; the sticky stage is the only pinned layer. Never nest a `view()` animation inside a transformed ancestor that changes layout.
- One display font file, one Inter file (variable, subset Latin), both preloaded; `font-display: swap` with `adjustFontFallback`. No icon font; icons are CSS shapes or inline SVG under 1 KB each.
- All images have width and height, `<picture>` AVIF with WebP fallback, only the hero eager. Phone frames reserve aspect ratio (`aspect-ratio: 390 / 844`).
- No `will-change` blanket rules, no large `box-shadow` stacks, no more than about 12 concurrent view timelines on screen (keep the marquee, scene and parallax; cut spotlight sweep on 375 if the Lighthouse trace shows long main-thread tasks).
- Contrast and focus: lime never carries text on a light background. `a:focus-visible` uses the section's ring color via `--ring`, set per `data-theme` on each section (`dark` or `light`).
- Reduced motion: marquee static and wrapped, scene stage `position: static` with stacked steps, tilt static, parallax none, hover transforms kept (they are user-triggered) but without the idle arrow nudge.
- Marquee duplicate content is `aria-hidden="true"`; decorative giant words have `aria-hidden` and no pointer events.
- Lighthouse watch: SEO and best practices are unaffected, but the trace must show no layout shift from fonts, TBT near 0 (no JS), and LCP is the hero AVIF (preloaded via `<picture>` priority) or the h1 at most 1.2s.

## 8. What is cut

- Cursor-following spotlight (needs the one vanilla script; the scroll-driven sweep gives 80% of it for free).
- Smooth-scroll libraries, WebGL, video, custom cursor, page transitions, loader screens.
- Blur hover text and SVG line drawing (not transform/opacity).
- A competitor-named comparison table (content.md forbids it).
- Stock photos and any face; avatars are initials.
