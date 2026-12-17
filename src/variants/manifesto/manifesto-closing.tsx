import { BrandLink } from "@/components/brand-mark";
import { PillLink } from "@/components/pill";
import { AvatarStack } from "@/components/showcase/avatar-stack";
import { PricingTiers } from "@/components/showcase/pricing-tiers";
import { StoreBadges } from "@/components/showcase/store-badges";
import { COACH_CTA, COACH_HREF } from "@/content/cta";
import { FAQ } from "@/content/faq";
import { TESTIMONIALS } from "@/content/testimonials";
import { LeadForm } from "@/sections/lead-form";
import { PrimaryCta } from "./manifesto-hero";

const BELIEFS = [
  "Constância vale mais que perfeição. Acompanhe a frequência de cada aluno.",
  "Aluno não deveria perguntar qual é o treino de hoje.",
  "Periodização não cabe numa planilha copiada aluno por aluno.",
  "Vídeo de execução vem junto do exercício, não num link solto.",
  "Seu tempo é para treinar gente, não para mandar ficha.",
  "O aluno não paga nada. Quem escolhe a ferramenta é você.",
];

const FAQ_PICKS = [
  "E se eu já uso outra ferramenta ou planilha?",
  "Se o aluno não terminar o treino, conta?",
  "Quem paga: o personal ou o aluno?",
  "Quanto custa?",
  "Quando as novidades chegam e como acompanho?",
];

const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos" },
];

const RENATO = TESTIMONIALS.find((person) => person.name.startsWith("Renato"));

export const ManifestoBeliefs = () => (
  <section aria-labelledby="crencas-titulo" className="manifesto-section">
    <div className="manifesto-container">
      <div className="manifesto-band">
        <h2 id="crencas-titulo" className="manifesto-h2 beliefs-title">
          Seis coisas que{" "}
          <span className="text-(--muted)">todo personal sabe.</span>
        </h2>
        <div className="beliefs-body">
          <ol className="beliefs">
            {BELIEFS.map((belief, index) => (
              <li key={belief}>
                <span className="belief-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{belief}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <PrimaryCta slot="beliefs" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const ManifestoSignatures = () => (
  <section aria-labelledby="assinaturas-titulo" className="manifesto-section">
    <div className="manifesto-container grid gap-8 lg:grid-cols-12 lg:gap-x-10">
      <div className="grid content-start gap-5 lg:col-span-5">
        <h2 id="assinaturas-titulo" className="manifesto-h2 text-fg">
          Quem já assina{" "}
          <span className="text-(--muted-headline)">o manifesto.</span>
        </h2>
        <AvatarStack />
        <p className="text-(--muted) text-sm">Piloto, dez/2026.</p>
        <p className="text-[13px] text-fg tabular-nums">
          ★ 4,8 na App Store · ★ 4,7 no Google Play
        </p>
      </div>
      {RENATO && (
        <figure className="lg:col-span-6 lg:col-start-7">
          <blockquote className="manifesto-quote">“{RENATO.quote}”</blockquote>
          <figcaption className="mt-4 grid text-sm">
            <span className="font-bold text-fg">{RENATO.name}</span>
            <span className="text-(--muted)">
              {RENATO.role} · {RENATO.city}
            </span>
            <span className="mt-2 text-(--muted)">
              Depoimento de exemplo · placeholder para aprovação
            </span>
          </figcaption>
        </figure>
      )}
      <div className="mt-8">
        <StoreBadges />
      </div>
    </div>
  </section>
);

export const ManifestoPrice = () => (
  <section
    id="precos"
    aria-labelledby="preco-titulo"
    className="manifesto-section"
  >
    <div className="manifesto-container">
      <h2 id="preco-titulo" className="manifesto-h2 text-fg tabular-nums">
        Alunos ilimitados{" "}
        <span className="text-(--muted-headline)">por R$ 39,90 ao mês.</span>
      </h2>
      <div className="mt-8">
        <PricingTiers />
      </div>
      <div id="perguntas" className="mt-12 max-w-[800px]">
        <h3 className="font-bold text-fg text-xl">Dúvidas</h3>
        <div className="mt-4 border-line border-t">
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

const NEXT_STEPS = [
  {
    title: "Você deixa nome e e-mail",
    line: "Leva menos de um minuto, sem cartão.",
  },
  {
    title: "Avisamos quando abrir",
    line: "Seu acesso antecipado chega por e-mail, com o preço travado.",
  },
  {
    title: "Você monta e atribui",
    line: "Crie a ficha, escolha os alunos e atribua. O aluno vê o treino no app.",
  },
];

export const ManifestoForm = () => (
  <section
    id="acesso-antecipado"
    aria-labelledby="acesso-titulo"
    className="manifesto-section"
  >
    <div className="manifesto-container grid items-center gap-10 lg:grid-cols-12">
      <div className="manifesto-form-card lg:col-span-6">
        <h2 id="acesso-titulo" className="manifesto-h2 text-fg">
          Garanta seu acesso antecipado.{" "}
          <span className="text-(--muted-headline)">
            30 dias grátis, sem cartão.
          </span>
        </h2>
        <p className="mt-3 mb-6 text-(--muted) text-lg">
          Deixe nome e e-mail. Avisamos quando seu acesso abrir, com o preço
          travado.
        </p>
        <div data-slot="lead-form">
          <LeadForm steps />
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <p className="font-bold text-fg text-lg">O que acontece depois</p>
        <ol className="manifesto-steps mt-6 grid gap-6">
          {NEXT_STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="grid size-9 shrink-0 place-content-center rounded-full bg-primary font-bold text-on-primary tabular-nums">
                {index + 1}
              </span>
              <div>
                <h3 className="font-bold text-fg text-lg">{step.title}</h3>
                <p className="mt-1 text-(--muted)">{step.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export const ManifestoFooter = () => (
  <footer className="border-line border-t">
    <div className="manifesto-container flex flex-col gap-4 py-10 lg:flex-row lg:items-center lg:justify-between">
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

export const ManifestoStickyCta = () => (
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
