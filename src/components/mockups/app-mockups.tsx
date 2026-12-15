import type { ReactNode } from "react";
import { Heatmap, Mockup } from "./mockup";

const AppShell = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <Mockup label={label} kind="app">
    <div className="flex h-full flex-col gap-[1em] px-[1.2em] pt-[3em] pb-[1.4em]">
      {children}
    </div>
  </Mockup>
);

const WEEK = ["S", "T", "Q", "Q", "S", "S", "D"];

export const TodayMockup = () => (
  <AppShell label="Ilustração do app do aluno: treino de hoje com o botão Iniciar treino">
    <span className="text-[#3d5247]">Olá, Ana</span>
    <span className="font-bold text-[1.6em]">Treino de hoje</span>
    <div className="flex flex-col gap-[0.5em] rounded-[1em] bg-[#1b4332] p-[1.1em] text-white">
      <span className="font-bold text-[1.2em]">Treino A: Peito e tríceps</span>
      <span className="text-[#cfe3d8]">6 exercícios · cerca de 50 min</span>
      <span className="mt-[0.6em] rounded-[0.7em] bg-white py-[0.7em] text-center font-bold text-[#1b4332]">
        Iniciar treino
      </span>
    </div>
    <span className="font-semibold">Esta semana</span>
    <div className="grid grid-cols-7 gap-[0.4em] text-center">
      {WEEK.map((day, index) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: weekday letters repeat
          key={index}
          className={`rounded-full py-[0.45em] ${index < 3 ? "bg-[#1b4332] text-white" : "bg-[#e3ece7]"}`}
        >
          {day}
        </span>
      ))}
    </div>
  </AppShell>
);

const SETS = [
  ["1", "40 kg", "10", "Feita"],
  ["2", "42,5 kg", "10", "Feita"],
  ["3", "42,5 kg", "8", "Agora"],
  ["4", "42,5 kg", "8", ""],
];

export const WorkoutMockup = () => (
  <AppShell label="Ilustração do app do aluno: treino em andamento com tabela de séries, cronômetro de descanso e botão Registrar série">
    <span className="text-[#3d5247]">Exercício 1 de 6</span>
    <span className="font-bold text-[1.4em]">Supino reto com barra</span>
    <span className="self-start rounded-full bg-[#e3ece7] px-[0.8em] py-[0.3em] font-semibold text-[#1b4332]">
      Descanso 01:30
    </span>
    <div className="overflow-hidden rounded-[0.8em] bg-white shadow-sm">
      <div className="grid grid-cols-4 bg-[#e3ece7] px-[0.8em] py-[0.5em] font-semibold text-[#3d5247]">
        <span>Série</span>
        <span>Carga</span>
        <span>Reps</span>
        <span />
      </div>
      {SETS.map(([set, load, reps, state]) => (
        <div
          key={set}
          className={`grid grid-cols-4 border-[#e3ece7] border-t px-[0.8em] py-[0.55em] ${state === "Agora" ? "bg-[#f0f7f3] font-bold" : ""}`}
        >
          <span>{set}</span>
          <span>{load}</span>
          <span>{reps}</span>
          <span className="text-[#1b4332]">{state}</span>
        </div>
      ))}
    </div>
    <span className="mt-auto rounded-[0.8em] bg-[#1b4332] py-[0.8em] text-center font-bold text-white">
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
  <AppShell label="Ilustração do app do aluno: progresso com mapa de constância e gráfico de carga">
    <span className="font-bold text-[1.6em]">Seu progresso</span>
    <div className="rounded-[1em] bg-white p-[1em] shadow-sm">
      <span className="mb-[0.6em] block font-semibold">Constância</span>
      <Heatmap levels="3213021320312231230113203130" />
    </div>
    <div className="flex flex-1 flex-col rounded-[1em] bg-white p-[1em] shadow-sm">
      <span className="font-semibold">Supino reto: carga (kg)</span>
      <div className="mt-[0.8em] flex flex-1 items-end gap-[0.5em]">
        {LOADS.map(([load, height], index) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: loads repeat
            key={index}
            className={`flex flex-1 flex-col items-center justify-end ${height}`}
          >
            <span className="text-[0.8em] text-[#3d5247]">{load}</span>
            <span className="w-full flex-1 rounded-t-[0.35em] bg-[#1b4332]" />
          </div>
        ))}
      </div>
    </div>
  </AppShell>
);
