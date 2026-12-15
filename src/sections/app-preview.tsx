import { DeviceFrame } from "@/components/device-frame";
import { Reveal } from "@/components/motion/reveal";
import { ScreenImage } from "@/components/screen-image";
import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";

export const APP_TODAY_ALT =
  "App do aluno na tela inicial: treino de hoje de peito e tríceps com o botão Iniciar treino, hidratação, suplementação e frequência semanal";

const SCREENS = [
  { name: "app-today", alt: APP_TODAY_ALT },
  {
    name: "app-workout",
    alt: "App do aluno durante o treino: supino reto com barra, com carga, repetições e RIR de cada série",
  },
  {
    name: "app-progress",
    alt: "App do aluno na tela de progresso: gráfico de evolução do peso corporal por data e espaço para fotos de progresso",
  },
];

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
        {SCREENS.map((screen, index) => (
          <li
            key={screen.name}
            className="w-[72vw] max-w-[260px] shrink-0 snap-center"
          >
            <Reveal delay={index * 0.08}>
              <figure>
                <DeviceFrame kind="phone">
                  <ScreenImage
                    name={screen.name}
                    alt={screen.alt}
                    width={260}
                    height={565}
                  />
                </DeviceFrame>
                <figcaption className="mt-3 text-center text-mist text-sm">
                  Dados de exemplo
                </figcaption>
              </figure>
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
