import { DeviceFrame } from "@/components/device-frame";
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
  },
  {
    title: "Atribua a um aluno ou a uma turma inteira.",
    text: "Atribuição em massa. Cada aluno recebe a sua cópia, e o que ele recebe não muda por baixo dos panos.",
    Mockup: StudentsMockup,
  },
  {
    title: "Acompanhe a constância.",
    text: "Veja quem treinou, quem encerrou parcial e quem sumiu.",
    Mockup: DashboardMockup,
  },
];

export const EstudioHowItWorks = () => (
  <SectionWrapper id="como-funciona" aria-labelledby="como-funciona-titulo">
    <Reveal>
      <div className="mb-10 max-w-4xl md:mb-14">
        <h2
          id="como-funciona-titulo"
          className="text-balance font-serif text-estudio-h2 text-forest"
        >
          Do zero ao aluno treinando <em>em três passos</em>
        </h2>
        <p className="mt-5 max-w-[62ch] text-pretty text-(--muted) text-lead">
          Sem curso, sem implantação.
        </p>
      </div>
    </Reveal>
    <ol className="grid gap-5 lg:grid-cols-3">
      {STEPS.map(({ title, text, Mockup }, index) => (
        <li key={title}>
          <Reveal
            delay={index * 0.1}
            className="estudio-card flex h-full flex-col p-6"
          >
            <p
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-full bg-brand-100 font-semibold text-forest"
            >
              {index + 1}
            </p>
            <h3 className="mt-5 text-balance font-serif text-2xl text-ink">
              {title}
            </h3>
            <p className="mt-2 mb-6 text-(--muted)">{text}</p>
            <div className="mt-auto rounded-2xl bg-brand-100 p-3">
              <DeviceFrame kind="laptop">
                <Mockup />
              </DeviceFrame>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
    <div className="mt-12">
      <a href="#acesso-antecipado" className="estudio-cta min-h-14 px-7">
        Quero meu acesso antecipado
        <span aria-hidden="true" className="cta-arrow">
          →
        </span>
      </a>
    </div>
  </SectionWrapper>
);
