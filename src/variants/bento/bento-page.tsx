import { structuredDataJson } from "@/content/structured-data";
import { AppPreview } from "@/sections/app-preview";
import { Comparison } from "@/sections/comparison";
import { Faq } from "@/sections/faq";
import { FinalCta } from "@/sections/final-cta";
import { Pricing } from "@/sections/pricing";
import { SiteFooter } from "@/sections/site-footer";
import { StickyCta } from "@/sections/sticky-cta";
import { Testimonials } from "@/sections/testimonials";
import { BentoGrid } from "./bento-grid";
import { BentoHeader } from "./bento-header";
import { BentoHero } from "./bento-hero";
import { BentoHowItWorks } from "./bento-how-it-works";

export const BentoPage = () => (
  <div data-theme="bento" className="bg-ink text-white">
    <BentoHeader />
    <main id="conteudo">
      <BentoHero />
      <BentoGrid />
      <BentoHowItWorks />
      <AppPreview />
      <Comparison />
      <Testimonials />
      <Pricing />
      <Faq />
      <FinalCta variant="c" />
      <StickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <SiteFooter />
  </div>
);
