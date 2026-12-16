import { ArrowRightIconoir } from "@/components/icons/iconoir";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { SectionWrapper } from "@/components/section-wrapper";
import { COACH_CTA, COACH_CTA_SUBLABEL, COACH_HREF } from "@/content/cta";

export const RevistaHero = () => (
  <SectionWrapper
    aria-labelledby="hero-titulo"
    className="relative overflow-hidden pt-4 lg:pt-8"
  >
    <p className="revista-mono revista-rule flex flex-wrap justify-between gap-x-6 gap-y-1 pb-3 text-(--muted) text-xs">
      <span>Nº 01 / TREINO / PERSONAL / ALUNO</span>
      <span className="hidden sm:inline">Para personal trainers</span>
    </p>
    <h1 id="hero-titulo" className="revista-h1 mt-3 font-serif">
      <span className="revista-fill">Menos</span>{" "}
      <span className="revista-outline">planilha.</span>{" "}
      <em>Mais aluno treinando.</em>
    </h1>
    <div className="mt-6 grid items-start gap-8 md:grid-cols-[1fr_auto] lg:mt-8">
      <div>
        <p className="max-w-[52ch] text-pretty text-(--muted) text-base">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row">
          <div className="grid gap-2">
            <a href={COACH_HREF} className="revista-cta min-h-14 px-6">
              {COACH_CTA}
              <ArrowRightIconoir />
            </a>
            <p className="revista-mono text-(--muted) text-xs">
              {COACH_CTA_SUBLABEL}
            </p>
          </div>
          <a
            href="#como-funciona"
            className="revista-ghost inline-flex min-h-14 items-center px-6"
          >
            Ver como funciona
          </a>
        </div>
      </div>
      <div className="hero-stage relative order-first mx-auto w-[min(48vw,200px)] md:order-none md:mx-0 lg:w-[200px]">
        <div className="hero-crop">
          <div className="hero-phone">
            <IphoneFrame>
              <AppHomeMockup />
            </IphoneFrame>
          </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
);
