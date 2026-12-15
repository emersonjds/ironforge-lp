import { CtaLink } from "@/components/cta-link";
import { DeviceFrame } from "@/components/device-frame";
import { ScreenImage } from "@/components/screen-image";
import { SectionHeader } from "@/components/section-header";

const STEPS = [
  {
    title: "Monte a ficha uma vez.",
    text: "Biblioteca de vídeos de execução, séries, repetições e carga por período (periodização).",
    screen: "panel-plans",
    alt: "Lista de treinos montados no painel do personal",
  },
  {
    title: "Atribua a um aluno ou a uma turma inteira.",
    text: "Atribuição em massa. Cada aluno recebe a sua cópia, e o que ele recebe não muda por baixo dos panos.",
    screen: "panel-students",
    alt: "Lista de alunos do personal com objetivo e nível",
  },
  {
    title: "Acompanhe a constância.",
    text: "Veja quem treinou, quem encerrou parcial e quem sumiu.",
    screen: "panel-dashboard",
    alt: "Painel com o resumo da semana dos alunos",
  },
];

export const HowItWorks = () => (
  <section
    id="como-funciona"
    data-theme="forest"
    aria-labelledby="como-funciona-titulo"
    className="scene bg-forest text-white"
  >
    <div className="scene-stage mx-auto w-full max-w-7xl px-5 py-[clamp(4rem,3rem+6vw,9rem)] md:px-8">
      <SectionHeader
        id="como-funciona-titulo"
        title="Do zero ao aluno treinando em três passos"
        lead="Sem curso, sem implantação."
      />
      <div className="relative md:pl-8">
        <div
          aria-hidden="true"
          className="scene-rail absolute top-0 bottom-0 left-0 hidden w-0.5 bg-lime"
        />
        <ol className="scene-steps grid gap-14">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="grid items-center gap-6 md:grid-cols-2 md:gap-12"
            >
              <div>
                <p
                  aria-hidden="true"
                  className="font-display text-h2 text-lime"
                >
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-h3 uppercase">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[62ch] text-lead">{step.text}</p>
              </div>
              <DeviceFrame kind="laptop">
                <ScreenImage
                  name={step.screen}
                  alt={step.alt}
                  width={720}
                  height={450}
                />
              </DeviceFrame>
            </li>
          ))}
        </ol>
      </div>
    </div>
    <div className="mx-auto w-full max-w-7xl px-5 pb-[clamp(4rem,3rem+6vw,9rem)] md:px-8">
      <CtaLink href="#acesso-antecipado">Quero meu acesso antecipado</CtaLink>
    </div>
  </section>
);
