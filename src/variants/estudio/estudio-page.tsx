import localFont from "next/font/local";
import { structuredDataJson } from "@/content/structured-data";
import {
  EstudioFaq,
  EstudioFinalCta,
  EstudioFooter,
  EstudioStickyCta,
} from "./estudio-closing";
import { EstudioHeader } from "./estudio-header";
import { EstudioHero } from "./estudio-hero";
import { EstudioHowItWorks } from "./estudio-how-it-works";
import { EstudioPricing } from "./estudio-pricing";
import { EstudioProblem, EstudioProof } from "./estudio-problem";
import {
  EstudioApp,
  EstudioComparison,
  EstudioDifferentiators,
  EstudioTestimonials,
} from "./estudio-showcase";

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
      <EstudioApp />
      <EstudioDifferentiators />
      <EstudioComparison />
      <EstudioTestimonials />
      <EstudioPricing />
      <EstudioFaq />
      <EstudioFinalCta />
      <EstudioStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <EstudioFooter />
  </div>
);
