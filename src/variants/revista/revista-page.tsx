import localFont from "next/font/local";
import { SkipLink } from "@/components/skip-link";
import { structuredDataJson } from "@/content/structured-data";
import {
  RevistaFaq,
  RevistaFinalCta,
  RevistaFooter,
  RevistaStickyCta,
} from "./revista-closing";
import { RevistaHeader } from "./revista-header";
import { RevistaHero } from "./revista-hero";
import { RevistaHowItWorks } from "./revista-how-it-works";
import { RevistaPricing } from "./revista-pricing";
import { RevistaProblem, RevistaProof } from "./revista-problem";
import {
  RevistaApp,
  RevistaComparison,
  RevistaDifferentiators,
  RevistaTestimonials,
} from "./revista-showcase";

const syne = localFont({
  src: [
    {
      path: "../../../assets/fonts/syne-latin-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-syne-local",
});

const plexMono = localFont({
  src: [
    {
      path: "../../../assets/fonts/ibm-plex-mono-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-plex-mono-local",
});

export const RevistaPage = () => (
  <div
    data-theme="modelo-5"
    className={`${syne.variable} ${plexMono.variable} bg-base`}
  >
    <SkipLink />
    <RevistaHeader />
    <main id="conteudo">
      <RevistaHero />
      <RevistaProof />
      <RevistaProblem />
      <RevistaHowItWorks />
      <RevistaApp />
      <RevistaDifferentiators />
      <RevistaComparison />
      <RevistaTestimonials />
      <RevistaPricing />
      <RevistaFaq />
      <RevistaFinalCta />
      <RevistaStickyCta />
    </main>
    <script
      type="application/ld+json"
      data-keep
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from local content with < escaped
      dangerouslySetInnerHTML={{ __html: structuredDataJson }}
    />
    <script src="/lead-form.js" defer data-keep />
    <RevistaFooter />
  </div>
);
