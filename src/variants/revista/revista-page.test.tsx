import { readdirSync, readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RevistaPage } from "./revista-page";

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

describe("RevistaPage", () => {
  it("wraps the page in the revista theme", () => {
    const { container } = render(<RevistaPage />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-5",
    );
  });

  it("loads Syne and IBM Plex Mono on the page root", () => {
    const { container } = render(<RevistaPage />);
    const files = fontCalls.flatMap((options) =>
      options.src.map((source) => source.path.split("/").pop()),
    );
    expect(files).toEqual([
      "syne-latin-800.woff2",
      "ibm-plex-mono-latin-400.woff2",
    ]);
    for (const options of fontCalls) {
      expect(container.firstElementChild?.className).toContain(
        options.variable,
      );
    }
  });

  it("keeps green, lime and the old fonts out of the revista files and scope", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const start = css.indexOf('[data-theme="modelo-5"] {');
    const scope = css.slice(start);
    expect(start).toBeGreaterThan(-1);
    expect(scope).not.toMatch(GREEN);
    for (const file of readdirSync("src/variants/revista")) {
      if (file.includes(".test.")) continue;
      expect(
        readFileSync(`src/variants/revista/${file}`, "utf8"),
        file,
      ).not.toMatch(GREEN);
    }
  });

  it("renders the outlined masthead h1 with a filled first word and the trainer call to action", () => {
    render(<RevistaPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Menos planilha. Mais aluno treinando.");
    expect(heading.querySelector(".revista-fill")).toHaveTextContent("Menos");
    const hero = heading.closest("section") as HTMLElement;
    expect(hero).toHaveTextContent("Nº 01 / TREINO / PERSONAL / ALUNO");
    expect(
      within(hero).getByRole("img", { name: /treino de hoje/ }),
    ).toBeInTheDocument();
    expect(
      within(hero).getByRole("link", { name: /Quero meu acesso antecipado/ }),
    ).toHaveAttribute("href", "#acesso-antecipado");
    expect(hero).toHaveTextContent("30 dias grátis, sem cartão");
    expect(
      within(hero).getByRole("link", { name: "Ver como funciona" }),
    ).toHaveAttribute("href", "#como-funciona");
    expect(document.body).not.toHaveTextContent("Sou aluno");
    expect(document.getElementById("lista-aluno")).toBeNull();
  });

  it("numbers the three problems 01 to 03 with a quote and an answer", () => {
    render(<RevistaPage />);
    const rows = within(
      document.querySelector(
        "[aria-labelledby=problema-titulo]",
      ) as HTMLElement,
    ).getAllByRole("listitem");
    expect(
      rows.map((row) => row.querySelector(".revista-numeral")?.textContent),
    ).toEqual(["01", "02", "03"]);
    for (const row of rows) {
      expect(row.querySelector("blockquote")).not.toBeNull();
    }
  });

  it("puts the three how-it-works panels on the horizontal sticky track", () => {
    render(<RevistaPage />);
    const track = document.querySelector(
      "#como-funciona .revista-track",
    ) as HTMLElement;
    const panels = within(track).getAllByRole("listitem");
    expect(panels).toHaveLength(3);
    for (const panel of panels) {
      expect(within(panel).getByRole("img")).toBeInTheDocument();
    }
  });
});
