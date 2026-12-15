# IronForge pricing: feature tiers and the Rede plan (2026-12-15)

Supersedes section 1 of `2026-12-14-business.md` (per-active-student tiers, everything open). Sections 2 (who pays) and the rest of that note still hold.

Owner direction (2026-12-15): price close to the competitor so any trainer can try it; one plan around R$ 40, one around R$ 50 with more features; each plan unlocks features; a gym chain pays a network plan and hands licenses to its trainers from a master account. Details delegated.

Source limits: `santi` was not available to this run, so card scope comes from the claim ledger (`docs/content.md` section 1). IRON-154 is not in the ledger; its tier is left open below and must be set when the card is read.

## 0. Competitor baseline (MFIT, read 2026-12-15)

From https://www.mfitpersonal.com.br/pages/assinaturas.html (the `/assinaturas.html` URL returns 404):
- Free: "Quando o período de teste grátis por 10 dias expira, você pode continuar com um aluno sem cobranças adicionais".
- "3 alunos: R$ 10.90 / mês" and "Alunos Ilimitados: R$ 39.90 / mês" ("Melhor custo benefício").
- Gating is by student count only. No per-plan feature list; the FAQ says paid users "usar todas as ferramentas que o app da MFIT oferece".
- No gym, "academia", "MFIT Academia", multi-trainer or network plan on the page. Nothing to fetch beyond it.

So feature tiers plus a network plan are both mechanics MFIT does not sell. The base tier must still match MFIT's R$ 39,90 unlimited on day-to-day value, or the switch argument dies.

## 1. The ladder

| Tier | pt-BR name | Monthly | Annual (10x) | Students | Who |
|---|---|---|---|---|---|
| Free | "Grátis" | R$ 0 | - | up to 2 active | trainer starting out, or trial ended without paying |
| Base | "Essencial" | R$ 39,90 | R$ 399 | unlimited | any trainer's full day-to-day |
| Higher | "Pro" | R$ 49,90 | R$ 499 | unlimited | trainer scaling a business |
| Network | "Rede" | per seat, see below | 10x per seat | unlimited per seat | gym or chain with 3+ trainers |

Why
- Essencial = MFIT unlimited price, with more live value (diet built by the trainer, partial workout counts). Equal price, better product: the switching case.
- Pro = R$ 10 more for the scale and business layer. Recommended card, and the trial runs on it, so the trainer feels what drops.
- Grátis exists because MFIT gives 1 student free; 2 beats it, and it is the landing state after the trial, so no data is ever deleted. Not a growth bet; it costs nothing extra to build (same Essencial flags plus a student cap).
- Unlimited students on paid tiers: student count stops being the gate (owner: features gate). "Aluno ativo" = student with a plan assigned, used only for the Grátis cap.

### Rede (network plan)

- A master account ("conta da academia") owned by the gym or chain buys N seats. Each seat is a full **Pro** trainer account. The master account itself is free and takes no seat; a gym owner who also coaches takes a seat.
- Tenant boundary stays the trainer: each trainer keeps their own students, plans and history. The coach id still comes only from the verified JWT.
- The master sees seats, assignment status, last activity per trainer, and aggregate numbers (active students count, sessions per week, consistency %) per trainer and per gym. Never student names, health, anamnese, assessment, diet, pain or RPE data. A trainer may share a specific student explicitly (opt-in, revocable). LGPD: the trainer is the controller of student data; the gym gets only aggregates, suppressed below 5 students to avoid re-identification.
- Price per seat per month, minimum 3 seats:

| Seats | Per seat / month | Per seat / year (10x) |
|---|---|---|
| 3 to 9 | R$ 44,90 | R$ 449 |
| 10 to 29 | R$ 39,90 | R$ 399 |
| 30+ | "Fale com a gente" | - |

  Every seat carries Pro. Rede extras (gym dashboard, shared templates, gym branding) come with the master account. Page shows "a partir de R$ 39,90 por personal/mês".
- Status: not built. On the page the whole band is "em breve" with a pilot offer (section 4).

## 2. Gating principle

- Gate only trainer-side panel features. Everything the student touches in the app is identical on every tier: the student never pays and never sees a tier.
- Essencial covers a trainer's full day-to-day. Periodization stays in Essencial (deviation from the brief, deliberate): MFIT advertises "Automatize a periodização das rotinas de treino" at R$ 39,90; gating it would make our base tier worse than theirs at the same price.
- Pro adds scale and business: assign to a whole group, the retention layer, anamnese and assessment, student billing, AI draft, priority support.
- Rede adds seats, the gym dashboard, shared templates across the gym's trainers, gym branding.
- Planned items appear on the page only as "em breve".

| Feature | Status | Grátis | Essencial | Pro | Rede seat |
|---|---|---|---|---|---|
| Workout builder, templates, periodization | live | ✓ | ✓ | ✓ | ✓ |
| Assign a plan to one student (frozen snapshot) | live | ✓ | ✓ | ✓ | ✓ |
| Assign one template to a whole group at once | live | - | - | ✓ | ✓ |
| Exercise video library | live | ✓ | ✓ | ✓ | ✓ |
| Student management | live | ✓ (2) | ✓ | ✓ | ✓ |
| Diet built and assigned by trainer | live (web/API) | ✓ | ✓ | ✓ | ✓ |
| Student app; partial workout counts; consistency | live | ✓ | ✓ | ✓ | ✓ |
| Priority support | service | - | - | ✓ | ✓ |
| IRON-143 one-tap log with progression | planned, student | ✓ | ✓ | ✓ | ✓ |
| IRON-144 lock-screen timer | planned, student | ✓ | ✓ | ✓ | ✓ |
| IRON-145 swap a busy machine | planned, student | ✓ | ✓ | ✓ | ✓ |
| IRON-146 RPE and pain | planned, student | ✓ | ✓ | ✓ | ✓ |
| IRON-147 diet in the student app | planned, student | ✓ | ✓ | ✓ | ✓ |
| IRON-148 Apple Health / Health Connect | planned, student | ✓ | ✓ | ✓ | ✓ |
| IRON-149 widget | planned, student | ✓ | ✓ | ✓ | ✓ |
| IRON-150 wallet, recurring billing, block on default | planned | - | - | ✓ | ✓ |
| IRON-151 anamnese, PAR-Q, physical assessment | planned | - | - | ✓ | ✓ |
| IRON-152 retention radar | planned | - | - | ✓ | ✓ |
| IRON-153 weekly check-in | planned | - | - | ✓ | ✓ |
| IRON-154 | not in ledger | open: read the card; student-side = all tiers, trainer business = Pro | | | |
| IRON-155 WhatsApp from the radar | planned | - | - | ✓ | ✓ |
| IRON-156 AI workout draft, trainer reviews | planned | - | - | ✓ | ✓ |
| Branded experience (trainer brand) | no card | - | - | later, not on page | - |
| Gym dashboard, shared gym templates, gym branding | follow-ups (b), (c) | - | - | - | master account |
| Trainer notification on workout finished | API only | do not claim | | | |

Note: RPE and pain (146) are student input on every tier; reading them as a retention signal is part of the radar (152, Pro).

## 3. Engineering follow-ups (cards)

**(a) [BACKEND]+[WEB] Feature flags per plan.** Add `plan` (`free | essential | pro`) to the coach's subscription record, with one server-side map `plan -> features` (zod enum of feature keys: `bulkAssign`, `anamnesis`, `billing`, `retentionRadar`, `checkIn`, `aiDraft`, `prioritySupport`). Guard every gated route in the API with one preHandler that reads the coach from the verified JWT and answers 402 with `{ code: "PLAN_FEATURE_LOCKED", feature }` on write; reads of data already created stay allowed (downgrade = read-only). Expose `GET /me/plan` with `{ plan, features, studentLimit, trialEndsAt }`; the panel hides or locks controls from it and shows the upgrade prompt. Grátis cap: assigning a plan to a 3rd active student is a 402 with `STUDENT_LIMIT`; existing assignments never stop. Trial = `pro` until `trialEndsAt`, then `free` unless paid. Student endpoints are never gated. No billing provider in this card; the plan is set by an admin script until the gateway decision.

**(b) [BACKEND] Network master account.** New `organizations` table (name, billing contact, `seatLimit`, plan `network`) and `organization_members` (`organizationId`, `userId`, `role: owner | admin`) as a parallel identity, no `role` column on `users`. `organization_seats` (`organizationId`, `coachProfileId` nullable, `status: invited | active | released`, timestamps, soft delete, `ON DELETE RESTRICT`). Flows: invite a trainer by e-mail to a seat (existing trainer accepts, new trainer signs up through the invite); release a seat. A seated coach's effective plan is `pro`, resolved through the same map as (a). Tenant boundary unchanged: all trainer data stays keyed by `coachProfileId`; org endpoints read only aggregate views, k >= 5 suppression, and a member of org A asking for org B gets 404. Billing per organization: one subscription, quantity = seats. On release, the trainer keeps everything: their account moves to a 30-day Pro grace, then to their own paid plan or to Grátis (read-only beyond limits, no deletion). Gym templates already assigned stay as the student's frozen snapshot; the trainer loses access to the gym template library. Owner reviews LGPD wording (data processing terms for gyms) before the pilot signs.

**(c) [WEB] Gym dashboard.** Route for org members only: seats used / total, invite and release actions, per-trainer last activity, active students count, sessions per week and consistency % (aggregate from (b)), plus the shared template library (templates owned by the org, visible read-and-copy to seated trainers). Gym branding (logo and color on the panel and student app header) is a separate later card, only after a pilot gym asks for it. Mobile first at 375 px; numbers only, no student rows.

Also: **[BACKEND] lead `accountType`.** The lead form has no company field. Add optional `accountType: "individual" | "network"`, `organizationName` and `seats` to the lead schema in `openapi.json`. Until then, qualify by the CTA (next section).

## 4. Conditions

- Trial: 30 days on Pro, no card. At the end, choose Essencial or Pro, or stay on Grátis automatically. Nothing deleted.
- Founder lock: the first 100 trainers on the early-access list lock the price of the tier they subscribe to, while the subscription stays active. Applies to Essencial and Pro; Rede pilot gyms get their own lock (below).
- Student always free, every tier, no add-on.
- Annual: 10 months paid, 12 used (Essencial R$ 399, Pro R$ 499, Rede R$ 449 or R$ 399 per seat).
- Guarantee: 100% back within 30 days of the first charge (unchanged).
- Downgrade: no data loss, ever. Features of the higher tier become read-only: anamneses and assessments stay viewable and exportable, group assignments already made keep running as snapshots, no new bulk assign. To Grátis with more than 2 active students: all current plans keep running; the trainer cannot assign a new plan until at most 2 are active (archive others). Training never stops.
- Rede pilot: the first 3 gyms get 60 days free for up to 10 seats, then the 10-to-29 price (R$ 39,90 per seat) locked for 12 months, in exchange for feedback calls. Starts only when (b) is live; until then the page collects leads.

## 5. pt-BR copy, pricing section

Billing toggle unchanged: "Mensal" / "Anual (2 meses grátis)".

Title: "Planos para o seu dia a dia. Mais recursos quando você crescer."
Lead: "Alunos ilimitados nos planos pagos. O aluno nunca paga."

**Card 1: Grátis**
- "Grátis" / "R$ 0" / "para sempre" / "Até 2 alunos"
- ✓ "Montar treinos com periodização"
- ✓ "Biblioteca de vídeos de execução"
- ✓ "App do aluno, e treino parcial conta"
- ✓ "Dieta montada por você"
- CTA: "Quero meu acesso antecipado" (outline)

**Card 2: Essencial**
- "Essencial" / "R$ 39,90" "/mês" / "R$ 399" "/ano" / "Alunos ilimitados"
- ✓ "Montar e atribuir treinos com periodização"
- ✓ "Biblioteca de vídeos de execução"
- ✓ "Gestão de alunos"
- ✓ "App do aluno, e treino parcial conta na constância"
- ✓ "Dieta montada por você" · em breve: "dieta no app do aluno"
- CTA: "Quero meu acesso antecipado" (outline)

**Card 3: Pro** (badge "Recomendado")
- "Pro" / "R$ 49,90" "/mês" / "R$ 499" "/ano" / "Alunos ilimitados"
- "Tudo do Essencial, mais:"
- ✓ "Atribuir um treino para uma turma inteira de uma vez"
- ✓ "Suporte prioritário"
- em breve: "Anamnese, PAR-Q e avaliação física"
- em breve: "Radar de retenção com WhatsApp e check-in semanal"
- em breve: "Cobrança recorrente dos seus alunos"
- em breve: "Rascunho de ficha com IA, que o personal revisa"
- CTA: "Quero meu acesso antecipado" (compact, primary)

**Band: Rede** (full width under the cards, badge "Em breve · piloto com as primeiras academias")
- Headline: "Plano Rede para academias e redes"
- Price: "a partir de R$ 39,90 por personal/mês" · small: "mínimo de 3 personais"
- • "A conta da academia distribui licenças Pro para os seus personais"
- • "Cada personal mantém os próprios alunos e dados. A academia vê uso e constância, nunca os dados de saúde dos alunos"
- • "Painel da academia e modelos de treino compartilhados entre os personais"
- CTA: "Falar sobre o plano Rede" -> `/?plano=rede#acesso-antecipado`. Qualify without a company field: the form reads `plano=rede` from the URL and prefills the message field with "Plano Rede: nome da academia e quantos personais:" (or sends it as a hidden field if the form schema allows), until the `accountType` card lands.

**Compare os planos** (compact table, ✓ / em breve / -)

| | Grátis | Essencial | Pro | Rede |
|---|---|---|---|---|
| Alunos | até 2 | ilimitados | ilimitados | ilimitados por personal |
| Treinos com periodização e vídeos | ✓ | ✓ | ✓ | ✓ |
| App do aluno, treino parcial conta | ✓ | ✓ | ✓ | ✓ |
| Dieta montada por você | ✓ | ✓ | ✓ | ✓ |
| Atribuir para uma turma inteira | - | - | ✓ | ✓ |
| Anamnese e avaliação física | - | - | em breve | em breve |
| Radar de retenção | - | - | em breve | em breve |
| Cobrança dos alunos | - | - | em breve | em breve |
| Suporte prioritário | - | - | ✓ | ✓ |
| Licenças e painel da academia | - | - | - | em breve |

**Note under the cards** (replaces the 3 bullets and the paragraph in `pricing.tsx` 85-99):
- "30 dias grátis do Pro, sem cartão. Depois, escolha um plano ou siga no Grátis."
- "Preço fundador: trave este valor enquanto mantiver a assinatura (primeiros 100 personais)."
- "Não gostou? Devolvemos 100% em até 30 dias depois da primeira cobrança."
- Paragraph: "Trocou de plano? Nada se perde: o que era do plano anterior fica disponível para consulta, e o treino dos seus alunos não para."

## 6. Copy that must change elsewhere

Grep of `src/` and `public/llms*.txt` (only `llms-full.txt` matched; `llms.txt` has none). 18 spots.

| File:line | Now | Replace with |
|---|---|---|
| `src/content/product.ts:28-33` | `PLANS`, 4 student-count tiers | `PLANS` = Grátis / Essencial / Pro with `monthly`, `annual`, `students`, `features`, `soon`, `recommended`; plus `NETWORK_PLAN` for the band (section 5) |
| `src/sections/pricing.tsx:7` | `RECOMMENDED = "Até 40 alunos ativos"` | drop; use `recommended` flag on Pro, badge "Recomendado" (line 55 "Mais escolhido") |
| `src/sections/pricing.tsx:23` | "Preço simples. Tudo aberto em todos os planos." | "Planos para o seu dia a dia. Mais recursos quando você crescer." |
| `src/sections/pricing.tsx:24` | "Você paga pela quantidade de alunos ativos. O aluno nunca paga." | "Alunos ilimitados nos planos pagos. O aluno nunca paga." |
| `src/sections/pricing.tsx:71` | "Todos os recursos abertos." | students line + ✓ bullets + "em breve" items per card |
| `src/sections/pricing.tsx:86-98` | trial bullet + "Aluno ativo é quem tem treino atribuído... Mais de 250? Fale com a gente." | note from section 5, plus the Rede band and the compare table after the list |
| `src/sections/closing-sections.test.tsx:82` | expects "R$ 19,90" | expect "R$ 49,90" and "Recomendado" |
| `src/content/faq.ts:5` | "...Você escolhe o plano pela quantidade de alunos ativos e todos os recursos ficam abertos em qualquer plano." | "Quem paga é o personal. O aluno baixa o app e treina sem pagar nada, hoje e depois. Cada plano libera recursos: o Essencial cobre o dia a dia, o Pro soma os recursos para crescer." |
| `src/content/faq.ts:10` | "De R$ 12,90 a R$ 69,90 por mês, conforme seus alunos ativos: até 15, 40, 100 ou 250..." | "Grátis para até 2 alunos. Essencial por R$ 39,90 e Pro por R$ 49,90 por mês, os dois com alunos ilimitados. No plano anual você paga 10 meses e usa 12. Quem entrar no acesso antecipado trava o preço enquanto mantiver a assinatura." |
| `src/content/faq.ts:18` | "O IronForge é para personal ou para academia?" | keep |
| `src/content/faq.ts:20` | "...Academias ainda não são o foco." | "Para o personal trainer que atende vários alunos, presencial ou online. Para academias e redes, o plano Rede (em breve) dá licenças Pro para cada personal da equipe: cada um mantém os próprios alunos, e a academia acompanha uso e constância sem ver dados de saúde dos alunos." |
| `src/content/faq.ts:57` | "O IronForge custa de R$ 12,90 a R$ 69,90 por mês, conforme a quantidade de alunos ativos, com todos os recursos em todos os planos..." | "O IronForge tem plano Grátis para até 2 alunos, Essencial por R$ 39,90 e Pro por R$ 49,90 por mês, com alunos ilimitados. O preço é público e não tem taxa de adesão." |
| `src/app/termos/page.tsx:97-99` | "Os planos variam pela quantidade de alunos ativos (aluno com plano atribuído) e todos os recursos ficam abertos em qualquer plano." | "Os planos variam pelos recursos liberados em cada um; o plano Grátis tem limite de alunos ativos (aluno com plano atribuído). Ao trocar para um plano menor, nenhum dado é apagado: os recursos do plano anterior ficam disponíveis só para consulta." |
| `public/llms-full.txt:30` | "...Todos os recursos em todos os planos. Plano anual: 2 meses grátis. 30 dias grátis, sem cartão." | "Quem paga é o personal; o aluno não paga. Cada plano libera recursos. Plano anual: 2 meses grátis. 30 dias grátis do Pro, sem cartão." |
| `public/llms-full.txt:32-35` | 4 lines "Até N alunos ativos: R$ ..." | "- Grátis: até 2 alunos" / "- Essencial: alunos ilimitados, R$ 39,90/mês ou R$ 399/ano" / "- Pro: alunos ilimitados, R$ 49,90/mês ou R$ 499/ano" / "- Rede (em breve): a partir de R$ 39,90 por personal/mês, mínimo 3" |
| `public/llms-full.txt:41` | same as faq.ts:5 | new faq.ts:5 text |
| `public/llms-full.txt:45` | same as faq.ts:10 | new faq.ts:10 text |
| `public/llms-full.txt:53` | same as faq.ts:20 | new faq.ts:20 text |
| `public/llms-full.txt:81` | same as faq.ts:57 | new faq.ts:57 text |

Not changed: `src/components/mockups/panel-mockups.tsx:144,151` "Alunos ativos" is a dashboard metric in the mockup, not pricing.
Also update `docs/content.md` section 2.7 (pricing teaser) and the 2026-12-15 comparison's price summary when the page copy lands.
