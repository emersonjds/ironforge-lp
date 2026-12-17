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
          Treino do dia no app
        </Sticker>
        <Sticker rotate={3} className="manifesto-sticker-partial">
          Frequência de cada aluno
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

const Phone = ({ children }: { children: ReactNode }) => (
  <div className="statement-phone">
    <IphoneFrame>{children}</IphoneFrame>
  </div>
);

const STATEMENTS: {
  not: string;
  is: string;
  screen: ReactNode;
  caption?: string;
  extra?: ReactNode;
}[] = [
  {
    not: "Não é copiar a planilha para cada aluno.",
    is: "montar uma vez e atribuir a vários alunos.",
    screen: <PlanBuilderMockup />,
  },
  {
    not: "Não é PDF perdido na conversa.",
    is: "o treino do dia no app, com vídeo.",
    screen: (
      <Phone>
        <AppHomeMockup />
      </Phone>
    ),
    extra: (
      <p className="statement-tag">Registro de série em um toque · em breve</p>
    ),
  },
  {
    not: "Não é mandar uma mensagem para cada aluno.",
    is: "atribuir à turma inteira de uma vez.",
    screen: <AssignMockup />,
    extra: <p className="statement-tag">No plano Pro.</p>,
  },
  {
    not: "Não é descobrir só depois que o aluno sumiu.",
    is: "ver a frequência de cada aluno no painel.",
    screen: (
      <Phone>
        <ProgressMockup />
      </Phone>
    ),
  },
  {
    not: "Não é mais uma mensalidade para o aluno.",
    is: "grátis para o aluno. Quem assina é você.",
    screen: (
      <Phone>
        <AppHomeMockup />
      </Phone>
    ),
    caption: "Grátis para o aluno",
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
            <figure className="statement-screen">
              {statement.screen}
              {statement.caption && (
                <figcaption className="statement-tag mt-4">
                  {statement.caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
        <li className="statement statement-last">
          <div className="statement-text">
            <p className="font-bold text-(--muted) text-[13px] tabular-nums">
              6/6
            </p>
            <p className="statement-not">Não é só um app de treino.</p>
            <p className="statement-is">
              <span className="statement-e">É</span> o seu painel e o app do
              aluno, juntos.
            </p>
            <div className="manifesto-bigmark">
              <BigWordmark />
            </div>
            <PrimaryCta slot="statement" />
          </div>
        </li>
      </ol>
    </div>
  </section>
);
