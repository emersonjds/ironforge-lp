import { DeviceFrame } from "@/components/device-frame";
import {
  ProgressMockup,
  TodayMockup,
  WorkoutMockup,
} from "@/components/mockups/app-mockups";
import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import { TESTIMONIALS } from "@/content/testimonials";
import { COLUMNS, ROWS } from "@/sections/comparison";
import { BentoHeading } from "./bento-heading";

const SCREENS = [TodayMockup, WorkoutMockup, ProgressMockup];

export const BentoCheck = () => (
  <span aria-hidden="true" className="font-semibold text-(--bento-mint)">
    ✓
  </span>
);

export const BentoApp = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    id="app-do-aluno"
    aria-labelledby="app-titulo"
  >
    <BentoHeading
      id="app-titulo"
      eyebrow="App do aluno"
      lead="Treino de hoje em 5 segundos e vídeo de cada exercício."
    >
      Seu aluno abre o app{" "}
      <span className="bento-gradient">e sabe o que fazer</span>
    </BentoHeading>
    <section
      aria-label="Telas do app do aluno"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be reachable by keyboard
      tabIndex={0}
      className="-mx-5 snap-x snap-mandatory overflow-x-auto px-5 py-6 md:mx-0 md:px-0"
    >
      <ul className="flex gap-6 md:justify-center">
        {SCREENS.map((Screen, index) => (
          <li
            key={Screen.name}
            className="w-[72vw] max-w-[280px] shrink-0 snap-center"
          >
            <Reveal delay={index * 0.08} className="bento-glass bento-glow p-3">
              <DeviceFrame kind="phone">
                <Screen />
              </DeviceFrame>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
    <p className="bento-display mt-8 max-w-[62ch] text-2xl">
      Terminou antes? Tudo bem. Treino encerrado pela metade conta. O que
      importa é a constância.
    </p>
    <p className="mt-4 max-w-[62ch] text-(--muted) text-sm">
      Em breve: registro de série com progressão de carga, timer na tela de
      bloqueio, Apple Saúde e Health Connect.
    </p>
  </SectionWrapper>
);

const ComparisonValue = ({ value }: { value: string }) =>
  value === "Sim" ? (
    <span className="inline-flex items-center gap-2 font-semibold text-(--bento-mint)">
      <BentoCheck />
      Sim
    </span>
  ) : (
    value
  );

export const BentoComparison = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    id="comparacao"
    aria-labelledby="comparacao-titulo"
  >
    <BentoHeading id="comparacao-titulo" eyebrow="Comparação">
      O que só o IronForge{" "}
      <span className="bento-gradient">junta num lugar</span>
    </BentoHeading>
    <div className="bento-table-wrap">
      <table className="bento-compare w-full border-collapse text-left">
        <caption className="sr-only">
          Comparação entre planilha com WhatsApp, sistema comum e IronForge
        </caption>
        <thead>
          <tr>
            <th scope="col" className="p-4">
              <span className="sr-only">Recurso</span>
            </th>
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className={`p-4 font-semibold ${column === "IronForge" ? "rounded-t-2xl bg-(--bento-surface-raised) text-(--bento-mint)" : "text-(--muted)"}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([feature, ...values]) => (
            <tr key={feature} className="border-(--bento-line) border-t">
              <th scope="row" className="p-4 font-semibold text-white">
                {feature}
              </th>
              {values.map((value, index) => (
                <td
                  key={COLUMNS[index]}
                  data-label={COLUMNS[index]}
                  className={`p-4 ${index === 2 ? "bg-(--bento-surface-raised) text-white" : "text-(--muted)"}`}
                >
                  <ComparisonValue value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="mt-6 text-(--muted) text-sm">
      Em breve = em desenvolvimento, sem data garantida.
    </p>
  </SectionWrapper>
);

export const BentoTestimonials = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    id="depoimentos"
    aria-labelledby="depoimentos-titulo"
  >
    <BentoHeading
      id="depoimentos-titulo"
      eyebrow="Depoimentos"
      lead="Feito junto com um personal parceiro, em uso real desde o início."
    >
      Quem treina e ensina{" "}
      <span className="bento-gradient">com o IronForge</span>
    </BentoHeading>
    <ul className="grid gap-5 md:grid-cols-3">
      {TESTIMONIALS.map((persona, index) => (
        <li key={persona.name}>
          <Reveal delay={index * 0.08} className="h-full">
            <figure className="bento-tile flex h-full flex-col gap-6 p-7">
              <blockquote className="text-pretty text-lg text-white leading-relaxed">
                <p>“{persona.quote}”</p>
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-(--bento-mint) font-semibold text-ink"
                >
                  {persona.initials}
                </span>
                <span className="text-(--muted) text-sm">
                  <strong className="block text-base text-white">
                    {persona.name}
                  </strong>
                  {persona.role}, {persona.city} · {persona.students} alunos
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </li>
      ))}
    </ul>
  </SectionWrapper>
);
