import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DeviceFrame } from "../device-frame";
import { IphoneFrame } from "../iphone-frame";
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

  it.each(MOCKUPS)(
    "paints $label only with --mock-* theme tokens",
    ({ Mockup }) => {
      const { container } = render(
        <>
          <IphoneFrame>
            <Mockup />
          </IphoneFrame>
          <DeviceFrame kind="laptop">
            <Mockup />
          </DeviceFrame>
        </>,
      );

      const classes = [...container.querySelectorAll("[class]")]
        .map((element) => element.getAttribute("class"))
        .join(" ");
      expect(classes).not.toMatch(
        /#[0-9a-f]{3,6}\b|\b(bg|text|border|fill|stroke)-(white|black|ink|forest|lime|mint|paper|mist|brand-\d+|gray-\d+)\b/i,
      );
      expect(classes).toContain("(--mock-");
    },
  );
});
