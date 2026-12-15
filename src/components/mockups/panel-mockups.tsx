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
      <div className="flex w-[19%] flex-col gap-[0.5em] bg-[#01160e] p-[1em]">
        <span className="mb-[0.6em] font-bold text-white">IronForge</span>
        {NAV.map((item) => (
          <span
            key={item}
            className={`rounded-[0.4em] px-[0.6em] py-[0.35em] ${item === active ? "bg-[#1b4332] text-white" : "text-[#b5cfc1]"}`}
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
      <span className="flex-1 rounded-[0.5em] bg-white px-[0.8em] py-[0.45em] text-[#3d5247] shadow-sm">
        Buscar aluno
      </span>
      <span className="rounded-[0.5em] bg-[#1b4332] px-[0.9em] py-[0.45em] font-semibold text-white">
        Atribuir treino a 3
      </span>
    </div>
    <div className="overflow-hidden rounded-[0.7em] bg-white shadow-sm">
      <div className="grid grid-cols-[1.3fr_1fr_1.2fr] bg-[#e3ece7] px-[1em] py-[0.55em] font-semibold text-[#3d5247]">
        <span>Aluno</span>
        <span>Objetivo</span>
        <span>Status</span>
      </div>
      {STUDENTS.map(([name, goal, status]) => (
        <div
          key={name}
          className="grid grid-cols-[1.3fr_1fr_1.2fr] items-center border-[#e3ece7] border-t px-[1em] py-[0.6em]"
        >
          <span className="font-semibold">{name}</span>
          <span>
            <span className="rounded-full bg-[#e3ece7] px-[0.6em] py-[0.15em] text-[#1b4332]">
              {goal}
            </span>
          </span>
          <span className={status.startsWith("Sem") ? "text-[#9a3412]" : ""}>
            {status}
          </span>
        </div>
      ))}
    </div>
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
          className="flex flex-col gap-[0.5em] rounded-[0.7em] bg-white p-[0.8em] shadow-sm"
        >
          <span className="font-bold text-[#1b4332]">{day}</span>
          {exercises.map((exercise) => (
            <span
              key={exercise}
              className="rounded-[0.4em] bg-[#f4f7f5] px-[0.5em] py-[0.45em]"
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
          className="rounded-[0.7em] bg-white p-[0.8em] shadow-sm"
        >
          <span className="block text-[#3d5247]">{name}</span>
          <span className="font-bold text-[#1b4332] text-[1.8em]">{value}</span>
        </div>
      ))}
    </div>
    <div className="grid flex-1 grid-cols-[1fr_1fr] gap-[0.8em]">
      <div className="rounded-[0.7em] bg-white p-[0.8em] shadow-sm">
        <span className="mb-[0.5em] block font-semibold">Constância</span>
        <Heatmap levels="3213021320312231230113203130" />
      </div>
      <div className="flex flex-col gap-[0.5em] rounded-[0.7em] bg-white p-[0.8em] shadow-sm">
        <span className="font-semibold">Precisam de atenção</span>
        <span>Diego Rocha: 6 dias sem treinar</span>
        <span>Carla Mendes: encerrou parcial</span>
      </div>
    </div>
  </PanelShell>
);
