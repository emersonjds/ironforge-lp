import { CtaLink } from "@/components/cta-link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";

const TIERS = [
  { name: "Até 15 alunos ativos", monthly: "R$ 12,90", annual: "R$ 129" },
  { name: "Até 40 alunos ativos", monthly: "R$ 19,90", annual: "R$ 199" },
  { name: "Até 100 alunos ativos", monthly: "R$ 39,90", annual: "R$ 399" },
  { name: "Até 250 alunos ativos", monthly: "R$ 69,90", annual: "R$ 699" },
];

const RECOMMENDED = "Até 40 alunos ativos";

const BILLING = [
  { id: "cobranca-mensal", label: "Mensal" },
  { id: "cobranca-anual", label: "Anual (2 meses grátis)" },
];

export const Pricing = () => (
  <SectionWrapper
    id="precos"
    theme="forest"
    aria-labelledby="precos-titulo"
    className="pricing"
  >
    <SectionHeader
      id="precos-titulo"
      title="Preço simples. Tudo aberto em todos os planos."
      lead="Você paga pela quantidade de alunos ativos. O aluno nunca paga."
    />
    <fieldset className="billing mb-10 flex w-fit gap-1 rounded-[14px] bg-ink p-1">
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
            className="flex min-h-11 cursor-pointer items-center rounded-[10px] px-4 font-semibold text-white peer-checked:bg-lime peer-checked:text-ink"
          >
            {option.label}
          </label>
        </span>
      ))}
    </fieldset>
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {TIERS.map((tier, index) => (
        <li key={tier.name}>
          <Reveal delay={index * 0.08} className="h-full">
            <article
              className={`flex h-full flex-col gap-4 rounded-[14px] bg-ink p-6 ${tier.name === RECOMMENDED ? "border-[3px] border-lime lg:scale-[1.04]" : "border border-white/15"}`}
            >
              {tier.name === RECOMMENDED ? (
                <p className="w-fit rounded-full bg-lime px-3 py-1 font-semibold text-ink text-sm">
                  Mais escolhido
                </p>
              ) : null}
              <h3 className="font-display text-h3 uppercase">{tier.name}</h3>
              <p className="price-monthly">
                <span className="font-display text-5xl text-lime">
                  {tier.monthly}
                </span>
                <span className="text-white">/mês</span>
              </p>
              <p className="price-annual">
                <span className="font-display text-5xl text-lime">
                  {tier.annual}
                </span>
                <span className="text-white">/ano</span>
              </p>
              <p className="text-sm text-white">Todos os recursos abertos.</p>
              <div className="mt-auto">
                <CtaLink
                  href="#acesso-antecipado"
                  variant={tier.name === RECOMMENDED ? "compact" : "outline"}
                >
                  Quero meu acesso antecipado
                </CtaLink>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
    <ul className="mt-10 grid max-w-[70ch] gap-2 text-white">
      <li>30 dias grátis, sem cartão.</li>
      <li>
        Preço fundador: trave este valor enquanto mantiver a assinatura
        (primeiros 100 personais).
      </li>
      <li>
        Não gostou? Devolvemos 100% em até 30 dias depois da primeira cobrança.
      </li>
    </ul>
    <p className="mt-6 max-w-[70ch] text-sm text-white">
      Aluno ativo é quem tem treino atribuído. Passou do limite? O treino dos
      alunos não para, você só escolhe o próximo plano. Mais de 250? Fale com a
      gente.
    </p>
  </SectionWrapper>
);
