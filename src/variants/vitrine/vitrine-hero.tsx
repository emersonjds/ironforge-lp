import type { ReactNode } from "react";
import { IphoneFrame } from "@/components/iphone-frame";
import {
  AppHomeMockup,
  ProgressMockup,
  WorkoutMockup,
} from "@/components/mockups/app-mockups";
import {
  DashboardMockup,
  PlanBuilderMockup,
  StudentsMockup,
} from "@/components/mockups/panel-mockups";
import { PillLink } from "@/components/pill";
import { Sticker } from "@/components/showcase/sticker";
import { COACH_CTA, COACH_CTA_SUBLABEL, COACH_HREF } from "@/content/cta";

export const Sublabel = () => (
  <p className="vitrine-sublabel mt-2 flex items-center gap-1.5 font-medium text-(--muted) text-sm">
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
      <path
        d="M3 8.5 6.5 12 13 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {COACH_CTA_SUBLABEL}
  </p>
);

export const PrimaryCta = ({ slot }: { slot: string }) => (
  <div data-cta={slot}>
    <PillLink href={COACH_HREF}>{COACH_CTA}</PillLink>
    <Sublabel />
  </div>
);

export const BrowserFrame = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={`vitrine-browser ${className}`}>
    <div aria-hidden="true" className="vitrine-browser-bar">
      <span />
      <span />
      <span />
    </div>
    <div className="vitrine-browser-screen">{children}</div>
  </div>
);

export const VitrineHero = () => (
  <section
    aria-labelledby="hero-titulo"
    className="vitrine-hero overflow-x-clip"
  >
    <div className="vitrine-container grid gap-y-3 md:grid-cols-12 md:items-center md:gap-x-8 lg:gap-x-10">
      <div className="md:col-span-6 lg:col-span-5">
        <p className="font-semibold text-primary text-sm">
          Painel para você · app para o aluno
        </p>
        <h1
          id="hero-titulo"
          className="vitrine-h1 mt-2 max-w-[16ch] text-balance text-fg"
        >
          Você monta no painel.{" "}
          <span className="text-primary">Seu aluno treina no app.</span>
        </h1>
        <p className="mt-5 hidden max-w-[60ch] text-lg text-(--muted) lg:block">
          Periodize, atribua para muitos alunos de uma vez e acompanhe a
          frequência. Do outro lado, o aluno vê o treino do dia com vídeo. O
          aluno não paga nada.
        </p>
        <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-start">
          <PrimaryCta slot="hero" />
          <PillLink href="#como-funciona" variant="secondary">
            Ver como funciona
          </PillLink>
        </div>
      </div>
      <div className="vitrine-split relative md:col-span-6 lg:col-span-7">
        <BrowserFrame className="vitrine-split-panel">
          <DashboardMockup />
        </BrowserFrame>
        <Sticker rotate={-4} className="absolute top-2 left-3 z-10">
          Atribuído para 24 alunos
        </Sticker>
        <svg
          aria-hidden="true"
          className="vitrine-connector"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M30 70 C 45 96, 62 92, 74 62"
            pathLength="100"
            markerEnd="url(#vitrine-arrowhead)"
          />
          <defs>
            <marker
              id="vitrine-arrowhead"
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="8"
              markerHeight="8"
              orient="auto-start-reverse"
            >
              <path d="M0 0 10 5 0 10z" />
            </marker>
          </defs>
        </svg>
        <div className="vitrine-split-phone">
          <div className="hero-crop">
            <div className="hero-phone">
              <IphoneFrame>
                <AppHomeMockup />
              </IphoneFrame>
            </div>
          </div>
          <Sticker rotate={5} className="absolute -top-3 -left-6 z-10">
            Treino de hoje
          </Sticker>
        </div>
      </div>
      <div className="md:col-span-full lg:hidden">
        <p className="text-base text-(--muted)">
          Periodize, atribua para muitos alunos de uma vez e acompanhe a
          frequência. Do outro lado, o aluno vê o treino do dia com vídeo. O
          aluno não paga nada.
        </p>
      </div>
      <p className="hidden text-[13px] text-fg tabular-nums lg:col-span-5 lg:block">
        ★ 4,8 na App Store · ★ 4,7 no Google Play
      </p>
    </div>
  </section>
);

const PAIRS = [
  {
    trainer: "Você monta a ficha com periodização por blocos",
    student: "O aluno abre e vê o treino do dia",
    panel: <PlanBuilderMockup />,
    phone: <AppHomeMockup />,
  },
  {
    trainer: "Você atribui para a turma inteira (Pro)",
    student: "Cada exercício com vídeo de execução",
    panel: <StudentsMockup />,
    phone: <WorkoutMockup />,
    soon: true,
  },
  {
    trainer: "Você vê quem treinou e a frequência de cada um",
    student: "O aluno vê histórico e frequência",
    panel: <DashboardMockup />,
    phone: <ProgressMockup />,
  },
];

export const VitrineTwoSides = () => (
  <section
    id="como-funciona"
    aria-labelledby="dois-lados-titulo"
    className="vitrine-section"
  >
    <div className="vitrine-container">
      <h2 id="dois-lados-titulo" className="vitrine-h2 max-w-[22ch] text-fg">
        Um clique no painel,{" "}
        <span className="text-primary">uma tela no celular</span>
      </h2>
      <ol className="mt-6 grid gap-12 lg:mt-10 lg:gap-16">
        {PAIRS.map((pair) => (
          <li key={pair.trainer} className="vitrine-pair">
            <div className="vitrine-pair-trainer">
              <BrowserFrame className="vitrine-pair-panel">
                {pair.panel}
              </BrowserFrame>
              <p className="mt-4 font-bold text-fg text-xl">{pair.trainer}</p>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="vitrine-arrow size-6 text-primary"
            >
              <path
                d="M12 4v16m0 0-6-6m6 6 6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="vitrine-pair-student">
              <div className="vitrine-pair-phone">
                <IphoneFrame>{pair.phone}</IphoneFrame>
              </div>
              <p className="mt-4 font-bold text-fg text-xl">{pair.student}</p>
              {pair.soon && (
                <Sticker soon rotate={-3} className="mt-3">
                  Registro de série em um toque · em breve
                </Sticker>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
