# IRON-202: six landing templates for the client pick

Research: `docs/research/2026-12-15-landing-templates-research.md` (section numbers below are written as R§n). This spec supersedes the palette and layout parts of `IRON-201-distinct-versions.md` and replaces its three versions with six templates. Shared rules from IRON-189-190 and IRON-201 still hold: same section ids, zero client JS beyond `lead-form.js`, Lighthouse 100, the h1 is the LCP element, a font budget of 40 KB per page, and `e2e/mobile-layout.spec.ts` from 320 to 1440 px.

## Keep or replace

| Old | Decision | Why |
|---|---|---|
| A Placar (carbon `#0f0f0f`, orange `#ff5b14`, Anton and Inter) | **Kept, as T3** | After the research it is the dominant workout-app palette (black neutral with one hot accent, Strava `#FC4C02`, R§2), not just a brand scan. Its tokens and AA numbers in IRON-201 stand. |
| B Estúdio (bone, terracotta, Fraunces and DM Sans) | **Replaced** | Bone `#f4eee6` sits next to Cloud Dancer `#F0EEE9`, but terracotta and the serif italic have no research behind them. T2 takes the light-neutral slot with a reason. |
| C Bento (lavender, violet, Space Grotesk and Manrope) | **Kept, as T6** | Its bento tiles read like Instagram story cards, and the violet and pink palette is the friendliest of the set. It fills the student and Instagram slot with a dual CTA at equal weight. Tokens and AA numbers in IRON-201 stand. |

## Overview

| | T1 Monocromo | T2 Nuvem | T3 Placar | T4 Vitrine | T5 Revista | T6 Bento |
|---|---|---|---|---|---|---|
| Route | `/modelo-1/` | `/modelo-2/` | `/modelo-3/` | `/modelo-4/` | `/modelo-5/` | `/modelo-6/` |
| Slot | pure black and white, single accent | 2026 colour of the year | dominant workout-app palette | Fitfolio-inspired (trainer portfolio) | Awwwards editorial and experimental | light, friendly, mass market (Instagram students) |
| Rationale | Nike-style "simple that works": black and white, one red for the only live thing (R§2) | Pantone Cloud Dancer as the page, and the WGSN Transformative Teal direction as the action (R§1) | Strava and Whoop: dark base, one hot accent (R§2) | Framer trainer templates: the coach's face and results lead; for a creator-led launch (R§4, R§5) | Gymbox black, white and gold with outlined type; Fuoripista horizontal track (R§3) | Bento tiles as story cards for students arriving from Instagram (R§5) |
| References | [Strava](https://mobbin.com/colors/brand/strava), [Whoop guide](https://developer.whoop.com/assets/files/WHOOP%20-%20Brand%20&%20Design%20Guidelines-bdea3554e94b4ea09e68695b1e8dc8e7.pdf) | [Pantone](https://www.pantone.com/uk/en-gb/articles/press-releases/pantone-announces-color-of-the-year-2026-cloud-dancer), [WGSN](https://www.wgsn.com/en/blogs/colour-year-2026-transformative-teal) | [Strava](https://mobbin.com/colors/brand/strava), [Fitbod](https://mobbin.com/colors/brand/fitbod) | [Fitly](https://www.framer.com/marketplace/templates/fitly/), [Fitpro](https://www.framer.com/marketplace/templates/fitpro/) | [Gymbox](https://www.awwwards.com/sites/gymbox), [Fuoripista](https://www.awwwards.com/sites/fuoripista), [Fitonist](https://www.awwwards.com/sites/fitonist) | [Fitonist](https://www.awwwards.com/sites/fitonist), IRON-201 C |
| Lightness | white | warm off-white | dark | white with cobalt blocks | black | lavender white |
| Lead hex | `#0A0A0A`, `#FFFFFF` and grays only (no hue) | `#F0EEE9` and teal `#0F5C5C` | `#FF5B14` | cobalt `#1F3BFF` | gold `#ECD06F` | violet `#5B3DF5` |
| Display / text | Archivo 800 / Archivo 400 | Instrument Serif 400 / Instrument Sans 400 | Anton / Inter (shipped) | Bricolage Grotesque 800 / Figtree 400 | Syne 800 / IBM Plex Mono 400 | Space Grotesk 700 / Manrope 400 (shipped) |
| Icons | Lucide outline, 2 px | Phosphor Light | Tabler Filled | Phosphor Duotone | Iconoir outline 1.5 px, used sparingly | Phosphor Fill in violet squares |
| Shape | 0 px radius, 2 px black rules | 2 px radius, hairlines, lots of air | 0 to 4 px, hard rules (IRON-201) | 999 px pills, 32 px cards | 0 px, full-bleed, oversized type | 16 px tiles (IRON-201) |
| Hero composition | type-only poster, phone below the fold line | centred serif line, phone floating on a white card | tilted phone with an orange halo (IRON-201) | split: trainer portrait left, phone right, cobalt block behind | headline at 18vw, horizontal track of phones | 2x2 bento (IRON-201) |
| CTA style | black rectangle, red focus, arrow glyph | teal text button with an underline, plus a pill | orange block, uppercase | cobalt pill and white pill | gold full-width bar, mono label | violet pill and pink pill, same size |

## Color-wheel harmony per template

Owner direction (2026-12-15): black, white and gray are a first-class direction, and each palette comes from a named color-wheel harmony.

| Template | Harmony | How it reads |
|---|---|---|
| T1 Monocromo | Achromatic (pure monochrome) | Black, white and a gray ramp only. No hue anywhere, including mockups, charts and focus. Contrast, weight and scale do the work. |
| T2 Nuvem | Analogous (teal family) on Cloud Dancer | Pantone 2026 Cloud Dancer base with teal and pale teal neighbors. |
| T3 Placar | Complementary (orange against the near-black blue-gray base) | One hot accent on a dark neutral, the workout-app norm. |
| T4 Vitrine | Split-complementary (cobalt with pale blue and warm off-white) | Cobalt blocks against warm neutrals. |
| T5 Revista | Monochromatic gold (one hue in tints and shades) on black | Gold and its tints only, editorial. |
| T6 Bento | Triadic (violet, coral, indigo) | Violet lead, coral fill, indigo text. |

T1 uses no red. Any `#E00000` left in an earlier draft is replaced by the gray ramp `#0A0A0A`, `#2B2B2B`, `#5C5C5C`, `#8A8A8A`, `#D9D9D9`, `#F2F2F2` and `#FFFFFF`.

## Tokens

The tokens live on `[data-theme="modelo-n"]` in `src/app/globals.css`, with the same names as IRON-201. The T3 values are A's and the T6 values are C's, copied from IRON-201 unchanged.

| Token | T1 Monocromo | T2 Nuvem | T3 Placar | T4 Vitrine | T5 Revista | T6 Bento |
|---|---|---|---|---|---|---|
| `--bg` | `#FFFFFF` | `#F0EEE9` | `#0F0F0F` | `#FFFFFF` | `#000000` | `#F3F2FB` |
| `--surface` | `#F5F5F5` | `#FFFFFF` | `#1A1A1A` | `#EEF1FF` | `#111111` | `#FFFFFF` |
| `--text` | `#0A0A0A` | `#111111` | `#F5F1EA` | `#0B1533` | `#EEEEEE` | `#17133A` |
| `--muted` | `#555555` | `#555555` | `#A8A29A` | `#4A5270` | `#999999` | `#5A5675` |
| `--primary` | `#0A0A0A` | `#0F5C5C` | `#FF5B14` | `#1F3BFF` | `#ECD06F` | `#5B3DF5` |
| `--on-primary` | `#FFFFFF` | `#FFFFFF` | `#0F0F0F` | `#FFFFFF` | `#000000` | `#FFFFFF` |
| `--accent` | `#5C5C5C` (text allowed) | `#BFDCD8` (fills only) | `#FFB38A` | `#BFD4FF` (fills; large text on cobalt only) | `#C7C2B8` (fills, rules) | `#FF5C8A` (fills only) |
| `--border` | `#E5E5E5` (decorative) | `#DAD6CE` (decorative) | `#2E2E2E` | `#D6DCF5` (decorative) | `#2A2A2A` (decorative) | `#DCD8F0` |
| `--ring` (focus) | `#0A0A0A` (white on black blocks) | `#0F5C5C` | `#FF5B14` | `#1F3BFF` (white on cobalt blocks) | `#ECD06F` | `#5B3DF5` |

Inputs keep a 3:1 edge with `--muted` as the border colour in every template. Decorative borders never carry meaning.

### Contrast (WCAG 2.x)

The formulas are linear channel `c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)^2.4`, `L = 0.2126 R + 0.7152 G + 0.0722 B`, and ratio `(L1+0.05)/(L2+0.05)`. They are the same code as the existing `src/app/contrast.test.ts`, which each slice extends with its template.

Arithmetic for the primary pairs:

- **T1, on-primary `#FFFFFF` on primary `#0A0A0A`.** 0x0A = 10/255 = 0.0392, which is at or under 0.04045, so the linear value is 0.0392/12.92 = 0.00304, and L = 0.00304. The ratio is (1 + 0.05)/(0.00304 + 0.05) = 1.05/0.05304 = **19.80**. Gray `#5C5C5C` as text on white: 92/255 = 0.3608 → ((0.3608 + 0.055)/1.055)^2.4 = 0.39412^2.4 = 0.10702, and L = 0.10702. The ratio is 1.05/0.15702 = **6.69**.
- **T2, white on teal `#0F5C5C`.** 0x0F gives 0.10789^2.4 = 0.004783, and 0x5C gives 0.394108^2.4 = 0.107026. L = 0.2126 × 0.004783 + 0.7152 × 0.107026 + 0.0722 × 0.107026 = 0.001017 + 0.076545 + 0.007727 = 0.085289. The ratio is 1.05/0.135289 = **7.76**. Cloud Dancer `#F0EEE9`: L = 0.2126 × 0.871367 + 0.7152 × 0.854994 + 0.0722 × 0.81485 = 0.85558. Teal on Cloud Dancer is 0.90558/0.135289 = **6.69**. Ink `#111111` (L 0.005605) on Cloud Dancer is 0.90558/0.055605 = **16.29**.
- **T3, `#0F0F0F` on `#FF5B14`.** 0xFF gives 1, 0x5B gives 0.390392^2.4 = 0.104655, and 0x14 gives 0.006995. L = 0.2126 + 0.074849 + 0.000505 = 0.287954. The ratio is (0.287954 + 0.05)/(0.004783 + 0.05) = **6.17**, which matches IRON-201.
- **T4, white on cobalt `#1F3BFF`.** 0x1F gives 0.013702, 0x3B gives 0.043735, and 0xFF gives 1. L = 0.002913 + 0.031279 + 0.0722 = 0.106392. The ratio is 1.05/0.156392 = **6.71**. Ink `#0B1533` (L = 0.2126 × 0.003347 + 0.7152 × 0.007499 + 0.0722 × 0.033105 = 0.008465) on white is 1.05/0.058465 = **17.96**.
- **T5, black on gold `#ECD06F`.** 0xEC gives 0.838799, 0xD0 gives 0.630812, and 0x6F gives 0.158982. L = 0.178329 + 0.451157 + 0.011478 = 0.640964. The ratio is 0.690964/0.05 = **13.82**. Text `#EEEEEE` (L 0.855) on black is 0.905/0.05 = **18.10**.
- **T6, white on violet `#5B3DF5`.** 0x5B gives 0.104655, 0x3D gives 0.046665, and 0xF5 gives 0.913100. L = 0.022250 + 0.033375 + 0.065926 = 0.121551. The ratio is 1.05/0.171551 = **6.12**, which matches IRON-201.

| Pair | T1 | T2 | T3 | T4 | T5 | T6 |
|---|---|---|---|---|---|---|
| text on bg | 19.80 | 16.29 | 17.03 | 17.96 | 18.10 | 15.88 |
| text on surface | 18.16 | 18.88 | 15.46 | 15.96 | 16.28 | 17.64 |
| muted on bg | 7.46 | 6.43 | 7.58 | 7.69 | 7.37 | 6.25 |
| muted on surface | 6.84 | 7.46 | 6.88 | 6.83 | 6.63 | 6.95 |
| on-primary on primary | 19.80 | 7.76 | 6.17 | 6.71 | 13.82 | 6.12 |
| primary as text on bg | 19.80 | 6.69 | 6.17 | 6.71 | 13.82 | 5.51 |
| accent as text on bg | 5.04 (red) | not text | 11.01 | not text | 11.84 (stone) | not text |
| text on accent | n/a | 12.99 | n/a | 12.04 | 11.84 (black) | 6.00 |
| accent on primary | n/a | n/a | n/a | 4.50: large text (24 px and up) only | n/a | n/a |
| ring on bg (3:1) | 5.04 | 6.69 | 6.17 | 6.71 | 13.82 | 5.51 |

T1 red on `--surface` is 4.62, so it still passes. T6's coral on white is 2.94 and stays a fill only (IRON-201).

## Mockup tokens

Every `--mock-*` is set on the template root. `src/components/iphone-frame.tsx` and `src/components/mockups/*` already read them (IRON-201), so no component changes.

| Token | T1 | T2 | T3 | T4 | T5 | T6 |
|---|---|---|---|---|---|---|
| `--mock-bg` | `#FFFFFF` | `#F0EEE9` | `#0F0F0F` | `#FFFFFF` | `#000000` | `#F3F2FB` |
| `--mock-surface` | `#F5F5F5` | `#FFFFFF` | `#1A1A1A` | `#EEF1FF` | `#111111` | `#FFFFFF` |
| `--mock-card` | `#EDEDED` | `#E6E3DC` | `#242424` | `#FFFFFF` | `#1A1A1A` | `#ECE9FF` |
| `--mock-primary` | `#0A0A0A` | `#0F5C5C` | `#FF5B14` | `#1F3BFF` | `#ECD06F` | `#5B3DF5` |
| `--mock-on-primary` | `#FFFFFF` | `#FFFFFF` | `#0F0F0F` | `#FFFFFF` | `#000000` | `#FFFFFF` |
| `--mock-text` | `#0A0A0A` | `#111111` | `#F5F1EA` | `#0B1533` | `#EEEEEE` | `#17133A` |
| `--mock-muted` | `#555555` | `#555555` | `#A8A29A` | `#4A5270` | `#999999` | `#5A5675` |
| `--mock-accent` | `#5C5C5C` | `#BFDCD8` | `#FFB38A` | `#BFD4FF` | `#C7C2B8` | `#FF5C8A` |
| `--mock-chrome` | `#0A0A0A` | `#111111` | `#050505` | `#0B1533` | `#000000` | `#17133A` |
| `--mock-on-chrome` | `#FFFFFF` | `#F0EEE9` | `#F5F1EA` | `#FFFFFF` | `#EEEEEE` | `#FFFFFF` |
| `--mock-bezel` | `#0A0A0A` | `#D9D5CC` | `#050505` | `#1F3BFF` | `#1A1A1A` | `#FFFFFF` |
| `--mock-chart-1` | `#0A0A0A` | `#0F5C5C` | `#FF5B14` | `#1F3BFF` | `#ECD06F` | `#5B3DF5` |
| `--mock-chart-2` | `#8A8A8A` | `#BFDCD8` | `#FFB38A` | `#BFD4FF` | `#EEEEEE` | `#FF5C8A` |
| `--mock-chart-3` | `#888888` | `#111111` | `#F5F1EA` | `#0B1533` | `#999999` | `#17133A` |
| `--mock-chart-4` | `#D4D4D4` | `#A8A39A` | `#6B6560` | `#8A93B8` | `#4D4D4D` | `#B9B0FF` |

The mock pairs that are not already covered above:

- mock text on mock card: T1 16.91, T2 14.73, T4 17.96, T5 15.00;
- mock muted on mock card: T1 6.37, T2 5.82, T4 7.69, T5 6.11;
- on-chrome on chrome: T1 19.80, T2 16.29, T4 17.96, T5 18.10.

In T1, red is the only colour in the app mockup, and it marks the completed set and the PR.

## Fonts

All fonts are from Google Fonts under the OFL. Each file is a Latin subset (which covers pt-BR accents), self-hosted through `next/font/local` in `assets/fonts/`, with the OFL next to it and one static weight per file. Each route declares its own `localFont`, so no page loads another template's fonts. The sizes are **estimates**, so each slice measures them. If a page goes over 40 KB, the text face falls back to `ui-sans-serif, system-ui` (or `ui-monospace` in T5), and the display face stays (IRON-201 rule).

| T | Display file | Text file | Notes |
|---|---|---|---|
| T1 | `archivo-latin-800.woff2` | `archivo-latin-400.woff2` | One family, which is the cheapest pair. Display uses `font-stretch` only if the static file carries it, otherwise none. |
| T2 | `instrument-serif-latin-400.woff2` (roman; italic cut) | `instrument-sans-latin-400.woff2` | Calm and editorial, in sentence case. |
| T3 | `anton-latin.woff2` | `inter-latin.woff2` | Shipped. |
| T4 | `bricolage-grotesque-latin-800.woff2` | `figtree-latin-400.woff2` | Bricolage at 800 gives the portfolio character. |
| T5 | `syne-latin-800.woff2` | `ibm-plex-mono-latin-400.woff2` | The mono carries labels, prices and body. |
| T6 | `space-grotesk-latin-700.woff2` | `manrope-latin-400.woff2` | Shipped by IRON-201. |

## Icons

Icons are inline SVG copied into `src/components/icons/<set>.tsx`, holding only the glyphs used. Licences go in `assets/icons/LICENSES.md`: Lucide ISC, and Phosphor, Tabler and Iconoir MIT (R§6). There is no icon npm package. Icons are `aria-hidden="true"` with a text label beside them, `currentColor`, and 24 px (20 px in dense lists).

| Use | Glyph intent | T1 Lucide outline | T2 Phosphor Light | T3 Tabler Filled | T4 Phosphor Duotone | T5 Iconoir | T6 Phosphor Fill |
|---|---|---|---|---|---|---|---|
| Problem 1 (spreadsheet chaos) | table | `sheet` | `Table` | `table-filled` | `Table` | none: numerals 01 to 03 | `Table` |
| Problem 2 (WhatsApp juggling) | chat | `messages-square` | `ChatsCircle` | `message-filled` | `ChatsCircle` | none | `ChatsCircle` |
| Problem 3 (no adherence view) | eye-off | `eye-off` | `EyeSlash` | `eye-off`¹ | `EyeSlash` | none | `EyeSlash` |
| How it works: build, assign, track | pencil, users, chart | `pencil-ruler`, `users`, `chart-line` | `PencilRuler`, `UsersThree`, `ChartLine` | `pencil-filled`, `users-group`¹, `chart-dots-filled` | same as T2, duotone | `edit-pencil`, `group`, `graph-up` | same as T2, fill |
| Differentiators | video, partial workout, class assignment, diet | `play`, `circle-dashed`, `users-round`, `apple` | `PlayCircle`, `CircleDashed`, `UsersFour`, `ForkKnife` | `player-play-filled`, `circle-half-2`¹, `users`¹, `apple-filled` | same as T2, duotone | `play`, `half-moon`, `community`, `apple-half` | same as T2, fill |
| Comparison yes / no / soon | check, x, clock | `check`, `x`, `clock` | `Check`, `X`, `Clock` | `circle-check-filled`, `circle-x-filled`, `clock-filled` | same, duotone | `check`, `xmark`, `clock` | same, fill |
| CTA arrow | arrow | `arrow-right` | `ArrowRight` | `arrow-right`¹ | `ArrowRight` | `arrow-right` | `ArrowRight` |
| Student CTA | phone | `smartphone` | `DeviceMobile` | `device-mobile-filled` | `DeviceMobile` | `smartphone-device` | `DeviceMobile` |
| Share line | WhatsApp / send | `send` | `PaperPlaneTilt` | `brand-whatsapp`¹ | `WhatsappLogo` | `send` | `WhatsappLogo` |
| FAQ toggle | plus | `plus` | `Plus` | `plus`¹ | `Plus` | `plus` | `Plus` |

¹ Tabler has no filled variant for this glyph, so the outline at 2 px is used. The glyph names come from each set's public catalogue and are **unverified** this session, so the slice confirms them when copying the path.

## Routes

- `/` stays the current default (`home-page.tsx`, A Placar) until the client picks. After the pick, the winner moves to `/` and the other templates are deleted (IRON-201 "losers get deleted").
- `/modelo-1/` to `/modelo-6/` are `src/app/modelo-n/page.tsx`. Each one exports `metadata` with `robots: { index: false, follow: false }` and `alternates: { canonical: "/" }`, and is left out of `src/app/sitemap.ts`. Copy the pattern from `src/app/versao-b/page.tsx`. `src/app/crawl.test.ts` asserts noindex and the canonical for all six.
- `/modelo-3/` renders the same `HomePage` as `/`, with the dual CTA. `/versao-b/` and `/versao-c/` are deleted in the slices that ship T2 and T6. They are noindex pages with no inbound links, so no redirect is added (add a 308 only if Railway logs show hits).

## Dual-audience CTA and copy (pt-BR)

The structure is shared by all six templates. Only the styling differs.

- **Coach path.** Goes to the existing early-access form `#acesso-antecipado` (two-step form per the lead-capture decision), which sends `audience: "coach"` plus `studentRange`.
- **Student path.** Goes to a new section `#lista-aluno` with a short form: name, email, consent and the honeypot. It sends `audience: "athlete"`, `source: "lp"` and **no `studentRange`**. There is no WhatsApp field for students. Same `lead-form.js`, which branches on a `data-audience` attribute on the form. It depends on the API card that adds `audience` to `POST /leads`. Until that ships, the student form stays out of `/` and only the `/modelo-n/` routes render it.
- Shared copy goes into `src/content/cta.ts` (new) so that templates differ in design, not words, and the A/B compares the layout.

| Slot | pt-BR copy |
|---|---|
| Hero primary (coach) | **"Sou personal"**, with the sublabel "30 dias grátis, sem cartão" |
| Hero secondary (student) | **"Sou aluno"**, with the sublabel "O app é grátis para você" |
| Hero helper under the buttons | "Personal monta e acompanha. Aluno treina e evolui." |
| Student section `#lista-aluno` title | "Treina com personal? O app é grátis para você." |
| Student section body | "Entre na lista e avisamos quando o IronForge chegar para você. Treino do dia em 5 segundos, vídeo de cada exercício e sua evolução na palma da mão." |
| Student submit | "Quero o app" |
| Student success | "Pronto! Você está na lista. Avisamos por e-mail quando o app abrir para você." |
| Student privacy line | "Seus dados ficam só com o IronForge. Veja a Política de Privacidade." (same link as coach) |
| Student share line (referral) | "Seu personal ainda não usa? Mande para ele." This is a `wa.me` link with the text "Achei um app de treino para personal: IronForge. 30 dias grátis, sem cartão. {SITE_URL}" |
| Coach share line (after success) | "Conhece um personal afogado em planilha? Mande o IronForge para ele." This is a `wa.me` link with the same text. |
| Sticky CTA (mobile, two buttons) | "Sou personal" (primary) and "Sou aluno" (secondary). It hides while either form is in view. |
| Header | "Entrar na lista" (unchanged), going to `#acesso-antecipado` |
| Final CTA title | "Personal monta. Aluno treina. Os dois evoluem." |
| Final CTA coach card | "Quero meu acesso antecipado" (unchanged label; `#acesso-antecipado`) |
| Final CTA student card | "Quero o app no meu celular" (`#lista-aluno`) |
| Honest urgency (coach only) | "Preço fundador travado para os 100 primeiros." (existing decision; no counters) |
| Creator proof (hero proof row) | "Criado junto com um personal que atende mais de 200 alunos." **Owner must confirm** the claim, plus the name, photo and quote, before it ships. Until then the row uses the existing "Feito com personal parceiro". |

The weight is template-specific. In T6, both hero buttons are the same size and fill (the Instagram students are the main traffic). In T1 to T5, "Sou personal" is filled and "Sou aluno" is outlined or text.

## Layout per section

The section ids are unchanged, and `#lista-aluno` is new and sits just before the final CTA. T3 and T6 keep the IRON-201 A and C layouts cell by cell, with the deltas listed in the last two columns.

| Section | T1 Monocromo | T2 Nuvem | T4 Vitrine | T5 Revista | T3 Placar (delta from A) | T6 Bento (delta from C) |
|---|---|---|---|---|---|---|
| Header | white bar with a 2 px black bottom rule; wordmark left; black rectangle CTA right; becomes the pill on scroll (existing) | transparent bar on Cloud Dancer; serif wordmark; teal text link CTA | white pill floating 12 px from the top; cobalt pill CTA | black, with the logo set in Syne at 24 px; the menu as an outlined uppercase word list (Gymbox) | unchanged | unchanged |
| Hero | type poster: h1 in Archivo 800 at clamp(48px, 11vw, 160px), black, left-aligned, two lines; one word in red; two CTAs in a row under it; the phone sits below on mobile and at the right edge cut by the viewport on desktop | centred h1 in Instrument Serif at clamp(40px, 7vw, 96px), max 14 ch; CTAs centred; the phone on a white card with a 48 px radius-free shadow, floating under the text | split 50/50 on desktop (stacked on mobile, portrait first): left, the trainer portrait (owner photo, `<img>` with width and height, not LCP) on a cobalt block offset by 24 px; right, the h1 in Bricolage plus the CTAs plus the phone overlapping the block edge | h1 at 18vw spanning the full width, black on black with a 1 px `#EEEEEE` text stroke and filled gold on its last word; under it a horizontal scroll-snap track of three phones (today's workout, player, progress) | adds the dual CTA row; "Sou aluno" is an outline in `#F5F1EA` | both hero CTAs are pills at the same size: violet "Sou personal" and pink-filled with ink text "Sou aluno" |
| Proof | a row of three numbers in Archivo 800 ("30 dias", "R$ 0 para o aluno", "1 toque") separated by 2 px rules | one serif sentence of proof plus the creator proof line, in muted | the creator card: avatar, handle, "200+ alunos" (once confirmed), one quote; styled as an Instagram story card | mono line items like a masthead: "Nº 01 / TREINO / PERSONAL / ALUNO" | creator line under the scoreboard strip | the proof tile shows the creator handle |
| Problem | three rows; a Lucide icon in a 40 px black square; text right; hairline between rows | two columns: serif pull quote left, three short paragraphs right with Phosphor Light icons inline | three cards with 32 px radius on `--surface`, duotone icons, cobalt numbers | numerals 01 to 03 at 30vw in gold outline, with text in mono beside them | unchanged | unchanged |
| How it works | numbered steps 1 to 3 in a 3-column grid, a black top rule each, and a red step marker on the active step (scroll-driven) | a vertical list with teal dots and a thin line | three pills in a row (Montar, Atribuir, Acompanhar), each opening a card below via `<details>` (zero JS) | the horizontal sticky track: the section pins and three panels slide left as you scroll (Fuoripista) | unchanged | unchanged |
| App showcase | phone and panel side by side, black bezels, red as the only colour in the screens | phone on a white card and panel on a white card; captions in serif italic are cut, so roman | the phone overlaps a cobalt block; panel below; captions in sky-blue chips | full-bleed black stage, gold captions in mono, the panel at 90vw | unchanged | unchanged |
| Differentiators | 2x2 grid; each cell white with a 2 px black border; icon, title and one line | 4 rows alternating left and right, generous 96 px gaps | a horizontal scroll-snap of 4 cards at 80vw on mobile and a grid on desktop | a list of 4 oversized lines (title at 48 px in Syne) with an Iconoir glyph at the line end | unchanged | unchanged |
| Comparison | table; header row black with white text; the IronForge column bold with a red check | quiet table on white; the IronForge column with a teal-mist `#BFDCD8` fill | table in a 32 px card; the IronForge column header as a cobalt pill | mono table with gold checks and hairline rows | unchanged | unchanged |
| Testimonials | one big quote in Archivo 800, black on `#F5F5F5`, with the name below | three serif quotes in a row | story-style 9:16 cards in a scroll-snap row (the Instagram visual language) | the quote in Syne at 40 px with mono attribution | unchanged | unchanged |
| Pricing | `PLANS` as three columns, each with a 2 px border; Pro has a black fill and a red "Recomendado" label | three white cards; Pro has a teal border | three 32 px cards; Pro has a cobalt fill and white text | a mono price list like a menu: plan name, dotted leader, price | unchanged | unchanged |
| FAQ | `details` with a Lucide `plus` that rotates 45° when open; 2 px rules | `details` with serif questions | `details` in 24 px rounded cards | `details` with mono questions and gold plus signs | unchanged | unchanged |
| Student waitlist `#lista-aluno` (new) | split box: black left half with the title in white; white right half with the form | white card centred on Cloud Dancer | a sky `#BFD4FF` block with ink text and the form in a white card | gold full-bleed band, black text, the form inline on desktop | dark card, orange outline, with the share line under it | a pink tile spanning 2 columns, with the form in a white tile |
| Final CTA | two black rectangles side by side (coach / student) on white, each with a title and a button | two serif lines with two buttons under them | a full-width cobalt block with two white cards | a black section whose last word in gold is 20vw; two mono links as big bars | adds the student card next to the existing form | violet tile plus pink tile |
| Footer | white, black text, red underline on hover | Cloud Dancer, muted links | ink `#0B1533` with white text | black, with the oversized wordmark in outline | unchanged | unchanged |
| Sticky CTA (mobile) | a white bar with a 2 px black top rule; two buttons at 50/50, black and outline | a Cloud Dancer bar; teal pill plus text link | a floating white pill holding two cobalt and white segments | a black bar with gold and outline halves | two halves, orange and outline | two floating pills, violet and pink |

All CTAs are at least 44 px tall, form fields use a 16 px font, and nothing scrolls horizontally at 375 px except the deliberate scroll-snap tracks (T4 differentiators and testimonials, T5 hero), which use `overflow-x: auto` inside the section and never on the body.

## Motion

Motion is CSS only. Everything sits in `@supports (animation-timeline: view()) { … }` inside `@media (prefers-reduced-motion: no-preference)`. Without support, or with reduce, the page is static and fully visible (no element starts at `opacity: 0` outside the `@supports` block). Reuse the existing `src/components/motion/reveal.tsx`, `words-reveal.tsx` and `scroll-progress.tsx`, extending them with a `data-motion` value.

| T | Signature | Implementation |
|---|---|---|
| T1 | hard cuts | A 2 px red progress bar on top (`scroll-progress`, `animation-timeline: scroll(root)`). Section headings are revealed by `clip-path: inset(0 100% 0 0)` going to `inset(0)` with `view()` and `animation-range: entry 0% cover 30%`. No easing beyond `steps(8)`, for the poster feel. |
| T2 | slow breath | Fade plus a 12 px rise, `animation-range: entry 10% cover 25%`, `ease-out`. The phone drifts 8 % on `view()` (parallax). Nothing else. |
| T3 | scoreboard | Existing A motion, plus hero numbers counting with `@property --n { syntax: "<integer>" }` animated by `view()` and shown with `counter-reset`. |
| T4 | colour-block wipe | The cobalt block `scale: 0 1` going to `1 1` from `transform-origin: left` on `view()`. The portrait `clip-path: circle(30%)` opens to `inset(0 round 32px)`. |
| T5 | horizontal track and outline fill | The how-it-works section is `height: 300vh` with a sticky inner track, `translate: 0` going to `-200vw` on `view-timeline` of the section. The hero h1 goes from a stroke to filled gold via `background-clip: text` and `background-size` on `scroll(root)` over the first 40 vh. Reduced motion shows a vertical stack. |
| T6 | tile pop | Existing C motion, plus tiles going `scale: .96` to `1` and fading in with `view()`, staggered by `animation-range` offsets of 5 % per tile index (`--i`). |

## Build plan (six slices, each 15 minutes for one engineer)

Every slice extends `src/app/contrast.test.ts` with its token table and adds its route to `src/app/variants.test.tsx` and `crawl.test.ts`. It runs the slice tests, typecheck, lint and build, and takes at most 2 screenshots (375 and 1440) of its route. The Lighthouse run happens once, in the main session. A slice that runs over its 15 minutes splits in two: tokens plus hero, then the rest.

1. **T3 Placar plus the shared dual CTA.** Add `src/content/cta.ts` (the copy above). In `src/sections/hero.tsx` and `sticky-cta.tsx`, the dual buttons go through `src/components/cta-link.tsx`. Add a new `src/sections/student-waitlist.tsx` (copy of `lead-form.tsx`, with fields cut, `data-audience="athlete"` and the share line). Add `audience` to the payload in the lead-form script. Add `src/app/modelo-3/page.tsx` rendering `HomePage`. `/` gets the dual CTA only after the API ships `audience`.
2. **T6 Bento.** Move `src/app/versao-c/page.tsx` to `src/app/modelo-6/page.tsx` and delete `versao-c`. Rename `[data-theme="bento"]` to `modelo-6` in `globals.css`. In `src/variants/bento/bento-hero.tsx`, both CTAs become equal pills. Add the student tile in `bento-closing.tsx`. Add the Phosphor Fill glyphs.
3. **T1 Monocromo.** Copy `src/variants/estudio/*` to `src/variants/monocromo/*` (page, header, hero, heading, problem, how-it-works, showcase, pricing, closing), restyle them per the table, and add the `[data-theme="modelo-1"]` scope. Add `src/app/modelo-1/page.tsx` with the Archivo `localFont`. Add the Lucide glyphs.
4. **T2 Nuvem.** Move `src/app/versao-b/page.tsx` to `src/app/modelo-2/page.tsx` and delete `versao-b`. Rename `src/variants/estudio/*` to `src/variants/nuvem/*` and restyle. It is the closest existing layout (centred serif, vertical timeline). Replace the `estudio` theme scope with `modelo-2`. Swap the fonts to Instrument Serif and Instrument Sans, deleting the Fraunces and DM Sans files. Add the Phosphor Light glyphs.
5. **T4 Vitrine.** Copy `src/variants/bento/*` to `src/variants/vitrine/*` for the grid primitives, rebuild the hero as the split portrait, and add the scroll-snap rows. Add the `modelo-4` scope, `src/app/modelo-4/page.tsx` with Bricolage and Figtree, and the Phosphor Duotone glyphs. The portrait uses a placeholder until the owner sends the photo (blocked on the owner, not on code).
6. **T5 Revista.** Copy `src/variants/estudio/*` to `src/variants/revista/*`. Add the horizontal sticky track in how-it-works and the outlined h1. Add the `modelo-5` scope, `src/app/modelo-5/page.tsx` with Syne and IBM Plex Mono, and the Iconoir glyphs. Add an e2e assertion that the body has no horizontal overflow at 375 px with the track present.

Order rationale: slice 1 builds the shared pieces, slices 2 and 4 reuse the existing variant folders (the cheapest), and slices 3, 5 and 6 are new layouts.

## Not built

- No theme switcher or template picker UI; the client opens six URLs.
- No dark mode per template.
- No new mockup screens.
- No hand-drawn icons (no open set qualifies).
- No referral codes or tracked invites (they need API storage).
- No seat counters or countdowns.
- No Instagram embed (it is third-party JS and breaks Lighthouse 100).
- No per-template copy variants beyond what is listed above.
- No italic for Instrument Serif.
- No WhatsApp field for students.
- No 308 redirects for `/versao-b/` and `/versao-c/`.
- The Fitfolio palette is not copied, because it could not be found. Swap the T4 tokens if the owner sends the link.
