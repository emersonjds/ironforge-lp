import { CtaLink } from "@/components/cta-link";
import { ScrollProgress } from "@/components/motion/scroll-progress";

const NAV_LINKS = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#app-do-aluno", label: "App do aluno" },
  { href: "/#diferenciais", label: "Diferenciais" },
  { href: "/#perguntas", label: "Perguntas" },
];

export const SiteHeader = () => (
  <header data-theme="dark" className="sticky top-0 z-40 h-[70px] text-white">
    <div className="site-header-pill">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <p className="font-display text-2xl uppercase tracking-[0.01em]">
          IronForge
        </p>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-md px-3 text-mist text-sm transition-colors duration-150 hover:text-white"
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
