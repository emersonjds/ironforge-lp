import { SectionWrapper } from "@/components/section-wrapper";
import { COACH_CTA } from "@/content/cta";
import { FAQ } from "@/content/faq";
import { PROOF_CHIPS } from "@/sections/final-cta";
import { LeadForm } from "@/sections/lead-form";

const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos de Uso" },
];

export const RevistaFaq = () => (
  <SectionWrapper id="perguntas" aria-labelledby="perguntas-titulo">
    <div className="mx-auto max-w-[760px]">
      <h2
        id="perguntas-titulo"
        className="mb-10 text-balance font-serif text-revista-h2 text-fg md:mb-14"
      >
        Perguntas de quem <em>treina e ensina</em>
      </h2>
      <div className="border-fg/15 border-t">
        {FAQ.map((item, index) => (
          <details
            key={item.question}
            name="faq"
            open={index === 0}
            className="faq-item border-fg/15 border-b"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 font-serif text-fg text-xl md:text-2xl">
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

export const RevistaFinalCta = () => (
  <SectionWrapper
    id="acesso-antecipado"
    aria-labelledby="acesso-titulo"
    className="revista-cobalt"
  >
    <div className="revista-card mx-auto max-w-[600px] px-5 py-10 text-center md:px-10">
      <h2
        id="acesso-titulo"
        className="text-balance font-serif text-4xl text-fg md:text-5xl"
      >
        Seu próximo aluno já pode entrar <em>sem mais uma planilha.</em>
      </h2>
      <p className="mt-5 text-(--muted) text-lead">
        Entre na lista de acesso antecipado e teste com seus alunos.
      </p>
      <ul className="mt-5 flex flex-wrap justify-center gap-2">
        {PROOF_CHIPS.map((chip) => (
          <li
            key={chip}
            className="rounded-full bg-accent px-3 py-1 font-semibold text-fg text-sm"
          >
            {chip}
          </li>
        ))}
      </ul>
      <div data-slot="lead-form" className="mt-10">
        <LeadForm steps />
      </div>
    </div>
  </SectionWrapper>
);

export const RevistaFooter = () => (
  <footer className="revista-rule overflow-hidden bg-base text-fg">
    <div className="mx-auto w-full max-w-7xl px-5 py-12 text-center md:px-8">
      <p className="revista-wordmark font-serif uppercase">IronForge</p>
      <nav aria-label="Documentos legais" className="mt-6">
        <ul className="flex flex-wrap justify-center gap-x-6">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-(--muted) text-sm underline underline-offset-4 transition-colors duration-150 hover:text-(--bg)"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-4 text-(--muted) text-sm">
        © 2026 IronForge. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export const RevistaStickyCta = () => (
  <div className="sticky-cta sticky bottom-0 z-40 flex flex-col border-line border-t bg-base/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
    <a href="#acesso-antecipado" className="revista-cta min-h-12 px-6">
      {COACH_CTA}
    </a>
  </div>
);
