import type { ReactNode } from "react";
import { IphoneFrame } from "@/components/iphone-frame";
import { AppHomeMockup } from "@/components/mockups/app-mockups";
import { Heatmap } from "@/components/mockups/mockup";
import {
  AssignMockup,
  StudentsMockup,
} from "@/components/mockups/panel-mockups";
import { PillLink } from "@/components/pill";
import { AvatarStack } from "@/components/showcase/avatar-stack";
import { Sticker } from "@/components/showcase/sticker";
import { COACH_CTA, COACH_CTA_SUBLABEL, COACH_HREF } from "@/content/cta";

export const Sublabel = () => (
  <p className="mt-2 flex items-center gap-1.5 font-medium text-(--muted) text-sm">
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
      <path
        d="M3 8.5 6.5 12 13 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {COACH_CTA_SUBLABEL}
  </p>
);

export const PrimaryCta = ({ slot }: { slot: string }) => (
  <div data-cta={slot}>
    <PillLink href={COACH_HREF}>{COACH_CTA}</PillLink>
    <Sublabel />
  </div>
);

const HERO_SUB =
  "Painel para montar, atribuir e acompanhar treinos de muitos alunos. App para o aluno treinar com vídeo de execução.";

export const BentoHero = () => (
  <section aria-labelledby="hero-titulo" className="bento-hero overflow-x-clip">
    <div className="bento-container bento-hero-grid">
      <div className="bento-hero-text">
        <p className="font-semibold text-primary text-sm">
          Sistema de treino para personal trainer
        </p>
        <h1 id="hero-titulo" className="bento-h1 mt-2 max-w-[16ch] text-fg">
          Menos tempo com planilha.{" "}
          <span className="text-primary">Mais tempo com aluno.</span>
        </h1>
        <p className="mt-4 hidden max-w-[60ch] text-(--muted) text-lg lg:block">
          {HERO_SUB}
        </p>
        <div className="mt-4 flex flex-col gap-2 md:flex-row md:flex-wrap md:items-start">
          <PrimaryCta slot="hero" />
          <PillLink href="#diagnostico" variant="secondary">
            Ver como funciona
          </PillLink>
        </div>
      </div>
      <div className="bento-hero-more">
        <p className="mb-5 max-w-[60ch] text-(--muted) text-base lg:hidden">
          {HERO_SUB}
        </p>
        <AvatarStack label="Piloto com 200+ alunos" />
      </div>
      <div className="bento-hero-tile">
        <Sticker rotate={-5} className="absolute top-4 left-4 z-10">
          Grátis até 2 alunos
        </Sticker>
        <Sticker soon rotate={4} className="absolute top-16 right-3 z-10">
          Registro em um toque · em breve
        </Sticker>
        <div className="hero-crop">
          <div className="hero-phone">
            <IphoneFrame>
              <AppHomeMockup />
            </IphoneFrame>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PAINS = [
  "Copio a mesma ficha para vários alunos",
  "Aluno pergunta no WhatsApp qual é o treino",
  "Mando vídeo de exercício por link solto",
  "Aluno some quando falta um treino",
  "Monto dieta em outro arquivo",
];

export const BentoQuiz = () => (
  <section
    id="diagnostico"
    aria-labelledby="diagnostico-titulo"
    className="bento-section"
  >
    <div className="bento-container bento-quiz">
      <h2 id="diagnostico-titulo" className="bento-h2 max-w-[22ch] text-fg">
        Quantas dessas <span className="text-primary">você vive hoje?</span>
      </h2>
      <div className="bento-quiz-body">
        <fieldset>
          <legend className="font-semibold text-(--muted) text-sm">
            Marque o que acontece na sua semana
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PAINS.map((pain, index) => (
              <label key={pain} className="bento-choice rounded-full">
                <input type="checkbox" id={`q${index + 1}`} />
                {pain}
              </label>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite" className="bento-result">
          <p className="bento-result-count">
            Você marcou <span data-counter /> de 5. Cada uma tem resposta aqui
            embaixo.
          </p>
          <p className="bento-result-zero">
            Marque pelo menos uma e veja o que muda.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Tile = ({
  id,
  label,
  title,
  line,
  answers = false,
  children,
}: {
  id: string;
  label: string;
  title: string;
  line: string;
  answers?: boolean;
  children: ReactNode;
}) => (
  <article data-tile={id} className="bento-tile">
    <div className="flex flex-wrap items-center gap-2">
      <p className="bento-label">{label}</p>
      {answers && <span className="resolve">Resolve isso</span>}
    </div>
    <h3 className="mt-2 font-bold text-[clamp(19px,1rem+0.4vw,23px)] text-fg leading-tight">
      {title}
    </h3>
    <p className="mt-1 text-(--muted)">{line}</p>
    <div className="bento-tile-ui">{children}</div>
  </article>
);

const MEALS = [
  ["Café da manhã", "420 kcal"],
  ["Almoço", "680 kcal"],
  ["Jantar", "540 kcal"],
];

const BLOCKS = ["Base", "Força", "Potência", "Deload"];

export const BentoGrid = () => (
  <section
    id="como-funciona"
    aria-label="Como funciona"
    className="bento-section pt-0"
  >
    <div className="bento-container">
      <div className="bento-grid">
        <Tile
          id="t1"
          answers
          label="Atribuição em lote"
          title="Uma ficha, a turma inteira"
          line="Atribua de uma vez para um aluno ou para a turma (Pro). Cada um recebe a própria cópia."
        >
          <div className="bento-panel-crop">
            <AssignMockup />
          </div>
        </Tile>
        <Tile
          id="t2"
          answers
          label="App do aluno"
          title="O treino do dia em 5 segundos"
          line="O aluno abre o app e já vê o que treinar."
        >
          <div className="bento-tile-phone">
            <IphoneFrame>
              <AppHomeMockup />
            </IphoneFrame>
          </div>
        </Tile>
        <Tile
          id="t3"
          answers
          label="Vídeos"
          title="Vídeo em cada exercício"
          line="Biblioteca de vídeos de execução no builder."
        >
          <div className="bento-video">
            {/* biome-ignore lint/performance/noImgElement: static export, committed webp */}
            <img
              src="/photos/bento/coach-video-480.webp"
              srcSet="/photos/bento/coach-video-480.webp 480w, /photos/bento/coach-video-960.webp 960w"
              sizes="(min-width: 1024px) 280px, 100vw"
              alt="Personal trainer demonstrando a execução de um exercício"
              width={480}
              height={270}
              loading="lazy"
              decoding="async"
            />
            <span className="bento-play">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          </div>
        </Tile>
        <Tile
          id="t4"
          answers
          label="Constância"
          title="Treino pela metade conta"
          line="Entra no histórico e no mapa de frequência."
        >
          <div className="bento-heatmap">
            <Heatmap levels="3213021320312231230113203130" />
          </div>
        </Tile>
        <Tile
          id="t5"
          answers
          label="Dieta"
          title="Dieta no mesmo painel"
          line="Você monta e atribui. No app do aluno, em breve."
        >
          <ul className="grid gap-2 text-sm">
            {MEALS.map(([meal, energy]) => (
              <li key={meal} className="bento-row">
                <span className="font-semibold text-fg">{meal}</span>
                <span className="text-(--muted) tabular-nums">{energy}</span>
              </li>
            ))}
          </ul>
        </Tile>
        <Tile
          id="t6"
          label="Periodização"
          title="Mesociclos por blocos"
          line="Monte o período e defina séries, repetições e carga."
        >
          <ol className="bento-blocks">
            {BLOCKS.map((block) => (
              <li key={block}>{block}</li>
            ))}
          </ol>
        </Tile>
        <Tile
          id="t7"
          label="Gestão"
          title="Todos os alunos numa lista"
          line="Busque, filtre e veja quem treinou."
        >
          <AvatarStack
            avatars={[6, 7, 8, 9].map(
              (index) => `/photos/avatars/avatar-${index}.webp`,
            )}
            label="Treinaram hoje"
          />
          <div className="bento-panel-crop mt-3 hidden lg:block">
            <StudentsMockup />
          </div>
        </Tile>
      </div>
      <div className="mt-8">
        <PrimaryCta slot="grid" />
      </div>
    </div>
  </section>
);
