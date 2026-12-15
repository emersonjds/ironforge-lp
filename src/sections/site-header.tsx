import { CtaLink } from "@/components/cta-link";

const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#app-do-aluno", label: "App do aluno" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#perguntas", label: "Perguntas" },
];

export const SiteHeader = () => (
  <header className="border-brand-100 border-b bg-white">
    <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 md:px-8">
      <p className="font-bold text-brand-500 text-xl tracking-tight">
        IronForge
      </p>
      <nav
        aria-label="Principal"
        className="order-last w-full md:order-none md:w-auto"
      >
        <ul className="-mx-3 flex flex-wrap">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-md px-3 text-gray-700 text-sm hover:text-brand-500"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="hidden sm:block">
        <CtaLink href="#acesso-antecipado">
          Quero testar com meus alunos
        </CtaLink>
      </div>
    </div>
  </header>
);
