import { PillLink } from "@/components/pill";
import { PLANS } from "@/content/product";

const NOTES = [
  "30 dias grátis, sem cartão.",
  "Anual: pague 10, use 12.",
  "O aluno não paga nada.",
];

const Check = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    width="16"
    height="16"
    className="mt-0.5 shrink-0 text-(--primary)"
  >
    <path
      d="M3 8.5 6.5 12 13 4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PricingTiers = () => (
  <div data-slot="pricing-tiers">
    <ul className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
      {PLANS.map((plan) => (
        <li key={plan.name}>
          <article
            data-recommended={plan.recommended || undefined}
            className="pricing-tier flex h-full flex-col gap-4"
          >
            {plan.recommended && (
              <p className="w-fit rounded-full bg-primary px-3 py-1 font-bold text-on-primary text-xs">
                Recomendado
              </p>
            )}
            <h3 className="font-bold text-fg text-xl">{plan.name}</h3>
            <p className="text-fg">
              <span className="pricing-price tabular-nums">{plan.monthly}</span>
              <span className="text-(--muted)">/mês</span>
            </p>
            <p className="font-medium text-fg">{plan.audience}</p>
            <ul className="grid gap-2 text-fg text-sm">
              {plan.features.map((feature) => (
                <li key={feature} data-feature className="flex gap-2">
                  <Check />
                  {feature}
                </li>
              ))}
            </ul>
            {plan.soon.length > 0 && (
              <p className="text-(--muted) text-sm">
                Em breve: {plan.soon.join(", ")}.
              </p>
            )}
            <div data-cta="offer" className="mt-auto">
              <PillLink
                href="#acesso-antecipado"
                variant={plan.recommended ? undefined : "secondary"}
              >
                {plan.cta}
              </PillLink>
            </div>
          </article>
        </li>
      ))}
    </ul>
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-(--muted) text-sm">
      {NOTES.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  </div>
);
