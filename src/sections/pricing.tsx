import { Badge } from "@/components/badge";
import { CtaLink } from "@/components/cta-link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";
import {
  NETWORK_PLAN,
  PLAN_COLUMNS,
  PLAN_COMPARISON,
  PLANS,
} from "@/content/product";

const BILLING = [
  { id: "cobranca-mensal", label: "Mensal" },
  { id: "cobranca-anual", label: "Anual (2 meses grátis)" },
];

const Check = () => (
  <span aria-hidden="true" className="text-primary">
    ✓
  </span>
);

const SoonItem = ({ children }: { children: string }) => (
  <li className="flex flex-wrap items-center gap-2">
    <Badge status="soon" onDark />
    {children}
  </li>
);

const ComparisonCell = ({ value }: { value: string }) => {
  if (value === "soon") return <Badge status="soon" onDark />;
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
        <span aria-hidden="true">-</span>
        <span className="sr-only">Não incluído</span>
      </>
    );
  return value;
};

export const Pricing = () => (
  <SectionWrapper
    id="precos"
    theme="dark"
    aria-labelledby="precos-titulo"
    className="pricing"
  >
    <SectionHeader
      id="precos-titulo"
      title="Planos para o seu dia a dia. Mais recursos quando você crescer."
      lead="Alunos ilimitados nos planos pagos. O aluno nunca paga."
    />
    <fieldset className="billing mb-10 flex w-fit gap-1 rounded-[2px] bg-surface p-1">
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
            className="flex min-h-11 cursor-pointer items-center rounded-[2px] px-4 font-semibold text-fg peer-checked:bg-primary peer-checked:text-on-primary"
          >
            {option.label}
          </label>
        </span>
      ))}
    </fieldset>
    <ul className="grid gap-6 lg:grid-cols-3">
      {PLANS.map((tier, index) => (
        <li key={tier.name}>
          <Reveal delay={index * 0.08} className="h-full">
            <article
              className={`flex h-full flex-col gap-4 rounded-[2px] bg-surface p-6 ${tier.recommended ? "border-[3px] border-primary lg:scale-[1.04]" : "border border-line"}`}
            >
              {tier.recommended ? (
                <p className="w-fit rounded-[2px] bg-primary px-3 py-1 font-semibold text-on-primary uppercase text-sm">
                  Recomendado
                </p>
              ) : null}
              <h3 className="font-display text-h3 uppercase">{tier.name}</h3>
              <p className="price-monthly">
                <span className="font-display text-5xl text-primary">
                  {tier.monthly}
                </span>
                <span className="text-fg">
                  {tier.monthly === "R$ 0" ? " para sempre" : "/mês"}
                </span>
              </p>
              <p className="price-annual">
                <span className="font-display text-5xl text-primary">
                  {tier.annual}
                </span>
                <span className="text-fg">
                  {tier.annual === "R$ 0" ? " para sempre" : "/ano"}
                </span>
              </p>
              <p className="font-semibold text-fg">{tier.students}</p>
              {tier.intro ? (
                <p className="text-sm text-fg">{tier.intro}</p>
              ) : null}
              <ul className="grid gap-2 text-sm text-fg">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check />
                    {feature}
                  </li>
                ))}
                {tier.soon.map((item) => (
                  <SoonItem key={item}>{item}</SoonItem>
                ))}
              </ul>
              <div className="mt-auto">
                <CtaLink
                  href="#acesso-antecipado"
                  variant={tier.recommended ? "compact" : "outline"}
                >
                  Quero meu acesso antecipado
                </CtaLink>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
    <article className="mt-10 flex flex-col gap-4 rounded-[2px] border border-line bg-surface p-6">
      <p className="w-fit rounded-[2px] border border-primary border-dashed px-3 py-1 font-semibold text-primary text-sm">
        Em breve · piloto com as primeiras academias
      </p>
      <h3 className="font-display text-h3 uppercase">
        Plano {NETWORK_PLAN.name} para academias e redes
      </h3>
      <p className="text-fg">
        a partir de{" "}
        <span className="font-display text-4xl text-primary">
          {NETWORK_PLAN.monthly}
        </span>{" "}
        por personal/mês
      </p>
      <p className="text-sm text-fg">{NETWORK_PLAN.minimum}</p>
      <ul className="grid gap-2 text-sm text-fg">
        {NETWORK_PLAN.soon.map((item) => (
          <SoonItem key={item}>{item}</SoonItem>
        ))}
      </ul>
      <div>
        <CtaLink href="?plano=rede#acesso-antecipado" variant="outline">
          Falar sobre o plano Rede
        </CtaLink>
      </div>
    </article>
    <ul className="mt-10 grid max-w-[70ch] gap-2 text-fg">
      <li>
        30 dias grátis do Pro, sem cartão. Depois, escolha um plano ou siga no
        Grátis.
      </li>
      <li>
        Preço fundador: trave este valor enquanto mantiver a assinatura
        (primeiros 100 personais).
      </li>
      <li>
        Não gostou? Devolvemos 100% em até 30 dias depois da primeira cobrança.
      </li>
    </ul>
    <p className="mt-6 max-w-[70ch] text-sm text-fg">
      Trocou de plano? Nada se perde: o que era do plano anterior fica
      disponível para consulta, e o treino dos seus alunos não para.
    </p>
    <h3
      id="compare-planos"
      className="mt-10 mb-4 font-display text-h3 uppercase"
    >
      Compare os planos
    </h3>
    <table
      aria-labelledby="compare-planos"
      className="compare w-full border-collapse text-left"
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
              className={`p-4 font-display uppercase ${column === "Pro" ? "border-primary border-t-4 text-primary" : ""}`}
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PLAN_COMPARISON.map(([feature, ...values]) => (
          <tr key={feature} className="border-line border-b">
            <th scope="row" className="p-4 font-semibold">
              {feature}
            </th>
            {values.map((value, index) => (
              <td
                key={PLAN_COLUMNS[index]}
                data-label={PLAN_COLUMNS[index]}
                className="p-4"
              >
                <ComparisonCell value={value} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </SectionWrapper>
);
