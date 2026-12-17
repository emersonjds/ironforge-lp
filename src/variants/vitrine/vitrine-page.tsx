import { BrandLink } from "@/components/brand-mark";
import { PillLink } from "@/components/pill";
import { SkipLink } from "@/components/skip-link";
import { figtreeFont } from "@/components/template-fonts";
import { COACH_HREF } from "@/content/cta";
import { structuredDataJson } from "@/content/structured-data";
import { VitrineCalculator, VitrinePlans } from "./vitrine-calculator";
import {
  VitrineFaq,
  VitrineFooter,
  VitrineForm,
  VitrineProof,
  VitrineStickyCta,
  VitrineTryIt,
} from "./vitrine-closing";
import { VitrineHero, VitrineTwoSides } from "./vitrine-hero";

const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#precos", label: "Preços" },
  { href: "#perguntas", label: "Dúvidas" },
];

const VitrineHeader = () => (
  <header className="sticky top-0 z-40 h-14 text-fg md:h-16">
    <div className="site-header-pill">
      <div className="vitrine-container flex w-full items-center justify-between gap-4">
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

export const VitrinePage = () => (
  <div id="topo" data-theme="modelo-4" className={`${figtreeFont} bg-base`}>
    <SkipLink />
    <VitrineHeader />
    <main id="conteudo">
      <VitrineHero />
      <VitrineTwoSides />
      <VitrineCalculator />
      <VitrinePlans />
      <VitrineTryIt />
      <VitrineProof />
      <VitrineFaq />
      <VitrineForm />
      <VitrineStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <VitrineFooter />
  </div>
);
