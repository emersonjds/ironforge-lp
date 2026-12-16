import localFont from "next/font/local";
import { SkipLink } from "@/components/skip-link";
import { structuredDataJson } from "@/content/structured-data";
import {
  VitrineFaq,
  VitrineFinalCta,
  VitrineFooter,
  VitrineStickyCta,
} from "./vitrine-closing";
import { VitrineHeader } from "./vitrine-header";
import { VitrineHero } from "./vitrine-hero";
import { VitrineHowItWorks } from "./vitrine-how-it-works";
import { VitrinePricing } from "./vitrine-pricing";
import { VitrineProblem, VitrineProof } from "./vitrine-problem";
import {
  VitrineApp,
  VitrineComparison,
  VitrineDifferentiators,
  VitrineTestimonials,
} from "./vitrine-showcase";

const bricolage = localFont({
  src: [
    {
      path: "../../../assets/fonts/bricolage-grotesque-latin-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-bricolage-local",
});

const figtree = localFont({
  src: [
    {
      path: "../../../assets/fonts/figtree-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-figtree-local",
});

export const VitrinePage = () => (
  <div
    data-theme="modelo-4"
    className={`${bricolage.variable} ${figtree.variable} bg-base`}
  >
    <SkipLink />
    <VitrineHeader />
    <main id="conteudo">
      <VitrineHero />
      <VitrineProof />
      <VitrineProblem />
      <VitrineHowItWorks />
      <VitrineApp />
      <VitrineDifferentiators />
      <VitrineComparison />
      <VitrineTestimonials />
      <VitrinePricing />
      <VitrineFaq />
      <VitrineFinalCta />
      <VitrineStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <VitrineFooter />
  </div>
);
