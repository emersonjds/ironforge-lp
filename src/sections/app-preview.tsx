import { DeviceFrame } from "@/components/device-frame";
import {
  ProgressMockup,
  TodayMockup,
  WorkoutMockup,
} from "@/components/mockups/app-mockups";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";

const SCREENS = [TodayMockup, WorkoutMockup, ProgressMockup];

export const AppPreview = () => (
  <SectionWrapper id="app-do-aluno" theme="dark" aria-labelledby="app-titulo">
    <SectionHeader
      id="app-titulo"
      title="Seu aluno abre o app e sabe o que fazer"
      lead="Treino de hoje em 5 segundos e vídeo de cada exercício."
    />
    <section
      aria-label="Telas do app do aluno"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be reachable by keyboard
      tabIndex={0}
      className="-mx-5 snap-x snap-mandatory overflow-x-auto px-5 pb-6 md:mx-0 md:px-0"
    >
      <ul className="flex gap-6 md:justify-center">
        {SCREENS.map((Screen, index) => (
          <li
            key={Screen.name}
            className="w-[72vw] max-w-[260px] shrink-0 snap-center"
          >
            <Reveal delay={index * 0.08}>
              <DeviceFrame kind="phone">
                <Screen />
              </DeviceFrame>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
    <p className="mt-6 max-w-[62ch] text-lead text-white">
      Terminou antes? Tudo bem. Treino encerrado pela metade conta. O que
      importa é a constância.
    </p>
    <p className="mt-4 max-w-[62ch] text-mist text-sm">
      Em breve: registro de série com progressão de carga, timer na tela de
      bloqueio, Apple Saúde e Health Connect.
    </p>
  </SectionWrapper>
);
