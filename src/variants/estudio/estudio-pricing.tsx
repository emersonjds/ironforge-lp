import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import {
  NETWORK_PLAN,
  PLAN_COLUMNS,
  PLAN_COMPARISON,
  PLANS,
} from "@/content/product";
import { EstudioHeading } from "./estudio-heading";
import { SoonBadge } from "./estudio-showcase";

const BILLING = [
  { id: "cobranca-mensal", label: "Mensal" },
  { id: "cobranca-anual", label: "Anual (2 meses grátis)" },
];

const GUARANTEES = [
  "30 dias grátis do Pro, sem cartão. Depois, escolha um plano ou siga no Grátis.",
  "Preço fundador: trave este valor enquanto mantiver a assinatura (primeiros 100 personais).",
  "Não gostou? Devolvemos 100% em até 30 dias depois da primeira cobrança.",
];

const OUTLINE_PILL =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full border border-forest/25 px-6 font-semibold text-forest transition-colors duration-150 hover:bg-brand-100";

export const planGroups = () => {
  const groups = new Map<
    string,
    { features: string[]; values: readonly string[] }
  >();
  for (const [feature, ...values] of PLAN_COMPARISON) {
    const key = values.join();
    const group = groups.get(key);
    if (group) group.features.push(feature);
    else groups.set(key, { features: [feature], values });
  }
  return [...groups.values()];
};

const Check = () => (
  <span aria-hidden="true" className="font-semibold text-forest">
    ✓
  </span>
);

const PlanCell = ({ value }: { value: string }) => {
  if (value === "soon") return <SoonBadge />;
  if (value === "yes")
    return (
      <>
        <Check />
        <span className="sr-only">Incluído</span>
      </>
    );
  if (value === "no")
    return (
      <>
        <span aria-hidden="true" className="text-(--muted)">
          –
        </span>
        <span className="sr-only">Não incluído</span>
      </>
    );
  return value;
};

const Price = ({ value, period }: { value: string; period: string }) => (
  <>
    <span className="font-serif text-5xl text-forest">{value}</span>
    <span className="text-(--muted)">
      {value === "R$ 0" ? " para sempre" : period}
    </span>
  </>
);

export const EstudioPricing = () => (
  <SectionWrapper
    id="precos"
    aria-labelledby="precos-titulo"
    className="pricing"
  >
    <EstudioHeading
      id="precos-titulo"
      lead="Alunos ilimitados nos planos pagos. O aluno nunca paga."
    >
      Planos para o seu dia a dia. <em>Mais recursos quando você crescer.</em>
    </EstudioHeading>
    <fieldset className="billing mb-10 flex w-fit gap-1 rounded-full border border-forest/10 bg-white p-1">
      <legend className="sr-only">Forma de cobrança</legend>
      {BILLING.map((option, index) => (
        <span key={option.id}>
          <input
            type="radio"
            name="cobranca"
            id={option.id}
            defaultChecked={index === 0}
            className="peer sr-only"
          />
          <label
            htmlFor={option.id}
            className="flex min-h-11 cursor-pointer items-center rounded-full px-4 font-semibold text-forest transition-colors duration-150 peer-checked:bg-forest peer-checked:text-white"
          >
            {option.label}
          </label>
        </span>
      ))}
    </fieldset>
    <ul className="grid gap-5 lg:grid-cols-3">
      {PLANS.map((tier, index) => (
        <li key={tier.name}>
          <Reveal delay={index * 0.08} className="h-full">
            <article
              className={`estudio-card flex h-full flex-col gap-4 p-7 ${tier.recommended ? "ring-2 ring-forest" : ""}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-3xl text-ink">{tier.name}</h3>
                {tier.recommended ? (
                  <p className="rounded-full bg-brand-100 px-3 py-1 font-semibold text-forest text-sm">
                    Recomendado
                  </p>
                ) : null}
              </div>
              <p className="price-monthly">
                <Price value={tier.monthly} period="/mês" />
              </p>
              <p className="price-annual">
                <Price value={tier.annual} period="/ano" />
              </p>
              <p className="font-semibold text-ink">{tier.students}</p>
              {tier.intro ? (
                <p className="text-(--muted) text-sm">{tier.intro}</p>
              ) : null}
              <ul className="grid gap-2 text-ink text-sm">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check />
                    {feature}
                  </li>
                ))}
                {tier.soon.map((item) => (
                  <li key={item} className="flex flex-wrap items-center gap-2">
                    <SoonBadge />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-2">
                <a
                  href="#acesso-antecipado"
                  className={
                    tier.recommended
                      ? "estudio-cta min-h-12 w-full px-6"
                      : OUTLINE_PILL
                  }
                >
                  Quero meu acesso antecipado
                </a>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
    <article className="mt-8 flex flex-col gap-4 rounded-3xl bg-brand-100 p-7 md:p-10">
      <p className="w-fit rounded-full bg-white px-3 py-1 font-semibold text-forest text-sm">
        Em breve · piloto com as primeiras academias
      </p>
      <h3 className="font-serif text-3xl text-ink">
        Plano {NETWORK_PLAN.name} para academias e redes
      </h3>
      <p className="text-ink">
        a partir de{" "}
        <span className="font-serif text-4xl text-forest">
          {NETWORK_PLAN.monthly}
        </span>{" "}
        por personal/mês
      </p>
      <p className="text-ink text-sm">{NETWORK_PLAN.minimum}</p>
      <ul className="grid max-w-[70ch] gap-2 text-ink text-sm">
        {NETWORK_PLAN.soon.map((item) => (
          <li key={item} className="estudio-dot flex items-baseline gap-2.5">
            {item}
          </li>
        ))}
      </ul>
      <div>
        <a
          href="?plano=rede#acesso-antecipado"
          className={`${OUTLINE_PILL} bg-white md:w-auto`}
        >
          Falar sobre o plano Rede
        </a>
      </div>
    </article>
    <ul className="mt-10 grid max-w-[70ch] gap-2 text-ink">
      {GUARANTEES.map((line) => (
        <li key={line} className="estudio-dot flex items-baseline gap-2.5">
          {line}
        </li>
      ))}
    </ul>
    <p className="mt-6 max-w-[70ch] text-(--muted) text-sm">
      Trocou de plano? Nada se perde: o que era do plano anterior fica
      disponível para consulta, e o treino dos seus alunos não para.
    </p>
    <h3 id="compare-planos" className="mt-12 mb-4 font-serif text-3xl text-ink">
      Compare os planos
    </h3>
    <div className="md:rounded-3xl md:bg-white md:p-4 md:shadow-[0_12px_32px_rgb(1_22_14/0.06)]">
      <table
        aria-labelledby="compare-planos"
        className="estudio-plans w-full border-collapse text-left"
      >
        <thead>
          <tr>
            <th scope="col" className="p-4">
              <span className="sr-only">Recurso</span>
            </th>
            {PLAN_COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className={`p-4 font-semibold ${column === "Pro" ? "text-forest" : "text-(--muted)"}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planGroups().map(({ features, values }) => (
            <tr key={features[0]} className="border-forest/10 border-t">
              <th scope="row" className="p-4 font-semibold text-ink">
                {features.join(" · ")}
              </th>
              {values.map((value, index) => (
                <td
                  key={PLAN_COLUMNS[index]}
                  data-label={PLAN_COLUMNS[index]}
                  className="p-4"
                >
                  <PlanCell value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </SectionWrapper>
);
