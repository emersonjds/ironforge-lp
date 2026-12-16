const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#app-do-aluno", label: "App do aluno" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#perguntas", label: "Perguntas" },
];

export const BentoHeader = () => (
  <header className="sticky top-0 z-40 h-[70px] text-fg">
    <div className="site-header-pill">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <p className="bento-display text-xl">IronForge</p>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="bento-tabs">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-4 text-(--muted) text-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#acesso-antecipado" className="bento-cta min-h-11 px-5">
          Entrar na lista
        </a>
      </div>
    </div>
  </header>
);
