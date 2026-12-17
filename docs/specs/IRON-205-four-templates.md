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
