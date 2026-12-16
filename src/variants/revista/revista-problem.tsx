import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";

const PERSONAS = [
  {
    label: "Montagem",
    quote: "Refaço a ficha do zero a cada aluno.",
    answer: "Monte uma vez e atribua para quantos quiser.",
  },
  {
    label: "Acompanhamento",
    quote: "Aluno sumiu e eu só percebo no fim do mês.",
    answer: "Veja quem treinou, quem encerrou parcial e quem sumiu.",
  },
  {
    label: "Ferramenta",
    quote: "Tudo é caro, pesado e pede tutorial para o básico.",
    answer: "Sem curso, sem implantação.",
  },
];

export const RevistaProof = () => (
  <div className="revista-rule mx-auto max-w-7xl px-5 py-6 md:px-8">
    <p className="text-balance font-serif text-2xl text-fg md:text-3xl">
      Treino montado em minutos, turmas inteiras de uma vez e treino parcial que
      também conta.
    </p>
    <p className="revista-mono mt-3 text-(--muted) text-xs uppercase">
      Nº 02 / Feito com personal parceiro
    </p>
  </div>
);

export const RevistaProblem = () => (
  <SectionWrapper aria-labelledby="problema-titulo">
    <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20 [&>*]:min-w-0">
      <Reveal className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-(--muted) text-sm tracking-[0.04em]">Para quem é</p>
        <h2
          id="problema-titulo"
          className="mt-3 text-balance font-serif text-revista-h2 text-fg"
        >
          Seu treino é bom. <em>Sua rotina é que não escala.</em>
        </h2>
        <p className="mt-5 max-w-[52ch] text-pretty text-(--muted) text-lead">
          Ficha em PDF, cobrança no Pix, dúvida no WhatsApp às 22h. Cada aluno
          novo rouba uma fatia da sua semana.
        </p>
      </Reveal>
      <ul className="grid">
        {PERSONAS.map(({ label, quote, answer }, index) => (
          <li
            key={label}
            className="revista-rule grid gap-3 py-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-5"
          >
            <span aria-hidden="true" className="revista-numeral font-serif">
              0{index + 1}
            </span>
            <div className="grid min-w-0 gap-2">
              <p className="revista-mono text-primary text-xs uppercase">
                {label}
              </p>
              <blockquote className="text-pretty font-serif text-fg text-xl leading-snug md:text-2xl">
                “{quote}”
              </blockquote>
              <p className="revista-mono text-(--muted) text-sm">
                <span aria-hidden="true">↳ </span>
                {answer}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </SectionWrapper>
);
