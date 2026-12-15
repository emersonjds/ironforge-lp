# IronForge LP: qualified lead capture (2026-12-15)

Decision for the owner-delegated question. Fits the current `POST /leads` contract (name, email, whatsapp optional, studentRange, consent, honeypot, source "lp"). No API change needed for any of A, B or C.

## Evidence and gaps (read first)

All accessed 2026-12-15. Vendor blogs, directional only.

- Multi-step lift: one HubSpot experiment, single to multi-step, +59.2% conversions. The same article gives no lead-quality data and no field threshold. [HubSpot](https://blog.hubspot.com/marketing/multi-step-forms)
- No independent benchmark of lead quality (SQL rate) by form format was found. Roundups cite +86% to +300% for multi-step, all vendor-reported and inconsistent. Same search: forms above 7 fields reach 67.8% abandonment (Formstack, B2B), about -4.1% conversion per field beyond 5, and 11 fields to 4 gave +120%. Short forms can fill the pipeline with unqualified leads. [search result set](https://prospeo.io/s/lead-generation-form)
- Privacy line next to the button: "100% privacy guaranteed" gave +35% submissions in one split test; rewording "we will never spam you" to "We guarantee 100% privacy" gave +19.47%. Lesson: positive wording, no halt words like "spam". Too-early reassurance can backfire. [CXL](https://cxl.com/blog/ab-testing-forms/), [Instapage](https://instapage.com/blog/landing-page-privacy-policy/)
- Competitors: MFIT 10-day trial, no card ([MFIT](https://www.mfitpersonal.com.br), via [App Store listing](https://apps.apple.com/BR/app/id1283273690)); TrueCoach 14-day trial reported no card (one listing conflicts); Everfit 30-day trial, no card (comparison blog); Trainerize free trial plus a one-client free plan ([Capterra](https://www.capterra.com/compare/140262-155784/Trainerize-vs-truecoach), [GetApp](https://www.getapp.com/recreation-wellness-software/personal-trainer/p/free-trial/), [QuickCoach](https://www.quickcoach.fit/free-plan-vs-free-trial-coaching-software.html)). Pattern: all lead with a trial plus "no card". Our 30 days is the longest in BR.
- Gaps: Tecnofit official landing page and CTA not found. Nothing found on "no credit card" microcopy tests or trust badges. Real BR-trainer conversion benchmarks do not exist in what I found. The numbers above justify the design, they do not predict our rate. The A/B itself decides.

## 1. Qualifying strategy

Decision: two-step form (version B) is the recommended default, shipped as a test against A.

- Step 1: "Quantos alunos você atende?" (studentRange, required, tap-select chips instead of a dropdown) and "E-mail" (required). Range first because one tap is the cheapest commitment and it is the only qualifier that matters: it maps to the price tier and separates the ICP (16 to 250) from hobbyists (1-15) and gyms/assessorias (250+).
- Step 2: "Nome" (required), "WhatsApp (opcional)", consent checkbox (required). Name, WhatsApp and consent live here because consent must cover the submit, and a sunk-cost step 2 converts better than a cold 5-field wall.
- WhatsApp stays optional. Brazilian trainers answer on WhatsApp, so ask it, but forcing it costs conversions and invites fake numbers. Helper text lifts opt-in: "Para o João te chamar quando abrir sua vaga" is not allowed (no personal name claim without owner OK), so use: "Respondemos em até 1 dia útil".
- No other qualifying field now. Segmentation (1-15, 250+) is tagged server side by range, not blocked: 1-15 still fits the R$ 12,90 tier; 250+ gets manual follow-up.
- Single POST on step 2 submit. Step 1 alone is not sent because the API requires name and consent.
- Follow-up (needs API change, only if A/B shows step-1 drop-off is the problem): accept a partial lead (email plus range) at step 1 so abandoners can be recontacted with consent captured at step 1. Second candidate field, only if volume justifies: "Como você entrega treino hoje?" (planilha, WhatsApp, outro app). Both are cards, not built now (ponytail).

## 2. CTA copy and placement

| Slot | pt-BR | Where | Why |
|---|---|---|---|
| Primary | "Quero meu acesso antecipado" | Hero, pricing block end, final CTA (all anchor `#acesso-antecipado`) | Already in the 2026-12-14 system; first person, names the benefit. Keep so analytics compares forms, not words. |
| Secondary | "Ver como funciona" | Hero next to primary, scroll to the how-it-works section | Low-commitment path for undecided visitors; no form. |
| Header | "Entrar na lista" | Top nav, right, hidden below 375 px label overflow (icon-free text button, min 44 px) | Short for the narrow bar; the same destination. |
| Sticky (mobile) | "Garantir acesso antecipado" | Fixed bottom bar at 375 px, hidden while the form is in view | Existing decision. Verb "Garantir" signals scarcity (100 founders). |
| Step 1 button (B) | "Continuar" | Under step 1 | Honest, tiny; "1 de 2" shown above. |
| Final submit (A, B, C) | "Quero meu acesso antecipado" (B step 2: "Garantir minha vaga") | Under the form | Repeats the promise at the moment of commitment. |

## 3. Trust next to the form

- Risk reversal (above the button): "30 dias grátis, sem cartão. Cancele quando quiser." Matches the market norm and does not promise a fee we cannot state yet.
- Privacy line (below the button, positive wording, not "sem spam"): "Seus dados ficam só com o IronForge. Veja a [Política de Privacidade](/privacidade/)." Keep the consent checkbox label as today.
- Response time: "Respondemos em até 1 dia útil." Owner must confirm he can keep it; remove if not.
- Proof without testimonials: "Preço fundador travado para os 100 primeiros" plus "Feito com personal parceiro". No fake counters ("37 vagas restantes") until a real count exists in the API.
- Do not place reassurance above the first field; it goes beside the button, where the doubt happens.

## 4. Three final-CTA versions (all centered, same background lime, ink text)

Shared: headline "Seu próximo aluno já pode entrar sem mais uma planilha." (current). Honeypot and consent unchanged. Success: "Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir."

### A. Single step, centered and polished
- Strings: lead "Entre na lista de acesso antecipado e teste com seus alunos." Offer: "30 dias grátis, sem cartão. Preço fundador travado para os 100 primeiros." Fields as today: "Nome", "E-mail", "WhatsApp (opcional)", "Quantos alunos você atende?". Button "Quero meu acesso antecipado". Below: "Seus dados ficam só com o IronForge." and "Respondemos em até 1 dia útil."
- 375 px: one column, text centered, form full width, min 48 px fields, button full width, privacy line centered below.
- 1440 px: heading and lead centered in a 62ch column; form card centered, max 560 px, button full card width.

### B. Two steps, qualify first
- Strings: progress "Passo 1 de 2". Step 1: label "Quantos alunos você atende?" with chips "Até 15", "16 a 40", "41 a 100", "101 a 250", "Mais de 250"; "E-mail"; button "Continuar". Step 2: progress "Passo 2 de 2", "Nome", "WhatsApp (opcional)", consent "Concordo com a Política de Privacidade e em receber contato sobre o acesso antecipado.", button "Garantir minha vaga", back link "Voltar". Same offer and trust lines under the button.
- 375 px: one column, chips wrap into a 2-column grid of 48 px targets, button full width; step 2 replaces step 1 in place (no page jump, focus moves to the first field).
- 1440 px: same centered 560 px card; chips in a single row of 5 would not fit, keep 3 plus 2 wrap; headline and offer line centered above.

### C. Offer-led
- Strings: card title "Preço fundador" with "Trave seu preço enquanto mantiver a assinatura (primeiros 100 personais)." Checklist: "30 dias grátis, sem cartão", "Treino com vídeo e carga por aluno", "Cobrança e renovação sem planilha", "Cancele quando quiser". Form beside it: single step as A with fields "E-mail", "Quantos alunos você atende?", "Nome", "WhatsApp (opcional)", consent, button "Quero meu acesso antecipado". Verify every checklist line against built features before shipping; cut any not live.
- 375 px: offer card on top (full width, checklist 4 lines), form card below, both centered, sticky bar hidden while either is in view.
- 1440 px: two columns centered as a pair (offer card 40%, form 60%, 1100 px max), headline centered above both, equal height.

Recommendation: run B vs A first (isolates form length); C only if A or B submit rate is low after IRON-142 gives a baseline, since C changes offer framing plus layout and cannot be attributed.

## 5. Measurement (once IRON-142 analytics exists)

- Per version: unique visitors to the final-CTA section, form start (first field focus), step 1 completion (B), submit, API success. Rates: start/visit, submit/start, submit/visit.
- Quality: share of submits in 16-250 (ICP), share with WhatsApp filled, share 1-15 and 250+, duplicate and bounced e-mails, honeypot hits.
- Downstream (manual, first 30 days): replied to follow-up, activated trial. Quality beats volume: pick the version with the best ICP-leads per 100 visitors, not raw submits.
- CTA: clicks per slot (hero, header, sticky, final) and secondary-to-primary assist rate.
- Rules: 50/50 split by session, same traffic source, keep each test until at least 100 submits per arm or 14 days, one change at a time. At small traffic expect inconclusive results; then pick B for the ICP-first data.
