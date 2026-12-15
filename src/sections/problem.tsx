import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";

const STRUCK = ["WhatsApp", "planilha", "PDF"];

const PAINS = [
  { lead: "Ficha refeita do zero", rest: " a cada aluno e a cada ciclo." },
  { lead: "Aluno sumiu", rest: " e você só percebe no fim do mês." },
  {
    lead: "Ferramenta cara e pesada",
    rest: " que exige tutorial para o básico.",
  },
];

export const Problem = () => (
  <SectionWrapper aria-labelledby="problema-titulo">
    <p
      aria-hidden="true"
      className="mb-12 flex flex-col gap-2 font-display text-[2.5rem] text-forest uppercase leading-none md:flex-row md:flex-wrap md:gap-x-12 md:text-[6rem]"
    >
      {STRUCK.map((word, index) => (
        <span
          key={word}
          className="strike w-fit"
          style={{ "--strike-index": index } as CSSProperties}
        >
          {word}
        </span>
      ))}
    </p>
    <Reveal>
      <SectionHeader
        id="problema-titulo"
        title="Seu treino é bom. Sua rotina é que não escala."
        lead="Ficha em PDF, cobrança no Pix, dúvida no WhatsApp às 22h. Cada aluno novo rouba uma fatia da sua semana."
      />
    </Reveal>
    <ul className="grid gap-4 md:grid-cols-3">
      {PAINS.map((pain) => (
        <li
          key={pain.lead}
          className="rounded-[14px] border border-brand-100 bg-white p-6 text-gray-700 leading-relaxed"
        >
          <strong className="text-forest">{pain.lead}</strong>
          {pain.rest}
        </li>
      ))}
    </ul>
  </SectionWrapper>
);
