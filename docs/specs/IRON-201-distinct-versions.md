# IRON-201: three distinct versions (palette, type, layout)

Supersedes the palette and design parts of `IRON-189-190-variants.md`. Its shared rules still hold: same copy, same section ids, same lead-form machinery, zero client JS, Lighthouse 100, header pill.

Owner, 2026-12-15: the three versions read as one brand because all three are forest green; only the footer changes. Research: `docs/research/2026-12-15-fitness-palettes.md`.

## Hard rules

- No forest, lime or mint as lead or accent in any version. Product green survives only in the logo wordmark, and even there `currentColor` is preferred.
- One dark version (A). B is warm light, C is cool light. Background lightness, hue family and type all differ.
- Copy and section ids stay as they are. Only palette, type and layout change.
- The mockups (phone and panel) take the version's palette through `--mock-*` variables. Screen content stays the same.

## The three directions

| | A "Placar" (`/`) | B "Estúdio" (`/versao-b/`) | C "Bento" (`/versao-c/`) |
|---|---|---|---|
| Archetype | high-energy sport | premium boutique | tech performance |
| Rationale | Strava orange and Barry's black-and-red: the coach who pushes, scoreboard energy | Equinox stone and bronze, Track&Field calm: the trainer as a high-price professional | Whoop and Peloton app data, plus Alo's hot pink: the coach who measures everything |
| Background | carbon `#0f0f0f` | bone `#f4eee6` | lavender white `#f3f2fb` |
| Lead | electric orange `#ff5b14` | terracotta `#a3401c` | electric violet `#5b3df5` |
| Display font | Anton (existing) | Fraunces 500 italic (existing) | Space Grotesk 700 (new) |
| Text font | Inter (existing) | DM Sans 400 (new) | Manrope 400 (new) |
| Shape | square corners (0 to 4 px), hard rules, uppercase | 24 px radius, soft shadows, sentence case | 16 px tiles, 1 px borders, mono-like numbers |

Rejected: Brazilian network-gym yellow and black (reads as Smart Fit and cheap), and a whole feminine-wellness page (narrows the buyer).

## Tokens

Each version sets these on its `[data-theme]` root. Names map to the existing `--heading`, `--muted`, `--ring` usage in `globals.css`.

| Token | A Placar | B Estúdio | C Bento |
|---|---|---|---|
| `--bg` | `#0f0f0f` | `#f4eee6` | `#f3f2fb` |
| `--surface` | `#1a1a1a` | `#fbf8f3` | `#ffffff` |
| `--text` / `--heading` | `#f5f1ea` | `#2b1d16` | `#17133a` |
| `--muted` | `#a8a29a` | `#6b5a4e` | `#5a5675` |
| `--primary` | `#ff5b14` | `#a3401c` | `#5b3df5` |
| `--on-primary` | `#0f0f0f` | `#ffffff` | `#ffffff` |
| `--accent` | `#ffb38a` (peach, highlight text) | `#d8b48c` (sand, fills only) | `#ff5c8a` (coral pink, fills only) |
| `--border` | `#2e2e2e` | `#e3d8ca` | `#dcd8f0` |
| `--ring` | `#ff5b14` | `#2b1d16` | `#5b3df5` |

Accent in B and C is never text and never the only signal: text on it is `--text`.

## Mockup tokens

No defaults: each version's `[data-theme]` root sets every `--mock-*` (A on `[data-theme="placar"]`, the wrapper `HomePage` renders). `--mock-chrome` is the dark chrome (panel sidebar, video placeholder, laptop frame) with `--mock-on-chrome` as its text; `--mock-bezel` is the phone bezel. Until slices B and C land, `estudio` and `bento` set the `--mock-*` to the forest values they had, so they render unchanged. The phone frame (`src/components/iphone-frame.tsx` after IRON-199) and `src/components/mockups/*` replace every hard-coded brand class (39 today across `app-mockups.tsx`, `mockup.tsx`, `panel-mockups.tsx`) with `bg-(--mock-bg)`, `text-(--mock-text)` and so on.

| Token | A Placar | B Estúdio | C Bento |
|---|---|---|---|
| `--mock-bg` | `#0f0f0f` | `#fbf8f3` | `#f3f2fb` |
| `--mock-surface` | `#1a1a1a` | `#f4eee6` | `#ffffff` |
| `--mock-card` | `#242424` | `#ffffff` | `#ece9ff` |
| `--mock-primary` | `#ff5b14` | `#a3401c` | `#5b3df5` |
| `--mock-on-primary` | `#0f0f0f` | `#ffffff` | `#ffffff` |
| `--mock-text` | `#f5f1ea` | `#2b1d16` | `#17133a` |
| `--mock-muted` | `#a8a29a` | `#6b5a4e` | `#5a5675` |
| `--mock-accent` | `#ffb38a` | `#d8b48c` | `#ff5c8a` |
| `--mock-chart-1` | `#ff5b14` | `#a3401c` | `#5b3df5` |
| `--mock-chart-2` | `#ffb38a` | `#d8b48c` | `#ff5c8a` |
| `--mock-chart-3` | `#f5f1ea` | `#6b5a4e` | `#17133a` |
| `--mock-chart-4` | `#6b6560` | `#e9dccb` | `#b9b0ff` |
| `--mock-chrome` | `#050505` | `#2b1d16` | `#17133a` |
| `--mock-on-chrome` | `#f5f1ea` | `#f4eee6` | `#ffffff` |
| `--mock-bezel` | `#050505` | `#cfc3b3` | `#ffffff` |

Phone bezel: A matte black `#050505`, B warm titanium `#cfc3b3`, C white `#ffffff` with a `#dcd8f0` hairline.

## Contrast (WCAG 2.x relative luminance)

| Pair | A | B | C |
|---|---|---|---|
| text on bg | 17.03 | 14.13 | 15.88 |
| text on surface | 15.46 | 15.37 | 17.64 |
| muted on bg | 7.58 | 5.70 | 6.25 |
| muted on surface | 6.88 | 6.20 | 6.95 |
| primary as text on bg | 6.17 | 5.51 | 5.51 |
| primary as text on surface | 5.60 | 5.99 | 6.12 |
| on-primary on primary | 6.17 | 6.35 | 6.12 |
| accent as text on bg | 11.01 | not used as text | not used as text |
| text on accent | n/a | 8.39 | 6.00 |
| mock text on mock card | 13.79 | 16.28 | 14.84 |
| mock muted on mock card | 6.14 | 6.57 | 5.84 |
| mock primary on mock card | n/a | n/a | 5.15 |
| mock on-primary on mock primary | 6.17 | 6.35 | 6.12 |
| mock on-chrome on mock chrome | 18.10 | 14.12 | 17.64 |
| ring on bg (non-text, 3:1) | 6.17 | 14.13 | 5.51 |

Every text pair clears 4.5:1, so body and large text both pass. C's coral accent on white is 2.94:1, so it is never a border, icon or text on its own. Borders are decorative; inputs keep a 3:1 edge with `--muted` as the border colour.

Slice A re-runs these numbers as a Vitest test over the token table, so a token change that breaks AA turns the suite red:

```js
const channel = (value) => { const c = value / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const luminance = (hex) => { const [r, g, b] = [1, 3, 5].map((index) => channel(parseInt(hex.slice(index, index + 2), 16))); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (foreground, background) => { const [light, dark] = [luminance(foreground), luminance(background)].sort((first, second) => second - first); return (light + 0.05) / (dark + 0.05); };
```

## Fonts and budget

- Budget: 40 KB of woff2 per page, Latin subset, self-hosted through `next/font/local`, OFL licence next to each file in `assets/fonts/`.
- A: `anton-latin.woff2` plus `inter-latin.woff2`, already shipped. No change.
- B: `fraunces-latin-500-italic.woff2` (display) plus a new `dm-sans-latin-400.woff2`. The roman `fraunces-latin-500.woff2` leaves B: it does not fit the budget next to a text font.
- C: new `space-grotesk-latin-700.woff2` plus `manrope-latin-400.woff2`.
- If a page goes over 40 KB, its text font falls back to the system stack (`ui-sans-serif, system-ui`) and the display font stays. Each layout loads only its own fonts; `layout.tsx` keeps Anton and Inter for `/`, and the variant routes declare their own `localFont` calls.

## Layout per section

| Section (id unchanged) | A Placar | B Estúdio | C Bento |
|---|---|---|---|
| Header | full-width black bar that becomes the dark glass pill; orange CTA | bone bar, pill in white with a hairline; terracotta pill button | white pill from the start, violet CTA, nav as segmented tabs |
| Hero | giant two-line Anton headline, uppercase, left-aligned, bleeding to the edge; tilted phone on the right with orange halo; a scoreboard strip below ("30 DIAS GRÁTIS / ALUNO NÃO PAGA") | centred serif headline with the italic phrase in terracotta; upright phone in a sand arch-shaped card below on mobile, to the right on desktop | 2x2 bento: headline tile (spans 2 cols), phone tile (spans 2 rows), "30 dias grátis" stat tile, proof tile with a pink dot |
| Marquee or proof strip | orange marquee band, black uppercase text | removed; replaced by a one-line serif proof row | row of four small stat tiles |
| Problem | numbered list 01 to 03 in big orange numerals on black | two-column editorial: pull quote in italic serif left, text right | three tiles, each with an icon in a violet square |
| How it works | horizontal steps with a thick orange progress rule | vertical timeline with sand dots and a thin espresso line | three tiles in a row, step number as a large violet figure |
| App showcase | phones on a black stage, hard-edged orange captions | phone and panel side by side in rounded sand cards with captions under | phone tile plus panel tile in the grid, chart tokens visible |
| Differentiators | 2x3 grid of black cards with orange top rule | alternating image-text rows, generous spacing | bento with mixed tile sizes, one coral-filled highlight tile |
| Comparison | dark table, IronForge column filled orange | quiet table on white card, IronForge column in terracotta text with a sand fill | table inside a tile, IronForge column header in violet chip |
| Testimonials | single large quote in Anton with a horizontal scroll-snap of names | three white cards with serif italic quotes | masonry of quote tiles with avatars in violet and pink |
| Pricing | single big price block, orange border, uppercase | centred white card, terracotta button, serif price | price tile beside a feature-list tile |
| FAQ | `details` list with orange plus signs, uppercase questions | `details` list with serif questions and thin dividers | `details` inside white tiles |
| Final CTA (form kept per IRON-189-190) | full-bleed orange section, black text, single-step form | bone section, white form card, two-step form | violet tile with white text, offer-led form |
| Footer | black, orange links on hover | espresso `#2b1d16` footer with bone text | white footer with lavender top border |
| Sticky CTA (mobile) | black bar, orange button | white bar with hairline, terracotta button | floating violet pill |

## Implementation plan

Three slices, one per version, in order A, B, C. Each slice: its own tests, typecheck, lint, build, at most two screenshots (375 and 1440) of its page.

1. **Slice A (Placar).**
   - Files: `src/app/globals.css` (new `[data-theme="placar"]` scope with the tokens and `:root` mock tokens; remove lime and forest from the shared utilities such as the text stroke and focus outline, replacing them with `var(--primary)` and `var(--ring)`), `src/app/page.tsx` or `layout.tsx` (set `data-theme="placar"`), `src/sections/*`, `src/components/mockups/*`, `src/components/iphone-frame.tsx`.
   - Adds the contrast test over the token tables.
2. **Slice B (Estúdio).**
   - Files: `globals.css` `[data-theme="estudio"]` rewritten, `src/variants/estudio/*`, `src/app/versao-b/page.tsx` (fonts), `assets/fonts/dm-sans-latin-400.woff2` plus its OFL licence.
3. **Slice C (Bento).**
   - Files: `globals.css` `[data-theme="bento"]` rewritten, `src/variants/bento/*`, `src/app/versao-c/page.tsx` (fonts), `assets/fonts/space-grotesk-latin-700.woff2`, `assets/fonts/manrope-latin-400.woff2` plus licences.

Must not break, checked in every slice:

- Lighthouse 100 on mobile and desktop for the page touched (full run once in the main session before merge);
- `e2e/mobile-layout.spec.ts` device matrix from 320 to 1440 px;
- the h1 stays the LCP element (the phone is decoration, no image LCP);
- zero client JS beyond `lead-form.js`;
- the 40 KB font budget per page;
- the anchors and ids the existing tests assert on.

## Not built

- No theme switcher, no dark mode for B and C: each version is one fixed theme and the losers get deleted.
- No new mockup screens; only their colours change.
- No new copy.
