# IRON-207 to IRON-212: owner review of the six models (2026-12-17)

The owner reviewed the live six models at about 1280×860 and listed defects per screen. This spec turns each one into a decision. Copy changes come from `docs/specs/IRON-207-copy.md`, written by the copywriter, which is final.

## Rules that now hold on every page

- **Logo.** The IF concept mark (`IronForgeMark`) is drawn in the page's accent colour in the header and in the big wordmark. The wordmark text stays in the ink colour. The favicon is the white mark on near-black.
- **No "half workout" message.** Nothing says "treino pela metade", "parcial conta" or "treino parcial". The benefit is following each student's frequency and consistency. The domain still counts partial sessions; the marketing does not lead with it.
- **Store badges.** Every page shows the App Store and Google Play badges (`StoreBadges`, placeholder links) near the student-app story or the social proof. On mobile they never sit where the sticky CTA bar covers them.
- **Pricing.** Every page uses the shared market-standard tiers: three cards (Grátis, Essencial, Pro) with Pro marked "Recomendado". Each card has the name, a big price with "/mês", a one-line who-it's-for, 4 or 5 features with checks and its own pill CTA (accent fill on Pro, outline on the others). Below the cards: "30 dias grátis, sem cartão", annual "pague 10, use 12", "O aluno não paga nada". Data comes from `PLANS` and the comparison in `src/content`. The component is themed through CSS variables, one component for six pages.
- **Footer.** Drop the line "Página de teste para aprovação: …". The footer is the mark and wordmark, the legal links and the copyright in one tidy row on desktop. `assets/PLACEHOLDERS.md` keeps tracking the placeholders.
- **Sticky sub-bars** (the Antes e depois toggle) sit 5 px below the header pill.
- **Stickers** never cover content inside a phone or panel screen (greeting, header, unread pill). They hang on the frame edge or outside it.
- **Screens show the product.** At ≥1024 a panel or phone mockup takes at least about 40% of its row and is never cropped to a strip. Type never dwarfs the screen it explains: a statement heading tops out around 56 px when a screen sits beside it.
- **No empty half.** At 1024, 1280 and 1440, no section leaves half its width empty. Two-column rows split content on both sides.

## IRON-207: Placar and Verde (in progress) plus the logo colour

Placar and Verde were done by slices 1 and 2. Add the accent-coloured mark.

## IRON-208: Shared

The pricing component, store badges on all six pages, the footer, the sticky gap, and the copy pass for the "half workout" lines on every page: Placar's scoreboard row, Verde 18h, Manifesto 4/6, Antes "Treino pela metade", and Bento's tile and quiz if present.

## IRON-209: Manifesto (`/modelo-2/`)

1. **Hero fan.** The back phone's constância squares pull the eye. Mute the back phone (lower saturation or opacity, or a calmer screen). Move the "Treino de hoje" and "Parcial…" stickers off the front phone's greeting; the second sticker gets the new copy.
2. **Statements 2 to 5.** The screen beside each is a tiny cropped strip, and the type is gigantic. Give each statement a full, readable screen, either the phone or the panel at ≥40% of the row. Reduce the statement size. New wording comes from the copy brief.
3. **Statement 5** ("Aluno: R$ 0" box). Replace the box with a real visual: the app home with a "Grátis para o aluno" note, or the store badges.
4. **Statement 6.** The lone "É", the old tile, the giant wordmark and the CTA in a corner look thrown together. Compose it as one block: the line, then the mark and wordmark sized to the container, then the CTA under it, aligned.
5. **Marquee.** Its label "O que tem dentro" and the cut words read badly. Remove the marquee, or keep only the product-noun row with a better label from the copy brief, full width and with no clipping at 375.
6. **Social proof.** Avatars, "+200 alunos no piloto", ratings and the store badges.
7. **Pricing.** The shared tiers, replacing "Não é caro. É R$ 39,90".
8. **Closing.** Form on one side. On the other side, a useful column (what happens after sign-up in 3 steps, or the phone), with no near-empty column.

## IRON-210: Vitrine (`/modelo-4/`)

1. **Hero.** The dotted curve from the panel to the phone does not show its direction. Give it an arrowhead pointing at the phone, or a straight connector with an arrow and the label "Atribuído → aparece no app".
2. **"Um clique no painel, uma tela no celular" pairs.** The screens are small. Enlarge the panel and the phone so a trainer understands the flow at a glance: the panel about 55% of the row, the phone matching its height, and the arrow between them. Each caption sits under its screen.
3. **The "Alunos" panel and the progress pair.** Same enlargement. The "Registro de série em um toque · em breve" sticker must not be clipped.
4. **Cobalt calculator band.** Organise it as a clean two-column grid: question and radios on the left, the result block on the right, with the two big figures in a row with aligned captions, the note under them and the CTA aligned to the result column. No floating CTA.
5. **Testimonials.** Avatars and names line up on one baseline whatever the role length. Use a fixed two-line role area or align the cards to the end.
6. The closing form and wordmark were approved. Keep them.

## IRON-211: Antes e depois (`/modelo-5/`)

1. **The "37 não lidas" sticker** covers the WhatsApp header pill. Move it off the screen header.
2. **The sticky toggle** gets a 5 px gap under the header pill.
3. **"A ficha da semana para todos os alunos" and the other flip sections.** The container is oversized against the screen. Size the row to its content: text vertically centred against the screen, the screen at about 50% of the row, no tall empty block.
4. **"Treino pela metade ainda é treino."** Use the copy brief's frequency line instead.
5. **The big wordmark** is clipped ("IronForg"). It fits its container at every width.
6. **Remove the "Notas" footnotes** and the superscript references. Keep the stats, with plain captions.
7. **"Quanto custa e outras dúvidas".** The shared tiers, plus the FAQ under its own heading.

## IRON-212: Sweep

- The overlap e2e guard (`e2e/overlap.spec.ts`) runs on every route at 1024, 1280 and 1440.
- Fix what it finds, including Bento and Placar polish.
- Run the full `npm run lhci` with 100 on every category, then release.
