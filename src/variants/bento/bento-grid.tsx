import type { CSSProperties, ReactNode } from "react";
import {
  ChatsCircleFill,
  EyeSlashFill,
  TableFill,
} from "@/components/icons/phosphor";
import { SectionWrapper } from "@/components/section-wrapper";
import { CARDS } from "@/sections/differentiators";
import { BentoHeading } from "./bento-heading";

const FACTS = [
  "Treino montado em minutos",
  "Turmas inteiras de uma vez",
  "Treino parcial também conta",
  "Progresso de verdade",
];

const PAINS = [
  {
    icon: <TableFill />,
    lead: "Ficha refeita do zero",
    rest: " a cada aluno e a cada ciclo.",
  },
  {
    icon: <EyeSlashFill />,
    lead: "Aluno sumiu",
    rest: " e você só percebe no fim do mês.",
  },
  {
    icon: <ChatsCircleFill />,
    lead: "Ferramenta cara e pesada",
    rest: " que exige tutorial para o básico.",
  },
];

const [constancy, bulk, diet, wallet, radar, assessment] = CARDS;

type Tile = {
  eyebrow: string;
  card: (typeof CARDS)[number];
  size?: keyof typeof SIZE_CLASS;
  extra?: ReactNode;
};

const SIZE_CLASS = {
  wide: "bento-tile-wide sm:col-span-2",
  highlight: "bento-tile-highlight sm:col-span-2 lg:row-span-2",
} as const;

const TILES: Tile[] = [
  {
    eyebrow: "Constância",
    card: constancy,
    size: "highlight",
    extra: <p className="bento-stat">Treino parcial conta</p>,
  },
  { eyebrow: "Turma", card: bulk, size: "wide" },
  { eyebrow: "Nutrição", card: diet },
  { eyebrow: "Financeiro", card: wallet },
  { eyebrow: "Retenção", card: radar, size: "wide" },
  { eyebrow: "Avaliação", card: assessment, size: "wide" },
];

export const BentoStats = () => (
  <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
    <ul
      aria-label="Em números"
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      {FACTS.map((fact) => (
        <li key={fact} className="bento-tile bento-display p-5 text-lg">
          {fact}
        </li>
      ))}
    </ul>
  </div>
);

export const BentoProblem = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    aria-labelledby="problema-titulo"
  >
    <BentoHeading
      id="problema-titulo"
      eyebrow="WhatsApp, planilha e PDF"
      lead="Onde a rotina trava."
    >
      Seu treino é bom. Sua rotina é que não escala.
    </BentoHeading>
    <ul className="grid gap-4 md:grid-cols-3">
      {PAINS.map((pain, index) => (
        <li
          key={pain.lead}
          className="reveal bento-tile"
          style={{ "--reveal-delay": index * 0.05 } as CSSProperties}
        >
          <span aria-hidden="true" className="bento-icon">
            {pain.icon}
          </span>
          <h3 className="bento-display mt-5 text-xl">{pain.lead}</h3>
          <p className="mt-2 text-(--muted)">{pain.rest.trim()}</p>
        </li>
      ))}
    </ul>
  </SectionWrapper>
);

export const BentoGrid = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    id="diferenciais"
    aria-labelledby="diferenciais-titulo"
  >
    <BentoHeading
      id="diferenciais-titulo"
      eyebrow="Diferenciais"
      lead="Página curta, poucos toques, nada escondido atrás de plano caro."
    >
      Leve de usar. Completo onde importa.
    </BentoHeading>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {TILES.map(({ eyebrow, card, size, extra }, index) => (
        <li
          key={card.title}
          className={`reveal bento-tile ${size ? SIZE_CLASS[size] : ""}`}
          style={{ "--reveal-delay": index * 0.05 } as CSSProperties}
        >
          <p className="flex flex-wrap items-center gap-2">
            <span className="bento-eyebrow">{eyebrow}</span>
            {card.status === "soon" ? (
              <span className="bento-badge">Em breve</span>
            ) : null}
          </p>
          {extra}
          <h3 className="bento-display mt-3 text-xl">{card.title}</h3>
          <p className="mt-2 text-(--muted)">{card.text}</p>
        </li>
      ))}
    </ul>
  </SectionWrapper>
);
