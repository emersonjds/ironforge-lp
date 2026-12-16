import { readdirSync, readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BentoPage } from "./bento-page";

type FontOptions = { src: { path: string }[]; variable: string };

const fontCalls = vi.hoisted(() => [] as FontOptions[]);

vi.mock("next/font/local", () => ({
  default: (options: FontOptions) => {
    fontCalls.push(options);
    return { variable: options.variable };
  },
}));

const GREEN =
  /forest|mint|lime|brand-|#01160e|#062a1c|#0b3a28|#1b4332|#74c69d|#95d5b2|#d8f3dc|#c6f432|116 198 157/i;

const sectionOf = (labelId: string) =>
  document.querySelector(`[aria-labelledby=${labelId}]`) as HTMLElement;

describe("BentoPage", () => {
  it("wraps the page in the modelo-6 theme", () => {
    const { container } = render(<BentoPage />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-6",
    );
  });

  it("loads Space Grotesk 700 and Manrope 400 on the page root", () => {
    const { container } = render(<BentoPage />);
    const files = fontCalls.flatMap((options) =>
      options.src.map((source) => source.path.split("/").pop()),
    );
    expect(files).toEqual([
      "space-grotesk-latin-700.woff2",
      "manrope-latin-400.woff2",
    ]);
    for (const options of fontCalls) {
      expect(container.firstElementChild?.className).toContain(
        options.variable,
      );
    }
  });

  it("keeps green out of the bento components and CSS scope", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const tokens = css.indexOf('[data-theme="modelo-6"] {');
    const scope = css.indexOf("@keyframes bento-rise");
    expect(tokens).toBeGreaterThan(-1);
    expect(scope).toBeGreaterThan(-1);
    expect(css.slice(tokens, css.indexOf("}", tokens))).not.toMatch(GREEN);
    expect(css.slice(scope)).not.toMatch(GREEN);
    for (const file of readdirSync("src/variants/bento")) {
      if (file.includes(".test.")) continue;
      expect(
        readFileSync(`src/variants/bento/${file}`, "utf8"),
        file,
      ).not.toMatch(GREEN);
    }
  });

  it("lays the hero out as four tiles: headline, phone, offer stat and proof", () => {
    render(<BentoPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Menos planilha. Mais aluno treinando.");
    const hero = heading.closest("section") as HTMLElement;
    const tiles = hero.querySelectorAll(".bento-tile");
    expect(tiles).toHaveLength(4);
    expect(tiles[0]).toContainElement(heading);
    expect(
      within(tiles[1] as HTMLElement).getByRole("img", {
        name: /treino de hoje/,
      }),
    ).toBeInTheDocument();
    expect(tiles[2]).toHaveTextContent("30 dias grátis");
    expect(tiles[3]).toHaveTextContent("aluno não paga");
    const coach = within(hero).getByRole("link", {
      name: /^Quero meu acesso antecipado/,
    });
    expect(coach).toHaveAttribute("href", "#acesso-antecipado");
    expect(coach).toHaveClass("bento-pill", "min-h-14");
    const icon = coach.querySelector("svg") as SVGElement;
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).toHaveAttribute("viewBox", "0 0 256 256");
    expect(within(hero).getByText("30 dias grátis, sem cartão")).toBeVisible();
    expect(
      within(hero).getByRole("link", { name: /Ver como funciona/ }),
    ).toHaveAttribute("href", "#como-funciona");
    expect(within(hero).queryByRole("link", { name: /Sou aluno/ })).toBeNull();
  });

  it("renders a row of four stat tiles after the hero", () => {
    render(<BentoPage />);
    const stats = within(
      screen.getByRole("list", { name: "Em números" }),
    ).getAllByRole("listitem");
    expect(stats).toHaveLength(4);
    expect(stats[0]).toHaveTextContent("Treino montado em minutos");
  });

  it("renders the problem as three tiles with an icon square each", () => {
    render(<BentoPage />);
    const tiles = within(sectionOf("problema-titulo")).getAllByRole("listitem");
    expect(tiles).toHaveLength(3);
    for (const tile of tiles) {
      expect(tile.querySelector(".bento-icon")).not.toBeNull();
    }
  });

  it("renders the differentiators as mixed tiles with one coral highlight", () => {
    render(<BentoPage />);
    const grid = sectionOf("diferenciais-titulo");
    expect(grid).toHaveAttribute("id", "diferenciais");
    const tiles = within(grid).getAllByRole("listitem");
    expect(tiles).toHaveLength(6);
    expect(
      tiles.filter((tile) => tile.classList.contains("bento-tile-highlight")),
    ).toHaveLength(1);
    expect(
      tiles.some((tile) => tile.classList.contains("bento-tile-wide")),
    ).toBe(true);
    expect(within(grid).getAllByText("Em breve").length).toBeGreaterThan(0);
    expect(grid).toHaveTextContent("Radar de retenção.");
  });

  it("renders the three how-it-works steps as tiles with a mockup each", () => {
    render(<BentoPage />);
    const steps = within(
      document.getElementById("como-funciona") as HTMLElement,
    ).getAllByRole("listitem");
    expect(steps).toHaveLength(3);
    for (const step of steps) {
      expect(step).toHaveClass("bento-tile");
      expect(within(step).getByRole("img")).toBeInTheDocument();
    }
    expect(steps[0]).toHaveTextContent("Monte a ficha uma vez.");
  });

  it("shows the app as a phone tile beside a panel tile", () => {
    render(<BentoPage />);
    const app = document.getElementById("app-do-aluno") as HTMLElement;
    expect(
      within(app).getByRole("img", { name: /painel/ }),
    ).toBeInTheDocument();
    expect(app.querySelectorAll(".bento-tile").length).toBeGreaterThanOrEqual(
      2,
    );
  });

  it("puts the final call to action in a violet tile", () => {
    render(<BentoPage />);
    expect(
      document.querySelector("#acesso-antecipado .bento-cta-tile"),
    ).not.toBeNull();
  });
});
