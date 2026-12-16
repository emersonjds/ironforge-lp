import type { ReactNode } from "react";
import { Heatmap, Mockup } from "./mockup";

const TABS = [
  ["Início", "M3 11 12 4l9 7v9h-6v-6H9v6H3Z"],
  ["Treinos", "M6 7v10M3 10v4M18 7v10M21 10v4M6 12h12"],
  ["Progresso", "M4 20h16M7 16v-5M12 16V6M17 16v-8"],
  ["Perfil", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0"],
];

const Icon = ({ path, className }: { path: string; className: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={path} />
  </svg>
);

const TabBar = ({ active }: { active: string }) => (
  <div className="grid grid-cols-4 border-(--mock-card) border-t bg-(--mock-surface) px-[0.6em] pt-[0.7em] pb-[2.4em] text-center text-[0.7em]">
    {TABS.map(([tab, path]) => (
      <span
        key={tab}
        className={`flex flex-col items-center gap-[0.3em] ${tab === active ? "font-bold text-(--mock-primary)" : "text-(--mock-muted)"}`}
      >
        <Icon path={path} className="h-[2em] w-[2em]" />
        {tab}
      </span>
    ))}
  </div>
);

const AppShell = ({
  label,
  tab,
  children,
}: {
  label: string;
  tab?: string;
  children: ReactNode;
}) => (
  <Mockup label={label} kind="app">
    <div className="flex h-full flex-col">
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[0.9em] px-[1.2em] pt-[3.4em] pb-[1em]">
        {children}
      </div>
      {tab ? <TabBar active={tab} /> : <div className="h-[1.4em]" />}
    </div>
  </Mockup>
);

const LABEL =
  "font-semibold text-(--mock-muted) text-[0.7em] tracking-[0.08em]";
const CARD = "rounded-[1em] bg-(--mock-surface) p-[0.9em] shadow-sm";
const DUMBBELL = TABS[1][1];
const WEEK = "1010200";
const NEXT = [
  ["Costas e Bíceps", "Amanhã · 6 exercícios"],
  ["Pernas e Glúteos", "Quinta · 7 exercícios"],
];

export const AppHomeMockup = () => (
  <AppShell
    label="Ilustração do app do aluno: tela inicial com o treino de hoje, frequência semanal, hidratação e o botão Iniciar treino"
    tab="Início"
  >
    <div className="flex flex-col gap-[0.25em]">
      <span className="font-bold text-[1.6em]">Boa noite, Bruno</span>
      <span className="text-(--mock-muted) text-[0.85em]">
        Pronto para superar seus limites hoje?
      </span>
    </div>
    <div className="flex flex-col gap-[0.35em] rounded-[1em] bg-(--mock-primary) p-[1.1em] text-(--mock-on-primary)">
      <span className="font-semibold text-(--mock-on-primary)/80 text-[0.7em] tracking-[0.08em]">
        TREINO DE HOJE · A
      </span>
      <span className="font-bold text-[1.35em]">Peito e Tríceps</span>
      <span className="text-(--mock-on-primary)/80 text-[0.8em]">
        Peitoral · Tríceps
      </span>
      <span className="text-(--mock-on-primary)/80 text-[0.8em]">
        5 exercícios · ~38 min
      </span>
      <span className="mt-[0.5em] rounded-[0.7em] bg-(--mock-surface) py-[0.65em] text-center font-bold text-(--mock-primary) text-[0.85em] tracking-[0.06em]">
        INICIAR TREINO
      </span>
    </div>
    <div className={`flex flex-col gap-[0.6em] ${CARD}`}>
      <div className="flex items-baseline justify-between text-[0.7em]">
        <span className="font-semibold text-(--mock-muted) tracking-[0.08em]">
          FREQUÊNCIA SEMANAL
        </span>
        <span className="font-bold text-(--mock-primary)">2 de 3 sessões</span>
      </div>
      <div className="flex justify-between">
        {[...WEEK].map((state, index) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed decorative week
            key={index}
            className={`aspect-square w-[1.6em] rounded-full ${["bg-(--mock-card)", "bg-(--mock-primary)", "border-2 border-(--mock-primary)"][Number(state)]}`}
          />
        ))}
      </div>
    </div>
    <div className="grid grid-cols-2 gap-[0.7em]">
      <div className={`flex flex-col gap-[0.35em] ${CARD}`}>
        <span className={LABEL}>HIDRATAÇÃO</span>
        <span className="font-bold text-[1.25em]">
          2.1{" "}
          <span className="font-normal text-(--mock-muted) text-[0.6em]">
            Litros
          </span>
        </span>
        <span className="h-[0.4em] rounded-full bg-(--mock-card)">
          <span className="block h-full w-[60%] rounded-full bg-(--mock-chart-3)" />
        </span>
        <span className="text-(--mock-muted) text-[0.65em]">Meta: 3.5L</span>
      </div>
      <div className={`flex flex-col gap-[0.35em] ${CARD}`}>
        <span className={LABEL}>SUPLEMENTAÇÃO</span>
        <span className="font-bold text-[0.9em]">Creatina, 5g</span>
        <Icon
          path="M5 12.5 10 17 19 7"
          className="mt-auto h-[1.6em] w-[1.6em] self-end rounded-full bg-(--mock-primary) p-[0.3em] text-(--mock-on-primary)"
        />
      </div>
    </div>
    <div className="flex flex-col gap-[0.5em]">
      <span className={LABEL}>PRÓXIMOS TREINOS</span>
      {NEXT.map(([name, detail]) => (
        <div
          key={name}
          className="flex items-center gap-[0.7em] rounded-[0.9em] bg-(--mock-surface) p-[0.6em] shadow-sm"
        >
          <Icon
            path={DUMBBELL}
            className="h-[2.2em] w-[2.2em] rounded-[0.6em] bg-(--mock-card) p-[0.45em] text-(--mock-primary)"
          />
          <span className="flex flex-col">
            <span className="font-semibold text-[0.9em]">{name}</span>
            <span className="text-(--mock-muted) text-[0.7em]">{detail}</span>
          </span>
        </div>
      ))}
    </div>
  </AppShell>
);

const SETS = [
  ["1", "40 kg", "10", "Feita"],
  ["2", "42,5 kg", "10", "Feita"],
  ["3", "42,5 kg", "8", "Agora"],
  ["4", "42,5 kg", "8", ""],
  ["5", "40 kg", "12", ""],
];

export const WorkoutMockup = () => (
  <AppShell label="Ilustração do app do aluno: treino em andamento com tabela de séries, cronômetro de descanso e botão Registrar série">
    <div className="flex flex-col gap-[0.4em]">
      <span className="text-(--mock-muted)">Exercício 1 de 5</span>
      <span className="font-bold text-[1.4em]">Supino reto com barra</span>
      <span className="h-[0.4em] rounded-full bg-(--mock-card)">
        <span className="block h-full w-[20%] rounded-full bg-(--mock-primary)" />
      </span>
    </div>
    <div className="flex aspect-video items-center justify-center rounded-[1em] bg-(--mock-chrome) text-(--mock-on-chrome)">
      <Icon path="M9 7v10l8-5Z" className="h-[2.6em] w-[2.6em]" />
    </div>
    <span className="self-start rounded-full bg-(--mock-card) px-[0.8em] py-[0.3em] font-semibold text-(--mock-primary)">
      Descanso 01:30
    </span>
    <div className="overflow-hidden rounded-[0.8em] bg-(--mock-surface) shadow-sm">
      <div className="grid grid-cols-4 bg-(--mock-card) px-[0.8em] py-[0.5em] font-semibold text-(--mock-muted)">
        <span>Série</span>
        <span>Carga</span>
        <span>Reps</span>
        <span />
      </div>
      {SETS.map(([set, load, reps, state]) => (
        <div
          key={set}
          className={`grid grid-cols-4 border-(--mock-card) border-t px-[0.8em] py-[0.55em] ${state === "Agora" ? "bg-(--mock-bg) font-bold" : ""}`}
        >
          <span>{set}</span>
          <span>{load}</span>
          <span>{reps}</span>
          <span className="text-(--mock-primary)">{state}</span>
        </div>
      ))}
    </div>
    <span className="rounded-[0.8em] bg-(--mock-primary) py-[0.8em] text-center font-bold text-(--mock-on-primary)">
      Registrar série
    </span>
  </AppShell>
);

const LOADS = [
  ["40", "h-[55%]"],
  ["40", "h-[55%]"],
  ["42,5", "h-[66%]"],
  ["42,5", "h-[66%]"],
  ["45", "h-[78%]"],
  ["47,5", "h-[90%]"],
];

export const ProgressMockup = () => (
  <AppShell
    label="Ilustração do app do aluno: progresso com mapa de constância e gráfico de carga"
    tab="Progresso"
  >
    <span className="font-bold text-[1.6em]">Seu progresso</span>
    <div className="grid grid-cols-2 gap-[0.7em]">
      <div className={`flex flex-col ${CARD}`}>
        <span className={LABEL}>SESSÕES NO MÊS</span>
        <span className="font-bold text-[1.4em]">14</span>
      </div>
      <div className={`flex flex-col ${CARD}`}>
        <span className={LABEL}>VOLUME</span>
        <span className="font-bold text-[1.4em]">+12%</span>
      </div>
    </div>
    <div className={CARD}>
      <span className="mb-[0.6em] block font-semibold">Constância</span>
      <Heatmap levels="3213021320312231230113203130" />
    </div>
    <div className={`flex flex-1 flex-col ${CARD}`}>
      <span className="font-semibold">Supino reto: carga (kg)</span>
      <div className="mt-[0.8em] flex flex-1 items-end gap-[0.5em]">
        {LOADS.map(([load, height], index) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: loads repeat
            key={index}
            className={`flex flex-1 flex-col items-center justify-end ${height}`}
          >
            <span className="text-[0.8em] text-(--mock-muted)">{load}</span>
            <span className="w-full flex-1 rounded-t-[0.35em] bg-(--mock-primary)" />
          </div>
        ))}
      </div>
    </div>
  </AppShell>
);
