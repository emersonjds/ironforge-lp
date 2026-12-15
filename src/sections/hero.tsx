import { CtaLink } from "@/components/cta-link";
import { DeviceFrame } from "@/components/device-frame";
import { WordsReveal } from "@/components/motion/words-reveal";
import { ScreenImage } from "@/components/screen-image";
import { SectionWrapper } from "@/components/section-wrapper";
import { APP_TODAY_ALT } from "@/sections/app-preview";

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
      <figure className="relative pb-10 lg:col-span-5">
        <div className="tilt">
          <DeviceFrame kind="laptop">
            <ScreenImage
              name="panel-students"
              alt="Painel do personal com a lista de alunos, objetivo e nível de cada um"
              width={720}
              height={450}
              priority
            />
          </DeviceFrame>
        </div>
        <div className="frame-phone absolute right-0 bottom-0 w-[30%] max-w-[180px]">
          <DeviceFrame kind="phone">
            <ScreenImage
              name="app-today"
              alt={APP_TODAY_ALT}
              width={260}
              height={565}
            />
          </DeviceFrame>
        </div>
        <figcaption className="mt-3 text-center text-mist text-sm">
          Dados de exemplo
        </figcaption>
      </figure>
    </div>
  </SectionWrapper>
);
