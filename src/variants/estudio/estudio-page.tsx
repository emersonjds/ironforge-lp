import localFont from "next/font/local";
import { structuredDataJson } from "@/content/structured-data";
import { AppPreview } from "@/sections/app-preview";
import { Comparison } from "@/sections/comparison";
import { Differentiators } from "@/sections/differentiators";
import { Faq } from "@/sections/faq";
import { FinalCta } from "@/sections/final-cta";
import { Pricing } from "@/sections/pricing";
import { SiteFooter } from "@/sections/site-footer";
import { StickyCta } from "@/sections/sticky-cta";
import { Testimonials } from "@/sections/testimonials";
import { EstudioHeader } from "./estudio-header";
import { EstudioHero } from "./estudio-hero";
import { EstudioHowItWorks } from "./estudio-how-it-works";
import { EstudioProblem, EstudioProof } from "./estudio-problem";

const fraunces = localFont({
  src: [
    {
      path: "../../../assets/fonts/fraunces-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../assets/fonts/fraunces-latin-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-fraunces-local",
});

export const EstudioPage = () => (
  <div data-theme="estudio" className={`${fraunces.variable} bg-paper`}>
    <EstudioHeader />
    <main id="conteudo">
      <EstudioHero />
      <EstudioProof />
      <EstudioProblem />
      <EstudioHowItWorks />
      <AppPreview />
      <Differentiators />
      <Comparison />
      <Testimonials />
      <Pricing />
      <Faq />
      <FinalCta variant="b" />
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
