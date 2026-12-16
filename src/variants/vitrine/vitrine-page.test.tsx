import { readdirSync, readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VitrinePage } from "./vitrine-page";

type FontOptions = { src: { path: string }[]; variable: string };

const fontCalls = vi.hoisted(() => [] as FontOptions[]);

vi.mock("next/font/local", () => ({
  default: (options: FontOptions) => {
    fontCalls.push(options);
    return { variable: options.variable };
  },
}));

const GREEN =
  /forest|mint|lime|brand-|fraunces|dm-sans|#1b4332|#74c69d|#d8f3dc|#2d6a4f|#f6f8f5|#c6f432/i;

describe("VitrinePage", () => {
  it("wraps the page in the vitrine theme", () => {
    const { container } = render(<VitrinePage />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-4",
    );
  });

  it("loads Bricolage Grotesque and Figtree on the page root", () => {
    const { container } = render(<VitrinePage />);
    const files = fontCalls.flatMap((options) =>
      options.src.map((source) => source.path.split("/").pop()),
    );
    expect(files).toEqual([
      "bricolage-grotesque-latin-800.woff2",
      "figtree-latin-400.woff2",
    ]);
    for (const options of fontCalls) {
      expect(container.firstElementChild?.className).toContain(
        options.variable,
      );
    }
  });

  it("keeps green, lime and the old fonts out of the vitrine files and scope", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const start = css.indexOf('[data-theme="modelo-4"] {');
    const scope = css.slice(start);
    expect(start).toBeGreaterThan(-1);
    expect(scope).not.toMatch(GREEN);
    for (const file of readdirSync("src/variants/vitrine")) {
      if (file.includes(".test.")) continue;
      expect(
        readFileSync(`src/variants/vitrine/${file}`, "utf8"),
        file,
      ).not.toMatch(GREEN);
    }
  });

  it("renders the split hero with the credential card and the hero phone", () => {
    render(<VitrinePage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Menos planilha. Mais aluno treinando.");
    const hero = heading.closest("section") as HTMLElement;
    expect(hero).toHaveTextContent("Personal parceiro");
    expect(hero).toHaveTextContent(
      "Monta, entrega e acompanha tudo no IronForge",
    );
    expect(hero.querySelector("img:not([role])")).toBeNull();
    expect(
      within(hero).getByRole("img", { name: /treino de hoje/ }),
    ).toBeInTheDocument();
    expect(
      within(hero).getByRole("link", { name: /Quero meu acesso antecipado/ }),
    ).toHaveAttribute("href", "#acesso-antecipado");
  });

  it("renders three persona cards with a label, a quote and an answer", () => {
    render(<VitrinePage />);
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
    render(<VitrinePage />);
    const steps = within(
      document.getElementById("como-funciona") as HTMLElement,
    ).getAllByRole("listitem");
    expect(steps).toHaveLength(3);
    for (const step of steps) {
      expect(within(step).getByRole("img")).toBeInTheDocument();
    }
  });
});
