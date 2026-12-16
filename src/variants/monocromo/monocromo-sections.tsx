import { DeviceFrame } from "@/components/device-frame";
import {
  ChartLine,
  EyeOff,
  MessagesSquare,
  PencilRuler,
  Sheet,
  Users,
} from "@/components/icons/lucide";
import {
  DashboardMockup,
  PlanBuilderMockup,
  StudentsMockup,
} from "@/components/mockups/panel-mockups";
import { SectionWrapper } from "@/components/section-wrapper";
import { OFFER_CHECKLIST } from "@/sections/final-cta";
import { LeadForm } from "@/sections/lead-form";
import { MonocromoCtas } from "./monocromo-hero";

const PROBLEMS = [
  {
    Icon: Sheet,
    quote: "Refaço a ficha do zero a cada aluno.",
    answer: "Monte uma vez e atribua para quantos quiser.",
  },
  {
    Icon: MessagesSquare,
    quote: "Dúvida no WhatsApp às 22h, cobrança no Pix, ficha em PDF.",
    answer: "Tudo do aluno em um só lugar.",
  },
  {
    Icon: EyeOff,
    quote: "Aluno sumiu e eu só percebo no fim do mês.",
    answer: "Veja quem treinou, quem encerrou parcial e quem sumiu.",
  },
];

const STEPS = [
  {
    Icon: PencilRuler,
    title: "Monte a ficha uma vez.",
    text: "Biblioteca de vídeos de execução, séries, repetições e carga por período (periodização).",
    Mockup: PlanBuilderMockup,
  },
  {
    Icon: Users,
    title: "Atribua a um aluno ou a uma turma inteira.",
    text: "Atribuição em massa. Cada aluno recebe a sua cópia, e o que ele recebe não muda por baixo dos panos.",
    Mockup: StudentsMockup,
  },
  {
    Icon: ChartLine,
    title: "Acompanhe a constância.",
    text: "Veja quem treinou, quem encerrou parcial e quem sumiu.",
    Mockup: DashboardMockup,
  },
];

export const MonocromoProblem = () => (
  <SectionWrapper theme="dark" aria-labelledby="problema-titulo">
    <p className="mono-eyebrow">Para quem é</p>
    <h2 id="problema-titulo" className="mono-h2 mt-4">
      Seu treino é bom. Sua rotina é que não escala.
    </h2>
    <ul className="mt-12 border-current border-t-2">
      {PROBLEMS.map(({ Icon, quote, answer }) => (
        <li
          key={quote}
          className="grid grid-cols-[40px_1fr] gap-5 border-(--muted) border-b py-8"
        >
          <span className="mono-icon">
            <Icon />
          </span>
          <div>
            <p className="mono-display text-balance text-2xl md:text-3xl">
              “{quote}”
            </p>
            <p className="mt-2 text-(--muted) text-lg">{answer}</p>
          </div>
        </li>
      ))}
    </ul>
  </SectionWrapper>
);

export const MonocromoHowItWorks = () => (
  <SectionWrapper id="como-funciona" aria-labelledby="como-funciona-titulo">
    <h2 id="como-funciona-titulo" className="mono-h2">
      Do zero ao aluno treinando em três passos
    </h2>
    <p className="mt-5 text-(--muted) text-lead">Sem curso, sem implantação.</p>
    <ol className="mt-12 grid gap-10 lg:grid-cols-3">
      {STEPS.map(({ Icon, title, text, Mockup }, index) => (
        <li key={title} className="mono-step">
          <div className="flex items-center justify-between">
            <p aria-hidden="true" className="mono-display text-6xl">
              0{index + 1}
            </p>
            <Icon />
          </div>
          <h3 className="mono-display mt-4 text-balance text-2xl">{title}</h3>
          <p className="mt-3 text-(--muted)">{text}</p>
          <div className="mt-6">
            <DeviceFrame kind="laptop">
              <Mockup />
            </DeviceFrame>
          </div>
        </li>
      ))}
    </ol>
  </SectionWrapper>
);

export const MonocromoLeadForm = () => (
  <SectionWrapper
    theme="dark"
    id="acesso-antecipado"
    aria-labelledby="acesso-titulo"
  >
    <h2 id="acesso-titulo" className="mono-h2">
      Seu próximo aluno já pode entrar sem mais uma planilha.
    </h2>
    <div className="mt-10 grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
      <div>
        <h3 className="mono-display text-2xl">Preço fundador</h3>
        <p className="mt-3 text-(--muted)">
          Trave seu preço enquanto mantiver a assinatura (primeiros 100
          personais).
        </p>
        <ul aria-label="O que você leva" className="mt-5 grid gap-3">
          {OFFER_CHECKLIST.map((line) => (
            <li key={line} className="border-current border-l-2 pl-3">
              {line}
            </li>
          ))}
        </ul>
      </div>
      <div data-slot="lead-form">
        <LeadForm />
      </div>
    </div>
  </SectionWrapper>
);

export const MonocromoStickyCta = () => (
  <div className="sticky-cta mono-sticky sticky bottom-0 z-40 grid px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
    <MonocromoCtas compact />
  </div>
);
