# IronForge billing model and prices (2026-12-24, IRON-223)

## Resumo para o PO

1. Teremos os dois jeitos de pagar: mensal no cartão, renovando sozinho, ou anual em até 12 vezes sem juros.
2. O anual sai mais barato: Essencial em 12x de R$ 32,90 (mensal R$ 39,90) e Pro em 12x de R$ 39,90 (mensal R$ 49,90).
3. Quem paga anual à vista pode usar Pix. Quem não quer comprometer o limite do cartão fica no mensal.
4. Dá para receber o ano de uma vez, mas custa perto de 12% do valor. Vamos pedir o adiantamento só quando o caixa precisar.
5. O Pro anual, parcelado, custa por mês o mesmo que o MFIT cobra no mensal, e o MFIT cobra juros no parcelado.
6. No lançamento: preço fundador, ajuda para trazer os treinos do MFIT e um mês grátis por indicação.

## Decision

Offer both, through **Asaas**:

| Option | Mechanics | Methods at launch |
|---|---|---|
| Monthly | Asaas subscription, renews until cancelled | Credit card |
| Annual (highlighted by default) | One installment charge, 1x to 12x, no interest to the trainer | Credit card; Pix for payment in full |

- **Anticipation is off by default.** The installments arrive month by month. Anticipate on demand only when the cash earns more than it costs.
- **Annual does not auto-renew in v1.** Send a payment link 30 and 7 days before expiry. Without payment the account follows the existing downgrade rule (read-only, nothing deleted).
- **Refunds:** 100% within 30 days of the first charge (existing guarantee, which covers the 7 days of CDC art. 49). After that the annual plan is not refunded pro rata and access runs to the end of the term. Terms need a legal review.
- **Not at launch:** boleto, Pix Automático, stored-card auto-renewal, coupons, paid add-ons, semiannual plan.

### Why both

- A 12x purchase takes the full amount from the trainer's card limit on day one (R$ 394,80 or R$ 478,80). A trainer with a small limit needs the monthly option.
- Monthly recurring takes only the month's amount from the limit, but the trainer can leave any month.
- Annual locks in 12 months and the card issuer pays the installments even if the trainer stops using the product. The remaining risk is chargeback and the 30-day refund. An anticipated sale that is refunded has to be returned in full.
- Boleto adds default risk and reconciliation work for no clear demand.
- Pix Automático carries no extra fee over Pix at Asaas and is the next method to add if trainers without a card show up in the pilot.

### Cost of receiving the year at once (Essencial and Pro)

Assumed rates: card 7x to 12x 3,99% + R$ 0,49; installment anticipation 1,70% per month, about 6,9 months on average. These come from third-party fee roundups, not from a confirmed Asaas contract. **Confirm in the Asaas account before launch.**

| | Essencial annual | Pro annual |
|---|---|---|
| Charged | R$ 394,80 | R$ 478,80 |
| Net, received monthly | about R$ 379 | about R$ 459 |
| Net, anticipated | about R$ 334 | about R$ 405 |
| Monthly plan, 12 months with no churn (2,99% + R$ 0,49) | about R$ 459 | about R$ 574 |

With an assumed 5% monthly churn, a monthly Essencial trainer yields about R$ 352 in the first year. Annual without anticipation (R$ 379) beats that. Annual with anticipation (R$ 334) does not, which is why anticipation is not automatic.

### Gateway

**Asaas:** Brazilian, has subscriptions, card installments, anticipation, Pix and Pix Automático in one API. Pix is R$ 1,99 per charge (R$ 0,99 for the first three months).

Pagar.me, Mercado Pago, Iugu and Stripe BR were not compared fee by fee. Revisit only if the Asaas simulator shows rates clearly worse than the assumption above.

## Price table

| Tier | Monthly | Annual total | Annual in 12x | Discount |
|---|---|---|---|---|
| Grátis (up to 2 active students) | R$ 0 | - | - | - |
| Essencial (unlimited) | R$ 39,90 | R$ 394,80 | 12x de R$ 32,90 | 17,5% |
| Pro (unlimited) | R$ 49,90 | R$ 478,80 | 12x de R$ 39,90 | 20% |
| Rede, 3 to 9 seats (per seat) | R$ 44,90 | R$ 442,80 | 12x de R$ 36,90 | 17,8% |
| Rede, 10 to 29 seats (per seat) | R$ 39,90 | R$ 394,80 | 12x de R$ 32,90 | 17,5% |

Monthly prices and the feature tiers from `2026-12-15-pricing-tiers.md` stay. Only the annual prices change (was R$ 399, R$ 499, R$ 449 and R$ 399), so that each one divides exactly by 12. Tiers stay feature-based with unlimited students: a flat price is easier to compare than per-active-student steps.

Anchors:

- **Grátis:** 2 students against MFIT's 1.
- **Essencial:** same monthly price as MFIT unlimited (R$ 39,90); annual R$ 394,80 with no interest against MFIT's R$ 406,90, which charges interest in 12x.
- **Pro:** 12x de R$ 39,90 is MFIT's monthly price, with more features (several still "em breve").
- **Rede:** no network plan on MFIT's pricing page (read 2026-12-15).

### Competitor check (2026-12-24)

| Product | Price found | Annual in 12x | Confidence |
|---|---|---|---|
| [MFIT](https://www.treinoai.com.br/comparar/mfit) | R$ 39,90/month unlimited; R$ 406,90/year | Yes, with interest | Third party |
| [Tecnofit Personal](https://welltrainer.com.br/melhores-apps-para-personal-trainer/) | R$ 36,90/month; R$ 299,90/year | Not found | Competitor blogs |
| [Nexur](https://welltrainer.com.br/melhor-app-para-personal-trainer/) | R$ 19,90 (5 students) to R$ 249,90 (250) per month | Not found | Competitor blogs, sources disagree |
| Treinus | Not found | Not found | - |
| [Trainerize](https://www.capterra.com/p/140262/Trainerize/pricing/) | US$, about 10% off annual | Not found | Third party |
| [TrueCoach](https://www.quickcoach.fit/truecoach-pricing-2026.html) | US$, about 12% off annual | Not found | Third party |

Tecnofit's annual plan is cheaper than ours. Do not claim "cheapest" anywhere.

The R$ 215 "annual MFIT" price in the 2026-08-30 vault note is most likely their 6-month plan (R$ 215,90). Ask João to confirm what he pays.

## Launch levers, ranked

1. **Founder price lock** (already decided): first 100 trainers keep their price while subscribed.
2. **Migration help from MFIT:** we type in the trainer's workout templates with them. Manual, no code. It removes the main cost of switching.
3. **Referral:** one free month for the referrer after the referred trainer's first payment passes 30 days. Applied by hand until volume justifies a card.

Cut: paid add-ons, setup fee, charging the student.

## pt-BR copy

- Toggle: "Mensal" / "Anual (2 meses grátis)"
- Essencial annual: "12x de R$ 32,90 sem juros" / "ou R$ 394,80 à vista"
- Pro annual: "12x de R$ 39,90 sem juros" / "ou R$ 478,80 à vista"
- Monthly: "R$ 39,90/mês, cancele quando quiser" and "R$ 49,90/mês, cancele quando quiser"
- Note: "30 dias grátis do Pro, sem cartão."

## Card changes

The cards were not readable in this run; apply these when opening them.

**IRON-216 (subscription, monthly and annual)**

- Asaas only. Monthly: card subscription. Annual: installment charge 1x to 12x on card, or Pix in full.
- Store `plan`, `cycle` (`monthly | annual`), `paidUntil` and the gateway ids. Access is decided by `paidUntil`, updated by verified, idempotent webhooks (paid, overdue, refunded, chargeback).
- Card data is typed on the Asaas hosted checkout, never on our servers.
- Trial stays 30 days without card.
- Renewal reminders for annual at 30 and 7 days.
- Out: anticipation code (toggle it in the Asaas dashboard), auto-renewal, Pix Automático, boleto, pro rata upgrades, coupons.
- Smallest proof: one real payment of each kind (monthly, annual 12x) and one refund in production.

**IRON-219 (PO prices)**

- Close with the price table above.
- Update the annual values in the landing page `PLANS`, FAQ, `llms-full.txt` and terms.
- Open items for the PO: what João pays MFIT today, and whether he would pay 12x or monthly.
