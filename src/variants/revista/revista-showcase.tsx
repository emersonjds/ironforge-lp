import { IphoneFrame } from "@/components/iphone-frame";
import {
  AppHomeMockup,
  ProgressMockup,
  WorkoutMockup,
} from "@/components/mockups/app-mockups";
import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import { TESTIMONIALS } from "@/content/testimonials";
import { COLUMNS, ROWS } from "@/sections/comparison";
import { CARDS } from "@/sections/differentiators";
import { RevistaHeading } from "./revista-heading";

const SCREENS = [AppHomeMockup, WorkoutMockup, ProgressMockup];

export const SoonBadge = () => (
  <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-accent px-3 py-1 font-semibold text-fg text-xs">
    Em breve
  </span>
);

export const RevistaApp = () => (
  <SectionWrapper id="app-do-aluno" aria-labelledby="app-titulo">
    <RevistaHeading
      id="app-titulo"
      lead="Treino de hoje em 5 segundos e vídeo de cada exercício."
    >
      Seu aluno abre o app <em>e sabe o que fazer</em>
    </RevistaHeading>
    <section
      aria-label="Telas do app do aluno"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be reachable by keyboard
      tabIndex={0}
      className="-mx-5 snap-x snap-mandatory overflow-x-auto px-5 py-4 md:mx-0 md:px-0"
    >
      <ul className="flex gap-6 md:justify-center">
        {SCREENS.map((Screen, index) => (
          <li
            key={Screen.name}
            className="w-[72vw] max-w-[280px] shrink-0 snap-center"
          >
            <Reveal
              delay={index * 0.08}
              className="revista-panel px-6 pt-8 pb-6"
            >
              <IphoneFrame>
                <Screen />
              </IphoneFrame>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
    <p className="mt-8 max-w-[62ch] font-serif text-2xl text-fg">
      Terminou antes? Tudo bem. Treino encerrado pela metade conta. O que
      importa é a constância.
    </p>
    <p className="mt-4 max-w-[62ch] text-(--muted) text-sm">
      Em breve: registro de série com progressão de carga, timer na tela de
      bloqueio, Apple Saúde e Health Connect.
    </p>
  </SectionWrapper>
);

export const RevistaDifferentiators = () => (
  <SectionWrapper id="diferenciais" aria-labelledby="diferenciais-titulo">
    <RevistaHeading
      id="diferenciais-titulo"
      lead="Página curta, poucos toques, nada escondido atrás de plano caro."
    >
      Leve de usar. <em>Completo onde importa.</em>
    </RevistaHeading>
    <ul
      aria-label="Diferenciais"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be reachable by keyboard
      tabIndex={0}
      className="revista-snap -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 py-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0"
    >
      {CARDS.map((card, index) => (
        <li key={card.title}>
          <Reveal>
            <article className="grid items-center gap-6 md:grid-cols-2 md:gap-16">
              <span
                aria-hidden="true"
                className={`revista-panel grid aspect-[16/9] place-items-center font-serif text-7xl text-primary md:aspect-[4/3] md:text-8xl ${index % 2 ? "md:order-last" : ""}`}
              >
                0{index + 1}
              </span>
              <div className="flex flex-col gap-4">
                {card.status === "soon" ? <SoonBadge /> : null}
                <h3 className="text-balance font-serif text-3xl text-fg">
                  {card.title}
                </h3>
                <p className="text-(--muted) text-lg">{card.text}</p>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
    <p className="mt-16 border-fg/15 border-y py-6 text-fg">
      <strong className="text-fg">No forno:</strong> RPE e dor por série, troca
      de máquina ocupada, check-in semanal e rascunho de ficha com IA que você
      revisa.
    </p>
    <div className="mt-10">
      <a href="#acesso-antecipado" className="revista-cta min-h-14 px-7">
        Quero meu acesso antecipado
      </a>
    </div>
  </SectionWrapper>
);

const ComparisonValue = ({ value }: { value: string }) =>
  value === "Sim" ? (
    <span className="inline-flex items-center gap-2 font-semibold text-fg">
      <span aria-hidden="true">✓</span>
      Sim
    </span>
  ) : (
    value
  );

export const RevistaComparison = () => (
  <SectionWrapper id="comparacao" aria-labelledby="comparacao-titulo">
    <RevistaHeading id="comparacao-titulo">
      O que só o IronForge <em>junta num lugar</em>
    </RevistaHeading>
    <div className="revista-card md:p-4">
      <table className="revista-compare w-full border-collapse text-left">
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
                className={`p-4 font-semibold ${column === "IronForge" ? "" : "text-(--muted)"}`}
              >
                <span className={column === "IronForge" ? "revista-pill" : ""}>
                  {column}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([feature, ...values]) => (
            <tr key={feature} className="border-line border-t">
              <th scope="row" className="p-4 font-semibold text-fg">
                {feature}
              </th>
              {values.map((value, index) => (
                <td
                  key={COLUMNS[index]}
                  data-label={COLUMNS[index]}
                  className={`p-4 ${index === 2 ? "bg-accent/30 text-primary" : "text-(--muted)"}`}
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

export const RevistaTestimonials = () => (
  <SectionWrapper id="depoimentos" aria-labelledby="depoimentos-titulo">
    <RevistaHeading
      id="depoimentos-titulo"
      lead="Feito junto com um personal parceiro, em uso real desde o início."
    >
      Quem treina e ensina <em>com o IronForge</em>
    </RevistaHeading>
    <ul
      aria-label="Depoimentos"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be reachable by keyboard
      tabIndex={0}
      className="revista-snap revista-stories -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 py-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0"
    >
      {TESTIMONIALS.map((persona, index) => (
        <li key={persona.name}>
          <Reveal delay={index * 0.08} className="h-full">
            <figure className="revista-card flex h-full flex-col gap-5 p-7">
              <span
                aria-hidden="true"
                className="font-serif text-6xl text-primary leading-none"
              >
                “
              </span>
              <blockquote className="-mt-4 text-pretty font-serif text-2xl text-fg leading-snug">
                <p>{persona.quote}</p>
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-semibold text-fg"
                >
                  {persona.initials}
                </span>
                <span className="text-(--muted) text-sm">
                  <strong className="block text-base text-fg">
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
