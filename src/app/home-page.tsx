import { placarFonts } from "@/components/placar-fonts";
import { SkipLink } from "@/components/skip-link";
import { structuredDataJson } from "@/content/structured-data";
import {
  PlacarEnemy,
  PlacarFaq,
  PlacarFooter,
  PlacarForm,
  PlacarHeader,
  PlacarHero,
  PlacarMoves,
  PlacarPrices,
  PlacarScoreboard,
  PlacarStickyCta,
  PlacarTestimonials,
} from "@/variants/placar/placar-sections";

export const HomePage = () => (
  <div id="topo" data-theme="placar" className={`${placarFonts} bg-base`}>
    <SkipLink />
    <PlacarHeader />
    <main id="conteudo">
      <PlacarHero />
      <PlacarEnemy />
      <PlacarScoreboard />
      <PlacarMoves />
      <PlacarTestimonials />
      <PlacarPrices />
      <PlacarFaq />
      <PlacarForm />
      <PlacarStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <PlacarFooter />
  </div>
);
