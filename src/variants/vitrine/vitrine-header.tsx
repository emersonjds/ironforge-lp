const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#app-do-aluno", label: "App do aluno" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#perguntas", label: "Perguntas" },
];

export const VitrineHeader = () => (
  <header className="sticky top-0 z-40 h-[70px] text-fg">
    <div className="site-header-pill">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <p className="font-serif text-2xl">IronForge</p>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-md px-3 text-(--muted) text-sm transition-colors duration-150 hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#acesso-antecipado"
          className="vitrine-header-cta inline-flex min-h-11 items-center px-2 font-medium"
        >
          Entrar na lista
        </a>
      </div>
    </div>
  </header>
);
