import { CtaLink } from "@/components/cta-link";
import { DeviceFrame } from "@/components/device-frame";
import { TodayMockup } from "@/components/mockups/app-mockups";
import { WordsReveal } from "@/components/motion/words-reveal";
import { SectionWrapper } from "@/components/section-wrapper";

const CHIPS = [
  "Treino parcial conta",
  "Ficha para a turma toda",
  "30 dias grátis",
];

export const Hero = () => (
  <SectionWrapper
    theme="dark"
    aria-labelledby="hero-titulo"
    className="hero-glow relative overflow-hidden pt-4 lg:pt-12"
  >
    <div className="grid items-center lg:grid-cols-12 lg:gap-12">
      <div className="contents lg:col-span-7 lg:block">
        <p className="font-semibold text-lime text-sm uppercase tracking-[0.12em]">
          Para personal trainers
        </p>
        <h1
          id="hero-titulo"
          className="mt-2 font-display lg:mt-4 text-hero uppercase tracking-[0.01em]"
        >
          <span className="words-now block">
            <WordsReveal
              text="Menos planilha. Mais aluno treinando."
              outlineLast
            />
          </span>
        </h1>
        <p className="mt-3 max-w-[62ch] lg:mt-6 text-pretty text-lead text-mist">
          O IronForge monta, entrega e acompanha o treino de todos os seus
          alunos em um só lugar. Você escala sem escalar a rotina
          administrativa.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:mt-8 sm:items-center">
          <CtaLink href="#acesso-antecipado">
            Quero meu acesso antecipado
          </CtaLink>
          <CtaLink href="#como-funciona" variant="secondary">
            Ver como funciona
          </CtaLink>
        </div>
        <p className="order-last mt-6 text-mist text-sm">
          30 dias grátis, sem cartão. Preço fundador travado para os 100
          primeiros.
        </p>
      </div>
      <div className="hero-stage relative mx-auto mt-4 lg:mt-10 lg:self-start w-[min(62vw,250px)] lg:col-span-5 lg:w-[min(100%,290px)]">
        <div className="hero-phone">
          <DeviceFrame kind="phone">
            <TodayMockup />
          </DeviceFrame>
        </div>
        {CHIPS.map((chip) => (
          <span key={chip} aria-hidden="true" className="hero-chip">
            {chip}
          </span>
        ))}
      </div>
    </div>
  </SectionWrapper>
);
