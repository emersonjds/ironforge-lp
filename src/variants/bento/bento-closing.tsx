import { SectionWrapper } from "@/components/section-wrapper";
import { FAQ } from "@/content/faq";
import { OFFER_CHECKLIST } from "@/sections/final-cta";
import { LeadForm } from "@/sections/lead-form";
import { BentoHeading } from "./bento-heading";
import { BentoCheck } from "./bento-showcase";

const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos de Uso" },
];

export const BentoFaq = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    id="perguntas"
    aria-labelledby="perguntas-titulo"
  >
    <div className="mx-auto max-w-[760px]">
      <BentoHeading id="perguntas-titulo" eyebrow="Perguntas">
        Perguntas de quem{" "}
        <span className="bento-gradient">treina e ensina</span>
      </BentoHeading>
      <div className="grid gap-3">
        {FAQ.map((item, index) => (
          <details
            key={item.question}
            name="faq"
            open={index === 0}
            className="faq-item bento-glass px-6"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-lg text-white">
              {item.question}
              <span aria-hidden="true" className="faq-plus" />
            </summary>
            <p className="pb-6 text-(--muted) leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export const BentoFinalCta = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    id="acesso-antecipado"
    aria-labelledby="acesso-titulo"
  >
    <div className="bento-deep mx-auto max-w-[1100px] px-5 py-10 md:p-12">
      <h2
        id="acesso-titulo"
        className="bento-display text-balance text-center text-bento-h2"
      >
        Seu próximo aluno já pode entrar sem mais uma planilha.
      </h2>
      <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[2fr_3fr]">
        <div className="bento-glass p-6">
          <h3 className="bento-display text-2xl">Preço fundador</h3>
          <p className="mt-3 text-(--muted)">
            Trave seu preço enquanto mantiver a assinatura (primeiros 100
            personais).
          </p>
          <ul aria-label="O que você leva" className="mt-5 grid gap-3">
            {OFFER_CHECKLIST.map((line) => (
              <li
                key={line}
                className="flex items-start gap-3 font-semibold text-white"
              >
                <BentoCheck />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div data-slot="lead-form">
          <LeadForm />
        </div>
      </div>
    </div>
  </SectionWrapper>
);

export const BentoFooter = () => (
  <footer className="border-(--bento-line) border-t bg-ink">
    <div className="mx-auto w-full max-w-7xl px-5 py-12 text-center md:px-8">
      <p className="bento-display text-3xl">IronForge</p>
      <nav aria-label="Documentos legais" className="mt-6">
        <ul className="flex flex-wrap justify-center gap-x-6">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-(--bento-text) text-sm underline underline-offset-4 transition-colors duration-150 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-4 text-(--bento-text) text-sm">
        © 2026 IronForge. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export const BentoStickyCta = () => (
  <div className="sticky-cta sticky bottom-0 z-40 flex flex-col border-(--bento-line) border-t bg-ink/90 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
    <a href="#acesso-antecipado" className="bento-cta min-h-12 px-6">
      Garantir acesso antecipado
    </a>
  </div>
);
