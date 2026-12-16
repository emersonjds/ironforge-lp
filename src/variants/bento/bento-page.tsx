import localFont from "next/font/local";
import { structuredDataJson } from "@/content/structured-data";
import { StudentWaitlist } from "@/sections/student-waitlist";
import {
  BentoFaq,
  BentoFinalCta,
  BentoFooter,
  BentoStickyCta,
} from "./bento-closing";
import { BentoGrid, BentoProblem, BentoStats } from "./bento-grid";
import { BentoHeader } from "./bento-header";
import { BentoHero } from "./bento-hero";
import { BentoHowItWorks } from "./bento-how-it-works";
import { BentoPricing } from "./bento-pricing";
import { BentoApp, BentoComparison, BentoTestimonials } from "./bento-showcase";

const spaceGrotesk = localFont({
  src: [
    {
      path: "../../../assets/fonts/space-grotesk-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-space-grotesk-local",
});

const manrope = localFont({
  src: [
    {
      path: "../../../assets/fonts/manrope-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-manrope-local",
});

export const BentoPage = () => (
  <div
    data-theme="modelo-6"
    className={`${spaceGrotesk.variable} ${manrope.variable} bg-base text-fg`}
  >
    <BentoHeader />
    <main id="conteudo">
      <BentoHero />
      <BentoStats />
      <BentoProblem />
      <BentoHowItWorks />
      <BentoApp />
      <BentoGrid />
      <BentoComparison />
      <BentoTestimonials />
      <BentoPricing />
      <BentoFaq />
      <StudentWaitlist />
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
