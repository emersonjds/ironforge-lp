import localFont from "next/font/local";
import { structuredDataJson } from "@/content/structured-data";
import { StudentWaitlist } from "@/sections/student-waitlist";
import { EstudioFaq, EstudioFooter } from "../estudio/estudio-closing";
import { EstudioPricing } from "../estudio/estudio-pricing";
import {
  EstudioApp,
  EstudioComparison,
  EstudioDifferentiators,
  EstudioTestimonials,
} from "../estudio/estudio-showcase";
import { MonocromoHeader, MonocromoHero } from "./monocromo-hero";
import {
  MonocromoFinalCta,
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
    <MonocromoHeader />
    <main id="conteudo">
      <MonocromoHero />
      <MonocromoProblem />
      <MonocromoHowItWorks />
      <EstudioApp />
      <EstudioDifferentiators />
      <EstudioComparison />
      <EstudioTestimonials />
      <EstudioPricing />
      <EstudioFaq />
      <MonocromoFinalCta />
      <StudentWaitlist />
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
    <EstudioFooter />
  </div>
);
