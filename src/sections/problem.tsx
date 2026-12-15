import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";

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
    <SectionHeader
      id="problema-titulo"
      title="Seu treino é bom. Sua rotina é que não escala."
      lead="Ficha em PDF, cobrança no Pix, dúvida no WhatsApp às 22h. Cada aluno novo rouba uma fatia da sua semana."
    />
    <ul className="grid gap-4 md:grid-cols-3">
      {PAINS.map((pain) => (
        <li
          key={pain.lead}
          className="rounded-xl border border-brand-100 bg-white p-6 text-gray-700 leading-relaxed"
        >
          <strong className="text-brand-500">{pain.lead}</strong>
          {pain.rest}
        </li>
      ))}
    </ul>
  </SectionWrapper>
);
