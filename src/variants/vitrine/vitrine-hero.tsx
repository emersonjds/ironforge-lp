import { ArrowRightDuotone } from "@/components/icons/phosphor";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { SectionWrapper } from "@/components/section-wrapper";
import { COACH_CTA, COACH_CTA_SUBLABEL, COACH_HREF } from "@/content/cta";

export const VitrineHero = () => (
  <SectionWrapper
    aria-labelledby="hero-titulo"
    className="hero-glow relative overflow-hidden pt-4 lg:pt-10"
  >
    <div className="grid items-center lg:grid-cols-2 lg:gap-16">
      <div className="contents text-center lg:block lg:text-left">
        <p className="vitrine-chip mx-auto w-fit lg:mx-0">
          Para personal trainers
        </p>
        <h1
          id="hero-titulo"
          className="mx-auto mt-3 max-w-[13ch] text-balance font-serif text-vitrine-hero text-fg lg:mx-0 lg:mt-5"
        >
          Menos planilha. <em>Mais aluno treinando.</em>
        </h1>
        <p className="order-2 mx-auto mt-6 max-w-[48ch] text-pretty text-(--muted) text-lead lg:order-none lg:mx-0">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="order-2 mt-6 flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-center lg:order-none lg:mt-9 lg:justify-start">
          <div className="grid justify-items-center gap-2">
            <a href={COACH_HREF} className="vitrine-cta min-h-14 px-7">
              {COACH_CTA}
              <ArrowRightDuotone />
            </a>
            <p className="text-(--muted) text-sm">{COACH_CTA_SUBLABEL}</p>
          </div>
          <a
            href="#como-funciona"
            className="vitrine-ghost inline-flex min-h-14 items-center px-7"
          >
            Ver como funciona
          </a>
        </div>
      </div>
      <div className="vitrine-block relative order-1 mx-auto mt-8 grid w-full max-w-[520px] place-items-center px-6 pt-8 pb-20 lg:order-none lg:mt-0 lg:pb-24">
        <div className="hero-stage relative w-[min(56vw,240px)] lg:w-[min(100%,270px)]">
          <div className="hero-crop">
            <div className="hero-phone">
              <IphoneFrame>
                <AppHomeMockup />
              </IphoneFrame>
            </div>
          </div>
        </div>
        <div className="vitrine-credential absolute bottom-4 left-4 flex items-center gap-3 p-3 pr-5 text-left">
          <span aria-hidden="true" className="vitrine-avatar">
            PP
          </span>
          <span className="grid">
            <span className="font-semibold text-sm">Personal parceiro</span>
            <span className="text-(--muted) text-xs">
              Monta, entrega e acompanha tudo no IronForge
            </span>
          </span>
        </div>
      </div>
    </div>
  </SectionWrapper>
);
