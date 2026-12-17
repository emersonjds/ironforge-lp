import { IronForgeMark } from "@/components/brand-mark";
import { CtaLink } from "@/components/cta-link";
import { ScrollProgress } from "@/components/motion/scroll-progress";

const NAV_LINKS = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#app-do-aluno", label: "App do aluno" },
  { href: "/#diferenciais", label: "Diferenciais" },
  { href: "/#perguntas", label: "Perguntas" },
];

export const SiteHeader = () => (
  <header data-theme="dark" className="sticky top-0 z-40 h-[70px] text-fg">
    <div className="site-header-pill">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 md:gap-4 md:px-8">
        <a
          href="/"
          aria-label="IronForge, página inicial"
          className="inline-flex min-h-11 min-w-11 items-center gap-2 font-bold text-lg md:text-xl"
        >
          <IronForgeMark size={28} />
          <span className="hidden min-[340px]:inline">IronForge</span>
        </a>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-md px-3 text-subtle text-sm transition-colors duration-150 hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <CtaLink href="/#acesso-antecipado" variant="compact">
          Entrar na lista
        </CtaLink>
      </div>
    </div>
    <ScrollProgress />
  </header>
);
