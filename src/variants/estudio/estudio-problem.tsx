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
  <div className="border-forest/10 border-y bg-white">
    <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-10 gap-y-3 px-5 py-6 text-forest text-sm md:px-8">
      {FACTS.map((fact) => (
        <li key={fact} className="estudio-dot flex items-center gap-2.5">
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
        <p className="font-semibold text-forest text-sm uppercase tracking-[0.12em]">
          Para quem é
        </p>
        <h2
          id="problema-titulo"
          className="mt-3 text-balance font-serif text-estudio-h2 text-forest"
        >
          Seu treino é bom. <em>Sua rotina é que não escala.</em>
        </h2>
        <p className="mt-5 max-w-[62ch] text-pretty text-(--muted) text-lead">
          Ficha em PDF, cobrança no Pix, dúvida no WhatsApp às 22h. Cada aluno
          novo rouba uma fatia da sua semana.
        </p>
      </div>
    </Reveal>
    <ul className="grid gap-5 md:grid-cols-3">
      {PERSONAS.map((persona, index) => (
        <li key={persona.label}>
          <Reveal delay={index * 0.1} className="estudio-card h-full p-7">
            <p className="font-semibold text-forest text-xs uppercase tracking-[0.14em]">
              {persona.label}
            </p>
            <blockquote className="mt-4 text-pretty font-serif text-2xl text-ink leading-snug">
              “{persona.quote}”
            </blockquote>
            <hr className="my-5 border-forest/10" />
            <p className="text-(--muted)">
              <span aria-hidden="true">↳ </span>
              {persona.answer}
            </p>
          </Reveal>
        </li>
      ))}
    </ul>
  </SectionWrapper>
);
