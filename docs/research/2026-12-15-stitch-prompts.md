# Google Stitch prompts (IRON-202)

Two prompts to paste into Google Stitch as they are. Neither dictates colours: Stitch picks its own palette, which gives an independent seventh option to compare with T1 to T6 in `docs/specs/IRON-202-six-templates.md`.

## Prompt 1: IronForge landing page

```
Design a mobile-first landing page (375 px first, then desktop 1440 px) for IronForge, a Brazilian fitness coaching product. All visible copy must be in Brazilian Portuguese (pt-BR).

Product: personal trainers build periodized workout plans in a web panel and assign the same plan to a whole class of students in under a minute; students open the IronForge mobile app (iOS and Android), see today's workout in five seconds, follow exercise videos and log each set with one tap. A workout ended halfway still counts toward the student's consistency.

Two audiences on one page:
1. Personal trainers (the buyer). Pain: spreadsheets, PDFs and WhatsApp messages to manage dozens of students. Offer: 30 days free, no credit card, founder price locked for the first 100 trainers. Plans: Grátis (up to 2 students, R$ 0), Essencial (R$ 39,90/month, unlimited students), Pro (R$ 49,90/month, assign to a whole class, priority support).
2. Students (the end user). The app is free for them. They arrive from the Instagram of a trainer who already has 200+ students and is promoting the launch.

Goal: lead capture from social (Instagram) traffic. Every screen must make it obvious which path is yours.

Sections, in order:
- Header with logo and a short "Entrar na lista" button.
- Hero: a headline about the shared problem (training that gets lost between spreadsheet and WhatsApp), a phone mockup of today's workout, and two buttons side by side: "Sou personal" (sublabel "30 dias grátis, sem cartão") and "Sou aluno" (sublabel "O app é grátis para você").
- Proof row: created together with a trainer who coaches 200+ students.
- Problem: three pains of the trainer.
- How it works: Montar, Atribuir, Acompanhar.
- App showcase: student phone screens and the trainer panel.
- Differentiators: execution videos, partial workout counts, assign to a whole class, diet built by the trainer.
- Comparison table against spreadsheets and generic apps.
- Testimonials styled like Instagram stories.
- Pricing (the three plans above).
- FAQ as an accordion.
- Student waitlist: "Treina com personal? O app é grátis para você." with name, email and consent, plus a WhatsApp share link "Seu personal ainda não usa? Mande para ele."
- Final CTA: "Personal monta. Aluno treina. Os dois evoluem." with one card per audience. The trainer card opens a 2-step form (step 1: how many students, as tap chips, and email; step 2: name, optional WhatsApp, consent).
- Footer with privacy and terms.
- A sticky bottom bar on mobile with the two buttons "Sou personal" and "Sou aluno".

Constraints: WCAG AA contrast, 44 px touch targets, 16 px form fields, no horizontal scroll at 375 px, no stock-photo clichés of shirtless bodybuilders, honest urgency only (no fake countdowns).
```

## Prompt 2: IronForge student mobile app

```
Design a native-feeling iOS and Android student app for IronForge, a fitness coaching product where a personal trainer assigns workouts and the student executes them. All visible copy in Brazilian Portuguese (pt-BR).

Goal: retention. The student should want to open the app every day, and in five seconds know what to train today.

Screens:
1. Home ("Hoje"): today's workout card as the hero (name, number of exercises, estimated minutes, a big "Começar treino" button); current streak and weekly consistency (partial workouts count); next workouts of the week; a short message from the trainer.
2. Workout player: the exercise video on top; exercise name, target sets x reps and suggested load from the last session; a list of sets where each set is logged with ONE tap (tap to confirm the prescribed reps and load; long-press or a small edit icon to adjust); a rest timer that starts automatically after each set; "Próximo exercício"; and an always-visible "Encerrar treino" that saves a partial session without guilt.
3. Workout finished: a summary (sets done, total volume, time), new personal records highlighted, and the streak updated.
4. Progress ("Evolução"): load history per exercise as a line chart, a weekly consistency calendar, and records.
5. Profile ("Perfil"): the trainer's name and photo, the current plan or mesocycle, notifications (reminder time), units, and help.

Navigation: a bottom tab bar with Hoje, Evolução and Perfil. The player is full screen.

States to show: loading skeleton, empty (no workout assigned yet: "Seu personal ainda não liberou seu treino"), offline (sets saved on the phone and synced later), and error with retry.

Constraints: one-hand use in the gym, 44 px minimum targets, large numbers readable at arm's length, WCAG AA contrast, use colour only to mark progress and completed sets, support dark mode.
```

## How to compare Stitch's output with T1 to T6

- **Palette.** Take Stitch's bg, text and primary hexes, run them through the same formula as `src/app/contrast.test.ts`, and drop any pair under 4.5:1. Then place the result on the slot map: is it black and white with one accent (T1), light neutral (T2), dark with a hot accent (T3), colour-block (T4), editorial (T5) or friendly light (T6)? A new slot is a reason to keep it. A duplicate means the matching template wins unless its contrast or type is better.
- **Dual CTA.** Does the hero show both "Sou personal" and "Sou aluno" above the fold at 375 px? Which one is heavier? Score it against the spec's "Dual-audience CTA" table.
- **Five-second test (the app).** Can someone who has never seen it find "Começar treino" and log one set in one tap? This is the north-star check from the platform CLAUDE.md.
- **Build cost.** Discard anything that needs client JS (carousels, Lottie, embeds) or a font over the 40 KB budget. Keep the idea, and rebuild it CSS-only if it wins.
- **Output.** One line per template in the client deck: the Stitch idea we adopt (or none) and the template it goes into. Stitch's output is never shipped as is.
