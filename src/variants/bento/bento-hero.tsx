import { ArrowRightFill, DeviceMobileFill } from "@/components/icons/phosphor";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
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

export const BentoPills = ({ compact = false }: { compact?: boolean }) => (
  <>
    <div className="grid gap-2">
      <a
        href={COACH_HREF}
        className={`bento-pill bento-pill-coach ${compact ? "bento-pill-compact min-h-12" : "min-h-14"}`}
      >
        {COACH_CTA}
        <ArrowRightFill />
      </a>
      {compact ? null : (
        <p className="text-center text-(--muted) text-sm">
          {COACH_CTA_SUBLABEL}
        </p>
      )}
    </div>
    <div className="grid gap-2">
      <a
        href={STUDENT_HREF}
        className={`bento-pill bento-pill-student ${compact ? "bento-pill-compact min-h-12" : "min-h-14"}`}
      >
        <DeviceMobileFill />
        {STUDENT_CTA}
      </a>
      {compact ? null : (
        <p className="text-center text-(--muted) text-sm">
          {STUDENT_CTA_SUBLABEL}
        </p>
      )}
    </div>
  </>
);

export const BentoHero = () => (
  <SectionWrapper
    theme="dark"
    aria-labelledby="hero-titulo"
    className="bento-section bento-hero relative overflow-hidden pt-6 lg:pt-10"
  >
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="bento-tile bento-tile-wide flex flex-col items-start p-6 md:p-10 lg:col-span-2">
        <p className="bento-eyebrow">Para personal trainers</p>
        <h1
          id="hero-titulo"
          className="bento-display mt-4 max-w-4xl text-balance text-bento-hero"
        >
          Menos planilha.{" "}
          <span className="bento-gradient">Mais aluno treinando.</span>
        </h1>
        <p className="mt-6 max-w-[62ch] text-pretty text-(--muted) text-lead">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="mt-8 grid w-full gap-3 sm:w-auto sm:grid-cols-2">
          <BentoPills />
        </div>
        <p className="mt-4 text-(--muted) text-sm">{CTA_HELPER}</p>
      </div>
      <div className="bento-tile order-first flex items-end justify-center overflow-hidden pb-0 lg:order-none lg:row-span-2">
        <div className="hero-crop w-[min(62vw,240px)]">
          <div className="hero-phone bento-rise">
            <IphoneFrame>
              <AppHomeMockup />
            </IphoneFrame>
          </div>
        </div>
      </div>
      <div className="bento-tile flex items-end">
        <p className="bento-stat text-primary">30 dias grátis</p>
      </div>
      <div className="bento-tile flex flex-col justify-between gap-4">
        <span aria-hidden="true" className="bento-dot" />
        <p className="bento-display text-2xl">sem cartão · aluno não paga</p>
      </div>
    </div>
  </SectionWrapper>
);
