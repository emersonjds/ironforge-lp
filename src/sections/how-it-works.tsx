import { CtaLink } from "@/components/cta-link";
import { DeviceFrame } from "@/components/device-frame";
import {
  DashboardMockup,
  PlanBuilderMockup,
  StudentsMockup,
} from "@/components/mockups/panel-mockups";
import { SectionHeader } from "@/components/section-header";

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

export const HowItWorks = () => (
  <section
    id="como-funciona"
    data-theme="forest"
    aria-labelledby="como-funciona-titulo"
    className="bg-surface text-fg"
  >
    <div className="mx-auto w-full max-w-7xl px-5 py-[clamp(4rem,3rem+6vw,9rem)] md:px-8">
      <SectionHeader
        id="como-funciona-titulo"
        title="Do zero ao aluno treinando em três passos"
        lead="Sem curso, sem implantação."
      />
      <ol className="mt-12 grid gap-16 lg:gap-24">
        {STEPS.map(({ title, text, Mockup }, index) => (
          <li
            key={title}
            className="step-rail grid items-center gap-6 lg:grid-cols-2 lg:gap-12"
          >
            <div>
              <p
                aria-hidden="true"
                className="font-display text-h2 text-primary"
              >
                0{index + 1}
              </p>
              <h3 className="mt-2 text-balance font-display text-h3 uppercase">
                {title}
              </h3>
              <p className="mt-3 max-w-[62ch] text-lead">{text}</p>
            </div>
            <DeviceFrame kind="laptop">
              <Mockup />
            </DeviceFrame>
          </li>
        ))}
      </ol>
      <div className="mt-16">
        <CtaLink href="#acesso-antecipado">Quero meu acesso antecipado</CtaLink>
      </div>
    </div>
  </section>
);
