const LEGAL_LINKS = [
  { href: "/privacidade/", label: "Política de Privacidade" },
  { href: "/termos/", label: "Termos de Uso" },
];

export const SiteFooter = () => (
  <footer data-theme="dark" className="overflow-hidden bg-base text-fg">
    <div className="mx-auto w-full max-w-7xl px-5 pt-12 pb-8 text-center md:px-8">
      <nav aria-label="Documentos legais">
        <ul className="flex flex-wrap justify-center gap-x-6">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-subtle text-sm underline underline-offset-4 transition-colors duration-150 hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-4 text-subtle text-sm">
        © 2026 IronForge. Todos os direitos reservados.
      </p>
      <p
        aria-hidden="true"
        className="footer-wordmark text-outline pointer-events-none mt-8 select-none font-display uppercase"
      >
        IronForge
      </p>
    </div>
  </footer>
);
