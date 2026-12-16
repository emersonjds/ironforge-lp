import { readdirSync, readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EstudioPage } from "./estudio-page";

type FontOptions = { src: { path: string }[]; variable: string };

const fontCalls = vi.hoisted(() => [] as FontOptions[]);

vi.mock("next/font/local", () => ({
  default: (options: FontOptions) => {
    fontCalls.push(options);
    return { variable: options.variable };
  },
}));

const GREEN =
  /forest|mint|lime|brand-|#1b4332|#74c69d|#d8f3dc|#2d6a4f|#f6f8f5/i;

describe("EstudioPage", () => {
  it("wraps the page in the estudio theme", () => {
    const { container } = render(<EstudioPage />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "estudio",
    );
  });

  it("loads DM Sans and only the italic Fraunces on the page root", () => {
    const { container } = render(<EstudioPage />);
    const files = fontCalls.flatMap((options) =>
      options.src.map((source) => source.path.split("/").pop()),
    );
    expect(files).toEqual([
      "fraunces-latin-500-italic.woff2",
      "dm-sans-latin-400.woff2",
    ]);
    for (const options of fontCalls) {
      expect(container.firstElementChild?.className).toContain(
        options.variable,
      );
    }
  });

  it("keeps green out of the estudio components and CSS scope", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const start = css.indexOf('[data-theme="estudio"] {');
    const scope = css.slice(start, css.indexOf("@keyframes bento-rise", start));
    expect(start).toBeGreaterThan(-1);
    expect(scope).not.toMatch(GREEN);
    for (const file of readdirSync("src/variants/estudio")) {
      if (file.includes(".test.")) continue;
      expect(
        readFileSync(`src/variants/estudio/${file}`, "utf8"),
        file,
      ).not.toMatch(GREEN);
    }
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
