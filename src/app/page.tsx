import { Hero } from "@/sections/hero";
import { Problem } from "@/sections/problem";
import { SiteFooter } from "@/sections/site-footer";
import { SiteHeader } from "@/sections/site-header";

const Home = () => (
  <>
    <SiteHeader />
    <main id="conteudo">
      <Hero />
      <Problem />
    </main>
    <SiteFooter />
  </>
);

export default Home;
