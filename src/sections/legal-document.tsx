import type { ReactNode } from "react";
import { placarFonts } from "@/components/placar-fonts";
import { SectionWrapper } from "@/components/section-wrapper";
import { SkipLink } from "@/components/skip-link";
import { SiteFooter } from "@/sections/site-footer";
import { SiteHeader } from "@/sections/site-header";

export type LegalSection = { id: string; title: string; content: ReactNode };

export const ToDefine = () => (
  <span className="rounded-sm border border-forest border-dashed bg-brand-100 px-1 font-semibold text-forest">
    [a definir]
  </span>
);

export const LegalDocument = ({
  title,
  sections,
}: {
  title: string;
  sections: LegalSection[];
}) => (
  <div data-theme="placar" className={placarFonts}>
    <SkipLink />
    <SiteHeader />
    <main id="conteudo">
      <SectionWrapper theme="light">
        <article className="max-w-[70ch] text-base text-fg leading-relaxed">
          <h1 className="text-balance hyphens-auto font-display [overflow-wrap:anywhere] text-(--heading) text-h2 uppercase tracking-[0.01em]">
            {title}
          </h1>
          <p className="mt-4 text-(--muted)">
            Última atualização: 14 de dezembro de 2026
          </p>
          <nav aria-label="Índice" className="mt-10">
            <p className="font-semibold text-(--heading)">Nesta página</p>
            <ol className="mt-2 list-inside list-decimal">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex min-h-11 items-center text-forest underline underline-offset-4 hover:no-underline"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {sections.map((section) => (
            <section key={section.id} className="mt-12">
              <h2
                id={section.id}
                className="hyphens-auto font-display text-(--heading) text-h3 uppercase [overflow-wrap:anywhere] tracking-[0.01em]"
              >
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                {section.content}
              </div>
            </section>
          ))}
        </article>
      </SectionWrapper>
    </main>
    <SiteFooter />
  </div>
);
