import { BigWordmark, BrandLink } from "@/components/brand-mark";
import { IphoneFrame } from "@/components/iphone-frame";
import { ProgressMockup } from "@/components/mockups/app-mockups";
import { PillLink } from "@/components/pill";
import { PricingTiers } from "@/components/showcase/pricing-tiers";
import { StoreBadges } from "@/components/showcase/store-badges";
import { COACH_CTA, COACH_HREF } from "@/content/cta";
import { FAQ } from "@/content/faq";
import { LeadForm } from "@/sections/lead-form";

export const BentoInkBand = () => (
  <section aria-labelledby="constancia-titulo" className="bento-ink">
    <div className="bento-container bento-ink-grid">
      <div>
        <h2 id="constancia-titulo" className="bento-h2 max-w-[22ch]">
          Constância vale mais{" "}
          <span className="bento-tint">que treino perfeito</span>
        </h2>
        <p className="mt-4 max-w-[60ch] text-lg">
          O aluno vê a sequência de dias crescer e volta amanhã. Você acompanha
          a frequência de cada um, sem cobrar por mensagem.
        </p>
      </div>
      <div className="bento-ink-phone">
        <div className="bento-ink-phone-frame">
          <IphoneFrame>
            <ProgressMockup />
          </IphoneFrame>
        </div>
        <p className="mt-6 mb-3 font-semibold text-sm">Seu aluno baixa aqui</p>
        <StoreBadges />
      </div>
    </div>
  </section>
);

const SOON = [
  "Registro em um toque",
  "Timer na tela de bloqueio",
  "Anamnese e PAR-Q",
  "Cobrança recorrente",
  "Radar de retenção",
  "Rascunho de ficha com IA",
];

export const BentoSoon = () => (
  <section
    aria-labelledby="em-breve-titulo"
    className="bento-section bg-surface"
  >
    <div className="bento-container">
      <h2 id="em-breve-titulo" className="bento-h2 max-w-[22ch] text-fg">
        O que vem <span className="text-primary">a seguir</span>
      </h2>
      <ul className="mt-6 flex flex-wrap gap-2">
        {SOON.map((item) => (
          <li key={item} className="bento-soon rounded-full">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-(--muted) text-sm">
        Sem datas prometidas. Avisamos quem entrar no acesso antecipado.
      </p>
    </div>
  </section>
);

const FAQ_PICKS = [
  "Tem teste grátis?",
  "Como acompanho a frequência dos alunos?",
  "Tem dieta?",
  "Como acompanhar a frequência e evitar que o aluno abandone o treino?",
  "Quando as novidades chegam e como acompanho?",
];

export const BentoPrices = () => (
  <section
    id="precos"
    aria-labelledby="precos-titulo"
    className="bento-section"
  >
    <div className="bento-container">
      <h2 id="precos-titulo" className="bento-h2 max-w-[22ch] text-fg">
        Um preço para{" "}
        <span className="text-primary">cada fase da carteira</span>
      </h2>
      <div className="mt-6 lg:mt-10">
        <PricingTiers />
      </div>
      <div id="perguntas" className="mx-auto mt-12 max-w-[760px]">
        <h3 className="font-bold text-fg text-xl">Dúvidas</h3>
        <div className="mt-3 border-line border-t">
          {FAQ_PICKS.map((pick) => {
            const item = FAQ.find((entry) => entry.question.startsWith(pick));
            return (
              item && (
                <details
                  key={item.question}
                  name="faq"
                  className="faq-item border-line border-b"
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-fg text-lg">
                    {item.question}
                    <span aria-hidden="true" className="faq-plus" />
                  </summary>
                  <p className="pb-5 text-(--muted)">{item.answer}</p>
                </details>
              )
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export const BentoForm = () => (
  <section
    id="acesso-antecipado"
    aria-labelledby="acesso-titulo"
    className="bento-section"
    data-layout="centered"
  >
    <div className="bento-container">
      <div className="bento-form-card">
        <h2 id="acesso-titulo" className="bento-h2 max-w-[22ch] text-fg">
          Marcou alguma? <span>Comece pelo acesso antecipado.</span>
        </h2>
        <p className="mt-3 mb-6 text-(--muted) text-lg">
          Nome, e-mail e quantos alunos você atende. Só isso.
        </p>
        <div data-slot="lead-form">
          <LeadForm steps />
        </div>
      </div>
    </div>
  </section>
);

const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos" },
];

export const BentoFooter = () => (
  <footer className="border-line border-t">
    <div className="bento-container bento-wordmark overflow-x-clip pt-10">
      <BigWordmark />
    </div>
    <div className="bento-container flex flex-col gap-4 py-10 lg:flex-row lg:items-center lg:justify-between">
      <BrandLink />
      <nav aria-label="Documentos legais">
        <ul className="flex flex-wrap gap-x-6">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-fg text-sm underline underline-offset-4"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-(--muted) text-sm">
        © 2026 IronForge · Feito para personal trainers no Brasil.
      </p>
    </div>
  </footer>
);

export const BentoStickyCta = () => (
  <div
    data-cta="sticky"
    className="sticky-cta sticky bottom-0 z-40 flex flex-col gap-1 bg-base px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-center shadow-[0_-8px_24px_rgb(0_0_0/0.08)] md:hidden"
  >
    <p className="text-(--muted) text-xs">30 dias grátis, sem cartão</p>
    <PillLink href={COACH_HREF} variant="compact">
      {COACH_CTA}
    </PillLink>
  </div>
);
