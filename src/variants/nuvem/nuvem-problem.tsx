import {
  ChatsCircleLight,
  EyeSlashLight,
  TableLight,
} from "@/components/icons/phosphor";
import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";

const PERSONAS = [
  {
    label: "Montagem",
    Icon: TableLight,
    quote: "Refaço a ficha do zero a cada aluno.",
    answer: "Monte uma vez e atribua para quantos quiser.",
  },
  {
    label: "Acompanhamento",
    Icon: EyeSlashLight,
    quote: "Aluno sumiu e eu só percebo no fim do mês.",
    answer: "Veja quem treinou, quem encerrou parcial e quem sumiu.",
  },
  {
    label: "Ferramenta",
    Icon: ChatsCircleLight,
    quote: "Tudo é caro, pesado e pede tutorial para o básico.",
    answer: "Sem curso, sem implantação.",
  },
];

export const NuvemProof = () => (
  <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
    <p className="text-balance font-serif text-2xl text-fg md:text-3xl">
      Treino montado em minutos, turmas inteiras de uma vez e treino parcial que
      também conta.
    </p>
    <p className="mt-3 text-(--muted) text-sm">Feito com personal parceiro.</p>
  </div>
);

export const NuvemProblem = () => (
  <SectionWrapper aria-labelledby="problema-titulo">
    <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
      <Reveal className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-(--muted) text-sm tracking-[0.04em]">Para quem é</p>
        <h2
          id="problema-titulo"
          className="mt-3 text-balance font-serif text-nuvem-h2 text-fg"
        >
          Seu treino é bom. <em>Sua rotina é que não escala.</em>
        </h2>
        <p className="mt-5 max-w-[52ch] text-pretty text-(--muted) text-lead">
          Ficha em PDF, cobrança no Pix, dúvida no WhatsApp às 22h. Cada aluno
          novo rouba uma fatia da sua semana.
        </p>
      </Reveal>
      <ul className="grid gap-10">
        {PERSONAS.map(({ label, quote, answer, Icon }, index) => (
          <li key={label}>
            <Reveal delay={index * 0.1} className="grid gap-3">
              <p className="flex items-center gap-2 text-primary text-sm tracking-[0.04em]">
                <Icon />
                {label}
              </p>
              <blockquote className="text-pretty font-serif text-2xl text-fg leading-snug md:text-3xl">
                “{quote}”
              </blockquote>
              <p className="text-(--muted) text-lg">
                <span aria-hidden="true">↳ </span>
                {answer}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </SectionWrapper>
);
