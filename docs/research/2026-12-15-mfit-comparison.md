# IronForge vs MFIT Personal (2026-12-15)

Sources (accessed 2026-12-15): https://www.mfitpersonal.com.br/ , https://www.mfitpersonal.com.br/pages/assinaturas.html , https://www.mfitpersonal.com.br/pages/prescricao-de-treinos.html . Ours: `docs/content.md` section 1 (claim ledger), `docs/decisions/2026-12-14-business.md`.
Limit: pages were read as extracted text, not rendered. Visual points about MFIT are inferred from asset names and marked as such. Absence on their site is "not stated", not proof the product lacks it.

## 1. Comparison

| Feature / condition | MFIT (their site) | IronForge |
|---|---|---|
| Price page shows the whole grid | Yes, 3 plans on assinaturas.html. Home says "A partir de R$10,90 por mês" | Public grid, 4 tiers |
| Cheapest paid plan | "3 alunos: R$ 10.90 / mês" | R$ 12,90 for 15 students (live pricing decision) |
| Unlimited students | "Alunos Ilimitados: R$ 39.90 / mês" ("Melhor custo benefício") | Cap by tier: 15 / 40 / 100 / 250 at 12,90 / 19,90 / 39,90 / 69,90 |
| Free plan | "você pode continuar com um aluno sem cobranças adicionais" | None |
| Trial | "Teste gratuitamente, sem compartilhar dados bancários, durante 10 dias." | 30 days, no card, 30-day money-back (decision, pre-launch) |
| Annual | Not stated as a price; "descontos especiais" for 6+ months | R$ 129 / 199 / 399 / 699 (10 months paid) |
| Workout builder + periodization | "Automatize a periodização das rotinas de treino" | Live (web) |
| Bulk assign to many students | Not stated; closest is "copiando as rotinas que você já criou e editando os detalhes para cada aluno" | Live: assign to one student or a whole group |
| Exercise video library | "mais de 1800 vídeos" | Live, count not claimable until counted |
| Diet | Not stated | Live for trainer in web; student sees it in app = planned (IRON-147) |
| Partial workout counts | Not stated | Live (decision 2026-08-31) |
| Anamnese, physical assessment | "Faça uma anamnese online com precisão e facilidade." / "Prepare uma avaliação física completa e totalmente online" | Planned (IRON-151) |
| Student payments in app | "Receba seu dinheiro pelo próprio app de prescrição de treinos." Fees per vault/business note: Pix 2,59%, boleto R$ 3,90, card 3,99%-4,99% (not on pages re-read today; assinaturas page states no fees) | Planned (IRON-150); no fee promise until it exists |
| Student app | Exists (link "Soluções para aluno") | Live |
| Own-brand app | Not stated | Not claimed |

### Real wins (live for us, MFIT site does not offer or charges more)
1. Partial workout counts as done (consistency over completeness): not stated by MFIT.
2. Bulk assign of one template to a whole group, frozen snapshot per student: not stated by MFIT (copy-and-edit only).
3. Diet built by trainer, same panel: not stated by MFIT (student-side in app still planned, say "em breve").
4. Price per active student at scale: 100 students R$ 39,90 vs their unlimited R$ 39,90 is equal; 40 students R$ 19,90 is half. Not a win above 100 students, and 250 students R$ 69,90 is more than their unlimited.
5. Longer trial (30 vs 10 days) and money-back guarantee, both still decisions, not live.

Only 1 to 3 are product wins. Do not name MFIT on the page (decision 3 in the business note, CBAP art. 32).

### Where MFIT is ahead today
- Anamnese, physical assessment, payment collection in app: all live there, planned for us.
- Unlimited students at R$ 39,90: beats our 100 and 250 tiers (R$ 39,90 for 100, R$ 69,90 for 250).
- Free plan with 1 student; we have none.
- 1.800+ videos, a number we cannot yet match or claim.
- Established brand, store presence, a mature student app, and a "Gestão Financeira" page.
- R$ 10,90 entry is below our R$ 12,90 (but only 3 students vs 15).
- Correction to the business note: it says MFIT shows only "a partir de R$10,90" and the grid is inside the app. The assinaturas page does show 1 / 3 / unlimited. Fix before launch copy relies on it.

### Price summary
MFIT: Free 1 student, R$ 10,90 for 3, R$ 39,90 unlimited, 10-day trial. IronForge: R$ 12,90/15, 19,90/40, 39,90/100, 69,90/250, all features open. We win from 4 to 40 students (R$ 12,90-19,90 vs R$ 39,90 unlimited); tie at 100; lose at 250. Honest line: "pague pelo tamanho da sua carteira".

## 2. Design read of the MFIT LP

What the "app floating" is, from what we could read: a hero built from `phones3.webp` (a cutout of several phones as one flat raster) and `cutted-phone.webp`, over SVG waves (`wave-hero.svg`, `wave.svg`) with decorative `form1.svg`/`form2.svg` and `card-wave.svg` cards in feature sections; feature sections use GIF demos. This points to a flat composite image with wave backgrounds, not a live 3D or parallax device. Tilt, parallax and shadows could not be verified from text; confirm in a browser before copying anything.
Weakness to exploit: a baked raster mockup cannot react to scroll, cannot be crisp at every density, and carries no real UI to read.

## 3. Five CSS-only techniques for Placar (dark/lime), zero client JS

1. **3D tilted phone in the hero.** `perspective` on the wrapper, `rotateY(-14deg) rotateX(4deg)` on the phone, real HTML/CSS screen (Treino de hoje) inside, not an image. Hero. Helps because the visitor reads the real "know what to train in 5 seconds" screen at first paint, and text stays selectable and sharp.
2. **Scroll-driven reveal with `animation-timeline: view()`.** The phone straightens from tilt to flat and the 3 steps fade up as they enter. How-it-works. Helps because the 3-step path is revealed in order, so the page explains itself without a JS stepper. Wrap in `@supports (animation-timeline: view())`; fallback is the static final state.
3. **Floating UI chips with keyframe bob.** Chips around the phone ("Série registrada", "Treino parcial conta", progress bar) with `translateY` bob at staggered delays, disabled under `prefers-reduced-motion: reduce`. Hero and app section. Helps because each chip states one shipped benefit; it is a claim, not decoration. Only chips for live items; "em breve" chips go dashed.
4. **Layered drop shadows plus lime glow.** Stack 3 `box-shadow` / `filter: drop-shadow` layers (contact, mid, ambient) and one lime ambient halo using `color-mix` on the Placar lime. Hero and app section. Helps because depth separates the device from a dark background, so the product screen is the focal point the CTA sits next to.
5. **`@property` animated lime gradient.** Registered `--angle`/`--progress` custom properties animate a conic ring or the "Treino de hoje" progress bar, and a lime border sweep on the primary CTA. App section and CTA. Helps because motion lands on the one-tap log and the CTA, the two conversion points; the bar can end in a state matching the real app.

Rules: reduced-motion static frame everywhere; no animation on LCP text; check 375 px first; no stock fitness photos (matches `content.md` 2.1).
