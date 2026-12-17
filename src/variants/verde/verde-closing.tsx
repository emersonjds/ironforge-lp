import { BigWordmark } from "@/components/brand-mark";
import {
  AppHomeMockup,
  ProgressMockup,
  WorkoutMockup,
} from "@/components/mockups/app-mockups";
import { PillLink } from "@/components/pill";
import { DemoQr } from "@/components/showcase/demo-qr";
import { PhoneFan } from "@/components/showcase/phone-fan";
import { StoreBadges } from "@/components/showcase/store-badges";
import { COACH_CTA, COACH_HREF } from "@/content/cta";
import { FAQ } from "@/content/faq";
import { LeadForm } from "@/sections/lead-form";
import { Highlight, PrimaryCta } from "./verde-sections";

const BULLETS = [
  "Treino do dia na primeira tela",
  "Vídeo de execução em cada exercício",
  "Histórico e mapa de frequência",
  "Dieta no app · em breve",
  "Registro de série em um toque · em breve",
];

const PLANS = [
  { name: "Grátis", detail: "até 2 alunos", price: "R$ 0" },
  { name: "Essencial", detail: "alunos ilimitados", price: "R$ 39,90/mês" },
  {
    name: "Pro",
    detail: "turma inteira de uma vez",
    price: "R$ 49,90/mês",
    recommended: true,
  },
];

const FAQ_PICKS = [
  "Quem paga: o personal ou o aluno?",
  "Tem teste grátis?",
  "Se o aluno não terminar o treino, conta?",
  "E se eu já uso outra ferramenta ou planilha?",
  "Meus dados e os dos meus alunos estão seguros?",
];

const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos" },
];

const Check = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 size-4 shrink-0">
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

export const VerdeStudent = () => (
  <section
    id="app-do-aluno"
    aria-labelledby="aluno-titulo"
    className="verde-section overflow-x-clip bg-surface"
  >
    <div className="verde-container grid items-center gap-8 lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-6">
        <PhoneFan
          left={{
            label: "Gráfico de progresso e frequência",
            screen: <ProgressMockup />,
          }}
          centre={<WorkoutMockup />}
          right={{ label: "Treino de hoje", screen: <AppHomeMockup /> }}
        />
      </div>
      <div className="-order-1 lg:order-none lg:col-span-5 lg:col-start-8">
        <h2 id="aluno-titulo" className="verde-h2 max-w-[22ch] text-fg">
          O que o seu aluno vê <Highlight>no celular</Highlight>
        </h2>
        <ul className="mt-5 grid gap-3 text-fg">
          {BULLETS.map((bullet) => (
            <li key={bullet} className="flex gap-2">
              <Check />
              {bullet}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <StoreBadges />
          <DemoQr />
        </div>
        <p className="mt-4 font-medium text-fg text-sm">
          O aluno não paga nada. Nunca.
        </p>
      </div>
    </div>
  </section>
);

export const VerdeOffer = () => (
  <section
    id="precos"
    aria-labelledby="precos-titulo"
    className="verde-section"
  >
    <div className="verde-container">
      <h2 id="precos-titulo" className="verde-h2 max-w-[22ch] text-fg">
        Pague pelo plano, <Highlight>não por aluno</Highlight>
      </h2>
      <div className="mt-6 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,880px)_auto] lg:items-end lg:gap-12">
        <dl className="border-line border-t">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-line border-b py-4"
            >
              <dt className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-bold text-fg text-lg">{plan.name}</span>
                <span className="text-(--muted)">{plan.detail}</span>
                {plan.recommended && (
                  <span className="rounded-full bg-primary px-3 py-1 font-bold text-on-primary text-xs">
                    Recomendado
                  </span>
                )}
              </dt>
              <dd className="font-bold text-fg text-lg tabular-nums">
                {plan.price}
              </dd>
            </div>
          ))}
        </dl>
        <PrimaryCta slot="offer" />
      </div>
      <p className="mt-6 max-w-[60ch] text-(--muted) text-sm">
        30 dias grátis, sem cartão. Devolvemos 100% em até 30 dias da primeira
        cobrança. Quem entra no acesso antecipado trava o preço.
      </p>
    </div>
  </section>
);

export const VerdeFaq = () => (
  <section
    id="perguntas"
    aria-labelledby="perguntas-titulo"
    className="verde-section bg-surface"
  >
    <div className="verde-container max-w-[800px]">
      <h2 id="perguntas-titulo" className="verde-h2 text-fg">
        Perguntas frequentes
      </h2>
      <div className="mt-6 border-line border-t">
        {FAQ_PICKS.map((pick) => {
          const item = FAQ.find((entry) => entry.question === pick);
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
  </section>
);

export const VerdeForm = () => (
  <section
    id="acesso-antecipado"
    aria-labelledby="acesso-titulo"
    className="verde-section overflow-x-clip"
  >
    <div className="verde-container grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
      <div className="lg:col-span-5">
        <h2 id="acesso-titulo" className="verde-h2 max-w-[22ch] text-fg">
          Comece amanhã às 06h. <Highlight>Garanta seu acesso.</Highlight>
        </h2>
        <p className="mt-3 mb-6 text-(--muted) text-lg">
          Dois passos, menos de um minuto.
        </p>
        <div data-slot="lead-form" className="verde-form-card">
          <LeadForm steps />
        </div>
      </div>
      <div className="verde-mark verde-wordmark lg:col-span-7">
        <BigWordmark tile="var(--strong)" />
      </div>
    </div>
  </section>
);

export const VerdeFooter = () => (
  <footer className="border-line border-t">
    <div className="verde-container flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
      <p className="font-bold text-fg text-lg">IronForge</p>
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

export const VerdeStickyCta = () => (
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
