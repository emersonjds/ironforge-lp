# IRON-207 copy brief (pt-BR copy, English prose)

Truth check against IRON-205 §0: no line claims the one-tap log as live, names a competitor, or invents a number. Where a number is a placeholder, the line says "estimativa" or is dropped. Rule: no "metade/parcial" line leads the page; the benefit is following frequency and consistency.

## 1. Manifesto (`src/variants/manifesto/*`)

### 1.1 Six statements (`STATEMENTS` in manifesto-hero.tsx, plus the last `<li>`)
The "É" word is rendered by `.statement-e`, so the `is` string omits it. Word count includes "É".

| # | File | Current not / is | New not | New is (words) |
|---|---|---|---|---|
| 1 | manifesto-hero.tsx:119 | "Não é planilha copiada aluno por aluno." / "ficha com periodização por blocos, montada uma vez." | "Não é copiar a planilha para cada aluno." | "montar uma vez e atribuir a vários alunos." (9) |
| 2 | :124 | "Não é PDF perdido na conversa." / "o treino do dia no app do aluno, com vídeo em cada exercício." | "Não é PDF perdido na conversa." (keep) | "o treino do dia no app, com vídeo." (8) |
| 3 | :132 | "Não é uma mensagem para cada aluno." / "uma atribuição só para a turma inteira." | "Não é mandar uma mensagem para cada aluno." | "atribuir à turma inteira de uma vez." (8). Tag "No plano Pro." stays |
| 4 | :138 | "Não é treino perdido porque ficou pela metade." / "treino parcial contando na frequência." | "Não é descobrir só depois que o aluno sumiu." | "ver a frequência de cada aluno no painel." (9) |
| 5 | :143 | "Não é mais uma conta para o aluno pagar." / "grátis para ele. Quem assina é você." | "Não é mais uma mensalidade para o aluno." | "grátis para o aluno. Quem assina é você." (9) |
| 6 | :185 | "Não é mais um app de treino." / "" (sr-only "É IronForge.") | "Não é só um app de treino." | "o seu painel e o app do aluno, juntos." (8). Replace sr-only text with the same sentence; the wordmark follows as the signature |

Statement 5 visual (owner item 3): caption under the app home, "Grátis para o aluno" (replaces "Aluno: R$ 0").
Test strings in `manifesto-page.test.tsx:34-35` must follow.

### 1.2 Hero stickers (manifesto-hero.tsx)
| Line | Current | New |
|---|---|---|
| :89 | "Treino de hoje" | "Treino do dia no app" |
| :92 | "Parcial conta na frequência" | "Frequência de cada aluno" |
| :95 | "Registro em um toque · em breve" | keep |

### 1.3 Marquee
Recommendation: drop `ManifestoMarquee` (the nouns repeat statements 1 to 5 and the cut words read badly). If kept:

| Line | Current | New |
|---|---|---|
| :237 label | "O que tem dentro" | "Tudo no mesmo lugar" |
| :214 noun | "Treino parcial" | "Frequência por aluno" |

### 1.4 Beliefs (`BELIEFS`, manifesto-closing.tsx)
| Line | Current | New |
|---|---|---|
| :10 | "Treino parcial é treino. Constância vale mais que perfeição." | "Constância vale mais que perfeição. Acompanhe a frequência de cada aluno." |

### 1.5 Pricing heading (manifesto-closing.tsx:102-103)
| Current | New |
|---|---|
| "Não é caro." / "É R$ 39,90 por mês." | "Alunos ilimitados" / "por R$ 39,90 ao mês." |

The paragraph under it (:105-109) is replaced by the shared three cards; the note under the cards is in section 4.

### 1.6 Closing (manifesto-closing.tsx:151-158)
| Current | New |
|---|---|
| H2 "Assine embaixo." / "Seu acesso começa aqui." | "Garanta seu acesso antecipado." / "30 dias grátis, sem cartão." |
| Sub "Deixe nome e e-mail. Avisamos quando seu acesso abrir." | "Deixe nome e e-mail. Avisamos quando seu acesso abrir, com o preço travado." |

### 1.7 Right column of the form (replaces the two "01 / 06" notes, :163-172)
Heading "O que acontece depois" (small, bold). Three steps, numbered 1 to 3:

| Step | Title | Line |
|---|---|---|
| 1 | "Você deixa nome e e-mail" | "Leva menos de um minuto, sem cartão." |
| 2 | "Avisamos quando abrir" | "Seu acesso antecipado chega por e-mail, com o preço travado." |
| 3 | "Você monta e atribui" | "Crie a ficha, escolha os alunos e atribua. O aluno vê o treino no app." |

("menos de um minuto" refers to the form only. Do not claim it for class assignment, see P-TIME.)

## 2. Antes e depois (`src/variants/antes/antes-page.tsx`)

| Line | Current | New |
|---|---|---|
| :437-438 H2 | "A ficha da semana" / "para todos os alunos." | "A ficha da semana" / "para todos de uma vez." |
| :455 com body | "...atribua para vários alunos de uma vez, ou para a turma inteira no plano Pro. Cada aluno recebe uma cópia congelada." | keep |
| :466-467 H2 | "O aluno que sumiu" / "sem ninguém perceber." | "Quem parou de treinar" / "você vê no painel." |
| :484-485 com | title "Você vê quem treinou." body "O painel mostra o último treino de cada aluno, inclusive o feito pela metade." | title keep; body "O painel mostra o último treino e a frequência de cada aluno." |
| :497-498 H2 | "Treino pela metade" / "ainda é treino." | "Frequência e constância" / "de cada aluno, à vista." |
| :502 sem title | "Fez metade? Não conta." | "Planilha não mostra constância." |
| :503 sem body | "No PDF não existe treino parcial. O aluno acha que falhou e a constância some." | "No PDF não há histórico. Você só sabe quem treinou se o aluno avisar." |
| :514 com title | "Parcial conta na frequência." | "Você acompanha cada aluno." |
| :515 com body | "O aluno encerra o treino quando precisar. Ele entra no histórico e no mapa de frequência." | "Cada treino entra no histórico e no mapa de frequência. Você vê a constância de cada aluno." |
| :290 stats H2 | "O que muda," / "com nota de rodapé." | "O que muda" / "no seu dia a dia." |
| :341 price H2 | "Quanto custa" / "e outras dúvidas" | "Planos" / "e dúvidas frequentes" |

### Stat captions (footnotes and `NOTES` removed, so each caption carries its own qualifier)
| Line | Current value / label | New value / label |
|---|---|---|
| :49 | "1h20" / "por semana de volta, com 40 alunos" | "1h20" / "por semana a menos enviando ficha, com 40 alunos (estimativa)" |
| :51-52 | "1" / "atribuição para a turma inteira, em vez de uma mensagem por aluno" | "1" / "atribuição para a turma inteira, no lugar de uma mensagem por aluno (plano Pro)" |
| :54 | "200+" / "alunos de um personal no piloto" | "200+" / "alunos de um personal no piloto, dez/2026" |
| :55-58 | "82%" / "dos treinos começados terminam registrados, inteiros ou parciais" | "30" / "dias grátis, sem cartão" |

Reason for the last row: 82% is a placeholder with no source, and the old label is the half-workout message. A real, checkable fact replaces it. 1h20 is an estimate (2 min × 40); if the owner wants no estimates, swap it for "40" / "envios por semana viram 1 atribuição".

## 3. Every other page: "half or partial" lines (one line per occurrence)

| File:line | Current | New |
|---|---|---|
| src/variants/placar/placar-sections.tsx:209-211 | round "Treino feito pela metade", enemy "não conta", ironforge "conta na frequência" | round "Acompanhar a frequência do aluno", enemy "pergunta por mensagem", ironforge "mapa no painel" |
| placar-sections.tsx:284 | "Histórico e mapa de frequência de cada aluno, inclusive o treino parcial." | "Histórico e mapa de frequência de cada aluno, no seu painel." |
| src/variants/verde/verde-sections.tsx:109 | "200+ alunos no piloto · iOS e Android · treino pela metade conta" | "200+ alunos no piloto · iOS e Android · frequência de cada aluno" |
| verde-sections.tsx:156 | title "Treinou pela metade? Conta." | "Acompanhe cada aluno." |
| verde-sections.tsx:157 | "O IronForge mede constância, não completude. Treino encerrado no meio entra no histórico e no mapa de frequência." | "O IronForge mede constância. Cada treino entra no histórico e no mapa de frequência do aluno." |
| verde-sections.tsx:226 | "dia contado, mesmo parcial" | "dia no mapa de frequência" |
| src/variants/bento/bento-hero.tsx:230-231 | title "Treino pela metade conta", line "Entra no histórico e no mapa de frequência." | title "Frequência de cada aluno", line "Histórico e mapa de frequência no painel." |
| src/variants/bento/bento-closing.tsx:20-22 | "Aluno que termina metade do treino ainda conta o dia. Ele vê a sequência continuar e volta amanhã. Você vê quem está treinando, sem cobrar por mensagem." | "O aluno vê a sequência de dias crescer e volta amanhã. Você acompanha a frequência de cada um, sem cobrar por mensagem." |
| src/variants/vitrine/vitrine-hero.tsx:143 | "Você vê quem treinou, até o treino parcial" | "Você vê quem treinou e a frequência de cada um" |
| src/components/mockups/panel-mockups.tsx:43 | status "Encerrou parcial" | "Treinou ontem" |
| panel-mockups.tsx:209 | "Carla Mendes: encerrou parcial" | "Carla Mendes: treinou ontem" |
| src/components/mockups/before-mockups.tsx:7,13,125 | "Fiz só metade, conta?" / "Fiz só metade hoje, conta?" | keep. It is the chat "sem" state, a trainer's pain point, not a product claim |
| src/content/product.ts:13 | "Treino encerrado pela metade conta no histórico e na frequência" | "Histórico e mapa de frequência de cada aluno" |
| product.ts:48 | "App do aluno, e treino parcial conta" | "App do aluno, com treino do dia e vídeo" |
| product.ts:63 | "App do aluno, e treino parcial conta na constância" | "App do aluno, com frequência de cada aluno no painel" |
| product.ts:106 | "App do aluno, treino parcial conta" | "App do aluno e frequência por aluno" |
| src/content/faq.ts:41 | "Conta. O IronForge mede constância, não completude: treino encerrado pela metade entra no histórico e no mapa de frequência." | "Sim. O IronForge mede constância: todo treino registrado entra no histórico e no mapa de frequência do aluno." (keep the question, it is true) |
| faq.ts:47 | "...inclusive o encerrado pela metade. O radar..." | "Cada treino registrado entra no histórico e no mapa de frequência do aluno. O radar de retenção, que mostra quem está sumindo, está em breve." |
| src/sections/app-preview.tsx:42 | "Terminou antes? Tudo bem. Treino encerrado pela metade conta. O que..." | "Você acompanha a frequência de cada aluno. O que..." (builder: keep the rest of the sentence) |
| src/sections/comparison.tsx:19 | "Treino parcial também conta como treino feito" | "Frequência de cada aluno no painel" |
| src/sections/differentiators.tsx:10 | "Treino parcial conta e pinta o dia no mapa de frequência." | "Cada treino pinta o dia no mapa de frequência." |
| src/sections/hero.tsx:7 | "Treino parcial conta" | "Frequência de cada aluno" |
| src/sections/how-it-works.tsx:23 | "Veja quem treinou, quem encerrou parcial e quem sumiu." | "Veja quem treinou e quem sumiu." |
| src/sections/marquee.tsx:4 | "Treino parcial também conta" | "Frequência de cada aluno" |

`sections.test.tsx:62`, `antes-page.test.tsx:15,119-120`, `placar-page.test.tsx:25,155` and `manifesto-page.test.tsx:34-35,45,62` assert the old strings and need the same edits.

## 4. Shared pricing cards (`PLANS` in src/content/product.ts)

Features come only from the live list. Roadmap items stay out of the checklist (they go in a "em breve" line, not counted as features).

| Tier | Who it's for | Features (checks) | CTA label |
|---|---|---|---|
| Grátis, "R$ 0/mês" | "Para começar com até 2 alunos." | Até 2 alunos · Montar treinos com periodização · Biblioteca de vídeos de execução · App do aluno no iOS e Android · Dieta montada por você | "Começar grátis" |
| Essencial, "R$ 39,90/mês" | "Para quem treina muita gente e quer sair da planilha." | Alunos ilimitados · Atribuir treinos para vários alunos · Periodização por blocos · Biblioteca de vídeos de execução · Gestão de alunos e frequência | "Quero o Essencial" |
| Pro, "R$ 49,90/mês", badge "Recomendado" | "Para quem tem turmas e atende em escala." | Tudo do Essencial · Atribuir um treino à turma inteira de uma vez · Suporte prioritário (3 features, short on purpose) | "Quero o Pro" |

- **Badge:** "Recomendado" (stays).
- **Pro em breve line (small, below the checks, no check icon):** "Em breve: anamnese, radar de retenção, cobrança recorrente."
- **Essencial em breve line:** "Em breve: dieta no app do aluno."
- **Note under the cards (three short lines or one row):**
  - "30 dias grátis, sem cartão."
  - "Anual: pague 10, use 12."
  - "O aluno não paga nada."
- All three CTA buttons link to `#acesso-antecipado`. The Pro CTA uses the accent fill; the other two are outlined. Do not add "Rede": it is not in the owner's three-tier decision.
- Prices stay in `tabular-nums`. Annual figures (R$ 399, R$ 499) appear only in the "Anual" toggle, if any; otherwise the note line is enough.

## 5. Cut
- The "01 / 06" notes (replaced by the 3 steps).
- The Manifesto marquee (recommended; fallback label given).
- Footnotes and `NOTES` on Antes.
- The 82% stat.

## Decisions taken

- The Manifesto marquee is dropped.
- The Antes "82%" stat is replaced as proposed.
- The "Fiz só metade, conta?" chat bubble stays, as a pain point in the before state.
