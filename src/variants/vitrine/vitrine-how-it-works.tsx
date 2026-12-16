import { DeviceFrame } from "@/components/device-frame";
import {
  ArrowRightDuotone,
  ChartLineDuotone,
  PencilRulerDuotone,
  UsersThreeDuotone,
} from "@/components/icons/phosphor";
import {
  DashboardMockup,
  PlanBuilderMockup,
  StudentsMockup,
} from "@/components/mockups/panel-mockups";
import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";

const STEPS = [
  {
    title: "Monte a ficha uma vez.",
    text: "Biblioteca de vídeos de execução, séries, repetições e carga por período (periodização).",
    Mockup: PlanBuilderMockup,
    Icon: PencilRulerDuotone,
  },
  {
    title: "Atribua a um aluno ou a uma turma inteira.",
    text: "Atribuição em massa. Cada aluno recebe a sua cópia, e o que ele recebe não muda por baixo dos panos.",
    Mockup: StudentsMockup,
    Icon: UsersThreeDuotone,
  },
  {
    title: "Acompanhe a constância.",
    text: "Veja quem treinou, quem encerrou parcial e quem sumiu.",
    Mockup: DashboardMockup,
    Icon: ChartLineDuotone,
  },
];

export const VitrineHowItWorks = () => (
  <SectionWrapper id="como-funciona" aria-labelledby="como-funciona-titulo">
    <Reveal>
      <div className="mb-10 max-w-4xl md:mb-14">
        <h2
          id="como-funciona-titulo"
          className="text-balance font-serif text-vitrine-h2 text-fg"
        >
          Do zero ao aluno treinando <em>em três passos</em>
        </h2>
        <p className="mt-5 max-w-[62ch] text-pretty text-(--muted) text-lead">
          Sem curso, sem implantação.
        </p>
      </div>
    </Reveal>
    <ol className="ml-2 grid gap-14 border-line border-l md:gap-24">
      {STEPS.map(({ title, text, Mockup, Icon }, index) => (
        <li key={title} className="relative pl-8 md:pl-14">
          <span
            aria-hidden="true"
            className="absolute top-3 -left-[7px] size-3 rounded-full bg-primary ring-4 ring-accent"
          />
          <Reveal
            delay={index * 0.1}
            className="grid items-start gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16"
          >
            <div>
              <p
                aria-hidden="true"
                className="flex items-center gap-3 text-primary text-sm tracking-[0.04em]"
              >
                <Icon />
                Passo {index + 1}
              </p>
              <h3 className="mt-4 text-balance font-serif text-3xl text-fg">
                {title}
              </h3>
              <p className="mt-3 text-(--muted) text-lg">{text}</p>
            </div>
            <div className="vitrine-panel p-4 md:p-6">
              <DeviceFrame kind="laptop">
                <Mockup />
              </DeviceFrame>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
    <div className="mt-12">
      <a href="#acesso-antecipado" className="vitrine-cta min-h-14 px-7">
        Quero meu acesso antecipado
        <ArrowRightDuotone />
      </a>
    </div>
  </SectionWrapper>
);
