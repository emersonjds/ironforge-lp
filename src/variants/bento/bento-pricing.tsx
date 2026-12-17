import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import {
  NETWORK_PLAN,
  PLAN_COLUMNS,
  PLAN_COMPARISON,
  PLANS,
} from "@/content/product";
import { BentoHeading } from "./bento-heading";
import { BentoCheck } from "./bento-showcase";

const planGroups = () => {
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

const BILLING = [
  { id: "cobranca-mensal", label: "Mensal" },
  { id: "cobranca-anual", label: "Anual (2 meses grátis)" },
];

const GUARANTEES = [
  "30 dias grátis do Pro, sem cartão. Depois, escolha um plano ou siga no Grátis.",
  "Preço fundador: trave este valor enquanto mantiver a assinatura (primeiros 100 personais).",
  "Não gostou? Devolvemos 100% em até 30 dias depois da primeira cobrança.",
];

const SoonBadge = () => <span className="bento-badge w-fit">Em breve</span>;

const PlanCell = ({ value }: { value: string }) => {
  if (value === "soon") return <SoonBadge />;
  if (value === "yes")
    return (
      <>
        <BentoCheck />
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
    <span className="bento-display text-5xl">{value}</span>
    <span className="text-(--muted)">
      {value === "R$ 0" ? " para sempre" : period}
    </span>
  </>
);

export const BentoPricing = () => (
  <SectionWrapper
    theme="dark"
    id="precos"
    aria-labelledby="precos-titulo"
    className="bento-section pricing"
  >
    <BentoHeading
      id="precos-titulo"
      eyebrow="Preços"
      lead="Alunos ilimitados nos planos pagos. O aluno nunca paga."
    >
      Planos para o seu dia a dia.{" "}
      <span className="bento-gradient">Mais recursos quando você crescer.</span>
    </BentoHeading>
    <fieldset className="billing bento-glass mb-10 flex w-fit gap-1 rounded-full p-1">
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
            className="flex min-h-11 cursor-pointer items-center rounded-full px-4 font-semibold text-fg transition-colors duration-150 peer-checked:bg-primary peer-checked:text-on-primary"
          >
            {option.label}
          </label>
        </span>
      ))}
    </fieldset>
    <ul className="grid gap-5">
      {PLANS.map((tier, index) => (
        <li key={tier.name}>
          <Reveal delay={index * 0.08} className="h-full">
            <article
              className={`grid h-full gap-5 p-5 md:grid-cols-[2fr_3fr] md:p-7 ${tier.recommended ? "bento-recommended" : "bento-tile"}`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="bento-display text-2xl">{tier.name}</h3>
                  {tier.recommended ? (
                    <p className="bento-chip font-semibold text-sm">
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
                <p className="font-semibold text-fg">{tier.students}</p>
                {tier.intro ? (
                  <p className="text-(--muted) text-sm">{tier.intro}</p>
                ) : null}
                <div className="mt-auto pt-2">
                  <a
                    href="#acesso-antecipado"
                    className={`${tier.recommended ? "bento-cta" : "bento-ghost"} min-h-12 w-full px-6`}
                  >
                    Quero meu acesso antecipado
                  </a>
                </div>
              </div>
              <ul className="bento-glass grid content-start gap-2 p-5 text-(--muted) text-sm">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <BentoCheck />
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
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
    <article className="bento-deep mt-8 flex flex-col gap-4 p-7 md:p-10">
      <p className="bento-badge w-fit">
        Em breve · piloto com as primeiras academias
      </p>
      <h3 className="bento-display text-3xl">
        Plano {NETWORK_PLAN.name} para academias e redes
      </h3>
      <p className="text-(--muted)">
        a partir de{" "}
        <span className="bento-display text-4xl text-primary">
          {NETWORK_PLAN.monthly}
        </span>{" "}
        por personal/mês
      </p>
      <p className="text-(--muted) text-sm">{NETWORK_PLAN.minimum}</p>
      <ul className="grid max-w-[70ch] gap-2 text-(--muted) text-sm">
        {NETWORK_PLAN.soon.map((item) => (
          <li key={item} className="flex gap-2">
            <BentoCheck />
            {item}
          </li>
        ))}
      </ul>
      <div>
        <a
          href="?plano=rede#acesso-antecipado"
          className="bento-ghost min-h-12 w-full px-6 md:w-auto"
        >
          Falar sobre o plano Rede
        </a>
      </div>
    </article>
    <ul className="mt-10 grid max-w-[70ch] gap-2 text-(--muted)">
      {GUARANTEES.map((line) => (
        <li key={line} className="flex gap-2">
          <BentoCheck />
          {line}
        </li>
      ))}
    </ul>
    <p className="mt-6 max-w-[70ch] text-(--muted) text-sm">
      Trocou de plano? Nada se perde: o que era do plano anterior fica
      disponível para consulta, e o treino dos seus alunos não para.
    </p>
    <h3 id="compare-planos" className="bento-display mt-12 mb-4 text-3xl">
      Compare os planos
    </h3>
    <div className="bento-table-wrap">
      <table
        aria-labelledby="compare-planos"
        className="bento-plans w-full border-collapse text-left"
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
                className={`p-4 font-semibold ${column === "Pro" ? "text-primary" : "text-(--muted)"}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planGroups().map(({ features, values }) => (
            <tr key={features[0]} className="border-line border-t">
              <th scope="row" className="p-4 font-semibold text-fg">
                {features.join(" · ")}
              </th>
              {values.map((value, index) => (
                <td
                  key={PLAN_COLUMNS[index]}
                  data-label={PLAN_COLUMNS[index]}
                  className="p-4 text-(--muted)"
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
