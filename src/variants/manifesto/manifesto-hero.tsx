import type { ReactNode } from "react";
import { BigWordmark } from "@/components/brand-mark";
import { IphoneFrame } from "@/components/iphone-frame";
import {
  AppHomeMockup,
  ProgressMockup,
} from "@/components/mockups/app-mockups";
import {
  AssignMockup,
  PlanBuilderMockup,
} from "@/components/mockups/panel-mockups";
import { PillLink } from "@/components/pill";
import { AvatarStack } from "@/components/showcase/avatar-stack";
import { Sticker } from "@/components/showcase/sticker";
import { COACH_CTA, COACH_CTA_SUBLABEL, COACH_HREF } from "@/content/cta";

export const PrimaryCta = ({ slot }: { slot: string }) => (
  <div data-cta={slot}>
    <PillLink href={COACH_HREF}>{COACH_CTA}</PillLink>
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
  </div>
);

const HERO_SUB =
  "IronForge é o painel onde você monta, periodiza e atribui treinos, e o app onde seu aluno vê o treino do dia com vídeo. O aluno não paga nada.";

export const ManifestoHero = () => (
  <section
    aria-labelledby="hero-titulo"
    className="manifesto-hero overflow-x-clip"
  >
    <div className="manifesto-container grid gap-y-3 lg:grid-cols-12 lg:items-center lg:gap-x-10">
      <div className="lg:col-span-7">
        <p className="font-bold text-[13px] text-primary">
          Manifesto IronForge · para personal trainer
        </p>
        <h1
          id="hero-titulo"
          className="manifesto-h1 mt-2 max-w-[14ch] text-balance text-fg"
        >
          Seu método merece{" "}
          <span className="text-(--muted-headline)">
            mais que uma planilha.
          </span>
        </h1>
        <p className="mt-5 hidden max-w-[60ch] text-(--muted) text-lg lg:block">
          {HERO_SUB}
        </p>
        <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-start">
          <PrimaryCta slot="hero" />
          <PillLink href="#como-funciona" variant="secondary">
            Ver como funciona
          </PillLink>
        </div>
        <div className="mt-6 hidden lg:block">
          <AvatarStack />
        </div>
      </div>
      <div className="manifesto-pair lg:col-span-5">
        <div className="manifesto-pair-crop">
          <div className="manifesto-front">
            <div className="hero-crop">
              <div className="hero-phone">
                <IphoneFrame>
                  <AppHomeMockup />
                </IphoneFrame>
              </div>
            </div>
          </div>
          <div className="manifesto-back">
            <IphoneFrame>
              <ProgressMockup />
            </IphoneFrame>
          </div>
        </div>
        <Sticker rotate={-4} className="manifesto-sticker-today">
          Treino de hoje
        </Sticker>
        <Sticker rotate={3} className="manifesto-sticker-partial">
          Parcial conta na frequência
        </Sticker>
        <Sticker soon rotate={-2} className="manifesto-sticker-soon">
          Registro em um toque · em breve
        </Sticker>
      </div>
      <div className="grid gap-4 lg:hidden">
        <p className="text-(--muted) text-base">{HERO_SUB}</p>
        <AvatarStack />
      </div>
    </div>
  </section>
);

const Crop = ({ children }: { children: ReactNode }) => (
  <div aria-hidden="true" className="statement-crop">
    {children}
  </div>
);

const STATEMENTS: {
  not: string;
  is: string;
  crop: ReactNode;
  extra?: ReactNode;
}[] = [
  {
    not: "Não é planilha copiada aluno por aluno.",
    is: "ficha com periodização por blocos, montada uma vez.",
    crop: <PlanBuilderMockup />,
  },
  {
    not: "Não é PDF perdido na conversa.",
    is: "o treino do dia no app do aluno, com vídeo em cada exercício.",
    crop: <AppHomeMockup />,
    extra: (
      <p className="statement-tag">Registro de série em um toque · em breve</p>
    ),
  },
  {
    not: "Não é uma mensagem para cada aluno.",
    is: "uma atribuição só para a turma inteira.",
    crop: <AssignMockup />,
    extra: <p className="statement-tag">No plano Pro.</p>,
  },
  {
    not: "Não é treino perdido porque ficou pela metade.",
    is: "treino parcial contando na frequência.",
    crop: <ProgressMockup />,
  },
  {
    not: "Não é mais uma conta para o aluno pagar.",
    is: "grátis para ele. Quem assina é você.",
    crop: (
      <p className="grid h-full place-content-center bg-white font-bold text-3xl text-fg tabular-nums">
        Aluno: R$ 0
      </p>
    ),
  },
];

export const ManifestoStatements = () => (
  <section
    id="como-funciona"
    aria-labelledby="afirmacoes-titulo"
    className="manifesto-section"
  >
    <div className="manifesto-container">
      <h2 id="afirmacoes-titulo" className="manifesto-h2 max-w-[22ch] text-fg">
        O que o IronForge é,{" "}
        <span className="text-(--muted-headline)">e o que não é.</span>
      </h2>
      <ol className="mt-6 lg:mt-10">
        {STATEMENTS.map((statement, index) => (
          <li key={statement.not} className="statement">
            <div className="statement-text">
              <p className="font-bold text-(--muted) text-[13px] tabular-nums">
                {index + 1}/6
              </p>
              <p className="statement-not">{statement.not}</p>
              <p className="statement-is">
                <span className="statement-e">É</span> {statement.is}
              </p>
              {statement.extra}
            </div>
            <Crop>{statement.crop}</Crop>
          </li>
        ))}
        <li className="statement statement-last">
          <div className="statement-text">
            <p className="font-bold text-(--muted) text-[13px] tabular-nums">
              6/6
            </p>
            <p className="statement-not">Não é mais um app de treino.</p>
            <p className="statement-is">
              <span aria-hidden="true" className="statement-e">
                É
              </span>
              <span className="sr-only">É IronForge.</span>
            </p>
          </div>
          <div className="manifesto-bigmark">
            <BigWordmark />
          </div>
          <div className="mt-6">
            <PrimaryCta slot="statement" />
          </div>
        </li>
      </ol>
    </div>
  </section>
);

const NOUNS = [
  "Periodização por blocos",
  "Mesociclo",
  "Treino do dia",
  "Vídeo de execução",
  "Turma inteira",
  "Gestão de alunos",
  "Histórico",
  "Mapa de frequência",
  "Treino parcial",
  "Dieta montada por você",
  "App iOS e Android",
];

const Nouns = ({ copy = false }: { copy?: boolean }) => (
  <span className={copy ? "track-copy" : "track-set"}>
    {NOUNS.map((noun) => (
      <span key={noun} className="track-noun">
        {noun}
        <span className="text-primary">·</span>
      </span>
    ))}
  </span>
);

export const ManifestoMarquee = () => (
  <section aria-labelledby="dentro-titulo" className="marquee">
    <div className="manifesto-container marquee-grid">
      <h2
        id="dentro-titulo"
        className="font-bold text-(--muted) text-[13px] leading-snug"
      >
        O que tem dentro
      </h2>
      <ul className="sr-only">
        {NOUNS.map((noun) => (
          <li key={noun}>{noun}</li>
        ))}
      </ul>
      <div className="marquee-row">
        <div aria-hidden="true" className="track">
          <Nouns />
          <Nouns copy />
        </div>
      </div>
      <label className="marquee-pause inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#d0d3d9] bg-white px-[18px] font-semibold text-[15px] text-fg">
        <input id="pausar" type="checkbox" className="sr-only" />
        <span className="pause-on">Pausar</span>
        <span className="pause-off">Continuar</span>
      </label>
    </div>
  </section>
);
