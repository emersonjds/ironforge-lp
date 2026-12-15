import { AppPreview } from "@/sections/app-preview";
import { Differentiators } from "@/sections/differentiators";
import { Hero } from "@/sections/hero";
import { HowItWorks } from "@/sections/how-it-works";
import { Marquee } from "@/sections/marquee";
import { Problem } from "@/sections/problem";
import { SiteFooter } from "@/sections/site-footer";
import { SiteHeader } from "@/sections/site-header";

const Home = () => (
  <>
    <SiteHeader />
    <main id="conteudo">
      <Hero />
      <Problem />
      <HowItWorks />
      <AppPreview />
      <Marquee />
      <Differentiators />
    </main>
    <SiteFooter />
  </>
);

export default Home;
