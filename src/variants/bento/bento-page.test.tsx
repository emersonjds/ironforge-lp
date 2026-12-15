import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BentoPage } from "./bento-page";

describe("BentoPage", () => {
  it("wraps the page in the bento theme", () => {
    const { container } = render(<BentoPage />);
    expect(container.firstElementChild).toHaveAttribute("data-theme", "bento");
  });

  it("renders the h1, both hero CTAs and the hero phone", () => {
    render(<BentoPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Menos planilha. Mais aluno treinando.");
    const hero = heading.closest("section") as HTMLElement;
    expect(
      within(hero).getByRole("img", { name: /treino de hoje/ }),
    ).toBeInTheDocument();
    expect(
      within(hero).getByRole("img", { name: /painel/ }),
    ).toBeInTheDocument();
    expect(
      within(hero).getByRole("link", { name: /Quero meu acesso antecipado/ }),
    ).toHaveAttribute("href", "#acesso-antecipado");
    expect(
      within(hero).getByRole("link", { name: /Ver como funciona/ }),
    ).toHaveAttribute("href", "#como-funciona");
  });

  it("renders 6 to 8 bento tiles with at least one wide tile and a soon badge", () => {
    render(<BentoPage />);
    const grid = document.querySelector(
      "[aria-labelledby=problema-titulo]",
    ) as HTMLElement;
    const tiles = within(grid).getAllByRole("listitem");
    expect(tiles.length).toBeGreaterThanOrEqual(6);
    expect(tiles.length).toBeLessThanOrEqual(8);
    expect(
      tiles.some((tile) => tile.classList.contains("bento-tile-wide")),
    ).toBe(true);
    expect(within(grid).getAllByText("Em breve").length).toBeGreaterThan(0);
    expect(grid).toHaveTextContent("Radar de retenção.");
  });

  it("renders the three how-it-works steps with a mockup each", () => {
    render(<BentoPage />);
    const steps = within(
      document.getElementById("como-funciona") as HTMLElement,
    ).getAllByRole("listitem");
    expect(steps).toHaveLength(3);
    for (const step of steps) {
      expect(within(step).getByRole("img")).toBeInTheDocument();
    }
    expect(steps[0]).toHaveTextContent("Monte a ficha uma vez.");
  });
});
