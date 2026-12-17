# IRON-205 creative direction: four IronForge landing pages

Date 2026-12-16. Audience: Brazilian personal trainers only (owner decision 2026-12-15, no student CTA). Inputs: `IRON-205-research.md` (cited as R§n and R-P<n> for its 15 testable principles), `docs/research/2026-12-15-mfit-comparison.md` (MFIT), `src/content/*.ts` (facts), fitfolio.com.br read this session (FF).

Not read: `santi issues comments IRON-205` (this agent had no shell). The owner verdict in the dispatch prompt stands in for it. If the comments add a constraint, it overrides this brief.

## 0. Product truth guardrails (binding on every page)

Source: `src/content/product.ts`, `faq.ts`, `cta.ts`. A builder must not write a claim that is missing from this list.

- **Live, claim freely:** workout builder with block periodization (mesocycle); one plan assigned to many students at once (a whole class on **Pro only**); execution video library; student management; diet built and assigned by the trainer in the panel; a workout ended halfway still counts in history and frequency; student app on iOS and Android showing today's workout with video, plus history and the frequency map.
- **Coming soon, always tagged "em breve":** one-tap set log with load progression; lock-screen timer and widget; machine swap, RPE and pain; Apple Saúde and Health Connect; diet in the student app; recurring billing; anamnese and PAR-Q; retention radar; AI draft plan.
  - **The one-tap log is "em breve".** Every page may show it in a phone screen, but the caption or a dashed sticker reads "Registro em um toque · em breve". The north-star line "registra a série em um toque" never appears as a live claim.
- **Prices (`PLANS`):** Grátis R$ 0, up to 2 students. Essencial R$ 39,90/month, unlimited students. Pro R$ 49,90/month, unlimited students, plus whole-class assignment and priority support. Annual: R$ 399 and R$ 499 (pay 10, use 12). Early access locks the price.
  - The MFIT doc's 4-tier grid (12,90 to 69,90) is outdated. Do not use it.
- **Offer:** "30 dias grátis, sem cartão". Refund 100% within 30 days of the first charge. The student never pays.
- **Real proof:** one pilot trainer with 200+ students (pilot, Dec 2026). Every other number, name, rating or photo is a placeholder (section 6).
  - `testimonials.ts` (Thiago, Camila, Renato) is placeholder content too.
- **Never name a competitor on the page** (MFIT §1, CBAP art. 32). "Planilha", "PDF" and "WhatsApp" are generic tools, not competitors, so they may be named.
- **"Em 1 minuto"** for the class assignment is a target, not a measurement. It is placeholder P-TIME until someone times a real run on the pilot account. Until then the live wording is "numa atribuição só".

## 1. Shared system

### 1.1 Brand mark
- **No IronForge icon exists yet.** `ironforge-app/assets/icon.png` is the Expo default grid. This brief therefore defines a placeholder mark (P-MARK).
- **The mark:** a rounded square (radius 28% of its side), filled with the page's mark colour. Inside are three vertical bars, bottom-aligned, rising left to right in heights 40% / 65% / 90% of the inner box. Each bar is 16% of the side wide, with gaps of 9%.
  - The bars read as load progression and as a bar chart.
  - Build it as an inline SVG component `IronForgeMark` (`viewBox 0 0 48 48`, `fill="currentColor"` for the bars, tile colour as a prop).
- **Header:** the mark at 32 px, then the wordmark "IronForge" in the page font at 18 px / 700, 8 px gap. The whole group links to `#topo` (`aria-label="IronForge, início"`).
- **Big brand mark, once per page:** the wordmark "IronForge" set solid (never outlined) in the page font at 800 weight, or 700 for Ubuntu.
  - Size: `font-size: clamp(64px, 19vw, 280px)`, `letter-spacing: -0.04em`, `line-height: .8`.
  - It spans the content width, with the mark at the same cap height before it.
  - Placement differs per page (see (e) in each page section). It is decorative and duplicates the header, so mark it `aria-hidden="true"`. The footer keeps a text "IronForge" for screen readers.
- **Mark colours:** Verde: ink tile, lime bars. Placar: orange tile, ink bars. Vitrine: cobalt tile, white bars. Bento: violet tile, white bars.

### 1.2 Pill buttons (only shape allowed)
| Kind | Height | Padding | Type | Fill / text | Border |
|---|---|---|---|---|---|
| Primary | 56 px (mobile full width, desktop auto) | 0 28 px | 17 px / 700 | page accent fill, text per page (below) | Verde only: 2 px ink |
| Secondary | 48 px | 0 24 px | 16 px / 600 | transparent, ink text | 1.5 px ink at 100% |
| Compact (header, sticky) | 44 px | 0 18 px | 15 px / 700 | as primary | as primary |
| Choice (form, quiz, calculator) | 44 px | 0 18 px | 15 px / 600 | white, ink text; checked = accent fill + accent-paired text | 1.5 px `#D0D3D9`; checked none |

- **Common to all kinds:** `border-radius: 999px`.
- **Focus:** `outline: 3px solid <ink>; outline-offset: 3px`. On a dark band the outline is white.
- **Hover and active:** hover darkens the fill 8% with `color-mix(in oklab, accent, black 8%)`; active is `translateY(1px)`. No shadows on buttons.
- **Accent-paired text:** Verde: ink #01160E on lime. Placar: ink #17120F on #FF5B14 (about 6.1:1). Vitrine: white on #1F3BFF (6.7:1). Bento: white on #5B3DF5 (6.1:1).
- **Sublabel:** directly under every primary button, at most 12 px gap (R-P3). 14 px / 500, muted ink, preceded by a 16 px check icon (Phosphor `Check`, already in `src/components/icons/phosphor.tsx`).
  - Text: "30 dias grátis, sem cartão", from `COACH_CTA_SUBLABEL`.
- **Labels:** primary is always `COACH_CTA` ("Quero meu acesso antecipado") linking to `#acesso-antecipado`. The compact variant reads "Acesso antecipado". Secondary is always "Ver como funciona" linking to the page's mechanism anchor `#como-funciona`.

### 1.3 Type scale per font

Load each family with `next/font/google`, `display: swap`, latin subset, only the weights listed. Apply `font-variant-numeric: tabular-nums` to every price, count, kg, time and stat (R§5, R-P11).

Figtree and Ubuntu may lack `tnum`. If the computed feature is absent, give each changing number `min-width` in `ch` so it does not jitter.

| Token | Inter (Placar) | Ubuntu (Verde) | Figtree (Vitrine) | Manrope (Bento) |
|---|---|---|---|---|
| Weights loaded | 400, 600, 700, 800 (variable) | 400, 500, 700 | 400, 600, 700, 800 (variable) | 500, 600, 700, 800 (variable) |
| h1 | `clamp(2.25rem, 1.7rem + 2.6vw, 4.25rem)`, lh 1.04, 800, ls -0.03em | `clamp(2.125rem, 1.6rem + 2.4vw, 3.875rem)`, lh 1.08, 700, ls -0.015em | `clamp(2.25rem, 1.7rem + 2.6vw, 4.125rem)`, lh 1.06, 800, ls -0.02em | `clamp(2.125rem, 1.6rem + 2.5vw, 4rem)`, lh 1.05, 800, ls -0.03em |
| h2 | `clamp(1.75rem, 1.4rem + 1.6vw, 2.875rem)`, lh 1.1, 800 | `clamp(1.625rem, 1.3rem + 1.4vw, 2.625rem)`, lh 1.15, 700 | `clamp(1.75rem, 1.4rem + 1.6vw, 2.75rem)`, lh 1.12, 800 | `clamp(1.625rem, 1.3rem + 1.5vw, 2.75rem)`, lh 1.1, 800 |
| h3 | 20 to 24 px, 700 | 20 to 23 px, 700 | 20 to 24 px, 700 | 19 to 23 px, 700 |
| body | 16 to 18 px, lh 1.55, 400 | 16 to 18 px, lh 1.6, 400 | 17 to 18 px, lh 1.55, 400 | 16 to 18 px, lh 1.6, 500 |
| small / micro | 14 / 13 px, 500 | 14 / 13 px, 500 | 14 / 13 px, 600 | 14 / 13 px, 600 |
| number display | `clamp(3.5rem, 2rem + 6vw, 7.5rem)`, lh .9, 800 | `clamp(3rem, 2rem + 4.5vw, 6rem)`, lh .95, 500 | `clamp(3rem, 2rem + 4.5vw, 6rem)`, lh .95, 800 | `clamp(3rem, 2rem + 5vw, 6.5rem)`, lh .9, 800 |

- **Measure:** body at most 60ch, h1 at most 16ch, h2 at most 22ch.
- **Two-tone headline:** written in this brief as `[ink part] / {accent part}`. The accent part is a `<span>` inside the same `<h1>`/`<h2>`.
  - Verde renders it as ink text on a lime highlight: `background: #C6F432; border-radius: .2em; padding: 0 .12em; box-decoration-break: clone`. Lime text on white fails contrast (R§3).
  - Placar renders it in #C2410C (about 5.2:1 on white, computed here).
  - Vitrine renders it in #1F3BFF; Bento in #5B3DF5.

### 1.4 Spacing and section cap
- **Scale (px):** 4, 8, 12, 16, 24, 32, 48, 64, 80.
- **Section padding:** `padding-block: clamp(48px, 4vw + 32px, 88px)`. The 88 px cap is hard; no section exceeds it and there are no extra margins between sections.
  - Hero top: 24 px on mobile, 48 px on desktop.
  - Section header block to content: 24 px on mobile, 40 px on desktop.
- **Container:** `max-width: 1200px; padding-inline: 20px` (375 px) and 40 px (≥1024 px).
- **Overflow:** `overflow-x: clip` on every section that holds a fan or a sticker, so nothing scrolls horizontally.
- **Mobile sticky bar:** add `padding-bottom: 88px` to `<body>` so the bar never covers the footer.

### 1.5 Components
- **Phone (`Phone`).** CSS frame around real HTML screens, never a raster (MFIT §2 weakness).
  - Width 232 px at 375 px and 300 px at ≥1024 px; `aspect-ratio: 9/19.5`.
  - Bezel 9 px ink, `border-radius: 44px`, inner radius 36 px, 22 px island at top centre.
  - Shadow (MFIT §3.4): `0 2px 4px rgba(0,0,0,.08), 0 12px 24px rgba(0,0,0,.10), 0 40px 80px rgba(0,0,0,.12)`.
  - Screens reuse `src/components/mockups/app-mockups.tsx`: `AppHomeMockup` (Treino de hoje), `WorkoutMockup`, `ProgressMockup`. Panel screens reuse `panel-mockups.tsx`: `DashboardMockup`, `PlanBuilderMockup`, `StudentsMockup`.
  - One new screen, `AssignMockup`: copy `StudentsMockup` and add checkboxes, a "Turma 18h · 24 alunos" chip and a bottom button "Atribuir para 24 alunos".
  - Screen text is real text in `aria-hidden` mockups. The phone has `role="img"` and an `aria-label` describing the screen.
- **Phone fan (`PhoneFan`).** Three phones.
  - Centre phone: `z-index: 3`, no rotation, full size.
  - Left phone: `transform: translateX(-56%) rotate(-9deg) scale(.86)`, transform-origin bottom centre, `z-index: 2`. Right phone: the mirror, with `translateX(56%)` and `rotate(9deg)`.
  - At 375 px the wrapper is 100% wide. The centre phone is 216 px and the side phones are cropped by `overflow-x: clip` on the section, with about 70 px visible on each side.
  - At 1440 px the wrapper is 640 px wide and the centre phone is 300 px.
  - Default screens: left `ProgressMockup`, centre `AppHomeMockup`, right `WorkoutMockup`. Pages override this.
- **Sticker (`Sticker`).** Rounded-rect label, radius 12 px, padding 8 by 12, 14 px / 700, accent fill with the accent-paired text.
  - Rotated between -6deg and 6deg, set per instance. At most 3 per page.
  - Absolutely positioned against the phone or fan; never over the h1.
  - The "em breve" variant is a white fill with a 1.5 px dashed ink border and ink text (MFIT §3.3).
- **QR (`DemoQr`).** Pre-generated static SVG committed at `public/qr/demo.svg` (generate once with any QR CLI; no runtime library). It points to `SITE_URL` + `/demo/`, a placeholder URL (P-QR).
  - Shown only at `@media (min-width: 1024px)`: 120 px QR in a white card with 1 px `#E3E5EA` border and radius 20.
  - Label "Aponte a câmera" (14 px / 700) and "Abra o app do aluno no seu celular" (13 px).
  - Mobile shows store badges instead (R-P12).
- **Store badges (`StoreBadges`).** Official App Store and Google Play badge SVGs downloaded from Apple Marketing Tools and the Google Play badge page into `public/badges/`, 44 px tall, 12 px gap.
  - Under them: "★ 4,8 na App Store · ★ 4,7 no Google Play" (13 px, ink, stars as text "★" in accent where the contrast passes, otherwise ink). These ratings are placeholder P-RATING.
  - Links are `href="#"` placeholders (P-STORE). Label "Baixar na App Store" / "Disponível no Google Play" via `aria-label`.
- **Avatar stack (`AvatarStack`).** Five 40 px circles overlapping by -12 px, each with a 2 px white ring, from local webp photos (P-AVATAR).
  - Text beside it: "+200 alunos no piloto" (real) or a page-specific line.
- **Lead form (shared, the only client JS: existing `public/lead-form.js`).**
  - Section `id="acesso-antecipado"`.
  - Step 1 legend "Seu acesso em 2 passos · 1 de 2". Fields: "Seu nome" (`autocomplete=name`) and "Seu e-mail" (`type=email`, `autocomplete=email`). Inputs are 56 px tall, 16 px font, radius 14, 1.5 px border `#C9CDD4`, labels above. Button "Continuar" (primary pill).
  - Step 2 legend "Quantos alunos você atende hoje? · 2 de 2". Choice pills (radio): "Até 15", "16 a 40", "41 a 100", "Mais de 100". Submit is the primary pill "Quero meu acesso antecipado" with the sublabel. A text link "Voltar" sits on the left.
  - Microcopy under the form: "Sem spam. Só avisamos quando seu acesso abrir. Dados tratados conforme a LGPD."
  - Loading: the button shows "Enviando…" with `aria-busy="true"`.
  - Success (replaces the form, `role="status"`): "Pronto! Você está na lista." / "Avisamos no seu e-mail quando seu acesso abrir. São 30 dias grátis, sem cartão."
  - Error (`role="alert"`): "Não deu para enviar agora. Confira sua conexão e tente de novo." Field errors: "Digite seu nome", "Digite um e-mail válido", "Escolha uma faixa".
- **Mobile sticky CTA (`StickyCta`).** Visible only below 768 px.
  - A fixed bottom bar, 72 px tall, white with `0 -8px 24px rgba(0,0,0,.08)`, holding the compact primary pill "Quero meu acesso antecipado" at full width and the 12 px sublabel above it.
  - It appears after the hero: `@supports (animation-timeline: scroll())` animates `translate` 100%→0 with `animation-timeline: scroll(root); animation-range: 70vh 90vh`.
  - Fallback (no support): always visible. Reduced motion: always visible, no animation. Vendor evidence only (R§4): flagged as a test.
- **Desktop header.** Sticky, 64 px, white at 92% with `backdrop-filter: blur(12px)`, 1 px bottom border `#ECEEF2`.
  - Contents: mark plus wordmark, nav links "Como funciona", "Preços", "Dúvidas" (44 px targets), and the compact primary pill.
  - At 375 px the header is 56 px: mark plus wordmark, and only the compact pill "Acesso antecipado". No nav and no burger; ponytail, a 3-link nav does not need a menu.
- **FAQ.** Native `<details>`/`<summary>`, 56 px min summary height, a plus icon that rotates 45deg on `[open]`, copy taken verbatim from `faq.ts`. Each page picks 5.
- **Footer (shared skeleton).**
  - Text "IronForge", the links "Política de Privacidade" and "Termos", and "© 2026 IronForge".
  - "Feito para personal trainers no Brasil."
  - The page's big brand mark when that page places it in the footer.

### 1.6 Image sourcing rule
- **Source:** free-licence stock only (Unsplash or Pexels licence).
- **Process:** download, crop, and convert to webp at quality 78 with `sharp` or `cwebp`. Widths 480 and 960 go to `public/photos/<page>/<name>-480.webp` and `-960.webp`.
- **Markup:** `<img>` with `width`, `height`, `srcset`, `sizes`, `loading="lazy"`, `decoding="async"`, and pt-BR `alt` describing the person and action. Never hotlink.
- **Licence log:** record source URL and photographer in `public/photos/CREDITS.md`.
- **LCP rule:** no photo in the first viewport larger than 64 px, so the h1 stays the LCP element. Hero photos are avatars only.
- **Casting:** Brazilian-looking trainers and students, real gyms, no shirtless or "fitness model" cliché. Within a page, warm natural light and similar grading.

### 1.7 Accessibility minimums
- **Contrast:** AA everywhere, 4.5:1 body and 3:1 large text and UI. Ratios are hand-computed (R§3). Automated axe runs in e2e at 375 and 1440 and is the gate.
- **Touch and inputs:** targets ≥ 44 by 44 px; inputs at 16 px; no hover-only content (R-P13).
- **Headings:** one `<h1>`; `<h2>` per section in order.
- **CSS-state widgets** (radio, checkbox): real `<input>`s inside a `<fieldset>` with a `<legend>`, keyboard operable, focus visible. The result text sits in an `aria-live="polite"` region that is static HTML whose visibility CSS toggles. Screen readers also get the full result list in the DOM order.
- **Motion:** every animation sits inside `@media (prefers-reduced-motion: no-preference)` and `@supports`. The fallback is the final static frame.
- **Decorative elements:** stickers duplicating nearby text are `aria-hidden`; stickers carrying unique info are real text.
- **Language and links:** `lang="pt-BR"`; skip link "Pular para o conteúdo".

## 2. Verde, `/modelo-1/`: "O dia do personal" (day-in-the-life timeline)

Tokens:
- Canvas #FFFFFF; surface #F3F8F1; ink #01160E; muted #3C4D45.
- Accent lime #C6F432 (fill only, ink on it). Mint #74C69D only as a fill inside phone screens and progress bars.
- Hairline #E2E8E3. Font Ubuntu.
- Dark band: the "18h" timeline step, ink background.

### (a) Model, device, rationale
- **Model:** product-led scroll story, light. One idea per screen (R§2, More Nutrition and Roveia technique) and product UI as the visual (Fitonist, R§2.1).
- **Device:** a timeline of one trainer's day, 06h to 22h. At each hour the visitor sees what IronForge does for the trainer or the student.
- **Rationale:**
  - The buyer's pain is time, not features (R§3 buyer note).
  - A day in the life shows the 1-assignment mechanism as a sequence, not a card grid (R-P5), and puts the student app in context ("will my students use it", R§3).
  - Lime on light is uncommon among BR incumbents (Tecnofit and Nexur sell modules, R§1). Green carries health and "go" (R§3).
  - Overrides the research's dark default per the owner. Darkness survives only as one band.

### (b) Information architecture
1. **Hero:** who it is for and what changes today. *"Isso é para mim e muda meu dia?"*
2. **Proof strip:** is it real? *"Alguém usa?"*
3. **Timeline, 5 steps (06h, 07h, 12h, 18h dark band, 22h):** the mechanism. *"Como fica minha rotina com isso?"*
4. **What the student sees:** a phone with today's workout, the video and history. *"Meu aluno vai conseguir usar?"*
5. **Offer and price:** a compact single row. *"Quanto custa e qual o risco?"*
6. **FAQ** (5): remaining objections.
7. **Form `#acesso-antecipado`** plus the big brand mark: conversion.
8. **Footer.**

### (c) Copy (pt-BR)
**Hero**
- Eyebrow (13 px, muted): "Para personal trainer com muitos alunos"
- h1: `[Monte o treino uma vez.] / {A turma inteira recebe.}`
- Sub: "Você monta e periodiza no painel. Cada aluno abre o app e vê o treino do dia com vídeo, sem pedir a ficha no WhatsApp."
- Primary CTA, sublabel, secondary CTA as in 1.2.
- Avatar stack line: "Piloto com um personal de mais de 200 alunos"
- Stickers on the phone:
  - lime "Treino de hoje em 5 segundos"
  - dashed "Registro em um toque · em breve"

**Proof strip** (one line, 3 facts separated by "·"):
- "200+ alunos no piloto · iOS e Android · treino pela metade conta"
- Footnote: "Piloto, dez/2026."

**Timeline**
- h2: `[Um dia seu,] / {com o IronForge no meio}`
- 06h: h3 "Monta o mesociclo antes do primeiro aluno"
  - Body: "Builder com periodização por blocos e biblioteca de vídeos de execução. A ficha fica pronta uma vez só."
  - Screen: `PlanBuilderMockup`.
- 07h: h3 "Atribui para a turma inteira de uma vez"
  - Body: "Escolha a turma, confira e atribua. Cada aluno recebe a própria cópia, que não muda se você editar o modelo depois."
  - Caption: "Turma inteira no plano Pro."
  - Screen: `AssignMockup`.
- 12h: h3 "Seu aluno abre o app e já sabe o que treinar"
  - Body: "Treino do dia na primeira tela, com o vídeo de cada exercício. Acabou o “qual é o treino de hoje?”."
  - Screen: `AppHomeMockup`.
- 18h (dark band): h3 "Treinou pela metade? Conta."
  - Body: "O IronForge mede constância, não completude. Treino encerrado no meio entra no histórico e no mapa de frequência."
  - Big number "1 de 1" with label "dia contado, mesmo parcial".
  - Screen: `ProgressMockup` with heatmap.
- 22h: h3 "Você fecha o dia sem copiar planilha"
  - Body: "Dieta montada por você no mesmo painel. Lista de alunos num lugar só. Seu tempo vai para o aluno, não para o arquivo."
  - Screen: `DashboardMockup`.
  - Inline CTA under it: primary pill and sublabel.

**Student section**
- h2: `[O que o seu aluno vê] / {no celular}`
- Bullets (check icons):
  - "Treino do dia na primeira tela"
  - "Vídeo de execução em cada exercício"
  - "Histórico e mapa de frequência"
  - "Dieta no app · em breve"
  - "Registro de série em um toque · em breve"
- Badges and QR (desktop) under the bullets. Caption: "O aluno não paga nada. Nunca."

**Offer row**
- h2: `[Pague pelo plano,] / {não por aluno}`
- Row:
  - "Grátis · até 2 alunos · R$ 0"
  - "Essencial · alunos ilimitados · R$ 39,90/mês"
  - "Pro · turma inteira de uma vez · R$ 49,90/mês"
- Microcopy: "30 dias grátis, sem cartão. Devolvemos 100% em até 30 dias da primeira cobrança. Quem entra no acesso antecipado trava o preço."

**FAQ picks:** "Quem paga: o personal ou o aluno?", "Tem teste grátis?", "Se o aluno não terminar o treino, conta?", "E se eu já uso outra ferramenta ou planilha?", "Meus dados e os dos meus alunos estão seguros?"

**Form header**
- h2: `[Comece amanhã às 06h.] / {Garanta seu acesso.}`
- Sub: "Dois passos, menos de um minuto."

### (d) CTA map
| # | Place | Element | Weight |
|---|---|---|---|
| 1 | Header | compact primary "Acesso antecipado" | primary |
| 2 | Hero | primary, sublabel, secondary "Ver como funciona" → `#como-funciona` (timeline) | primary + secondary |
| 3 | After 22h step | primary and sublabel | primary |
| 4 | Offer row | primary and sublabel | primary |
| 5 | Form | step 1 "Continuar", step 2 submit | primary |
| 6 | Mobile | sticky bar after hero | primary |

Secondary appears only in the hero. There is one destination for all primaries (R-P2).

### (e) Layout
- **Hero.**
  - 375: header 56. Eyebrow, h1 (3 lines), sub (4 lines at 16 px), primary full width, sublabel, secondary full width, avatar stack row. Then the phone (232 px, centred, `AppHomeMockup`). Its top 180 px sits above the 667 fold: the phone starts at about 470 px.
    - Lime sticker at the phone's top right (rotate 5deg, overlaps the bezel by 24 px).
    - Dashed sticker at the bottom left (rotate -4deg).
  - 1440: 12-column grid, text in columns 1 to 6 (vertically centred), single phone in columns 8 to 11 at 300 px, stickers same positions.
    - Behind the phone, a 420 px lime circle at 100% opacity, centred 40 px below the phone centre. It is the only decorative shape on the page.
    - Hero height: content plus 48 px top and 64 px bottom; no `100vh`.
- **Proof strip.** Surface #F3F8F1 band, 56 px tall, one centred line, 14 px / 500. At 375 the line wraps to 2 lines.
- **Timeline `#como-funciona`.**
  - 375: a vertical rail (2 px ink line) at x = 28 px. Each step is a 56 px lime pill time badge on the rail ("06h", ink text 15 px / 700), the h3 and body to its right (padding-left 64 px), then a 200 px phone or a 100%-wide panel mockup in a 16 px-radius surface card below the text. Steps are 48 px apart.
    - Photos: step 06h shows trainer photo `verde/trainer-desk` (4:5, 120 px wide) floated right of the h3. Step 12h shows `verde/student-gym` the same way.
  - 1440: two columns. Left (columns 1 to 6): the rail and the steps, each step `min-height: 70vh` to create scroll room. Right (columns 8 to 11): a sticky phone (`top: 120px`) holding the five screens stacked.
    - Screen swap: each step declares `view-timeline-name: --s1…--s5`; the section has `timeline-scope: --s1, --s2, --s3, --s4, --s5`. Screen n runs `animation: show linear both; animation-timeline: --sn; animation-range: entry 40% exit 40%` (opacity 0→1→0).
    - Fallback (no `@supports (animation-timeline: view())` or reduced motion): hide the sticky phone, show the inline per-step mockups as at 375.
    - Panel screens (06h, 07h, 22h) show inside a 560 px-wide browser-frame card instead of the phone in the sticky slot. Panel screens use the frame from `Mockup` in `mockup.tsx`.
  - 18h dark band: the step breaks out to full bleed, ink background, white text, lime big number "1 de 1" (number display), rail colour lime in this band, padding-block 64/80 px.
    - The 1440 sticky phone keeps sticking over it (same column).
- **Student section.** 375: phone fan (left `ProgressMockup`, centre `WorkoutMockup` with video frame, right `AppHomeMockup`), then bullets, then badges. 1440: fan in columns 1 to 6, bullets plus badges plus QR card in columns 8 to 12. The QR card sits beside the badges.
- **Offer row.**
  - 375: three stacked rows, 1 px hairline separators, plan name 700 left and price right (tabular). Pro row has a lime "Recomendado" pill.
  - 1440: the same rows inside a single 880 px-wide table-like block (`<dl>`), CTA to the right of the block.
  - Not cards: the rows are a list (R-P6).
- **FAQ.** Single column, max 760 px.
- **Form plus brand mark.** 375: h2, sub, form card (white, 1 px hairline, radius 24, padding 20). The big brand mark "IronForge" (ink, lime bars mark) sits below the form, bleeding off the right edge (`overflow-x: clip`). 1440: form in columns 1 to 5, big brand mark in columns 6 to 12, bottom-aligned with the form.

### (f) Motion
- **Timeline:** the screen swap above.
- **Rail fill:** a lime overlay on the rail grows with `scaleY` via `animation-timeline: view()` on the section (range cover 0% to cover 100%).
- **Hero phone:** a 2 s fade-up with 12 px translate, once on load. It never touches the h1.
- **Reduced motion:** none of the above; the final state shows.

### (g) Placeholders on this page
P-MARK, P-AVATAR (5), P-PHOTO verde/trainer-desk, P-PHOTO verde/student-gym, P-RATING, P-STORE, P-QR, P-TIME (not used; Verde says "de uma vez").

### (h) Unmistakably different
Verde is the only page organised by clock time: a vertical rail with hour pills, plus a sticky phone that changes screen with scroll. It is the only page with lime highlight headlines and a lime circle behind the hero phone, and the only one whose dark band is a step inside the story rather than a standalone section.

## 3. Placar, `/` and `/modelo-3/`: "Planilha + WhatsApp × IronForge" (named enemy as a scoreboard)

Tokens:
- Canvas #FFFFFF; surface #FFF4EE; ink #17120F; muted #574F4A.
- Orange fill #FF5B14 (ink text on it). Orange text #C2410C (5.2:1 on white). Hairline #EEE4DE. Font Inter.
- Dark band: the scoreboard, ink background, orange and white numbers. Orange on ink is about 6:1 and passes.

### (a) Model, device, rationale
- **Model:** scoreboard and numbers page, closest to the Fitfolio family the owner pointed to (FF: orange, phone fan, stickers).
- **Device:** a named enemy, "Planilha + WhatsApp", played as a match against IronForge on a scoreboard. Each row is a round (sending the workout, the student finding today's workout, the partial workout, the video) with a concrete count.
- **Rationale:**
  - TrueCoach's "glue-it-together" enemy (R§1) and R-P4 (three concrete artefacts) apply.
  - Numbers are this palette's native register (R§3 Placar).
  - Counts are true by construction: 1 assignment versus N messages. Time figures are footnoted placeholders, so no invented outcome stats (R-P7).
  - `/` is the root: this page carries the bulk of Instagram traffic. It therefore gets the shortest path to the form and the price shown early (Future, R§1 "show the price").

### (b) Information architecture
1. **Hero** with phone fan: outcome plus offer. *"O que é e quanto me custa começar?"*
2. **Enemy intro:** naming the mess. *"Isso é a minha rotina?"*
3. **Scoreboard (dark band) `#como-funciona`:** four rounds. *"Na prática, o que melhora?"*
4. **How it works in 3 moves:** a numbered horizontal sequence, not cards. *"Quanto trabalho para começar?"*
5. **Testimonials with the number as headline** (Everfit, R§1): *"Gente como eu usa?"*
6. **Price board:** *"Quanto custa?"*
7. **FAQ** (5).
8. **Form**, then a big brand mark band.
9. **Footer.**

### (c) Copy (pt-BR)
**Hero**
- Eyebrow sticker-pill (orange fill, ink text, 13 px / 700, not rotated): "30 dias grátis · sem cartão"
- h1: `[Sua ficha chega para] / {200 alunos} [numa atribuição só.]` (three-part: ink / orange-text / ink)
- Sub: "Monte e periodize no painel. O aluno abre o app, vê o treino do dia com vídeo e treina. Você para de mandar ficha por mensagem."
- CTAs as in 1.2.
- Avatar line: "+200 alunos no piloto"
- Stickers:
  - orange "Treino de hoje · 5 s"
  - orange "Parcial conta ✓"
  - dashed "1 toque por série · em breve"

**Enemy intro**
- h2: `[Planilha, PDF e WhatsApp] / {não são um sistema.}`
- Three short lines with Phosphor icons (`FileXls`, `FilePdf`, `ChatCircle`), each 1 line:
  - "Planilha que você copia aluno por aluno."
  - "PDF que o aluno perde no meio das conversas."
  - "WhatsApp cheio de “qual é o treino de hoje?”."

**Scoreboard**
- h2 (white): `[O placar da sua semana] / {com 40 alunos}`
- Header row: "Planilha + WhatsApp" | "IronForge"
- Round 1 "Enviar o treino da semana": "40 mensagens" | "1 atribuição"
- Round 2 "Aluno achar o treino do dia": "1 pergunta por aluno" | "0, abre no app"
- Round 3 "Treino feito pela metade": "não conta" | "conta na frequência"
- Round 4 "Vídeo do exercício": "link solto" | "em cada exercício"
- Final row: "Tempo por semana*" | "~1h20 → minutos". Footnote: "*Estimativa de exemplo: 2 min por ficha enviada à mão × 40 alunos. Placeholder para aprovação."
- Under the board: primary CTA plus sublabel (white sublabel on ink).

**3 moves**
- h2: `[Três movimentos] / {e a turma está treinando}`
- "1 · Monte": "Ficha com periodização por blocos e vídeos de execução."
- "2 · Atribua": "Para um aluno ou para a turma inteira de uma vez (Pro). Cada aluno recebe uma cópia congelada."
- "3 · Acompanhe": "Histórico e mapa de frequência de cada aluno, inclusive o treino parcial."

**Testimonials** (placeholders P-TESTI from `testimonials.ts`, each with photo)
- h2: `[Quem já trocou] / {a planilha}`
- Card headline = `stat` ("62 fichas atribuídas em uma tarde" and the rest), then the quote, name, role, city, and "62 alunos".
- Label above the row: "Depoimentos de exemplo · placeholder para aprovação" (visible only in this approval build; removed when real).

**Price board**
- h2: `[Preço no placar,] / {sem letra miúda}`
- Rows:
  - Grátis R$ 0 · até 2 alunos
  - Essencial R$ 39,90/mês · ilimitados
  - Pro R$ 49,90/mês · ilimitados + turma inteira (sticker "Recomendado")
- Annual toggle via radio pills "Mensal" / "Anual (pague 10, use 12)". Annual shows R$ 399 / R$ 499 per year.
- Microcopy: "Sem taxa de adesão. O aluno não paga nada. Rede para academias · em breve."

**FAQ picks:** "Quanto custa?", "Tem teste grátis?", "Quem paga: o personal ou o aluno?", "Como atender mais alunos sem perder qualidade?", "O IronForge é para personal ou para academia?"

**Form header**
- h2: `[Vire o placar] / {a partir desta semana}`
- Sub: "Deixe nome e e-mail. Avisamos quando seu acesso abrir."

### (d) CTA map
| # | Place | Element |
|---|---|---|
| 1 | Header | compact primary |
| 2 | Hero | primary, sublabel, secondary → `#como-funciona` (scoreboard) |
| 3 | Under scoreboard (dark band) | primary on ink: orange fill, ink text, white sublabel |
| 4 | Price board | primary under the board |
| 5 | Form | steps |
| 6 | Mobile | sticky bar |

### (e) Layout
- **Hero.**
  - 375: eyebrow pill, h1 (4 lines at 36 px), sub, primary, sublabel, secondary, avatar line. The phone fan (centre 216 px) starts at about 500 px, so its top 160 px is inside the fold.
    - The orange sticker "Treino de hoje · 5 s" sits on the centre phone top right (rotate 6deg). "Parcial conta ✓" sits on the left phone (rotate -5deg). The dashed sticker sits on the right phone bottom (rotate 3deg).
  - 1440: centred layout. h1 centred at max 18ch, sub centred at max 56ch, CTAs in one row centred. Fan below: 640 px wrapper, centre phone 300 px, the fan's lower 35% cropped by the section bottom edge (a cut-off fan reads "continues", FF).
    - Surface #FFF4EE is a 60%-height band behind the fan's lower half.
- **Enemy intro.** 375: h2 plus three icon rows (icon 28 px in a 44 px orange circle with ink icon). 1440: h2 in columns 1 to 5, the three rows in columns 7 to 12, each row 72 px tall with a hairline between.
- **Scoreboard (dark band, full bleed, ink).**
  - 375: header labels as two 13 px uppercase columns. Each round has its title in 14 px muted white on a full-width line, then two cells side by side: the left cell white-at-60% text with strikethrough-free 22 px / 700, the right cell orange text 22 px / 800. Rows are separated by 1 px white at 12%.
  - 1440: a 3-column grid (`2fr 1.5fr 1.5fr`): round title, enemy value, IronForge value, 28 px values, row height 88 px. The final row uses number display size for "~1h20 → minutos" spanning both value columns.
  - A small phone (200 px, `AppHomeMockup`) overlaps the board's top-right corner by 40% at 1440 only.
- **3 moves.** 375: three stacked rows, each a 64 px orange number circle with ink text "1", the title, and one line. 1440: one horizontal row of three steps joined by a 2 px ink connector line, `PlanBuilderMockup` (browser frame, 720 px) centred below. Not equal cards: number plus text, no boxes.
- **Testimonials.**
  - 375: horizontal scroll-snap row (`overflow-x: auto; scroll-snap-type: x mandatory`), each item 85% wide. Photo 4:5 at top (P-PHOTO placar/testi-1..3), stat headline 24 px / 800 in orange-text #C2410C, quote, name block. This is the only intended horizontal scroller and it is inside its own container.
  - 1440: three items in a row with a staggered top offset (0, 40, 16 px) so they do not read as a flat grid.
- **Price board.** Surface #FFF4EE section. 375: radio pill toggle centred, then three rows like a league table (position number "1 2 3" in muted, plan, students, price right-aligned tabular 28 px / 800). 1440: an 880 px centred board; the Pro row has an orange left bar of 6 px and the sticker.
- **Form.** 375: h2, sub, form card. 1440: form card at 560 px centred.
- **Big brand mark band.** Under the form, a white band with the orange-tile mark (96 px) and the wordmark "IronForge" at clamp size in ink, left-aligned, with its baseline cropping 10% at the bottom edge of the band.
- **Footer.**

### (f) Motion
- **Scoreboard rows:** each row's IronForge value animates `opacity` 0→1 and `translateY` 8→0 with `animation-timeline: view(); animation-range: entry 20% entry 70%`. The stagger comes naturally from row position.
- **Hero fan:** side phones rotate from 0 to ±9deg on load over 600 ms, ease-out. Under reduced motion they appear at their final angle.
- **Annual toggle:** `:has(#anual:checked)` swaps the price spans with no transition.

### (g) Placeholders
P-MARK, P-AVATAR (5), P-TESTI (3 names, quotes and stats), P-PHOTO placar/testi-1..3, P-WEEKTIME ("~1h20" and the 2 min/ficha assumption), P-RATING, P-STORE (badges in the footer only, on mobile and desktop, next to "Seu aluno baixa aqui"), P-QR (not used on Placar).

### (h) Unmistakably different
Placar is the only page with an "against" structure, two columns of enemy versus IronForge on an ink scoreboard, and the only centred hero with a cut-off three-phone fan. It is the only page showing testimonials with the number as the headline and a league-table price board.

## 4. Vitrine, `/modelo-4/`: "Calcule sua carteira" (ROI calculator, CSS-only)

Tokens:
- Canvas #FFFFFF; surface #F3F5FF; ink #0B1033; muted #464C6B.
- Accent cobalt #1F3BFF (text and fill, white on it). Hairline #E3E6F2. Font Figtree.
- Dark band: the calculator result band, cobalt background, white text.

### (a) Model, device, rationale
- **Model:** showcase and demo split-screen. The trainer panel (desktop browser frame) on one side, the student phone on the other, joined visually by the assignment.
- **Device:** a CSS-only ROI calculator. The trainer picks a student count and sees cost per student and hours of hand-sending avoided.
- **Rationale:**
  - Cobalt is the finance and B2B convention (R§3); this page targets the trainer who evaluates money ("Recommended default for buyer trust: Vitrine", R§3).
  - The calculator turns the public price into a per-student figure, an honest number derived from `PLANS`.
  - The split shows both sides of the B2B2C at once.
  - The QR lets the trainer see the student app on their own phone in 10 seconds (R§4, R-P12); store badges and ratings mirror the incumbents' only public proof (Tecnofit 4.7, R§1).

### (b) Information architecture
1. **Hero split:** panel plus phone. *"O que eu vejo e o que meu aluno vê?"*
2. **"Dois lados" walkthrough `#como-funciona`:** three linked pairs (montar ↔ treino do dia; atribuir ↔ vídeo; acompanhar ↔ frequência). *"Como os dois lados se conectam?"*
3. **Calculator (cobalt band):** *"Vale o dinheiro para a minha carteira?"*
4. **Try the student app:** QR (desktop) or badges plus ratings (mobile). *"Posso ver o app agora?"*
5. **Proof:** pilot plus two placeholder testimonials with photos. *"É confiável?"*
6. **FAQ** (5).
7. **Form**, with the big brand mark beside it.
8. **Footer.**

### (c) Copy (pt-BR)
**Hero**
- Eyebrow: "Painel para você · app para o aluno"
- h1: `[Você monta no painel.] / {Seu aluno treina no app.}`
- Sub: "Periodize, atribua para muitos alunos de uma vez e acompanhe a frequência. Do outro lado, o aluno vê o treino do dia com vídeo. O aluno não paga nada."
- CTAs.
- Under the CTAs, the store badges row with "★ 4,8 · ★ 4,7" (placeholder) at mobile. Desktop shows the QR in section 4 instead and keeps the ratings line only.
- Stickers:
  - cobalt "Atribuído para 24 alunos" (on the panel frame)
  - cobalt "Treino de hoje" (on the phone)

**Dois lados**
- h2: `[Um clique no painel,] / {uma tela no celular}`
- Pair 1: "Você monta a ficha com periodização por blocos" ↔ "O aluno abre e vê o treino do dia"
- Pair 2: "Você atribui para a turma inteira (Pro)" ↔ "Cada exercício com vídeo de execução"
- Pair 3: "Você vê quem treinou, até o treino parcial" ↔ "O aluno vê histórico e frequência"
- Tag on pair 2: "Registro de série em um toque · em breve" (dashed sticker)

**Calculator**
- h2 (white): `[Quanto custa por aluno] / {na sua carteira?}` (two-tone on cobalt: first part white, second part white at 100% underlined with a 4 px white bar; accent-on-accent is impossible)
- Legend: "Quantos alunos você atende?" Radio pills: "15", "40", "100", "200".
- Outputs per choice (static HTML, toggled by `:has()`):

| Alunos | Essencial por aluno | Pro por aluno | Mensagens de ficha evitadas por semana* | Tempo devolvido por semana* |
|---|---|---|---|---|
| 15 | R$ 2,66 | R$ 3,33 | 15 | 30 min |
| 40 | R$ 1,00 | R$ 1,25 | 40 | 1h20 |
| 100 | R$ 0,40 | R$ 0,50 | 100 | 3h20 |
| 200 | R$ 0,20 | R$ 0,25 | 200 | 6h40 |

- Default checked: 40. Cost per student = monthly price / students, rounded to cents.
- Footnote: "Preço por aluno = mensalidade ÷ alunos. *Exemplo: 1 envio de ficha por aluno por semana, 2 min cada. Placeholder para aprovação."
- Result line: "Com {40} alunos, o IronForge sai a partir de {R$ 1,00} por aluno no mês."
- CTA in the band: primary rendered as a white fill with cobalt text (6.7:1), sublabel white.

**Try it**
- h2: `[Veja o app do aluno] / {no seu celular agora}`
- Desktop: QR card "Aponte a câmera" / "Abra o app do aluno no seu celular".
- Mobile: "Baixe e veja o que seu aluno vai ver." plus badges.
- Caption: "Demonstração com aluno de exemplo."

**Proof**
- h2: `[Testado com] / {uma carteira de 200+ alunos}`
- Pilot block: "Um personal com mais de 200 alunos usa o IronForge no piloto." Footnote "Piloto, dez/2026".
- Two testimonials (placeholder, Camila and Thiago) with 64 px round photos.

**FAQ picks:** "Quanto custa?", "Quem paga: o personal ou o aluno?", "Qual app usar para montar treino e gerenciar alunos como personal trainer?", "Posso montar periodização e progressão de carga?", "Quando as novidades chegam e como acompanho?"

**Form header**
- h2: `[Sua carteira inteira,] / {um painel só}`
- Sub: "30 dias grátis, sem cartão. Preço travado para quem entra agora."

### (d) CTA map
| # | Place | Element |
|---|---|---|
| 1 | Header | compact primary (cobalt fill, white text) |
| 2 | Hero | primary, sublabel, secondary → `#como-funciona` |
| 3 | Calculator band | inverted primary (white fill, cobalt text) |
| 4 | After proof | primary and sublabel |
| 5 | Form | steps |
| 6 | Mobile | sticky bar |

Store badges and QR are not CTAs for the buyer. They are demo access and sit visually below the primary: no fill, 44 px badge height.

### (e) Layout
- **Hero.**
  - 375: eyebrow, h1 (4 lines), sub (clamped to 4 lines at 16 px; the "O aluno não paga nada." sentence moves under the CTA as microcopy if it exceeds), primary, sublabel, secondary. Then the split visual: the panel frame (`DashboardMockup`, 100% width, 190 px tall, cropped) with the phone (200 px, `AppHomeMockup`) overlapping its bottom-right by 50%, so the phone's top is around y = 560.
    - Sticker "Atribuído para 24 alunos" on the panel top left (rotate -4deg). "Treino de hoje" on the phone (rotate 5deg).
    - Badges row below the visual.
  - 1440: 12-column grid. Text in columns 1 to 5. The visual in columns 6 to 12: the browser frame at 720 px wide (`AssignMockup` in panel form), the phone 300 px overlapping the frame's right edge by 120 px and its bottom by 80 px.
    - A 2 px cobalt dashed connector path (SVG, `aria-hidden`) runs from the panel's "Atribuir" button to the phone screen. It is the one decorative line on the page and makes the split readable.
- **Dois lados.** 375: each pair stacks: trainer text with a 48 px panel crop, then a 24 px cobalt arrow down, then the student text with a 160 px phone crop. 1440: three rows, each row a two-column split (panel crop at 480 px left, phone at 220 px right) with the text pair under each visual and a cobalt arrow between columns. Alternate the row heights; no card borders.
- **Calculator (cobalt band, full bleed).**
  - Inputs: `<fieldset>` radio pills; checked = white fill, cobalt text.
  - Outputs: four `<div data-n="15|40|100|200">` blocks, shown via `.calc:has(#n40:checked) [data-n="40"] { display: grid }`; the others `display: none`. Fallback without `:has()`: a static 4-row table with all values.
  - Each block shows two large numbers (number display, white, tabular): "R$ 1,00" labelled "por aluno no Essencial" and "1h20" labelled "por semana sem mandar ficha*". The Pro figure is a small line.
  - 375: legend, pills in a 2×2 grid, numbers stacked, footnote, CTA.
  - 1440: pills in columns 1 to 4, numbers in columns 6 to 12 side by side, footnote under them, CTA right-aligned.
- **Try it.** 1440: two columns, a 300 px phone (`WorkoutMockup`) left and the QR card plus ratings line right. 375: the phone (200 px), then text and badges. The QR is hidden.
- **Proof.** The pilot block is a big number "200+" (number display, cobalt) with the line beside it. 1440: number in columns 1 to 4, text plus two testimonials in columns 6 to 12. Photos: `vitrine/testi-camila`, `vitrine/testi-thiago` at 64 px round; trainer-in-action photo `vitrine/trainer-tablet` (3:2, 480 px) next to the pilot text at 1440 only.
- **Form plus brand mark.** 1440: form card in columns 1 to 6; big brand mark (cobalt-tile mark plus ink wordmark) in columns 7 to 12, wordmark stacked as "Iron" / "Forge" on two lines. 375: the form, then the wordmark on one line full width, cropped right.

### (f) Motion
- **Hero connector:** the dashed path draws with `stroke-dashoffset` animated over 1.2 s on load, which runs once.
- **Dois lados:** each pair's arrow and phone slide 16 px in from the right with `animation-timeline: view(); animation-range: entry 10% cover 30%`.
- **Calculator:** the number swap is instant. A 150 ms opacity fade on the shown block uses `@starting-style` where supported.

### (g) Placeholders
P-MARK, P-QR, P-STORE, P-RATING (4,8 and 4,7), P-ROI-TIME (2 min per sending, hours row), P-TESTI (2), P-PHOTO vitrine/testi-camila, vitrine/testi-thiago, vitrine/trainer-tablet, P-AVATAR (not used).

### (h) Unmistakably different
Vitrine is the only page whose hero is a browser panel joined to a phone by a drawn line, the only page with an interactive calculator, and the only page with the QR card and store ratings as its own section. Its dark band is cobalt, not ink.

## 5. Bento, `/modelo-6/`: "Quantas dessas você vive?" (self-diagnosis quiz lighting product tiles)

Tokens:
- Canvas #FFFFFF; surface #F5F3FF; ink #140F2E; muted #4D4866.
- Accent violet #5B3DF5 (text and fill, white on it). Hairline #E6E2F5. Font Manrope.
- Dark band: one ink tile region, the "partial counts" tile row, full-bleed ink.

### (a) Model, device, rationale
- **Model:** an asymmetric modular page. The bento grid is the mechanism, not decoration.
  - Every tile is one distinct product fact from `product.ts` with its own live UI or number.
  - The grid sizes are unequal and driven by the fact's weight, which answers R§2.8 ("bento alone reads as generated") and R-P6.
- **Device:** a self-diagnosis quiz at the top. The trainer ticks the pains they live; each ticked pain lights (violet ring plus "resolve isso" tag) the tile that answers it, and a CSS counter shows "Você marcou 3 de 5".
- **Rationale:**
  - It is a qualifying step that makes the visitor do one thing (Ladder's quiz, R§1).
  - The page personalises itself with no JS, and violet signals modern and distinct from gym orange and bank blue (R§3, Nubank case).

### (b) Information architecture
1. **Hero:** headline, CTA and the phone. *"É para mim?"*
2. **Quiz `#diagnostico`:** 5 pains. *"Qual é o meu problema de verdade?"*
3. **Bento `#como-funciona`:** 7 tiles, each a product fact. *"O que resolve cada um?"*
4. **Ink band:** the partial-workout belief. *"Por que meus alunos voltariam?"*
5. **"Em breve" strip:** the roadmap, honest. *"O que ainda falta?"*
6. **Price tile row plus FAQ** (5).
7. **Form**, then the big brand mark as the footer's first row.

### (c) Copy (pt-BR)
**Hero**
- Eyebrow: "Sistema de treino para personal trainer"
- h1: `[Menos tempo com planilha.] / {Mais tempo com aluno.}`
- Sub: "Painel para montar, atribuir e acompanhar treinos de muitos alunos. App para o aluno treinar com vídeo de execução."
- CTAs. The secondary label stays "Ver como funciona" → `#diagnostico` (the quiz leads into the mechanism).
- Avatar line: "Piloto com 200+ alunos"
- Stickers:
  - violet "Grátis até 2 alunos"
  - dashed "Registro em um toque · em breve"

**Quiz**
- h2: `[Quantas dessas] / {você vive hoje?}`
- Legend: "Marque o que acontece na sua semana"
- Checkbox pills:
  1. "Copio a mesma ficha para vários alunos"
  2. "Aluno pergunta no WhatsApp qual é o treino"
  3. "Mando vídeo de exercício por link solto"
  4. "Aluno some quando falta um treino"
  5. "Monto dieta em outro arquivo"
- Result (counter): "Você marcou {n} de 5. Cada uma tem resposta aqui embaixo."
- Zero state (shown when none checked): "Marque pelo menos uma e veja o que muda."

**Bento tiles** (`#como-funciona`), each: label (13 px uppercase muted), fact h3, one line, UI.
- T1, large, answers 1: "Atribuição em lote"
  - h3 "Uma ficha, a turma inteira"
  - Line "Atribua de uma vez para um aluno ou para a turma (Pro). Cada um recebe a própria cópia."
  - UI: `AssignMockup`.
- T2, tall, answers 2: "App do aluno"
  - h3 "O treino do dia em 5 segundos"
  - Line "O aluno abre o app e já vê o que treinar."
  - UI: phone with `AppHomeMockup`.
- T3, small, answers 3: "Vídeos"
  - h3 "Vídeo em cada exercício"
  - Line "Biblioteca de vídeos de execução no builder."
  - UI: a video frame thumbnail with a play icon.
- T4, wide, answers 4: "Constância"
  - h3 "Treino pela metade conta"
  - Line "Entra no histórico e no mapa de frequência."
  - UI: `Heatmap`.
- T5, small, answers 5: "Dieta"
  - h3 "Dieta no mesmo painel"
  - Line "Você monta e atribui. No app do aluno, em breve."
  - UI: 3 meal rows.
- T6, medium, no quiz link: "Periodização"
  - h3 "Mesociclos por blocos"
  - Line "Monte o período e defina séries, repetições e carga."
  - UI: 4-block bar.
- T7, small, no quiz link: "Gestão"
  - h3 "Todos os alunos numa lista"
  - Line "Busque, filtre e veja quem treinou."
  - UI: `StudentsMockup` crop.
- Under the grid: primary plus sublabel.

**Ink band**
- h2 (white): `[Constância vale mais] / {que treino perfeito}` (second part in violet-light #B9AAFF on ink, about 8.6:1; this is a tint of the accent, not a second hue)
- Body: "Aluno que termina metade do treino ainda conta o dia. Ele vê a sequência continuar e volta amanhã. Você vê quem está treinando, sem cobrar por mensagem."

**"Em breve" strip**
- h2: `[O que vem] / {a seguir}`
- Dashed pills, 6: "Registro em um toque", "Timer na tela de bloqueio", "Anamnese e PAR-Q", "Cobrança recorrente", "Radar de retenção", "Rascunho de ficha com IA"
- Microcopy: "Sem datas prometidas. Avisamos quem entrar no acesso antecipado."

**Price tiles**
- h2: `[Um preço para] / {cada fase da carteira}`
- Grátis "R$ 0 · até 2 alunos"; Essencial "R$ 39,90/mês · ilimitados"; Pro "R$ 49,90/mês · ilimitados + turma inteira", violet fill, white text, "Recomendado".
- Microcopy: "Anual: pague 10 meses, use 12. 30 dias grátis, sem cartão."

**FAQ picks:** "Tem teste grátis?", "Se o aluno não terminar o treino, conta?", "Tem dieta?", "Como acompanhar a frequência e evitar que o aluno abandone o treino?", "Quando as novidades chegam e como acompanho?"

**Form header**
- h2: `[Marcou alguma?] / {Comece pelo acesso antecipado.}`
- Sub: "Nome, e-mail e quantos alunos você atende. Só isso."

### (d) CTA map
| # | Place | Element |
|---|---|---|
| 1 | Header | compact primary |
| 2 | Hero | primary, sublabel, secondary → `#diagnostico` |
| 3 | Under bento grid | primary and sublabel |
| 4 | Pro price tile | primary inside the tile (white fill, violet text) |
| 5 | Form | steps |
| 6 | Mobile | sticky bar |

### (e) Layout
- **Hero.**
  - 375: eyebrow, h1 (3 to 4 lines), sub, CTAs, avatar line. A single phone (216 px, `AppHomeMockup`) inside a 280 px-tall surface (#F5F3FF) tile with radius 28, overflow hidden so the phone's lower half is cropped; the tile's top edge is at about y = 520.
    - Violet sticker at the tile's top left (rotate -5deg). Dashed sticker at the right (rotate 4deg).
  - 1440: the hero is itself a 2-tile bento. Left tile (columns 1 to 7, white, no border) holds the text. Right tile (columns 8 to 12, surface #F5F3FF, radius 32, 560 px tall) holds the phone at 300 px, cropped at the bottom.
- **Quiz.** 375: h2, legend, checkbox pills wrapping (`flex-wrap`, 8 px gap), result line in a surface pill below. 1440: h2 in columns 1 to 4; pills in columns 5 to 12 across two rows; result line under them.
- **Bento grid.**
  - 375: one column, in quiz order T1, T2, T3, T4, T5, T6, T7. Tile radius 24, padding 20, 1 px hairline, white. T2's phone is 180 px. Tiles are 12 px apart.
  - 1440: `grid-template-columns: repeat(12, 1fr); grid-auto-rows: 120px; gap: 16px`.
    - T1: columns 1 to 7, rows 1 to 4 (large).
    - T2: columns 8 to 12, rows 1 to 6 (tall, phone 260 px).
    - T3: columns 1 to 3, rows 5 to 6.
    - T4: columns 4 to 7, rows 5 to 6 (wide heatmap).
    - T5: columns 1 to 4, rows 7 to 8.
    - T6: columns 5 to 9, rows 7 to 8.
    - T7: columns 10 to 12, rows 7 to 8.
    - Three different widths per row; no two adjacent tiles share a size.
  - Photo tiles: T3 uses `bento/coach-video` (trainer demonstrating, cover-fit as the video thumbnail). T7 uses a 40 px avatar row in the list (P-AVATAR).
  - Quiz lighting: `.page:has(#q1:checked) [data-tile="t1"] { outline: 3px solid #5B3DF5; outline-offset: -3px }` and `[data-tile="t1"] .resolve { display: inline-flex }` (a violet pill reading "Resolve isso"), and likewise for q2→t2 … q5→t5.
  - Counter: the quiz fieldset sets `counter-reset: dor`; `input:checked { counter-increment: dor }`; the result `::after { content: counter(dor) }` inside "Você marcou … de 5". The full sentence lives in HTML with the count span for the CSS.
  - Screen readers: the result line has `aria-live="polite"`. Each tile's "Resolve isso" pill is visible text when shown.
  - Fallback without `:has()`: no lighting; the tiles stand alone.
- **Ink band** (full bleed, ink #140F2E). 375: h2, body, then `ProgressMockup` inside a phone at 200 px. 1440: text columns 1 to 6, phone columns 8 to 11. Padding at the 88 px cap.
- **"Em breve" strip.** Surface section, one row of dashed pills wrapping. Its height is content only.
- **Price tiles.** 375: three stacked tiles, the Pro tile violet. 1440: an asymmetric 3-column grid (`3fr 3fr 4fr`), the Pro tile widest. The FAQ follows at max 760 px.
- **Form, then brand mark.** The form card is centred at 560 px. The footer starts with the big brand mark spanning the full container: violet-tile mark plus ink wordmark, one line, wordmark size clamp; the footer links sit below.

### (f) Motion
- **Tile lighting:** `transition: outline-color 150ms, background-color 150ms`.
- **Tile entrance:** each tile fades up 12 px with `animation-timeline: view(); animation-range: entry 0% entry 60%`.
- **Hero tile:** the phone inside rises 24 px with `animation-timeline: scroll(root); animation-range: 0 40vh`.
- **Reduced motion:** all static.

### (g) Placeholders
P-MARK, P-AVATAR (5 in the hero plus 4 in T7), P-PHOTO bento/coach-video, P-RATING and P-STORE (badges in the ink band under the phone, mobile and desktop, labelled "Seu aluno baixa aqui").

### (h) Unmistakably different
Bento is the only page where the visitor's input re-styles the page (quiz to lit tiles), the only asymmetric tile grid, the only page with the hero itself split into tiles, and the only one listing the roadmap as its own strip. It has no fan, no timeline, no scoreboard and no calculator.

## 6. Device and model ledger (no reuse)

| Page | Model | Device | Fan or phone | Dark band |
|---|---|---|---|---|
| Verde | product-led scroll story | day-in-the-life timeline | single phone, sticky screen swap | 18h step |
| Placar | scoreboard and numbers | named enemy (Planilha + WhatsApp) as a match | 3-phone fan, cut off | scoreboard |
| Vitrine | split panel ↔ phone demo | ROI calculator (radio + `:has`) | panel plus phone, joined by a line | cobalt calculator |
| Bento | asymmetric modular | self-diagnosis quiz lighting tiles | single phone in a tile | ink belief row |

The objection badge in the hero is cut. Every page already carries the offer within 12 px of each primary (R-P3), so a separate badge device would duplicate it.

## 7. Placeholder list (all "placeholder for approval", swap before launch)

| ID | What | Where | Swap with |
|---|---|---|---|
| P-MARK | the three-bar icon (no brand icon exists) | all 4 | designed icon, then also the app icon |
| P-AVATAR | 5 avatar photos in the stack (×3 pages) + 4 in Bento T7 = 19 images | Verde, Placar, Bento | pilot students' consented photos or initials |
| P-PHOTO-1 | verde/trainer-desk (trainer at a laptop, early morning) | Verde 06h | real trainer |
| P-PHOTO-2 | verde/student-gym (student with phone at a rack) | Verde 12h | real student |
| P-PHOTO-3..5 | placar/testi-1..3 (trainer portraits, 4:5) | Placar testimonials | real trainers |
| P-PHOTO-6, 7 | vitrine/testi-camila, vitrine/testi-thiago (round 64 px) | Vitrine proof | real trainers |
| P-PHOTO-8 | vitrine/trainer-tablet (coaching a student with tablet, 3:2) | Vitrine proof | real photo |
| P-PHOTO-9 | bento/coach-video (trainer demonstrating a squat) | Bento T3 | real video frame from the library |
| P-TESTI | 3 testimonials from `testimonials.ts` (names, quotes, stats, student counts) | Placar (3), Vitrine (2) | pilot quotes with consent |
| P-RATING | "★ 4,8 App Store · ★ 4,7 Google Play" | Vitrine, Placar footer, Bento band, Verde student | real store ratings or remove |
| P-STORE | store badge links `href="#"` | all 4 | real store URLs |
| P-QR | QR to `SITE_URL/demo/` (route does not exist) | Vitrine (desktop), Verde student (desktop) | demo URL or TestFlight / Play test link |
| P-WEEKTIME | "~1h20 → minutos", 2 min per sending × 40 | Placar scoreboard | timed run on the pilot account |
| P-ROI-TIME | hours column of the calculator (same 2 min assumption) | Vitrine | same timing |
| P-TIME | "em 1 minuto" for the class assignment | not used in copy; allowed only after timing | timed run |

Counts:
- Distinct placeholder types: 10 (P-MARK, P-AVATAR, P-PHOTO, P-TESTI, P-RATING, P-STORE, P-QR, P-WEEKTIME, P-ROI-TIME, P-TIME). P-PHOTO covers 9 files.
- Total placeholder assets: 9 photos, 19 avatars, 3 testimonials, 2 ratings, 2 store links, 1 QR, 1 mark and 2 time assumptions, about 39 items.
- Each approval build shows a 12 px footer line: "Página de teste para aprovação: fotos, avaliações, depoimentos e alguns números são exemplos."

## 8. What is cut
- **Lead and conversion:**
  - No WhatsApp field in step 1. The owner fixed name plus e-mail, even though R§4 suggests WhatsApp; it stays as an A/B idea.
  - No student CTA and no app-install push for students; badges and QR are demo access for the trainer.
  - No objection-badge device (see 6).
- **Content and claims:**
  - No logos, press strip or competitor name.
  - No timing claim ("1 minuto") until measured. No one-tap log as a live claim.
- **Build:**
  - No JS beyond `public/lead-form.js`: no counters, carousels, burger menu, video autoplay or 3D canvas (More Nutrition is too heavy for 4G, R§2).
  - No serif, display face, outline text or gradient text.
# IRON-205 creative direction, pages 5 and 6: Manifesto (`/modelo-2/`) and Antes e depois (`/modelo-5/`)

Date 2026-12-16. Extends `docs/specs/IRON-205-four-templates.md`. That brief's §0 (product truth), §1 (shared system: mark, pills, spacing, components, lead form, sticky bar, header, FAQ, footer, images, a11y) and §7 (placeholder IDs) bind here unchanged unless a line below overrides them. Research: `docs/research/2026-12-16-disruptive-fitness-and-colour-research.md` (cited R§n, R-P<n>).

Notation: `[ink] / ‹muted›` is the two-tone headline. The muted part is a `<span>` inside the same heading, on its own line (`display: block`). This follows the owner's fitfolio rule (muted second line) and differs from the four existing pages, which colour the second part with the accent.

## 0. Deltas to the shared system

- **Weights.** These two pages load only 400 and 700. The big brand mark is therefore set at 700, the same exception §1.1 already makes for Ubuntu.
- **Tabular numbers.** Neither Plus Jakarta Sans nor Nunito is confirmed to have `tnum`. Check the computed feature. If it is missing, apply the `min-width: Nch` fallback from §1.3.
- **Mark colours.** Manifesto: crimson `#E11D48` tile with white bars. Antes e depois: teal `#0F766E` tile with white bars.
- **Primary label at 280 px.** "Quero meu acesso antecipado" at 17 px / 700 is about 310 px wide with padding, which overflows a 240 px container. Below 360 px:
  - the primary gets `height: auto; min-height: 56px; padding-block: 8px; white-space: normal; text-wrap: balance`, and wraps to 2 lines;
  - the compact header pill keeps "Acesso antecipado", which fits.
  - This applies to both pages. Backport it to the other four if their e2e at 280 fails.
- **New components (both pages, HTML mockups like §1.5, `aria-hidden`, inside a `role="img"` frame with a pt-BR `aria-label`):**
  - `ChatMockup`: a generic chat thread or chat list in greys, with the title "WhatsApp" as text only. No WhatsApp logo and no WhatsApp green. Copy the structure of `AppHomeMockup`.
  - `SheetMockup`: a spreadsheet grid as an HTML table with a bottom tab row. Copy `StudentsMockup`.
  - `FileMockup`: a single PDF file card plus one chat bubble.
  - `Marquee` and `Statement` (Manifesto only), and `BeforeAfter` (Antes e depois only).

### Contrast, computed by hand from the WCAG formula (±0.1)

| Pair | Ratio | Use |
|---|---|---|
| Crimson `#E11D48` on white | **4.70:1, passes AA** for text at any size | text accent, links, numerals |
| White on `#E11D48` | 4.70:1 | primary pill label, stickers |
| Crimson on graphite `#18181B` | 3.8:1 | large text only (≥24 px, or ≥18.66 px bold); belief numerals |
| Graphite `#18181B` on white | 17.7:1 | ink |
| Muted `#71717A` on white | 4.8:1 | muted headline line, captions |
| `#A1A1AA` on graphite | 6.9:1 | muted line and sublabel inside the dark band |
| Teal `#0D9488` on white | **3.74:1, fails body text** | non-text only (≥3:1 UI): toggle track dot, frequency cells, rules |
| Teal-700 `#0F766E` on white | **5.47:1, passes AA** | every teal text, links, numerals |
| White on `#0F766E` | 5.47:1 | primary pill, stickers, checked toggle |
| Ink `#111827` on `#0D9488` | 4.74:1 | allowed, but not used (one fill colour is enough) |
| Muted `#6B7280` on white | 4.8:1 | muted headline line, captions |

- **Manifesto.** `#E11D48` passes as text on white, so it needs no darker text shade. The one restriction is on the graphite band, where crimson is for large numerals only.
- **Antes e depois.** `#0F766E` is the text-safe and fill shade. Raw `#0D9488` never carries text.

---

## 5. Manifesto, `/modelo-2/`: "Seu método merece mais que uma planilha" (definition by contrast, brand poster)

**Tokens**
- Colours:
  - Canvas `#FFFFFF`; surface `#F4F4F5`; ink graphite `#18181B`.
  - Muted headline `#71717A`; body-muted `#52525B`; hairline `#E4E4E7`.
  - Accent crimson `#E11D48`, used for text and fill, with white on it.
- Font: Plus Jakarta Sans 400/700.
- Dark band: one contained band, the beliefs list. It is graphite `#18181B` inside the container, radius 32, and not full-bleed.

**Type**
| Element | Size | Line height | Weight | Letter spacing |
|---|---|---|---|---|
| h1 | `clamp(2.125rem, 1.5rem + 2.9vw, 4.5rem)` | 1.04 | 700 | -0.03em |
| Statement "É" line | `clamp(2rem, 1.2rem + 3.6vw, 4.25rem)` | 1.05 | 700 | -0.025em |
| Statement "Não é" line | 20 to 28 px | 1.2 | 700 | – |
| h2 | `clamp(1.625rem, 1.3rem + 1.5vw, 2.75rem)` | 1.1 | 700 | – |
| Body | 16 to 18 px | 1.6 | 400 | – |

### (a) Model, device, rationale
- **Model:** brand poster, editorial. Type is the visual (Savor, Awwwards SOTD 2025, R§2 #3: "storytelling plus typography as the visual", two-colour discipline). Product screens appear only as small crops that back each statement.
- **Device:** Ladder's definition by contrast (R§1: "define the category by what it is not"), written as "Não é ___. / É ___." in six large statements.
  - The statements scroll-reveal one by one. The last one resolves into the big brand mark.
  - Two supports follow: a numbered manifesto of the trainer's beliefs in the graphite band, and a slow marquee of real product nouns.
- **Business rationale:**
  - A trainer comparing tools first needs to know what category IronForge is. "Não é planilha / é sistema" answers that before any feature list.
  - Every "É" line is a shipped fact from §0, so the poster register never turns into hype.
  - The beliefs list works on identity, as Strava does ("made for you", R§1): the buyer reads it and recognises their own method.
  - The research's colour verdict (R§3) is that red has no reliable conversion or performance effect. Crimson is chosen for distinctiveness against blue and violet SaaS and orange gyms (R§3, "distinctiveness vs competitors, moderate"), not as an "energy" claim.
  - The chrome stays calm, with energy in the product crops (R-P10).

### (b) Information architecture
1. **Hero poster** with a 2-phone pair. *"O que é isso, em uma frase?"*
2. **Statements `#como-funciona`**: 6 × "Não é / É", ending in the big brand mark. *"O que muda em relação à minha planilha?"*
3. **Marquee** of product nouns. *"O que tem dentro?"*
4. **Beliefs** (graphite band, with a CTA inside). *"Eles pensam como eu?"*
5. **Signatures**: avatar stack, pilot, rating, one pull-quote. *"Quem já está nessa?"*
6. **Price statement plus FAQ** (5). *"Quanto custa, e as dúvidas?"*
7. **Form** "Assine embaixo".
8. **Footer.**

### (c) Copy (pt-BR)

**Hero**
- Eyebrow (13 px / 700, crimson text, uppercase off): "Manifesto IronForge · para personal trainer"
- h1: `[Seu método merece] / ‹mais que uma planilha.›`
- Sub: "IronForge é o painel onde você monta, periodiza e atribui treinos, e o app onde seu aluno vê o treino do dia com vídeo. O aluno não paga nada."
- CTAs (§1.2): primary "Quero meu acesso antecipado", sublabel "30 dias grátis, sem cartão", secondary "Ver como funciona" → `#como-funciona`.
- Avatar line: "+200 alunos no piloto"
- Stickers (the page total is 3):
  - crimson "Treino de hoje", on the front phone
  - crimson "Parcial conta na frequência", on the back phone
  - dashed "Registro em um toque · em breve", on the front phone bottom

**Statements**
- h2: `[O que o IronForge é,] / ‹e o que não é.›`
- Each statement has a counter "1/6" (13 px, muted), a "Não é" line (muted) and an "É" line (ink). The word "É" is set in crimson.
  1. "Não é planilha copiada aluno por aluno." / "É ficha com periodização por blocos, montada uma vez."
  2. "Não é PDF perdido na conversa." / "É o treino do dia no app do aluno, com vídeo em cada exercício."
  3. "Não é uma mensagem para cada aluno." / "É uma atribuição só para a turma inteira." Plus a small tag: "No plano Pro."
  4. "Não é treino perdido porque ficou pela metade." / "É treino parcial contando na frequência."
  5. "Não é mais uma conta para o aluno pagar." / "É grátis para ele. Quem assina é você."
  6. "Não é mais um app de treino." / "É" plus the big brand mark (`aria-hidden`), with the sr-only text "É IronForge."
- Under statement 2's crop, a dashed text tag (not a sticker): "Registro de série em um toque · em breve".

**Marquee**
- Label (13 px / 700, muted): "O que tem dentro"
- Nouns, live only, separated by a crimson "·":
  "Periodização por blocos · Mesociclo · Treino do dia · Vídeo de execução · Turma inteira · Gestão de alunos · Histórico · Mapa de frequência · Treino parcial · Dieta montada por você · App iOS e Android"
- Pause pill (choice style, 44 px): "Pausar". When checked, the label reads "Continuar".

**Beliefs (graphite band)**
- h2 (white / `#A1A1AA`): `[Seis coisas que] / ‹todo personal sabe.›`
- Each item is a crimson numeral (28 px / 700) followed by white text at 18 px:
  - 01 "Treino parcial é treino. Constância vale mais que perfeição."
  - 02 "Aluno não deveria perguntar qual é o treino de hoje."
  - 03 "Periodização não cabe numa planilha copiada aluno por aluno."
  - 04 "Vídeo de execução vem junto do exercício, não num link solto."
  - 05 "Seu tempo é para treinar gente, não para mandar ficha."
  - 06 "O aluno não paga nada. Quem escolhe a ferramenta é você."
- CTA in the band: primary (crimson fill, white text), with the sublabel in `#A1A1AA`.

**Signatures**
- h2: `[Quem já assina] / ‹o manifesto.›`
- Avatar stack plus "+200 alunos no piloto". Footnote: "Piloto, dez/2026."
- Rating line: "★ 4,8 na App Store · ★ 4,7 no Google Play" (P-RATING).
- Pull-quote: Renato's quote from `testimonials.ts` at h3 size, then name, role and city. Label "Depoimento de exemplo · placeholder para aprovação".

**Price statement**
- h2: `[Não é caro.] / ‹É R$ 39,90 por mês.›`
- One line: "Essencial R$ 39,90/mês com alunos ilimitados. Pro R$ 49,90/mês, com turma inteira e suporte prioritário. Grátis até 2 alunos. Anual: pague 10, use 12."
- Microcopy: "O aluno não paga nada. Preço travado para quem entra agora."

**FAQ picks:** "E se eu já uso outra ferramenta ou planilha?", "Se o aluno não terminar o treino, conta?", "Quem paga: o personal ou o aluno?", "Quanto custa?", "Quando as novidades chegam e como acompanho?"

**Form**
- h2: `[Assine embaixo.] / ‹Seu acesso começa aqui.›`
- Sub: "Deixe nome e e-mail. Avisamos quando seu acesso abrir."

### (d) CTA map
| # | Place | Element |
|---|---|---|
| 1 | Header | compact primary, crimson fill, white text |
| 2 | Hero | primary, sublabel, secondary → `#como-funciona` |
| 3 | After statement 6 (big mark) | primary and sublabel, left-aligned under the mark |
| 4 | Beliefs band | primary on graphite, sublabel in `#A1A1AA`, focus outline white |
| 5 | Price statement | primary and sublabel |
| 6 | Form | 2 steps (§1.5) |
| 7 | Mobile | sticky bar |

### (e) Layout

**Hero**
- **375, budget top-down:**
  | Element | y (px) |
  |---|---|
  | Header | 0–56 |
  | Top padding (16) | to 72 |
  | Eyebrow (18 px + 8 gap) | 72–98 |
  | h1 (3 lines at about 35 px × 1.04: "Seu método merece" / "mais que uma" / "planilha.") | 98–207 |
  | Gap 16, then primary | 223–279 |
  | Gap 8, then sublabel | 287–307 |
  | Gap 8, then secondary | 315–363 |
  | Gap 12, then phone pair top | 375 |
  - The front phone is 216 px wide, right-aligned at x = 139–355. The back phone is 196 px wide, `translateX(-62%) rotate(-7deg)`, transform-origin bottom centre, behind it, with about 90 px showing on the left.
  - About 220 px of the front phone shows above the 72 px sticky bar (595). The hero section has `overflow-x: clip`.
  - The sub and the avatar line sit below the phones at 375. The sub moves out of the fold, as Vitrine does with its microcopy.
  - Front screen: `AppHomeMockup`. Back screen: `ProgressMockup`.
- **1440:**
  - 12-column grid, container 1200. Text is in columns 1 to 7 (h1 at about 72 px, max 14ch), then sub, CTA row, avatar line.
  - The phones are in columns 8 to 12. The front phone is 300 × 650 at y 120–770. The back phone is 270 px wide, offset -96 px x and -32 px y, rotated -7deg.
  - The whole pair sits inside 900. Nothing is centred: this is a left-weighted poster.
- **LCP:** the h1. No image larger than 64 px in the fold (avatars 40 px). The phone screens are small text nodes.

**Statements**
- Each statement is one block with a hairline `#E4E4E7` top border and `padding-block: 48px` (375) or 64 px (1440). There is no 100vh per statement: the section-cap rule from §1.4 holds per block.
- At 375 the block stacks: the "1/6" counter, the "Não é" line (muted, about 22 px), the "É" line (about 32 px, 3 to 4 lines), and a product crop.
  - The crop is 100% wide, 140 px tall and radius 20, cropped with `overflow: clip`.
  - Crops by statement: 1 `PlanBuilderMockup`, 2 `AppHomeMockup`, 3 `AssignMockup`, 4 `ProgressMockup`, 5 a white card reading "Aluno: R$ 0".
- At 1440 the text sits in columns 1 to 8 (the "É" line at about 68 px, max 20ch) and the crop in columns 9 to 12 (280 × 180), top-aligned with the "Não é" line.
- **Statement 6:** no crop. The "É" sits on its own line, then the big brand mark full container width: the crimson-tile mark at cap height, then "IronForge" at `clamp(64px, 19vw, 280px)` / 700, ls -0.04em, lh .8, ink.
  - The wrapper has `overflow-x: clip`, so at 280 and 375 the wordmark crops on the right, decoratively.
  - CTA #3 follows 24 px below.

**Marquee**
- A single row, 72 px tall, with hairlines above and below, no background.
- Nouns at 20 px (375) and 28 px (1440), 700, ink. The track is the list duplicated, with the copy `aria-hidden`. An sr-only `<ul>` holds the nouns once.
- The label sits on the left at 1440 (columns 1 and 2) and above the row at 375. The pause pill sits on the right (1440) or under the row (375).
- At 280 nothing overflows: the track's parent has `overflow: clip`.

**Beliefs (contained graphite band)**
- Inside the container, radius 32, padding 32/20 (375) and 64/56 (1440).
- At 375: h2, then a single column of six rows. Each row is the numeral on top and the text below, with hairlines white at 12%.
- At 1440: h2 in columns 1 to 4, sticky inside the band (`position: sticky; top: 96px`). The six rows sit in columns 6 to 12 as a 2-column list (01 to 03 left, 04 to 06 right), numerals at 40 px. CTA under the list.

**Signatures**
- At 375: h2, avatar stack row, the rating line, then the pull-quote (22 px / 700, ink, with a 4 px crimson left rule), then name.
- At 1440: two columns, h2 plus avatars plus rating in columns 1 to 5, the pull-quote in columns 7 to 12. No cards.

**Price plus FAQ**
- At 375: the price h2, the line and the CTA, then the FAQ.
- At 1440: the price h2 and line in columns 1 to 5, the FAQ in columns 7 to 12, side by side.

**Form**
- At 375: h2, sub, form card (white, 1 px hairline, radius 24).
- At 1440: the form card at 560 px, left-aligned in columns 1 to 6. Columns 8 to 12 hold the beliefs 01 and 06 repeated small as a "signature" quote (muted, 18 px). The big mark is not repeated.

**Footer:** shared skeleton.

### (f) Motion (CSS only)
- **Statements:** a `Statement` uses `animation: reveal linear both; animation-timeline: view()`.
  - The "Não é" line uses `animation-range: entry 10% cover 30%`. The "É" line uses `entry 25% cover 45%`, so the negation lands first and the definition second.
  - `@keyframes reveal { from { opacity: .12; translate: 0 24px } to { opacity: 1; translate: 0 0 } }`.
  - A 4 px crimson bar under the "É" word draws with `scale: 0 1 → 1 1` (origin left) on the same range.
- **Marquee:** `@keyframes slide { to { translate: -50% 0 } }`, 70 s linear infinite.
  - It pauses on `:hover`, on `:focus-within`, and when the pause checkbox is checked: `.marquee:has(#pausar:checked) .track { animation-play-state: paused }`.
  - This meets WCAG 2.2.2 with a real control.
- **Hero:** the back phone rotates 0 → -7deg over 500 ms ease-out on load.
- **Reduced motion and no support:** all of this sits inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`. The fallback is the final static frame:
  - the statements are fully visible;
  - the marquee track becomes a static `flex-wrap: wrap` set of chips, with no duplicate and no pause pill (hidden);
  - the back phone sits at -7deg.

### (g) Placeholders
- P-MARK (crimson tile).
- P-AVATAR (5).
- P-RATING (4,8 and 4,7).
- P-TESTI (1, Renato).
- Approval footer line, as in §7.
- Not used: photos, P-QR, P-STORE, P-WEEKTIME and any example numbers. The only number on the page is the real pilot figure, plus the prices.

### (h) Unmistakably different
- **Copy as the device:** Manifesto is the only page whose device is copy, a definition by contrast, rather than a widget, a timeline or a table.
- **Exclusive elements:** it is the only page with a marquee, a numbered beliefs list, and a big brand mark that completes a sentence.
- **Hero:** a left-weighted poster with a two-phone overlapping pair.
  - This differs from Placar's centred, cut-off 3-phone fan, Verde's sticky single phone, Vitrine's panel-plus-phone and Bento's phone-in-a-tile.
- **Dark band:** the only contained dark band. It is a rounded graphite card, not a full-bleed band.
- **Imagery:** the only page with zero photos apart from the 40 px avatars.

---

## 6. Antes e depois, `/modelo-5/`: "Mesmos alunos. Outra semana." (CSS-only before/after toggle)

**Tokens**
- Colours:
  - Canvas `#FFFFFF`; surface `#F3F4F6`; ink `#111827`.
  - Muted headline `#6B7280`; body-muted `#4B5563`; hairline `#E5E7EB`.
  - Accent teal: `#0F766E` for every text and fill, with white on it. `#0D9488` is for non-text marks only: frequency cells, the toggle dot, rules.
- Font: Nunito 400/700.
- Dark band: none. The page is light throughout. The "Sem" state is drawn in greys instead (see (e)).

**Type**
| Element | Size | Line height | Weight | Letter spacing |
|---|---|---|---|---|
| h1 | `clamp(2.125rem, 1.6rem + 2.4vw, 4rem)` | 1.08 | 700 | -0.01em |
| h2 | `clamp(1.625rem, 1.3rem + 1.4vw, 2.625rem)` | 1.12 | 700 | – |
| h3 | 20 to 24 px | – | 700 | – |
| Body | 16 to 18 px | 1.6 | 400 | – |
| Number display | `clamp(3rem, 2rem + 4.5vw, 6rem)` | .95 | 700 | – |

### (a) Model, device, rationale
- **Model:** before/after comparison of the trainer's own week. This is TrueCoach's "glue-it-together vs one platform" (R§1), told as a state the reader switches, not as a table.
- **Device:** a sticky CSS-only toggle at the top, "Sem IronForge" / "Com IronForge" (radio plus `:has()`). It flips the hero phone and three sections between the chaotic before and the clean after:
  - Before: the WhatsApp thread, the spreadsheet with one tab per student, the forgotten student, and the lost PDF.
  - After: the app, the panel assignment, the student list with last workouts, and the frequency map.
- **Proof device:** footnoted stats in the Oura style (R§1: "86%… footnote naming survey n=3,501"; R-P7).
- **Business rationale:**
  - R§4 puts "problem (their current mess)" second in the conversion order. Here the problem and the mechanism are the same element, so the page is short.
  - The reader generates the contrast themselves: one tap shows their own Tuesday. That is the 5-second comparison an Instagram visitor can do with a thumb.
  - The default is "Com", so first paint shows product UI (R-P1). "Sem" is something the reader opts into.
  - Footnotes make every number auditable and keep the time figure identical to Placar's (P-WEEKTIME), because the same number must never appear with two values across pages (R-P7).

### (b) Information architecture
1. **Toggle bar** (sticky) plus **Hero**, with the phone flipping between chat and treino de hoje. *"O que muda na minha semana?"*
2. **"A ficha" `#como-funciona`**: spreadsheet ↔ assignment. *"Como a ficha chega a todos?"*
3. **"O aluno"**: forgotten student ↔ student list. *"Como sei quem treinou?"*
4. **"A constância"**: lost PDF and half workout ↔ frequency map. *"E o aluno que faz metade?"* Then a CTA.
5. **Stats with footnotes**, headed by the big brand mark. *"Quanto isso vale, de verdade?"*
6. **Price line plus FAQ** (5).
7. **Form.**
8. **Footer.**

### (c) Copy (pt-BR)

**Toggle bar**
- `<fieldset>` with the legend "Veja sua semana" (13 px / 700, muted; visible at ≥768, sr-only below).
- Radios: "Sem IronForge" and "Com IronForge" (checked).
- Live region (sr-only, `aria-live="polite"`, two static spans toggled by CSS): "Mostrando: com IronForge" / "Mostrando: sem IronForge".

**Hero**
- h1 (static, does not flip): `[Mesmos alunos.] / ‹Outra semana.›`
- Sub: "Monte e periodize no painel, atribua de uma vez e acompanhe quem treinou. O aluno vê o treino do dia no app, com vídeo. Troque o botão lá em cima e compare."
- CTAs (§1.2).
- Avatar line: "+200 alunos no piloto"
- Phone, "Sem" state: `ChatMockup`, titled "WhatsApp · Alunos".
  - Bubbles (example): "Bom dia! Qual é o treino de hoje?", "Prof, perdi a ficha, manda de novo?", "Hoje é A ou B?", "Fiz só metade, conta?"
  - Badge "37 não lidas".
  - Caption: "Sem IronForge: a ficha mora na conversa."
- Phone, "Com" state: `AppHomeMockup`. Caption: "Com IronForge: o aluno abre e vê o treino do dia."
- Stickers (the page total is 3; at most 2 visible at once):
  - "Com": teal `#0F766E` "Treino de hoje com vídeo", and dashed "Registro em um toque · em breve".
  - "Sem": a grey sticker (`#F3F4F6` fill, ink text, 1.5 px `#D1D5DB` border) "37 não lidas".

**Section 2, "A ficha"**
- h2 (static): `[A ficha da semana] / ‹para todos os alunos.›`
- **Sem.** Eyebrow "Sem IronForge". h3: "Uma aba por aluno."
  - Body: "Você copia a planilha, ajusta e manda um arquivo para cada um. Com 40 alunos, são 40 envios."
  - Visual: `SheetMockup` with tabs "Ana · Bruno · Carla · +37".
- **Com.** Eyebrow "Com IronForge". h3: "Uma atribuição só."
  - Body: "Monte a ficha com periodização por blocos e atribua para vários alunos de uma vez, ou para a turma inteira no plano Pro. Cada aluno recebe uma cópia congelada."
  - Visual: `AssignMockup` in a browser frame, showing "Turma 18h · 24 alunos" and "Atribuir para 24 alunos".

**Section 3, "O aluno"**
- h2: `[O aluno que sumiu] / ‹sem ninguém perceber.›`
- **Sem.** h3: "Você descobre três semanas depois."
  - Body: "Na conversa, quem não responde desce na lista. Ninguém avisa que o aluno parou."
  - Visual: `ChatMockup` as a list, with "Lucas · visto por último há 3 semanas" greyed out.
- **Com.** h3: "Você vê quem treinou."
  - Body: "O painel mostra o último treino de cada aluno, inclusive o feito pela metade."
  - A dashed text tag: "Radar de retenção · em breve".
  - Visual: `StudentsMockup` with chips "Treinou hoje", "Parcial", "Há 6 dias".

**Section 4, "A constância"**
- h2: `[Treino pela metade] / ‹ainda é treino.›`
- **Sem.** h3: "Fez metade? Não conta."
  - Body: "No PDF não existe treino parcial. O aluno acha que falhou e a constância some."
  - Visual: `FileMockup` showing "ficha_semana_v3_final.pdf" and the bubble "Fiz só metade hoje, conta?".
- **Com.** h3: "Parcial conta na frequência."
  - Body: "O aluno encerra o treino quando precisar. Ele entra no histórico e no mapa de frequência."
  - Visual: `ProgressMockup` (frequency map, partial days in a lighter teal).
- After the section: primary CTA plus sublabel.

**Stats with footnotes**
- The big brand mark comes first. Then the h2: `[O que muda,] / ‹com nota de rodapé.›`
- Four stats, each a number display in `#0F766E` with a superscript link, then a 16 px label:
  - "1h20¹": "por semana de volta, com 40 alunos"
  - "1²": "atribuição para a turma inteira, em vez de uma mensagem por aluno"
  - "200+³": "alunos de um personal no piloto"
  - "82%⁴": "dos treinos começados terminam registrados, inteiros ou parciais"
- Notes (`<ol>`, 13 px, muted, h3 "Notas"):
  1. "Estimativa de exemplo: 2 min por ficha enviada à mão × 40 alunos. Placeholder para aprovação."
  2. "No plano Pro. Cada aluno recebe uma cópia congelada da ficha. Placeholder para aprovação."
  3. "Piloto IronForge, 1 personal, dez/2026. Texto da nota em aprovação."
  4. "Número de exemplo. Substituir por dado real do piloto (n, período) ou remover antes do lançamento. Placeholder para aprovação."
- Each superscript is `<sup><a href="#nota-N" id="ref-N" aria-label="Nota N">N</a></sup>`. Each note ends with a "↩" link back to its ref, labelled "Voltar ao número".

**Price line**
- "Grátis até 2 alunos · Essencial R$ 39,90/mês · Pro R$ 49,90/mês com turma inteira. Anual: pague 10, use 12. O aluno não paga nada."

**FAQ picks:** "Tem teste grátis?", "Quanto custa?", "Como atender mais alunos sem perder qualidade?", "Se o aluno não terminar o treino, conta?", "Meus dados e os dos meus alunos estão seguros?"

**Form**
- h2: `[Fique com o “com”.] / ‹30 dias para comparar.›`
- Sub: "Deixe nome e e-mail. Avisamos quando seu acesso abrir. Preço travado para quem entra agora."

### (d) CTA map
| # | Place | Element |
|---|---|---|
| 1 | Header | compact primary, `#0F766E` fill, white text |
| 2 | Hero | primary, sublabel, secondary → `#como-funciona` |
| 3 | After section 4 | primary and sublabel |
| 4 | After the price line | primary and sublabel |
| 5 | Form | 2 steps |
| 6 | Mobile | sticky bar |

The toggle is not a CTA. It is a choice control (§1.2 choice pills) and never uses the primary fill for the "Sem" side.

### (e) Layout

**Toggle bar**
- `position: sticky; top: 0` at 375, where the 56 px header scrolls away, and `top: 64px` at ≥1024, under the sticky header.
- Height 56 (375) or 64. White at 92% with `backdrop-filter: blur(12px)` and a hairline bottom.
- Segmented control: a pill track (`#F3F4F6`, radius 999, padding 4) holding two 44 px choice pills.
  - Checked "Com": `#0F766E` fill, white text.
  - Checked "Sem": ink `#111827` fill, white text. This is a neutral, so there is no second hue.
- Centred at 375 and at 1440. At 1440 the legend "Veja sua semana" sits left of the track.
- **Below 360 px:** the pills show "Sem" / "Com" and the word "IronForge" moves into a visually hidden span, so the accessible name is unchanged.
  - The track is `display: grid; grid-template-columns: 1fr 1fr` at full container width, so nothing overflows at 280.
- **Without `:has()`:** `@supports not selector(:has(*))` hides the bar.

**Mechanism (all flip areas)**
- Markup: `<div class="ba"><div class="ba-state" data-state="sem">…</div><div class="ba-state" data-state="com">…</div></div>`.
- Inside `@supports selector(:has(*))`:
  - `.ba { display: grid }`, and both states take `grid-area: 1 / 1`. The cell takes the taller state's height, so flipping causes no layout shift.
  - `main:has(#sem:not(:checked)) [data-state="sem"]` and its mirror get `visibility: hidden; opacity: 0`. Hidden states are therefore out of the accessibility tree.
- Without `:has()`: both states stack, "Sem" first, each with its visible eyebrow ("Sem IronForge" / "Com IronForge"), separated by 24 px and a hairline.
- **Grey "Sem" rule.** Every "Sem" visual is drawn in greys only (`#F3F4F6`, `#D1D5DB`, `#6B7280`), with no teal. Every "Com" visual carries teal. Colour itself is the before/after signal, so this is not a second accent.

**Hero**
- **375, budget:**
  | Element | y (px) |
  |---|---|
  | Header | 0–56 |
  | Toggle bar | 56–112 |
  | Top padding (16) | to 128 |
  | h1 (2 lines, "Mesmos alunos." / "Outra semana.", about 35 px × 1.08) | 128–204 |
  | Gap 16, then primary | 220–276 |
  | Gap 8, then sublabel | 284–304 |
  | Gap 8, then secondary | 312–360 |
  | Gap 12, then phone top | 372 |
  - The phone is 220 px wide, centred, `BeforeAfter` inside its screen. About 223 px shows above the sticky bar (595).
  - The sub, the avatar line and the phone caption sit below the phone.
- **1440:**
  - Text in columns 1 to 6: h1 at about 64 px, two lines; sub max 52ch; CTA row; avatar line.
  - The phone, 300 × 650, sits in columns 8 to 11 at y 152–802, inside 900 with the 64 + 64 px bars.
  - The caption sits under the CTA row in column 1 to 6 (14 px, muted) rather than under the phone, so the phone fits the fold.
  - Stickers: teal on the phone's top-left (rotate -5deg), dashed at the bottom-right (rotate 4deg), grey "Sem" at top-right (rotate 6deg).
- **LCP:** the h1. No image in the hero except the 40 px avatars.

**Sections 2 to 4**
- **375:** h2 (static), then the `.ba` cell. Each state holds an eyebrow, h3, body, and the visual at 100% width (browser frame 200 px tall cropped, or phone 200 px wide centred).
- **1440:** h2 spans columns 1 to 12. The `.ba` cell is a two-column grid: text in columns 1 to 5, vertically centred; visual in columns 7 to 12 (browser frame 640 px, or phone 280 px).
  - Sections alternate: section 3 puts the visual left and the text right. Hairlines between sections, no cards.
  - Section padding per §1.4. The tallest state sets the height, and no state may exceed 560 px at 1440, which keeps the gaps tight.

**Stats**
- The big brand mark opens the section: the teal-tile mark at cap height plus "IronForge" at `clamp(64px, 19vw, 280px)` / 700, ink, one line. It is `aria-hidden` and clipped right at 280 and 375 by `overflow-x: clip`.
- Under it, the h2.
- At 375 the stats are a 2 × 2 grid with each number on top. At 1440 they are 4 in a row, separated by vertical hairlines, not boxed.
- Notes follow in a single column at max 72ch, 13 px.

**Price plus FAQ**
- At 375: the price line, CTA, then the FAQ.
- At 1440: the price line plus CTA in columns 1 to 5, the FAQ in columns 7 to 12.

**Form**
- At 375: h2, sub, card.
- At 1440: the card at 560 px, centred, with the toggle bar still sticky above it.
  - The "Com" pill stays checked if the reader never changed it. This is intentional: the reader ends on the after state.

**Footer:** shared skeleton.

### (f) Motion (CSS only)
- **Flip:** the shown state transitions `opacity 0 → 1` and `translate: 0 8px → 0` over 220 ms ease-out via `transition` on `opacity, translate, visibility`. `visibility` switches instantly on show and is delayed on hide.
  - `@starting-style` covers the first paint where supported.
- **Toggle indicator:** the checked fill slides with a `::before` on the track, `translate: 0 ↔ 100%`, over 200 ms, through `:has(#com:checked)`.
- **Stats:** each number fades up 8 px with `animation-timeline: view(); animation-range: entry 20% entry 60%`. There are no counters: numbers never tick, and no JS runs.
- **Reduced motion and no support:** an instant swap with no transition, and stats static. With no `:has()` there is no toggle and both states show stacked.

### (g) Placeholders
- P-MARK (teal tile).
- P-AVATAR (5).
- P-WEEKTIME: "1h20" and the 2 min × 40 assumption, identical to Placar.
- **P-STAT** (new): "82%" and note 4. Replace it with a real pilot metric with n and period, or remove it.
- **P-CHAT** (new): the example chat messages, "37 não lidas", and the names Ana, Bruno, Carla and Lucas.
- **P-FOOTNOTE** (new): the wording of notes 1 to 3, pending approval. The 200+ figure itself is real.
- Approval footer line, as in §7.
- Not used: photos, P-QR, P-STORE, P-RATING, P-TESTI.

### (h) Unmistakably different
- **Comparison form:** Antes e depois is the only page where the reader switches the whole page's state. Placar shows both sides at once as a numeric table on an ink board; here there is one side at a time, drawn as real artefacts (chat, spreadsheet, PDF), and the colour itself flips from grey to teal.
- **Exclusive elements:** it is the only page with a sticky control bar, the only one with footnoted stats and superscripts, and the only one with no dark band.
- **Hero phone:** a single centred phone whose screen changes on demand. This differs from Verde's scroll-driven sticky swap, Placar's fan, Vitrine's panel join, Bento's tile and Manifesto's tilted pair.

---

## Ledger rows to append to §6

| Page | Model | Device | Fan or phone | Dark band |
|---|---|---|---|---|
| Manifesto | editorial brand poster | "Não é / É" definition statements, scroll-revealed, plus beliefs and a marquee | 2-phone overlapping pair, tilted back phone | contained graphite card (beliefs) |
| Antes e depois | before/after week | sticky "Sem / Com IronForge" toggle (radio + `:has`) flipping 4 areas, plus footnoted stats | single phone whose screen flips | none |

## What is cut (these two pages)
- **Store badges, QR and photos** on both pages. Vitrine and Verde own demo access, and Manifesto is a poster. Badges stay only where the shared footer has them.
- **Testimonials on Antes e depois.** Its proof is footnotes. Manifesto keeps one pull-quote only.
- **A "streak" counter claim.** The live feature is the frequency map; the run of filled cells is the visual "after", and no "X dias seguidos" feature is claimed.
- **Retention alerts in the "after" state.** The radar is "em breve", tagged as such.
- **Animated number counters, a JS toggle, and a third accent for "Sem".** The before state is greys, not red.
