import { ArrowRight, Smartphone } from "@/components/icons/lucide";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SectionWrapper } from "@/components/section-wrapper";
import {
  COACH_CTA,
  COACH_CTA_SUBLABEL,
  COACH_HREF,
  CTA_HELPER,
  STUDENT_CTA,
  STUDENT_CTA_SUBLABEL,
  STUDENT_HREF,
} from "@/content/cta";

const NAV_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#app-do-aluno", label: "App do aluno" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#perguntas", label: "Perguntas" },
];

const PROOF = ["30 dias", "R$ 0 para o aluno", "1 toque"];

export const MonocromoHeader = () => (
  <header className="sticky top-0 z-40 h-[70px] text-fg">
    <div className="site-header-pill">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <p className="mono-display text-2xl">IronForge</p>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-3 text-(--muted) text-sm transition-colors duration-150 hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={COACH_HREF} className="estudio-cta min-h-11 px-5">
          Entrar na lista
        </a>
      </div>
    </div>
    <ScrollProgress />
  </header>
);

export const MonocromoCtas = ({ compact = false }: { compact?: boolean }) => (
  <>
    <div className="grid gap-2">
      <a
        href={COACH_HREF}
        className={`estudio-cta px-6 ${compact ? "min-h-12" : "min-h-14"}`}
      >
        {COACH_CTA}
        <ArrowRight />
      </a>
      {compact ? null : (
        <p className="text-(--muted) text-sm">{COACH_CTA_SUBLABEL}</p>
      )}
    </div>
    <div className="grid gap-2">
      <a
        href={STUDENT_HREF}
        className={`mono-outline px-6 ${compact ? "min-h-12" : "min-h-14"}`}
      >
        <Smartphone />
        {STUDENT_CTA}
      </a>
      {compact ? null : (
        <p className="text-(--muted) text-sm">{STUDENT_CTA_SUBLABEL}</p>
      )}
    </div>
  </>
);

export const MonocromoHero = () => (
  <SectionWrapper
    aria-labelledby="hero-titulo"
    className="relative overflow-hidden pt-6 lg:pt-12"
  >
    <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
      <div>
        <p className="mono-eyebrow">Para personal trainers</p>
        <h1 id="hero-titulo" className="mono-hero mt-4">
          Menos planilha. Mais aluno{" "}
          <span className="text-accent">treinando.</span>
        </h1>
        <p className="mt-6 max-w-[52ch] text-pretty text-(--muted) text-lead">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="mt-8 grid gap-4 sm:max-w-xl sm:grid-cols-2">
          <MonocromoCtas />
        </div>
        <p className="mt-4 font-semibold text-fg">{CTA_HELPER}</p>
      </div>
      <div className="mx-auto w-[min(62vw,240px)] lg:mr-[-4rem] lg:w-[260px]">
        <IphoneFrame>
          <AppHomeMockup />
        </IphoneFrame>
      </div>
    </div>
    <ul className="mono-proof mt-14 grid sm:grid-cols-3">
      {PROOF.map((fact) => (
        <li key={fact} className="mono-display py-5 text-3xl sm:px-6">
          {fact}
        </li>
      ))}
    </ul>
  </SectionWrapper>
);
