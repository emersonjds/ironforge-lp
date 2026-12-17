import localFont from "next/font/local";
import { SkipLink } from "@/components/skip-link";
import { structuredDataJson } from "@/content/structured-data";
import {
  NuvemFaq,
  NuvemFinalCta,
  NuvemFooter,
  NuvemStickyCta,
} from "./nuvem-closing";
import { NuvemHeader } from "./nuvem-header";
import { NuvemHero } from "./nuvem-hero";
import { NuvemHowItWorks } from "./nuvem-how-it-works";
import { NuvemPricing } from "./nuvem-pricing";
import { NuvemProblem, NuvemProof } from "./nuvem-problem";
import {
  NuvemApp,
  NuvemComparison,
  NuvemDifferentiators,
  NuvemTestimonials,
} from "./nuvem-showcase";

const instrumentSerif = localFont({
  src: [
    {
      path: "../../../assets/fonts/instrument-serif-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-instrument-serif-local",
});

const instrumentSans = localFont({
  src: [
    {
      path: "../../../assets/fonts/instrument-sans-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-instrument-sans-local",
});

export const NuvemPage = () => (
  <div
    data-theme="modelo-2"
    className={`${instrumentSerif.variable} ${instrumentSans.variable} bg-base`}
  >
    <SkipLink />
    <NuvemHeader />
    <main id="conteudo">
      <NuvemHero />
      <NuvemProof />
      <NuvemProblem />
      <NuvemHowItWorks />
      <NuvemApp />
      <NuvemDifferentiators />
      <NuvemComparison />
      <NuvemTestimonials />
      <NuvemPricing />
      <NuvemFaq />
      <NuvemFinalCta />
      <NuvemStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <NuvemFooter />
  </div>
);
