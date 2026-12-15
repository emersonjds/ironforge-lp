import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppHomeMockup, ProgressMockup, WorkoutMockup } from "./app-mockups";
import {
  DashboardMockup,
  PlanBuilderMockup,
  StudentsMockup,
} from "./panel-mockups";

const MOCKUPS = [
  { Mockup: StudentsMockup, label: /lista de alunos/ },
  { Mockup: PlanBuilderMockup, label: /montagem de treino/ },
  { Mockup: DashboardMockup, label: /resumo da semana/ },
  { Mockup: AppHomeMockup, label: /treino de hoje/ },
  { Mockup: WorkoutMockup, label: /treino em andamento/ },
  { Mockup: ProgressMockup, label: /progresso/ },
];

describe("mockups", () => {
  it.each(MOCKUPS)(
    "renders $label as one labelled image with hidden fake data",
    ({ Mockup, label }) => {
      render(<Mockup />);

      const image = screen.getByRole("img", { name: label });
      expect(image.firstElementChild).toHaveAttribute("aria-hidden", "true");
      expect(image.textContent?.length).toBeGreaterThan(20);
    },
  );
});
