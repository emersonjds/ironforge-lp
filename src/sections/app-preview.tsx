import { DeviceFrame } from "@/components/device-frame";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";

const SCREENS = [
  {
    title: "Treino de hoje na primeira tela.",
    text: "Sem menu, sem procurar.",
  },
  {
    title: "Vídeo de execução",
    text: "em cada exercício, gravado por personal.",
  },
  {
    title: "Terminou antes? Tudo bem.",
    text: "Treino encerrado pela metade conta. O que importa é a constância.",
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
            key={screen.title}
            className="w-[72vw] max-w-[260px] shrink-0 snap-center"
          >
            <Reveal delay={index * 0.08}>
              <DeviceFrame kind="phone">
                <div className="flex h-full flex-col justify-end gap-3 bg-forest p-6">
                  <p className="font-display text-h3 text-lime uppercase">
                    {screen.title}
                  </p>
                  <p className="text-white">{screen.text}</p>
                </div>
              </DeviceFrame>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
    <p className="mt-6 max-w-[62ch] text-mist text-sm">
      Em breve: registro de série com progressão de carga, timer na tela de
      bloqueio, Apple Saúde e Health Connect.
    </p>
  </SectionWrapper>
);
