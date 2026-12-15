import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EstudioPage } from "./estudio-page";

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "font-fraunces" }),
}));

describe("EstudioPage", () => {
  it("wraps the page in the estudio theme", () => {
    const { container } = render(<EstudioPage />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "estudio",
    );
  });

  it("renders the h1 with its italic phrase and the hero phone", () => {
    render(<EstudioPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Menos planilha. Mais aluno treinando.");
    expect(heading.querySelector("em")).toHaveTextContent(
      "Mais aluno treinando.",
    );
    const hero = heading.closest("section") as HTMLElement;
    expect(
      within(hero).getByRole("img", { name: /treino de hoje/ }),
    ).toBeInTheDocument();
    expect(
      within(hero).getByRole("link", { name: /Quero meu acesso antecipado/ }),
    ).toHaveAttribute("href", "#acesso-antecipado");
  });

  it("renders three persona cards with a label, a quote and an answer", () => {
    render(<EstudioPage />);
    const cards = within(
      document.querySelector(
        "[aria-labelledby=problema-titulo]",
      ) as HTMLElement,
    ).getAllByRole("listitem");
    expect(cards).toHaveLength(3);
    for (const card of cards) {
      expect(card.querySelector("blockquote")).not.toBeNull();
      expect(card).toHaveTextContent("↳");
    }
    expect(cards[0]).toHaveTextContent("Refaço a ficha do zero a cada aluno.");
  });

  it("renders the three how-it-works cards with a mockup each", () => {
    render(<EstudioPage />);
    const steps = within(
      document.getElementById("como-funciona") as HTMLElement,
    ).getAllByRole("listitem");
    expect(steps).toHaveLength(3);
    for (const step of steps) {
      expect(within(step).getByRole("img")).toBeInTheDocument();
    }
  });
});
