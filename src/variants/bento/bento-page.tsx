import { structuredDataJson } from "@/content/structured-data";
import {
  BentoFaq,
  BentoFinalCta,
  BentoFooter,
  BentoStickyCta,
} from "./bento-closing";
import { BentoGrid } from "./bento-grid";
import { BentoHeader } from "./bento-header";
import { BentoHero } from "./bento-hero";
import { BentoHowItWorks } from "./bento-how-it-works";
import { BentoPricing } from "./bento-pricing";
import {
  BentoApp,
  BentoComparison,
  BentoTestimonials,
} from "./bento-showcase";

export const BentoPage = () => (
  <div data-theme="bento" className="bg-ink text-white">
    <BentoHeader />
    <main id="conteudo">
      <BentoHero />
      <BentoGrid />
      <BentoHowItWorks />
      <BentoApp />
      <BentoComparison />
      <BentoTestimonials />
      <BentoPricing />
      <BentoFaq />
      <BentoFinalCta />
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
