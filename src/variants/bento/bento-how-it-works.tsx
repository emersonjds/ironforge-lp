import { DeviceFrame } from "@/components/device-frame";
import {
  DashboardMockup,
  PlanBuilderMockup,
  StudentsMockup,
} from "@/components/mockups/panel-mockups";
import { Reveal } from "@/components/motion/reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import { BentoHeading } from "./bento-heading";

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

export const BentoHowItWorks = () => (
  <SectionWrapper
    theme="dark"
    className="bento-section"
    id="como-funciona"
    aria-labelledby="como-funciona-titulo"
  >
    <BentoHeading
      id="como-funciona-titulo"
      eyebrow="Como funciona"
      lead="Sem curso, sem implantação."
    >
      Do zero ao aluno treinando em três passos
    </BentoHeading>
    <ol className="bento-rail grid gap-10 lg:grid-cols-3 lg:gap-8">
      {STEPS.map(({ title, text, Mockup }, index) => (
        <li key={title} className="relative">
          <Reveal delay={index * 0.1} className="flex h-full flex-col">
            <p aria-hidden="true" className="bento-step">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="bento-display mt-5 text-balance text-xl">{title}</h3>
            <p className="mt-2 mb-6 text-(--muted)">{text}</p>
            <div className="bento-glass mt-auto p-2">
              <DeviceFrame kind="laptop">
                <Mockup />
              </DeviceFrame>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
    <div className="mt-12">
      <a href="#acesso-antecipado" className="bento-cta min-h-14 px-7">
        Quero meu acesso antecipado
        <span aria-hidden="true" className="cta-arrow">
          →
        </span>
      </a>
    </div>
  </SectionWrapper>
);
