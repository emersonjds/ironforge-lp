import { SectionHeader } from "@/components/section-header";
import { SectionWrapper } from "@/components/section-wrapper";

export const COLUMNS = [
  "Planilha + WhatsApp",
  "Sistema comum",
  "IronForge",
] as const;

export const ROWS = [
  [
    "Monte a ficha uma vez e atribua para todos os alunos",
    "Não",
    "Varia",
    "Sim",
  ],
  ["Periodização em blocos (mesociclo)", "Não", "Varia", "Sim"],
  ["Biblioteca de vídeos de execução", "Não", "Varia", "Sim"],
  ["Treino parcial também conta como treino feito", "Não", "Varia", "Sim"],
  [
    "Dieta montada pelo personal (no app do aluno: Em breve)",
    "Não",
    "Varia",
    "Sim",
  ],
  ["Registro de série em um toque", "Não", "Varia", "Em breve"],
  ["Cobrança recorrente e radar de retenção", "Não", "Varia", "Em breve"],
  ["Preço público, sem taxa de adesão", "Não se aplica", "Varia", "Sim"],
] as const;

export const Comparison = () => (
  <SectionWrapper
    id="comparacao"
    theme="dark"
    aria-labelledby="comparacao-titulo"
  >
    <SectionHeader
      id="comparacao-titulo"
      title="O que só o IronForge junta num lugar"
    />
    <table className="compare w-full border-collapse text-left">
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
              className={`p-4 font-display uppercase ${column === "IronForge" ? "border-primary border-t-4 bg-primary text-on-primary" : "text-subtle"}`}
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROWS.map(([feature, ...values]) => (
          <tr key={feature} className="border-line border-b">
            <th scope="row" className="p-4 font-semibold">
              {feature}
            </th>
            {values.map((value, index) => (
              <td
                key={COLUMNS[index]}
                data-label={COLUMNS[index]}
                className={`p-4 ${index === 2 ? "bg-primary font-semibold text-on-primary" : "text-subtle"}`}
              >
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="mt-6 text-subtle text-sm">
      Em breve = em desenvolvimento, sem data garantida.
    </p>
  </SectionWrapper>
);
