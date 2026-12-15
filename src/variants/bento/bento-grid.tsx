import type { CSSProperties, ReactNode } from "react";
import { SectionWrapper } from "@/components/section-wrapper";
import { CARDS } from "@/sections/differentiators";
import { BentoHeading } from "./bento-heading";

const PAINS = [
  { lead: "Ficha refeita do zero", rest: " a cada aluno e a cada ciclo." },
  { lead: "Aluno sumiu", rest: " e você só percebe no fim do mês." },
  {
    lead: "Ferramenta cara e pesada",
    rest: " que exige tutorial para o básico.",
  },
];

const [constancy, bulk, diet, wallet, radar, assessment] = CARDS;

type Tile = {
  eyebrow: string;
  card: (typeof CARDS)[number];
  size?: "wide" | "large";
  extra?: ReactNode;
};

const TILES: Tile[] = [
  {
    eyebrow: "Constância",
    card: constancy,
    size: "large",
    extra: <p className="bento-stat bento-gradient">Treino parcial conta</p>,
  },
  { eyebrow: "Turma", card: bulk, size: "wide" },
  { eyebrow: "Nutrição", card: diet },
  { eyebrow: "Financeiro", card: wallet },
  { eyebrow: "Retenção", card: radar },
  { eyebrow: "Avaliação", card: assessment },
];

const SIZE_CLASS = {
  wide: "bento-tile-wide sm:col-span-2",
  large: "bento-tile-wide sm:col-span-2 lg:row-span-2",
} as const;

export const BentoGrid = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    id="diferenciais"
    aria-labelledby="problema-titulo"
  >
    <BentoHeading
      id="problema-titulo"
      eyebrow="Diferenciais"
      lead="Leve de usar. Completo onde importa."
    >
      Seu treino é bom. Sua rotina é que não escala.
    </BentoHeading>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <li
        className="reveal bento-tile bento-tile-wide sm:col-span-2"
        style={{ "--reveal-delay": 0 } as CSSProperties}
      >
        <p className="bento-eyebrow">WhatsApp, planilha e PDF</p>
        <h3 className="bento-display mt-3 text-2xl">Onde a rotina trava.</h3>
        {PAINS.map((pain) => (
          <p key={pain.lead} className="mt-2 text-(--muted)">
            <strong className="font-semibold text-white">{pain.lead}</strong>
            {pain.rest}
          </p>
        ))}
      </li>
      {TILES.map(({ eyebrow, card, size, extra }, index) => (
        <li
          key={card.title}
          className={`reveal bento-tile ${size ? SIZE_CLASS[size] : ""}`}
          style={{ "--reveal-delay": (index + 1) * 0.05 } as CSSProperties}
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
