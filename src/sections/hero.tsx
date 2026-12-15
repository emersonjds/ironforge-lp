import { CtaLink } from "@/components/cta-link";
import { DeviceFrame } from "@/components/device-frame";
import { TodayMockup } from "@/components/mockups/app-mockups";
import { StudentsMockup } from "@/components/mockups/panel-mockups";
import { WordsReveal } from "@/components/motion/words-reveal";
import { SectionWrapper } from "@/components/section-wrapper";

export const Hero = () => (
  <SectionWrapper
    theme="dark"
    aria-labelledby="hero-titulo"
    className="hero-glow relative overflow-hidden"
  >
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="font-semibold text-lime text-sm uppercase tracking-[0.12em]">
          Para personal trainers
        </p>
        <h1
          id="hero-titulo"
          className="mt-4 font-display text-hero uppercase tracking-[0.01em]"
        >
          <span className="words-now block">
            <WordsReveal
              text="Menos planilha. Mais aluno treinando."
              outlineLast
            />
          </span>
        </h1>
        <p className="mt-6 max-w-[62ch] text-pretty text-lead text-mist">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <CtaLink href="#acesso-antecipado">
            Quero meu acesso antecipado
          </CtaLink>
          <CtaLink href="#como-funciona" variant="secondary">
            Ver como funciona
          </CtaLink>
        </div>
        <p className="mt-6 text-mist text-sm">
          30 dias grátis, sem cartão. Preço fundador travado para os 100
          primeiros.
        </p>
      </div>
      <div className="relative pb-10 lg:col-span-5">
        <div className="tilt">
          <DeviceFrame kind="laptop">
            <StudentsMockup />
          </DeviceFrame>
        </div>
        <div className="frame-phone absolute right-0 bottom-0 w-[30%] max-w-[180px]">
          <DeviceFrame kind="phone">
            <TodayMockup />
          </DeviceFrame>
        </div>
      </div>
    </div>
  </SectionWrapper>
);
