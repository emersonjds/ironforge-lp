import { structuredDataJson } from "@/content/structured-data";
import { AppPreview } from "@/sections/app-preview";
import { Comparison } from "@/sections/comparison";
import { Differentiators } from "@/sections/differentiators";
import { Faq } from "@/sections/faq";
import { type CtaVariant, FinalCta } from "@/sections/final-cta";
import { Hero } from "@/sections/hero";
import { HowItWorks } from "@/sections/how-it-works";
import { Marquee } from "@/sections/marquee";
import { Pricing } from "@/sections/pricing";
import { Problem } from "@/sections/problem";
import { SiteFooter } from "@/sections/site-footer";
import { SiteHeader } from "@/sections/site-header";
import { StickyCta } from "@/sections/sticky-cta";
import { StudentWaitlist } from "@/sections/student-waitlist";
import { Testimonials } from "@/sections/testimonials";

export const HomePage = ({
  ctaVariant = "a",
  dual = false,
}: {
  ctaVariant?: CtaVariant;
  dual?: boolean;
}) => (
  <div data-theme="placar">
    <SiteHeader />
    <main id="conteudo">
      <Hero dual={dual} />
      <Marquee />
      <Problem />
      <HowItWorks />
      <AppPreview />
      <Differentiators />
      <Comparison />
      <Testimonials />
      <Pricing />
      <Faq />
      {dual ? <StudentWaitlist /> : null}
      <FinalCta variant={ctaVariant} audience={dual ? "coach" : undefined} />
      <StickyCta dual={dual} />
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
