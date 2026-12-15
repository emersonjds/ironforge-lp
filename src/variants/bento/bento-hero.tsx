import { DeviceFrame } from "@/components/device-frame";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { DashboardMockup } from "@/components/mockups/panel-mockups";
import { SectionWrapper } from "@/components/section-wrapper";

export const BentoHero = () => (
  <SectionWrapper
    theme="dark"
    aria-labelledby="hero-titulo"
    className="bento-section bento-hero relative overflow-hidden pt-6 lg:pt-10"
  >
    <div className="flex flex-col items-center text-center">
      <p className="bento-eyebrow">Para personal trainers</p>
      <h1
        id="hero-titulo"
        className="bento-display mt-4 max-w-5xl text-balance text-bento-hero"
      >
        Menos planilha.{" "}
        <span className="bento-gradient">Mais aluno treinando.</span>
      </h1>
      <p className="order-2 mt-6 max-w-[62ch] text-pretty text-(--muted) text-lead lg:order-none lg:mt-5">
        O IronForge monta, entrega e acompanha o treino de todos os seus alunos
        em um só lugar. Você escala sem escalar a rotina administrativa.
      </p>
      <div className="order-2 mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center lg:order-none">
        <a href="#acesso-antecipado" className="bento-cta min-h-14 px-7">
          Quero meu acesso antecipado
          <span aria-hidden="true" className="cta-arrow">
            →
          </span>
        </a>
        <a href="#como-funciona" className="bento-ghost min-h-14 px-7">
          Ver como funciona
        </a>
      </div>
      <p className="order-2 mt-4 text-(--muted) text-sm lg:order-none">
        30 dias grátis · sem cartão · aluno não paga
      </p>
      <div className="contents lg:relative lg:mt-12 lg:block lg:w-full lg:max-w-6xl">
        <div className="bento-stage order-1 mt-8 w-[min(62vw,260px)] lg:absolute lg:-top-24 lg:right-0 lg:z-10 lg:mt-0 lg:w-[180px]">
          <div className="hero-crop">
            <div className="hero-phone bento-rise">
              <IphoneFrame>
                <AppHomeMockup />
              </IphoneFrame>
            </div>
          </div>
        </div>
        <div className="bento-panel bento-rise order-3 mt-10 w-full lg:mt-0 lg:w-[90%]">
          <DeviceFrame kind="laptop">
            <DashboardMockup />
          </DeviceFrame>
        </div>
      </div>
    </div>
  </SectionWrapper>
);
