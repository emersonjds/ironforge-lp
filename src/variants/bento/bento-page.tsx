import { manropeFont } from "@/components/bento-fonts";
import { BrandLink } from "@/components/brand-mark";
import { PillLink } from "@/components/pill";
import { SkipLink } from "@/components/skip-link";
import { COACH_HREF } from "@/content/cta";
import { structuredDataJson } from "@/content/structured-data";
import {
  BentoFooter,
  BentoForm,
  BentoInkBand,
  BentoPrices,
  BentoSoon,
  BentoStickyCta,
} from "./bento-closing";
import { BentoGrid, BentoHero, BentoQuiz } from "./bento-hero";

const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#precos", label: "Preços" },
  { href: "#perguntas", label: "Dúvidas" },
];

const BentoHeader = () => (
  <header className="sticky top-0 z-40 h-14 text-fg md:h-16">
    <div className="site-header-pill">
      <div className="bento-container flex w-full items-center justify-between gap-4">
        <BrandLink />
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-3 font-semibold text-(--muted) text-sm hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <PillLink href={COACH_HREF} variant="compact">
          Acesso antecipado
        </PillLink>
      </div>
    </div>
  </header>
);

export const BentoPage = () => (
  <div id="topo" data-theme="modelo-6" className={`${manropeFont} bento-page`}>
    <SkipLink />
    <BentoHeader />
    <main id="conteudo">
      <BentoHero />
      <BentoQuiz />
      <BentoGrid />
      <BentoInkBand />
      <BentoSoon />
      <BentoPrices />
      <BentoForm />
      <BentoStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <BentoFooter />
  </div>
);
