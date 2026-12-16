import { DeviceFrame } from "@/components/device-frame";
import {
  ArrowRightIconoir,
  EditPencilIconoir,
  GraphUpIconoir,
  GroupIconoir,
} from "@/components/icons/iconoir";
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
    Icon: EditPencilIconoir,
  },
  {
    title: "Atribua a um aluno ou a uma turma inteira.",
    text: "Atribuição em massa. Cada aluno recebe a sua cópia, e o que ele recebe não muda por baixo dos panos.",
    Mockup: StudentsMockup,
    Icon: GroupIconoir,
  },
  {
    title: "Acompanhe a constância.",
    text: "Veja quem treinou, quem encerrou parcial e quem sumiu.",
    Mockup: DashboardMockup,
    Icon: GraphUpIconoir,
  },
];

export const RevistaHowItWorks = () => (
  <SectionWrapper id="como-funciona" aria-labelledby="como-funciona-titulo">
    <Reveal>
      <div className="mb-10 max-w-4xl md:mb-14">
        <h2
          id="como-funciona-titulo"
          className="text-balance font-serif text-revista-h2 text-fg"
        >
          Do zero ao aluno treinando <em>em três passos</em>
        </h2>
        <p className="mt-5 max-w-[62ch] text-pretty text-(--muted) text-lead">
          Sem curso, sem implantação.
        </p>
      </div>
    </Reveal>
    <div className="revista-pin">
      <div className="revista-sticky">
        <ol className="revista-track">
          {STEPS.map(({ title, text, Mockup, Icon }, index) => (
            <li
              key={title}
              className="revista-step grid content-start gap-6 py-6 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16"
            >
              <div>
                <p className="revista-mono flex items-center gap-3 text-primary text-sm">
                  <Icon />
                  Passo 0{index + 1} / 03
                </p>
                <h3 className="mt-4 text-balance font-serif text-3xl text-fg md:text-5xl">
                  {title}
                </h3>
                <p className="mt-3 max-w-[48ch] text-(--muted) text-base">
                  {text}
                </p>
              </div>
              <DeviceFrame kind="laptop">
                <Mockup />
              </DeviceFrame>
            </li>
          ))}
        </ol>
      </div>
    </div>
    <div className="mt-12">
      <a href="#acesso-antecipado" className="revista-cta min-h-14 px-7">
        Quero meu acesso antecipado
        <ArrowRightIconoir />
      </a>
    </div>
  </SectionWrapper>
);
