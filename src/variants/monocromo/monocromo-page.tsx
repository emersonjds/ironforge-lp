import localFont from "next/font/local";
import { SkipLink } from "@/components/skip-link";
import { structuredDataJson } from "@/content/structured-data";
import { NuvemFaq, NuvemFooter } from "../nuvem/nuvem-closing";
import { NuvemPricing } from "../nuvem/nuvem-pricing";
import {
  NuvemApp,
  NuvemComparison,
  NuvemDifferentiators,
  NuvemTestimonials,
} from "../nuvem/nuvem-showcase";
import { MonocromoHeader, MonocromoHero } from "./monocromo-hero";
import {
  MonocromoHowItWorks,
  MonocromoLeadForm,
  MonocromoProblem,
  MonocromoStickyCta,
} from "./monocromo-sections";

const archivoDisplay = localFont({
  src: [
    {
      path: "../../../assets/fonts/archivo-latin-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-archivo-display-local",
});

const archivo = localFont({
  src: [
    {
      path: "../../../assets/fonts/archivo-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-archivo-local",
});

export const MonocromoPage = () => (
  <div
    data-theme="modelo-1"
    className={`${archivoDisplay.variable} ${archivo.variable} bg-base text-fg`}
  >
    <SkipLink />
    <MonocromoHeader />
    <main id="conteudo">
      <MonocromoHero />
      <MonocromoProblem />
      <MonocromoHowItWorks />
      <NuvemApp />
      <NuvemDifferentiators />
      <NuvemComparison />
      <NuvemTestimonials />
      <NuvemPricing />
      <NuvemFaq />
      <MonocromoLeadForm />
      <MonocromoStickyCta />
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
