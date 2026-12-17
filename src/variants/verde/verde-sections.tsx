import type { ReactNode } from "react";
import { IphoneFrame } from "@/components/iphone-frame";
import {
  AppHomeMockup,
  ProgressMockup,
} from "@/components/mockups/app-mockups";
import {
  AssignMockup,
  DashboardMockup,
  PlanBuilderMockup,
} from "@/components/mockups/panel-mockups";
import { PillLink } from "@/components/pill";
import { AvatarStack } from "@/components/showcase/avatar-stack";
import { Phone } from "@/components/showcase/phone";
import { Sticker } from "@/components/showcase/sticker";
import { COACH_CTA, COACH_CTA_SUBLABEL, COACH_HREF } from "@/content/cta";

export const Sublabel = () => (
  <p className="mt-2 flex items-center gap-1.5 font-medium text-(--muted) text-sm">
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

export const Highlight = ({ children }: { children: ReactNode }) => (
  <span className="verde-highlight">{children}</span>
);

const BrowserCard = ({ children }: { children: ReactNode }) => (
  <div className="verde-browser">
    <div aria-hidden="true" className="verde-browser-bar">
      <span />
      <span />
      <span />
    </div>
    {children}
  </div>
);

const HERO_SUB =
  "Você monta e periodiza no painel. Cada aluno abre o app e vê o treino do dia com vídeo, sem pedir a ficha no WhatsApp.";
const AVATAR_LINE = "Piloto com um personal de mais de 200 alunos";

export const VerdeHero = () => (
  <section aria-labelledby="hero-titulo" className="verde-hero overflow-x-clip">
    <div className="verde-container grid gap-y-3 lg:grid-cols-12 lg:items-center lg:gap-x-10">
      <div className="lg:col-span-6">
        <p className="font-medium text-(--muted) text-[13px]">
          Para personal trainer com muitos alunos
        </p>
        <h1 id="hero-titulo" className="verde-h1 mt-1 max-w-[16ch] text-fg">
          Monte o treino uma vez. <Highlight>A turma inteira recebe.</Highlight>
        </h1>
        <p className="mt-4 hidden max-w-[60ch] text-(--muted) text-lg lg:block">
          {HERO_SUB}
        </p>
        <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-start">
          <PrimaryCta slot="hero" />
          <PillLink href="#como-funciona" variant="secondary">
            Ver como funciona
          </PillLink>
        </div>
        <div className="mt-5 hidden lg:block">
          <AvatarStack label={AVATAR_LINE} />
        </div>
      </div>
      <div className="verde-hero-stage relative mx-auto lg:col-span-4 lg:col-start-8">
        <div className="hero-crop">
          <div className="hero-phone">
            <IphoneFrame>
              <AppHomeMockup />
            </IphoneFrame>
          </div>
        </div>
        <Sticker rotate={5} className="absolute -top-2 -right-6 z-10">
          Treino de hoje em 5 segundos
        </Sticker>
        <Sticker soon rotate={-4} className="absolute bottom-6 -left-8 z-10">
          Registro em um toque · em breve
        </Sticker>
      </div>
      <div className="grid gap-5 lg:hidden">
        <p className="text-(--muted) text-base">{HERO_SUB}</p>
        <AvatarStack label={AVATAR_LINE} />
      </div>
    </div>
  </section>
);

export const VerdeProof = () => (
  <div className="verde-proof bg-surface">
    <div className="verde-container py-4 text-center">
      <p className="font-medium text-fg text-sm tabular-nums">
        200+ alunos no piloto · iOS e Android · treino pela metade conta
      </p>
      <p className="text-(--muted) text-[13px]">Piloto, dez/2026.</p>
    </div>
  </div>
);

type Step = {
  time: string;
  title: string;
  body: string;
  caption?: string;
  photo?: { name: string; alt: string };
  screen: ReactNode;
  panel?: boolean;
  dark?: boolean;
};

const STEPS: Step[] = [
  {
    time: "06h",
    title: "Monta o mesociclo antes do primeiro aluno",
    body: "Builder com periodização por blocos e biblioteca de vídeos de execução. A ficha fica pronta uma vez só.",
    photo: {
      name: "trainer-desk",
      alt: "Personal trainer montando treinos no computador",
    },
    screen: <PlanBuilderMockup />,
    panel: true,
  },
  {
    time: "07h",
    title: "Atribui para a turma inteira de uma vez",
    body: "Escolha a turma, confira e atribua. Cada aluno recebe a própria cópia, que não muda se você editar o modelo depois.",
    caption: "Turma inteira no plano Pro.",
    screen: <AssignMockup />,
    panel: true,
  },
  {
    time: "12h",
    title: "Seu aluno abre o app e já sabe o que treinar",
    body: "Treino do dia na primeira tela, com o vídeo de cada exercício. Acabou o “qual é o treino de hoje?”.",
    photo: { name: "student-gym", alt: "Aluna treinando na academia" },
    screen: <AppHomeMockup />,
  },
  {
    time: "18h",
    title: "Treinou pela metade? Conta.",
    body: "O IronForge mede constância, não completude. Treino encerrado no meio entra no histórico e no mapa de frequência.",
    screen: <ProgressMockup />,
    dark: true,
  },
  {
    time: "22h",
    title: "Você fecha o dia sem copiar planilha",
    body: "Dieta montada por você no mesmo painel. Lista de alunos num lugar só. Seu tempo vai para o aluno, não para o arquivo.",
    screen: <DashboardMockup />,
    panel: true,
  },
];

const StepScreen = ({ step }: { step: Step }) =>
  step.panel ? (
    <BrowserCard>{step.screen}</BrowserCard>
  ) : (
    <div className="verde-step-phone">
      <IphoneFrame>{step.screen}</IphoneFrame>
    </div>
  );

export const VerdeTimeline = () => (
  <section
    id="como-funciona"
    aria-labelledby="dia-titulo"
    className="verde-section overflow-x-clip"
  >
    <div className="verde-container">
      <h2 id="dia-titulo" className="verde-h2 max-w-[22ch] text-fg">
        Um dia seu, <Highlight>com o IronForge no meio</Highlight>
      </h2>
      <div className="verde-day mt-6 lg:mt-10">
        <ol className="verde-rail">
          {STEPS.map((step) => (
            <li
              key={step.time}
              data-dark={step.dark || undefined}
              className="verde-step"
            >
              <span data-time className="verde-time tabular-nums">
                {step.time}
              </span>
              {step.photo && (
                // biome-ignore lint/performance/noImgElement: static export, committed webp
                <img
                  src={`/photos/verde/${step.photo.name}-480.webp`}
                  srcSet={`/photos/verde/${step.photo.name}-480.webp 480w, /photos/verde/${step.photo.name}-960.webp 960w`}
                  sizes="120px"
                  alt={step.photo.alt}
                  width={120}
                  height={150}
                  loading="lazy"
                  decoding="async"
                  className="verde-step-photo"
                />
              )}
              <h3 className="verde-h3">{step.title}</h3>
              <p className="mt-2 max-w-[60ch] text-(--muted)">{step.body}</p>
              {step.caption && (
                <p className="mt-2 font-medium text-sm">{step.caption}</p>
              )}
              {step.dark && (
                <p className="mt-4">
                  <span className="verde-number block tabular-nums">
                    1 de 1
                  </span>
                  <span className="font-medium text-sm">
                    dia contado, mesmo parcial
                  </span>
                </p>
              )}
              <div className="verde-inline mt-5">
                <StepScreen step={step} />
              </div>
              {step.time === "22h" && (
                <div className="mt-6">
                  <PrimaryCta slot="day-end" />
                </div>
              )}
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="verde-stage">
          <div className="verde-stage-slot">
            {STEPS.map((step, index) => (
              <div key={step.time} data-screen={index + 1}>
                {step.panel ? (
                  <BrowserCard>{step.screen}</BrowserCard>
                ) : (
                  <Phone label={step.title} className="verde-stage-phone">
                    {step.screen}
                  </Phone>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
