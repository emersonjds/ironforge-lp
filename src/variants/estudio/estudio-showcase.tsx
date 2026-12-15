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
import { CARDS } from "@/sections/differentiators";
import { EstudioHeading } from "./estudio-heading";

const SCREENS = [TodayMockup, WorkoutMockup, ProgressMockup];

export const SoonBadge = () => (
  <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-brand-100 px-3 py-1 font-semibold text-forest text-xs">
    Em breve
  </span>
);

export const EstudioApp = () => (
  <SectionWrapper id="app-do-aluno" aria-labelledby="app-titulo">
    <EstudioHeading
      id="app-titulo"
      lead="Treino de hoje em 5 segundos e vídeo de cada exercício."
    >
      Seu aluno abre o app <em>e sabe o que fazer</em>
    </EstudioHeading>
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
            <Reveal delay={index * 0.08} className="estudio-card p-3">
              <DeviceFrame kind="phone">
                <Screen />
              </DeviceFrame>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
    <p className="mt-8 max-w-[62ch] font-serif text-2xl text-ink">
      Terminou antes? Tudo bem. Treino encerrado pela metade conta. O que
      importa é a constância.
    </p>
    <p className="mt-4 max-w-[62ch] text-(--muted) text-sm">
      Em breve: registro de série com progressão de carga, timer na tela de
      bloqueio, Apple Saúde e Health Connect.
    </p>
  </SectionWrapper>
);

export const EstudioDifferentiators = () => (
  <SectionWrapper id="diferenciais" aria-labelledby="diferenciais-titulo">
    <EstudioHeading
      id="diferenciais-titulo"
      lead="Página curta, poucos toques, nada escondido atrás de plano caro."
    >
      Leve de usar. <em>Completo onde importa.</em>
    </EstudioHeading>
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {CARDS.map((card, index) => (
        <li key={card.title}>
          <Reveal delay={(index % 3) * 0.08} className="h-full">
            <article className="estudio-card flex h-full flex-col gap-4 p-7">
              <div className="flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full bg-brand-100"
                >
                  <span className="size-2.5 rounded-full bg-forest" />
                </span>
                {card.status === "soon" ? <SoonBadge /> : null}
              </div>
              <h3 className="text-balance font-serif text-2xl text-ink">
                {card.title}
              </h3>
              <p className="text-(--muted)">{card.text}</p>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
    <p className="mt-8 rounded-3xl bg-brand-100 px-6 py-5 text-ink text-sm">
      <strong className="text-forest">No forno:</strong> RPE e dor por série,
      troca de máquina ocupada, check-in semanal e rascunho de ficha com IA que
      você revisa.
    </p>
    <div className="mt-10">
      <a href="#acesso-antecipado" className="estudio-cta min-h-14 px-7">
        Quero meu acesso antecipado
      </a>
    </div>
  </SectionWrapper>
);

const ComparisonValue = ({ value }: { value: string }) =>
  value === "Sim" ? (
    <span className="inline-flex items-center gap-2 font-semibold text-forest">
      <span aria-hidden="true">✓</span>
      Sim
    </span>
  ) : (
    value
  );

export const EstudioComparison = () => (
  <SectionWrapper id="comparacao" aria-labelledby="comparacao-titulo">
    <EstudioHeading id="comparacao-titulo">
      O que só o IronForge <em>junta num lugar</em>
    </EstudioHeading>
    <div className="md:rounded-3xl md:bg-white md:p-4 md:shadow-[0_12px_32px_rgb(1_22_14/0.06)]">
      <table className="estudio-compare w-full border-collapse text-left">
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
                className={`p-4 font-semibold ${column === "IronForge" ? "rounded-t-2xl bg-brand-100 text-forest" : "text-(--muted)"}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([feature, ...values]) => (
            <tr key={feature} className="border-forest/10 border-t">
              <th scope="row" className="p-4 font-semibold text-ink">
                {feature}
              </th>
              {values.map((value, index) => (
                <td
                  key={COLUMNS[index]}
                  data-label={COLUMNS[index]}
                  className={`p-4 ${index === 2 ? "bg-brand-100/60" : "text-(--muted)"}`}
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

export const EstudioTestimonials = () => (
  <SectionWrapper id="depoimentos" aria-labelledby="depoimentos-titulo">
    <EstudioHeading
      id="depoimentos-titulo"
      lead="Feito junto com um personal parceiro, em uso real desde o início."
    >
      Quem treina e ensina <em>com o IronForge</em>
    </EstudioHeading>
    <ul className="grid gap-5 md:grid-cols-3">
      {TESTIMONIALS.map((persona, index) => (
        <li key={persona.name}>
          <Reveal delay={index * 0.08} className="h-full">
            <figure className="estudio-card flex h-full flex-col gap-5 p-7">
              <span
                aria-hidden="true"
                className="font-serif text-6xl text-brand-400 leading-none"
              >
                “
              </span>
              <blockquote className="-mt-4 text-pretty font-serif text-2xl text-ink leading-snug">
                <p>{persona.quote}</p>
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-100 font-semibold text-forest"
                >
                  {persona.initials}
                </span>
                <span className="text-(--muted) text-sm">
                  <strong className="block text-base text-ink">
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
