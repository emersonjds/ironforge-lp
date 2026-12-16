import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";

const FACTS = [
  "Treino montado em minutos",
  "Turmas inteiras de uma vez",
  "Treino parcial também conta",
  "Progresso de verdade",
];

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

export const EstudioProof = () => (
  <div className="mx-auto max-w-7xl px-5 md:px-8">
    <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 border-fg/15 border-y py-6 text-center font-serif text-fg text-xl">
      {FACTS.map((fact, index) => (
        <li key={fact}>
          {index > 0 ? (
            <span aria-hidden="true" className="mr-3 text-primary">
              ·
            </span>
          ) : null}
          {fact}
        </li>
      ))}
    </ul>
  </div>
);

export const EstudioProblem = () => (
  <SectionWrapper aria-labelledby="problema-titulo">
    <Reveal>
      <div className="mb-10 max-w-4xl md:mb-14">
        <p className="font-medium text-primary text-sm tracking-[0.04em]">
          Para quem é
        </p>
        <h2
          id="problema-titulo"
          className="mt-3 text-balance font-serif text-estudio-h2 text-fg"
        >
          Seu treino é bom. <em>Sua rotina é que não escala.</em>
        </h2>
        <p className="mt-5 max-w-[62ch] text-pretty text-(--muted) text-lead">
          Ficha em PDF, cobrança no Pix, dúvida no WhatsApp às 22h. Cada aluno
          novo rouba uma fatia da sua semana.
        </p>
      </div>
    </Reveal>
    <ul className="border-fg/15 border-t">
      {PERSONAS.map((persona, index) => (
        <li key={persona.label} className="border-fg/15 border-b">
          <Reveal
            delay={index * 0.1}
            className="grid gap-4 py-10 md:grid-cols-[7fr_5fr] md:gap-16 md:py-14"
          >
            <blockquote className="text-pretty font-serif text-3xl text-fg leading-tight md:text-4xl">
              “{persona.quote}”
            </blockquote>
            <div className="md:pt-2">
              <p className="font-medium text-primary text-sm tracking-[0.04em]">
                {persona.label}
              </p>
              <p className="mt-3 text-(--muted) text-lg">
                <span aria-hidden="true">↳ </span>
                {persona.answer}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  </SectionWrapper>
);
