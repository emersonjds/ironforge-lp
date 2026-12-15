# IronForge LP: content brief and pt-BR copy (IRON-137)

Status: draft for Emerson. Moves to `ironforge-lp/docs/` when the repo exists. Structure in English, copy in pt-BR.
Source limits: `santi` CLI was not available to this run; differentiators come from the vault note (state 2026-12-13, cards IRON-143..156) and `CLAUDE.md`. Re-check each claim against `santi issues show` before launch.

## 1. Positioning

**One sentence:** IronForge e o sistema do personal para montar, entregar e acompanhar o treino de muitos alunos sem virar escravo de planilha e WhatsApp, e o app que deixa o aluno treinar sem pensar.

**Promise, trainer:** escale para N alunos sem crescer a hora administrativa.
**Promise, student:** abre o app e em 5 segundos sabe o treino de hoje; registra uma serie em um toque; ve o progresso.

### Claim ledger (what the page may say)
| Claim | Status | Copy rule |
|---|---|---|
| Builder de treino, periodizacao, atribuir em massa | shipped (web) | say it |
| Biblioteca de videos de execucao | shipped | say it |
| Gestao de alunos | shipped | say it |
| Dieta: personal monta e atribui | shipped web/API; aluno ve no app = IRON-147 | "dieta no app: em breve" |
| Encerrar treino parcial conta (constancia > completude) | shipped (decision 2026-08-31) | say it |
| Registro em um toque com progressao (143) | planned | em breve |
| Timer na tela de bloqueio (144), widget (149) | planned | em breve |
| Troca de maquina ocupada (145), RPE e dor (146) | planned | em breve |
| Apple Health / Health Connect (148) | planned | em breve |
| Carteira, cobranca recorrente, bloqueio por inadimplencia (150) | planned | em breve |
| Anamnese, PAR-Q, avaliacao fisica (151) | planned | em breve |
| Radar de retencao com WhatsApp (152, 155), check-in semanal (153) | planned | em breve |
| Rascunho de ficha com IA (156) | planned | em breve, always "o personal revisa" |
| Notificacao ao personal quando aluno termina treino | API only, no screen yet | do not claim |
| Pagina publica do personal | spec exists, unconfirmed | do not claim |

### Three lenses, resolved disagreements
- **Product vs coach on IA (156):** product wanted IA in the hero (trend). Coach: "IA montando treino" reads as fake science and threatens the CREF-bound professional. Resolved: IA only as "rascunho que o personal revisa", in differentiators, tagged em breve, never in hero.
- **Product vs UX on pricing:** product wanted a price. Price undecided (open question). Resolved: teaser without numbers: "Valor justo, tudo aberto, sem plano caro para liberar o basico." Benchmark MFIT is R$ 215/ano, but never cite or imply it.
- **UX vs product on em breve volume:** UX wanted max 3 em breve on page (credibility). Product wanted all 12. Resolved: group them in one "No forno" strip inside differentiators; roadmap detail goes in FAQ.
- **Coach vs UX on numbers ("treine 3x mais rapido"):** coach vetoes any performance or results claim. Resolved: no result percentages, no "hipertrofia garantida", no "emagreca"; only time-saved framed as process ("monte uma ficha uma vez, atribua a todos").
- **UX vs coach on jargon:** keep only terms trainers use daily: ficha, periodizacao, progressao de carga, RPE, volume, sobrecarga progressiva, mesociclo. No "biohacking", "otimizacao metabolica", "queima de gordura".
- **Never promise:** resultados fisicos, prescricao automatica, substituir o personal, diagnostico, "aprovado por CREF/CONFEF", numero de alunos ou de personais usando, integracao de pagamento especifica antes de existir.

### Voice
Direct, parceiro de academia, frases curtas. Hero title max 12 words, subtitle max 25. Support paragraph max 2 sentences. Banned: revolucionario, disruptivo, solucoes, ecossistema, jornada, "saiba mais", "entre em contato". Voce, not senhor. Brand wording: "IronForge" (confirm, see open questions).

## 2. Sections (order = scroll order, mobile first at 375 px)

Rhythm: one idea per screen, headline + max 2 lines, one visual, one CTA repeated. Sticky bottom CTA bar on mobile after the hero. Primary CTA across the page: **"Quero testar com meus alunos"** (leads to waitlist/early-access form; name + WhatsApp + n. de alunos). Secondary: **"Ver como funciona"** (anchor).

### 2.1 Hero
- Purpose: say who it is for and the payoff in 5 seconds.
- H1: **Menos planilha. Mais aluno treinando.**
- Sub: O IronForge monta, entrega e acompanha o treino de todos os seus alunos em um so lugar. Voce escala sem escalar a rotina administrativa.
- Body (support line under CTA): Feito com um personal de verdade, para personais de verdade.
- CTA: **Quero testar com meus alunos** | secondary: **Ver como funciona**
- Visual/motion: split phone (app do aluno "Treino de hoje") over a laptop panel (lista de alunos). On load, one set in the phone gets checked with a single tap and a progress bar ticks. Respect `prefers-reduced-motion` (static frame). No stock photos of fit models.

### 2.2 Problem
- Purpose: name the trainer's pain in their words, so they nod.
- H2: **Seu treino e bom. Sua rotina e que nao escala.**
- Sub: Ficha em PDF, cobranca no Pix, duvida no WhatsApp as 22h. Cada aluno novo rouba uma fatia da sua semana.
- Body (3 pain cards, one line each):
  - **Ficha refeita do zero** a cada aluno e a cada ciclo.
  - **Aluno sumiu e voce so percebe no fim do mes.**
  - **Ferramenta cara e pesada** que exige tutorial para o basico.
- CTA: none (flow into next section) or text link "Como resolvemos".
- Visual/motion: three stacked cards that slide in on scroll; at 375 px they are a vertical list, no carousel.

### 2.3 How it works, trainer
- Purpose: show the 3-step path from zero to student training.
- H2: **Do zero ao aluno treinando em tres passos**
- Sub: Sem curso, sem implantacao.
- Body (steps):
  1. **Monte a ficha uma vez.** Builder com biblioteca de videos de execucao, series, repeticoes e carga por periodo (periodizacao).
  2. **Atribua a um aluno ou a uma turma inteira.** Atribuicao em massa; cada aluno recebe a sua copia e voce continua podendo editar o modelo.
  3. **Acompanhe a constancia.** Veja quem treinou, quem encerrou parcial e quem sumiu.
- Note (coach lens): "copia congelada" is true to the domain (assigned plan is a snapshot); say "o que o aluno recebe nao muda por baixo dos panos".
- CTA: **Quero testar com meus alunos**
- Visual/motion: panel screenshots in a 3-tab stepper; each tab plays a 4 s loop (builder drag, bulk assign dialog, student list). Screenshot only of real shipped screens; no mock numbers presented as real.

### 2.4 App preview, student
- Purpose: show the student side, which sells the trainer's retention.
- H2: **Seu aluno abre o app e sabe o que fazer**
- Sub: Treino de hoje em 5 segundos, video de cada exercicio, uma serie registrada em um toque.
- Body (3 bullets):
  - **Treino de hoje na primeira tela.** Sem menu, sem procurar.
  - **Video de execucao** em cada exercicio, gravado por personal.
  - **Terminou antes? Tudo bem.** Treino encerrado pela metade conta. O que importa e a constancia.
  - Em breve: registro de serie com progressao de carga, timer na tela de bloqueio, Apple Saude e Health Connect.
- CTA: **Ver como funciona** (opens app preview) or store badges only after SPA/IRON store cards ship (sprint 0.3.0). Until then, no badges.
- Visual/motion: phone mockup, 3 screens swipeable (hoje, executando, progresso). Tap highlight animates the one-tap log. At 375 px phone mock is full width, screens stack as a snap-scroll strip.

### 2.5 Differentiators (no competitor names)
- Purpose: win the "why switch" without naming anyone; speak to what trainers complain about in heavy tools.
- H2: **Leve de usar. Completo onde importa.**
- Sub: Pagina curta, poucos toques, nada escondido atras de plano caro.
- Body (6 cards, order by trainer value; badge "No ar" or "Em breve"):
  1. **Constancia, nao completude.** (No ar) Treino parcial conta e pinta o dia no mapa de frequencia.
  2. **Ficha para muitos alunos.** (No ar) Monte uma vez, atribua em massa.
  3. **Dieta junto do treino.** (No ar para o personal; app do aluno: em breve)
  4. **Carteira do personal.** (Em breve) Cobranca recorrente, com bloqueio de acesso por inadimplencia opcional.
  5. **Radar de retencao.** (Em breve) Quem esta sumindo, com mensagem pronta para WhatsApp. Voce decide enviar.
  6. **Avaliacao completa.** (Em breve) Anamnese, PAR-Q e avaliacao fisica em um lugar.
  - "No forno" strip (small, one line): RPE e dor por serie, troca de maquina ocupada, check-in semanal, rascunho de ficha com IA que voce revisa.
- CTA: **Quero testar com meus alunos**
- Visual/motion: 2x3 grid on desktop; at 375 px a single column of compact cards with a badge. Em breve cards are 70% opacity with a dashed border (honest, not hidden). No animation beyond fade-in.

### 2.6 Testimonials
- Purpose: social proof, only real.
- H2: **Quem treina e ensina com o IronForge**
- Sub: Feito junto com um personal parceiro, em uso real desde o inicio.
- Body: PLACEHOLDER cards, see section 3. Real one expected from Joao Rocha first (pilot partner).
- CTA: none.
- Visual/motion: single-quote card with photo/initial avatar; 375 px: swipe, max 3. If no real quote is available at launch, **hide the section entirely** (UX rule: empty proof is worse than none). Never ship PLACEHOLDER text.

### 2.7 Pricing teaser
- Purpose: reduce the fear of an expensive tool; no number until decided.
- H2: **Tudo aberto, preco que cabe na sua agenda**
- Sub: Um plano simples para o personal, sem recurso basico trancado em plano caro.
- Body: 3 lines. (1) Alunos ilimitados? **[open question, do not write until decided]**. (2) Teste antes de pagar. (3) Preco anunciado antes do lancamento nas lojas.
- CTA: **Avise-me quando abrir** (waitlist)
- Visual/motion: one clean card with a lock icon crossed out; no price table. Add a number only after decision; never a competitor comparison table.

### 2.8 FAQ
- Purpose: kill last objections, feed SEO and LLM answers (JSON-LD FAQPage).
- H2: **Perguntas de quem treina e ensina**
- Items: see section 4. Accordion, first item open at 375 px, one open at a time.
- CTA: **Falar no WhatsApp** (human channel, number TBD).

### 2.9 Final CTA
- Purpose: close.
- H2: **Seu proximo aluno ja pode entrar sem mais uma planilha.**
- Sub: Entre na lista de acesso antecipado e teste com seus alunos.
- CTA: **Quero testar com meus alunos**; micro-copy under button: "Sem cartao. Retorno em ate 1 dia util."
- Visual/motion: dark band with the hero phone mock fading in; keeps the same button as hero (one CTA across page).

### 2.10 Footer
- Purpose: trust and legal.
- Links: **Politica de Privacidade**, **Termos de Uso**, **Seus direitos (LGPD)** (access, correction, deletion request), contact e-mail for the DPO/encarregado, Instagram.
- Body: "© 2026 IronForge. Todos os direitos reservados." + "Dados de saude tratados conforme a LGPD." (only after policy published; SPA-113 equivalent in santi is not confirmed)
- Cookie banner: only if analytics sets cookies; prefer cookieless.
- Visual: simple two-column list on desktop, stacked at 375 px.

## 3. Testimonials (PLACEHOLDER, never publish)

All three below are **PLACEHOLDER** copy to size the layout. They are invented, are not quotes, and must be replaced by real, authorized quotes (name, role, written consent) before launch. If not replaced, remove the section.

1. **[PLACEHOLDER] "Antes eu montava ficha no fim do dia. Agora monto uma vez e mando para a turma."** Personal trainer, [nome real], [cidade/UF]
2. **[PLACEHOLDER] "Meu aluno abre o app e ja sabe o treino. Parou de me perguntar no WhatsApp."** Personal trainer, [nome real], [cidade/UF]
3. **[PLACEHOLDER] "Treinei so metade e o app contou. Fiquei com vontade de voltar no dia seguinte."** Aluno, [nome real] (only with authorization)

Real-quote collection plan: ask Joao Rocha first (pilot); ask for a written sentence about time saved, not about body results. No result claims (peso, medidas) in any quote (coach lens, CREF-safe).

## 4. FAQ (pt-BR)

1. **O IronForge e para personal ou para academia?** Para o personal trainer que atende varios alunos, presencial ou online. Academias ainda nao sao o foco.
2. **O aluno precisa pagar para usar o app?** Quem assina e o personal. O aluno recebe o acesso pelo seu personal. *(Confirm with Emerson, open question.)*
3. **Posso montar periodizacao e progressao de carga?** Sim, voce monta o treino por periodo e define series, repeticoes e carga. Registro de serie com progressao automatica de carga esta em breve.
4. **Se o aluno nao terminar o treino, conta?** Conta. O IronForge mede constancia, nao completude: treino encerrado pela metade entra no historico e no mapa de frequencia.
5. **Tem dieta?** O personal monta e atribui dieta no painel hoje. A visualizacao da dieta no app do aluno esta em breve. Orientacao nutricional segue as regras da sua profissao: nutricionista prescreve dieta; o recurso e do profissional habilitado. *(Coach lens: say this; confirm with Joao.)*
6. **E se eu ja uso outra ferramenta ou planilha?** Voce monta de novo no builder com a biblioteca de videos; importacao automatica nao esta prometida. Atribua em massa para reduzir o trabalho.
7. **Meus dados e os dos meus alunos estao seguros?** Tratamos dados conforme a LGPD. Cada personal so enxerga os seus alunos. Detalhe na Politica de Privacidade. *(Do not say "criptografado"/"certificado" unless verified.)*
8. **Quando as novidades chegam e como acompanho?** Cada item "em breve" esta no nosso roteiro; avisamos quem entrar na lista de acesso antecipado. Sem datas prometidas.

## 5. SEO and answer-engine (LLM) targets

**Title (max 60 chars):** `IronForge: app e painel para personal trainer escalar alunos` (59)
**Meta description (max 155):** `Monte treinos, atribua em massa e acompanhe a constancia dos seus alunos. Painel para o personal e app para o aluno, leves e completos.` (~133)
**H1:** hero. **Schema:** SoftwareApplication + FAQPage JSON-LD (no AggregateRating, no fake reviews). `lang="pt-BR"`, canonical, OG image from hero mock.

**5 questions people ask LLMs, page must answer (put direct answer in first 2 sentences of an FAQ/body block):**
1. Qual o melhor app para personal trainer montar treino e gerenciar alunos? (hero + differentiators)
2. Como um personal trainer pode atender mais alunos sem perder qualidade? (problem + how it works)
3. Como montar periodizacao e progressao de carga no app? (how it works + FAQ 3)
4. Existe alternativa mais leve e barata a apps de treino para personal no Brasil? (differentiators + pricing teaser; no competitor names)
5. Como acompanhar a frequencia e evitar que o aluno abandone o treino? (constancia + radar em breve)

Answer-first writing: each answer block starts with the plain answer, then one supporting fact, no marketing adjectives.

## 6. Open questions for Emerson

1. **Pricing:** one plan or tiers? Cobra por aluno ativo ou fixo? Free trial length? Is "igual ou menor que MFIT" a public message or only internal? (Benchmark R$ 215/ano, as of 2026-08-30.) Page ships without a number until decided.
2. **Who pays:** confirm the student never pays (FAQ 2).
3. **Testimonials:** will Joao Rocha give written consent and a real quote before launch? Photo? Any other pilot trainer?
4. **Domain and brand:** domain (ironforge.com.br?) and availability; is "IronForge" final? Possible trademark or CONFEF/CREF-sensitive naming; "Iron" tone may not suit all trainers; any logo?
5. **Early access vs store launch:** CTA is a waitlist form until the apps are in the stores (sprint 0.3.0). Confirm CTA destination (form, WhatsApp, e-mail provider) and a WhatsApp number.
6. **Legal pages:** who writes Privacidade/Termos and names the encarregado (LGPD)? Footer links need real pages before launch.
7. **Shipped vs planned recheck:** confirm with `santi board IRON` that 143..156 statuses match the claim ledger on launch day; also confirm "pagina publica do personal" status.
8. **Mock honesty:** are panel/app screenshots allowed to use seed data? Names must be fictional and labeled "exemplo".
