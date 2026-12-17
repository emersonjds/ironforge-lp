import { BrandLink } from "@/components/brand-mark";
import { PillLink } from "@/components/pill";
import { SkipLink } from "@/components/skip-link";
import { ubuntuFont } from "@/components/verde-fonts";
import { COACH_HREF } from "@/content/cta";
import { structuredDataJson } from "@/content/structured-data";
import {
  VerdeFaq,
  VerdeFooter,
  VerdeForm,
  VerdeOffer,
  VerdeStickyCta,
  VerdeStudent,
} from "./verde-closing";
import { VerdeHero, VerdeProof, VerdeTimeline } from "./verde-sections";

const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#precos", label: "Preços" },
  { href: "#perguntas", label: "Dúvidas" },
];

const VerdeHeader = () => (
  <header className="sticky top-0 z-40 h-14 text-fg md:h-16">
    <div className="site-header-pill">
      <div className="verde-container flex w-full items-center justify-between gap-4">
        <span className="verde-mark">
          <BrandLink tile="var(--strong)" />
        </span>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-3 font-medium text-(--muted) text-sm hover:text-fg"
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

export const VerdePage = () => (
  <div id="topo" data-theme="modelo-1" className={`${ubuntuFont} bg-base`}>
    <SkipLink />
    <VerdeHeader />
    <main id="conteudo">
      <VerdeHero />
      <VerdeProof />
      <VerdeTimeline />
      <VerdeStudent />
      <VerdeOffer />
      <VerdeFaq />
      <VerdeForm />
      <VerdeStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <VerdeFooter />
  </div>
);
