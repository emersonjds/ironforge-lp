import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppPreview } from "./app-preview";
import { Differentiators } from "./differentiators";
import { HowItWorks } from "./how-it-works";
import { Marquee } from "./marquee";

describe("marquee", () => {
  it("reads each claim once and hides the looping duplicate", () => {
    const { container } = render(<Marquee />);

    expect(screen.getAllByText("Treino montado em minutos")).toHaveLength(2);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(container.querySelector(".marquee-dup")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});

describe("how it works", () => {
  it("walks the trainer through three steps with panel mockups and the CTA after them", () => {
    const { container } = render(<HowItWorks />);

    expect(container.querySelector("section")).toHaveAttribute(
      "id",
      "como-funciona",
    );
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Do zero ao aluno treinando em três passos",
      }),
    ).toBeInTheDocument();
    const steps = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(steps).toHaveLength(3);
    expect(steps[1]).toHaveTextContent("Atribua a um aluno ou a uma turma");
    expect(screen.getAllByRole("img")).toHaveLength(3);
    const cta = screen.getByRole("link", {
      name: "Quero meu acesso antecipado",
    });
    expect(
      screen.getByRole("list").compareDocumentPosition(cta) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(cta.closest(".absolute, .sticky")).toBeNull();
  });
});

describe("app preview", () => {
  it("shows the student side in a focusable snap strip", () => {
    const { container } = render(<AppPreview />);

    expect(container.querySelector("section")).toHaveAttribute(
      "id",
      "app-do-aluno",
    );
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Seu aluno abre o app e sabe o que fazer",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Telas do app do aluno" }),
    ).toHaveAttribute("tabindex", "0");
    expect(
      screen.getByText(/Você acompanha a frequência de cada aluno\./),
    ).toBeInTheDocument();
  });
});

describe("differentiators", () => {
  it("lists six cards with a text status and the in-progress strip", () => {
    const { container } = render(<Differentiators />);

    expect(container.querySelector("section")).toHaveAttribute(
      "id",
      "diferenciais",
    );
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Leve de usar. Completo onde importa.",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
    expect(screen.getAllByText("No ar")).toHaveLength(3);
    expect(screen.getAllByText("Em breve")).toHaveLength(3);
    expect(screen.getByText(/No forno/)).toBeInTheDocument();
  });
});
