import type { ReactNode } from "react";
import { Heatmap, Mockup } from "./mockup";

const NAV = ["Painel", "Alunos", "Treinos", "Agenda"];

const PanelShell = ({
  label,
  active,
  title,
  children,
}: {
  label: string;
  active: string;
  title: string;
  children: ReactNode;
}) => (
  <Mockup label={label} kind="panel">
    <div className="flex aspect-[16/10]">
      <div className="flex w-[19%] flex-col gap-[0.5em] bg-(--mock-chrome) p-[1em]">
        <span className="mb-[0.6em] font-bold text-(--mock-on-chrome)">
          IronForge
        </span>
        {NAV.map((item) => (
          <span
            key={item}
            className={`rounded-[0.4em] px-[0.6em] py-[0.35em] ${item === active ? "bg-(--mock-primary) text-(--mock-on-primary)" : "text-(--mock-on-chrome)/70"}`}
          >
            {item}
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[0.9em] p-[1.3em]">
        <p className="font-bold text-[1.35em]">{title}</p>
        {children}
      </div>
    </div>
  </Mockup>
);

const STUDENTS = [
  ["Ana Souza", "Hipertrofia", "Treinou hoje"],
  ["Bruno Lima", "Emagrecimento", "Treinou ontem"],
  ["Carla Mendes", "Condicionamento", "Encerrou parcial"],
  ["Diego Rocha", "Força", "Sem treinar há 6 dias"],
  ["Elisa Prado", "Hipertrofia", "Treinou hoje"],
];

export const StudentsMockup = () => (
  <PanelShell
    label="Ilustração do painel do personal: lista de alunos com objetivo e status de treino"
    active="Alunos"
    title="Alunos"
  >
    <div className="flex items-center justify-between gap-[0.8em]">
      <span className="flex-1 rounded-[0.5em] bg-(--mock-surface) px-[0.8em] py-[0.45em] text-(--mock-muted) shadow-sm">
        Buscar aluno
      </span>
      <span className="rounded-[0.5em] bg-(--mock-primary) px-[0.9em] py-[0.45em] font-semibold text-(--mock-on-primary)">
        Atribuir treino a 3
      </span>
    </div>
    <div className="overflow-hidden rounded-[0.7em] bg-(--mock-surface) shadow-sm">
      <div className="grid grid-cols-[1.3fr_1fr_1.2fr] bg-(--mock-card) px-[1em] py-[0.55em] font-semibold text-(--mock-muted)">
        <span>Aluno</span>
        <span>Objetivo</span>
        <span>Status</span>
      </div>
      {STUDENTS.map(([name, goal, status]) => (
        <div
          key={name}
          className="grid grid-cols-[1.3fr_1fr_1.2fr] items-center border-(--mock-card) border-t px-[1em] py-[0.6em]"
        >
          <span className="font-semibold">{name}</span>
          <span>
            <span className="rounded-full bg-(--mock-card) px-[0.6em] py-[0.15em] text-(--mock-primary)">
              {goal}
            </span>
          </span>
          <span
            className={status.startsWith("Sem") ? "text-(--mock-primary)" : ""}
          >
            {status}
          </span>
        </div>
      ))}
    </div>
  </PanelShell>
);

export const AssignMockup = () => (
  <PanelShell
    label="Ilustração do painel do personal: atribuição de um treino para a turma das 18h, 24 alunos marcados"
    active="Alunos"
    title="Atribuir treino"
  >
    <span className="w-fit rounded-full bg-(--mock-card) px-[0.8em] py-[0.3em] font-semibold">
      Turma 18h · 24 alunos
    </span>
    <div className="overflow-hidden rounded-[0.7em] bg-(--mock-surface) shadow-sm">
      {STUDENTS.map(([name, goal]) => (
        <div
          key={name}
          className="flex items-center gap-[0.8em] border-(--mock-card) border-t px-[1em] py-[0.55em] first:border-t-0"
        >
          <span className="grid size-[1.2em] place-items-center rounded-[0.3em] bg-(--mock-primary) text-(--mock-on-primary) text-[0.8em]">
            ✓
          </span>
          <span className="flex-1 font-semibold">{name}</span>
          <span className="text-(--mock-muted)">{goal}</span>
        </div>
      ))}
    </div>
    <span className="mt-auto self-end rounded-[0.5em] bg-(--mock-primary) px-[1em] py-[0.5em] font-semibold text-(--mock-on-primary)">
      Atribuir para 24 alunos
    </span>
  </PanelShell>
);

const DAYS = [
  [
    "Treino A",
    [
      "Supino reto 4 × 10",
      "Crucifixo 3 × 12",
      "Tríceps corda 3 × 12",
      "Elevação lateral 3 × 15",
    ],
  ],
  [
    "Treino B",
    [
      "Agachamento 4 × 8",
      "Leg press 3 × 12",
      "Cadeira extensora 3 × 12",
      "Panturrilha 4 × 15",
    ],
  ],
  [
    "Treino C",
    [
      "Remada curvada 4 × 10",
      "Puxada frente 3 × 12",
      "Rosca direta 3 × 12",
      "Face pull 3 × 15",
    ],
  ],
] as const;

export const PlanBuilderMockup = () => (
  <PanelShell
    label="Ilustração da montagem de treino no painel: ficha com treinos A, B e C, exercícios, séries e repetições"
    active="Treinos"
    title="Ficha: Hipertrofia, 4 semanas"
  >
    <div className="grid grid-cols-3 items-start gap-[0.8em]">
      {DAYS.map(([day, exercises]) => (
        <div
          key={day}
          className="flex flex-col gap-[0.5em] rounded-[0.7em] bg-(--mock-surface) p-[0.8em] shadow-sm"
        >
          <span className="font-bold text-(--mock-text)">{day}</span>
          {exercises.map((exercise) => (
            <span
              key={exercise}
              className="rounded-[0.4em] bg-(--mock-bg) px-[0.5em] py-[0.45em]"
            >
              {exercise}
            </span>
          ))}
        </div>
      ))}
    </div>
  </PanelShell>
);

const KPIS = [
  ["Alunos ativos", "38"],
  ["Treinos na semana", "112"],
  ["Constância", "86%"],
];

export const DashboardMockup = () => (
  <PanelShell
    label="Ilustração do painel com o resumo da semana: alunos ativos, treinos na semana e mapa de constância"
    active="Painel"
    title="Resumo da semana"
  >
    <div className="grid grid-cols-3 gap-[0.8em]">
      {KPIS.map(([name, value]) => (
        <div
          key={name}
          className="rounded-[0.7em] bg-(--mock-surface) p-[0.8em] shadow-sm"
        >
          <span className="block text-(--mock-muted)">{name}</span>
          <span className="font-bold text-(--mock-primary) text-[1.8em]">
            {value}
          </span>
        </div>
      ))}
    </div>
    <div className="grid flex-1 grid-cols-[1fr_1fr] gap-[0.8em]">
      <div className="rounded-[0.7em] bg-(--mock-surface) p-[0.8em] shadow-sm">
        <span className="mb-[0.5em] block font-semibold">Constância</span>
        <Heatmap levels="3213021320312231230113203130" />
      </div>
      <div className="flex flex-col gap-[0.5em] rounded-[0.7em] bg-(--mock-surface) p-[0.8em] shadow-sm">
        <span className="font-semibold">Precisam de atenção</span>
        <span>Diego Rocha: 6 dias sem treinar</span>
        <span>Carla Mendes: encerrou parcial</span>
      </div>
    </div>
  </PanelShell>
);
