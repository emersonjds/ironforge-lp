import { PricingTiers } from "@/components/showcase/pricing-tiers";
import { PrimaryCta } from "./vitrine-hero";

const ROWS = [
  { students: "15", essencial: "R$ 2,66", pro: "R$ 3,33", time: "30 min" },
  { students: "40", essencial: "R$ 1,00", pro: "R$ 1,25", time: "1h20" },
  { students: "100", essencial: "R$ 0,40", pro: "R$ 0,50", time: "3h20" },
  { students: "200", essencial: "R$ 0,20", pro: "R$ 0,25", time: "6h40" },
];

export const VitrineCalculator = () => (
  <section
    id="precos"
    aria-labelledby="calculadora-titulo"
    className="vitrine-band vitrine-section calc"
  >
    <div className="vitrine-container grid gap-8 lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-5">
        <h2 id="calculadora-titulo" className="vitrine-h2 max-w-[22ch]">
          Quanto custa por aluno{" "}
          <span className="vitrine-underline">na sua carteira?</span>
        </h2>
        <fieldset className="mt-6">
          <legend className="font-semibold text-base">
            Quantos alunos você atende?
          </legend>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {ROWS.map((row) => (
              <label key={row.students} className="inline-flex">
                <input
                  type="radio"
                  name="calc-alunos"
                  id={`n${row.students}`}
                  value={row.students}
                  defaultChecked={row.students === "40"}
                  className="peer sr-only"
                />
                <span className="vitrine-choice">{row.students}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="calc-result lg:col-span-7">
        <div aria-live="polite" className="calc-results">
          {ROWS.map((row) => (
            <div key={row.students} data-n={row.students} className="calc-row">
              <div className="calc-figures">
                <p className="calc-figure">
                  <strong>{row.essencial}</strong>
                  <span>por aluno no Essencial</span>
                </p>
                <p className="calc-figure">
                  <strong>{row.time}</strong>
                  <span>por semana sem mandar ficha*</span>
                </p>
              </div>
              <p className="font-semibold text-sm">
                Pro: {row.pro} por aluno · {row.students} mensagens de ficha
                evitadas por semana*
              </p>
              <p className="text-lg">
                Com {row.students} alunos, o IronForge sai a partir de{" "}
                {row.essencial} por aluno no mês.
              </p>
            </div>
          ))}
        </div>
        <table className="calc-fallback mt-4 w-full text-left text-sm tabular-nums">
          <caption className="sr-only">Custo e tempo por carteira</caption>
          <thead>
            <tr>
              <th scope="col">Alunos</th>
              <th scope="col">Essencial</th>
              <th scope="col">Pro</th>
              <th scope="col">Tempo*</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.students}>
                <th scope="row">{row.students}</th>
                <td>{row.essencial}</td>
                <td>{row.pro}</td>
                <td>{row.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 max-w-[60ch] text-[13px]">
          Preço por aluno = mensalidade ÷ alunos. *Exemplo: 1 envio de ficha por
          aluno por semana, 2 min cada. Placeholder para aprovação.
        </p>
        <div className="vitrine-invert mt-6">
          <PrimaryCta slot="calculator" />
        </div>
      </div>
    </div>
  </section>
);

export const VitrinePlans = () => (
  <section aria-label="Planos" className="vitrine-section">
    <div className="vitrine-container">
      <PricingTiers />
    </div>
  </section>
);
