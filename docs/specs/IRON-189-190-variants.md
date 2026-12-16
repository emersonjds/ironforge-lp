# IRON-188, 189, 190: three complete page designs for the owner to choose

> Superseded in palette and design by `IRON-201-distinct-versions.md` (2026-12-15). Its shared rules (copy, ids, lead form, quality bar, header pill) still hold.

Owner, 2026-12-15: "if they are versions A, B and C, each version must have its own unique design so the PO decides which page is best." Each design is a whole page. Only one of them survives.

## Rules shared by all three

- **Same content.** Every version keeps the same section order and copy as A: hero, marquee or proof strip, problem, how it works, app, differentiators, comparison, testimonials, pricing, FAQ, final CTA, footer.
  - Claims follow the ledger in `docs/content.md` section 1 only.
  - Personas come from `src/content/testimonials.ts`, FAQ from `src/content/faq.ts`, prices from `src/sections/pricing.tsx`.
  - Copy is duplicated into each variant's components on purpose. After the owner picks one, the two losing variant folders and their routes are deleted.
- **Same machinery.** Reuse these as they are:
  - `LeadForm` and `public/lead-form.js`;
  - the mockups in `src/components/mockups/` (each variant may restyle the frame, not the screen content);
  - the JSON-LD;
  - `SectionWrapper` ids (`#como-funciona`, `#acesso-antecipado` and so on), so anchors and tests keep working.
- **Final CTA per version:**
  - A keeps the single-step form;
  - B keeps the two-step form;
  - C keeps the offer-led form.
- **Quality bar:**
  - zero client JS beyond `lead-form.js`;
  - Lighthouse 100 on mobile and desktop;
  - axe 0, CLS 0, AA contrast;
  - 44 px targets, inputs at 16 px or more;
  - `e2e/mobile-layout.spec.ts` passes from 320 to 1440 px;
  - motion uses transform and opacity only, inside `@supports (animation-timeline: view())` where it is scroll-driven, and is off under `prefers-reduced-motion`.
- **First paint:** the app phone is visible in the first viewport at 1440x900 and at 390x844. On mobile, the phone sits right under the headline and CTA, cropped at the fold if needed, but visible (owner: "o app já tem que aparecer de prima").
- **Header pill (enxovaly.com reference):**
  - at the top of the page the header spans the full width;
  - after about 80 px of scroll it morphs into a centered floating pill (max width about 900 px, radius 999 px, translucent background with `backdrop-filter`, hairline border, soft shadow);
  - CSS only, through `animation-timeline: scroll()` with `animation-range: 0 120px`;
  - without support, it falls back to the pill state from the start.
- **Fonts:** each version's display font is self-hosted, subset to Latin, and an OFL font, with the license file next to it in `assets/fonts/`. No font CDN.

## A: "Placar" (IRON-188, at `/`)

The current design, plus:

- **Hero:** an HTML/CSS phone holding `TodayWorkoutMockup`, set in perspective (`rotateY(-14deg) rotateX(6deg)`).
  - Shadow: three layered drop shadows plus a lime radial halo.
  - Three floating chips with a staggered 6 s bob: "Treino parcial conta", "Ficha para a turma toda", "30 dias grátis".
  - On desktop the phone sits beside the headline. On mobile it sits under the CTA.
  - The tilt straightens as the hero scrolls out (`view()`).
- **Header:** the pill described above, dark glass (ink at 70% with blur).

## B: "Estúdio" (IRON-189, at `/versao-b/`)

A light, calm, premium page. Reference: enxovaly.com.

- **Palette:** paper `#f6f8f5`, card white, ink `#01160e`, Forest `#1b4332` for headings and buttons, mint `#74c69d` and `#d8f3dc` for soft fills. No lime.
- **Type:**
  - Display: Fraunces (OFL), in an italic accent for one phrase per heading, the way "sem exageros." works on enxovaly.com. Example: "Menos planilha. *Mais aluno treinando.*"
  - Body: Inter (already self-hosted).
- **Hero:**
  - Left: the headline, the lead, the primary CTA as a pill button in Forest, and the secondary CTA as a text link.
  - Proof line: "30 dias grátis · sem cartão · aluno não paga".
  - Right: a floating upright phone with the today-workout mockup, white chips with a small icon around it, and a soft mint radial glow behind.
  - Mobile: the phone goes under the CTA.
- **Sections:**
  - Generous white space and rounded 24 px cards with soft shadows.
  - Problem as "persona cards": three white cards, each with a label (PRIMEIRA FICHA / TURMA GRANDE / ROTINA CORRIDA style), a quote in serif, and a muted answer line with a "↳" arrow, after enxovaly's "Para quem é" grid.
  - How it works as three numbered cards in a row (stacked on mobile), each with a mockup.
  - Comparison as a clean light table.
  - Pricing as light cards, with the recommended tier outlined in Forest.
  - FAQ as soft accordions.
  - Final CTA: the two-step form on a white card over a mint wash.
- **Motion:** gentle fades and rises on `view()`, the phone bob, and the header pill. Nothing aggressive.

## C: "Bento" (IRON-190, at `/versao-c/`)

A dark, modern product page with bento grids. Reference: product pages in the style of Linear and Apple.

- **Palette:**
  - background `#01160e`, with surfaces `#062a1c` and `#0b3a28`;
  - hairline borders in white at 8%;
  - text white or `#d8f3dc`;
  - accent mint `#74c69d` (a gradient from mint to `#95d5b2` for highlights only);
  - no lime.
- **Type:** Inter for everything. Display Inter at weight 600 to 700 with tight tracking (-0.03em) and large sizes. Small mono-like eyebrow labels (uppercase, letter-spacing 0.2em). No new font.
- **Hero:**
  - Centered headline and CTAs.
  - Under them, a wide tilted 3D composition: the panel mockup in a laptop-like glass frame, with the phone overlapping in front at the lower right. Both sit in perspective and rise into place on load (CSS animation of 600 ms, transform only).
  - A radial mint glow and a faint grid background, CSS only.
  - Mobile: the phone first, the panel below.
- **Sections:**
  - Problem plus differentiators merged into a **bento grid**: 6 to 8 tiles of mixed spans (2x2, 2x1, 1x1). Each tile is glass (a background at 4% white with a hairline border) holding an eyebrow, a short title, one line, and where it fits a mini mockup or a big number such as "1 toque" or "30 dias".
  - How it works as a horizontal 3-step rail with connecting lines.
  - Comparison as a dark table with mint checks.
  - Testimonials as a 3-card glass row.
  - Pricing as glass cards, with the recommended tier carrying a mint gradient border.
  - FAQ as dark accordions.
  - Final CTA: the offer-led layout on a deep panel with a mint glow (replacing the current mint band, so it fits this design).
- **Motion:**
  - tiles rise and fade on `view()`, staggered;
  - a pointer-free "spotlight" is replaced by a slow CSS gradient drift on hover only (`:hover`, transform or opacity);
  - the phone floats;
  - the header pill.

## Structure

- `src/variants/placar/` is not needed: A stays in `src/sections/`.
- `src/variants/estudio/*.tsx` and `src/variants/bento/*.tsx` hold the section components for each version, plus one `page.tsx`-level composition each: `EstudioPage` and `BentoPage`.
- Theme CSS goes in `globals.css`, scoped under `[data-theme="estudio"]` and `[data-theme="bento"]` on the `<body>` wrapper div, so nothing leaks into A.
- `src/app/versao-b/page.tsx` renders `EstudioPage`; `src/app/versao-c/page.tsx` renders `BentoPage`. Both keep noindex and the canonical to `/`.
- Tests:
  - unit tests per variant: every section heading renders, CTAs link to `#acesso-antecipado`, the phone mockup is in the hero;
  - e2e: phone in the first viewport at 1440x900 and 390x844 on all three routes; the header has the pill class or style after scrolling 200 px; axe 0; and the existing lead-form specs.

## Slices (15-minute cap each)

1. IRON-188: A's hero phone, the chips and the pill header. The pill header is shared code, themed per version.
2. IRON-189a: B's theme, fonts, header, hero, proof strip, problem and how it works.
3. IRON-189b: the rest of B (app, differentiators, comparison, testimonials, pricing, FAQ, final CTA, footer).
4. IRON-190a: C's theme, hero, bento grid and how it works.
5. IRON-190b: the rest of C.
