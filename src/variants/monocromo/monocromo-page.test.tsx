import { readdirSync, readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MonocromoPage } from "./monocromo-page";

type FontOptions = { src: { path: string }[]; variable: string };

const fontCalls = vi.hoisted(() => [] as FontOptions[]);

vi.mock("next/font/local", () => ({
  default: (options: FontOptions) => {
    fontCalls.push(options);
    return { variable: options.variable };
  },
}));

const chromaOf = (source: string) => {
  const hexes = source.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi) ?? [];
  const rgbs = source.match(/rgb\([^)]*\)/gi) ?? [];
  return [
    ...hexes.filter((hex) => {
      const full =
        hex.length === 4
          ? `#${[...hex.slice(1)].map((c) => c + c).join("")}`
          : hex;
      return !(
        full.slice(1, 3) === full.slice(3, 5) &&
        full.slice(3, 5) === full.slice(5, 7)
      );
    }),
    ...rgbs.filter((rgb) => new Set(rgb.match(/\d+/g)?.slice(0, 3)).size > 1),
  ];
};

const modelo1Css = () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  return [...css.matchAll(/\[data-theme="modelo-1"\][^{]*\{/g)].map((match) => {
    let depth = 0;
    const start = match.index ?? 0;
    for (let index = start; index < css.length; index++) {
      if (css[index] === "{") depth++;
      if (css[index] === "}" && --depth === 0)
        return css.slice(start, index + 1);
    }
    return "";
  });
};

describe("MonocromoPage", () => {
  it("wraps the page in the modelo-1 theme with one h1", () => {
    const { container } = render(<MonocromoPage />);
    expect(container.firstElementChild).toHaveAttribute(
      "data-theme",
      "modelo-1",
    );
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(document.querySelectorAll("script")).toHaveLength(2);
  });

  it("loads Archivo 800 and 400 on the page root", () => {
    const { container } = render(<MonocromoPage />);
    expect(
      fontCalls.flatMap((options) =>
        options.src.map((source) => source.path.split("/").pop()),
      ),
    ).toEqual(["archivo-latin-800.woff2", "archivo-latin-400.woff2"]);
    for (const options of fontCalls) {
      expect(container.firstElementChild?.className).toContain(
        options.variable,
      );
    }
  });

  it("imports Archivo only from the monocromo page", () => {
    const users = readdirSync("src", { recursive: true, encoding: "utf8" })
      .filter((file) => /\.tsx?$/.test(file) && !file.includes(".test."))
      .filter((file) =>
        readFileSync(`src/${file}`, "utf8").includes("archivo-latin"),
      );
    expect(users).toEqual(["variants/monocromo/monocromo-page.tsx"]);
  });

  it("carries no hue in the monocromo files, the theme scope or the icons", () => {
    const blocks = modelo1Css();
    expect(blocks.length).toBeGreaterThan(1);
    for (const block of blocks) expect(chromaOf(block)).toEqual([]);
    for (const file of readdirSync("src/variants/monocromo")) {
      if (file.includes(".test.")) continue;
      expect(
        chromaOf(readFileSync(`src/variants/monocromo/${file}`, "utf8")),
        file,
      ).toEqual([]);
    }
    expect(
      chromaOf(readFileSync("src/components/icons/lucide.tsx", "utf8")),
    ).toEqual([]);
    expect(chromaOf("#ff5b14 rgb(1 2 3) #0a0a0a rgb(9 9 9)")).toEqual([
      "#ff5b14",
      "rgb(1 2 3)",
    ]);
  });

  it("sends Sou personal and Sou aluno from the hero, the sticky bar and the final CTA", () => {
    render(<MonocromoPage />);
    for (const [name, href] of [
      [/^Sou personal/, "#acesso-antecipado"],
      [/^Sou aluno/, "#lista-aluno"],
    ] as const) {
      const links = screen.getAllByRole("link", { name });
      expect(links.length).toBeGreaterThanOrEqual(2);
      for (const link of links) expect(link).toHaveAttribute("href", href);
    }
    expect(
      screen.getByRole("link", { name: /Quero o app no meu celular/ }),
    ).toHaveAttribute("href", "#lista-aluno");
    expect(
      screen.getByText("Personal monta e acompanha. Aluno treina e evolui."),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", {
        name: "Personal monta. Aluno treina. Os dois evoluem.",
      }),
    ).toBeVisible();
  });

  it("renders both forms and the shared sections", () => {
    render(<MonocromoPage />);
    expect(
      document.querySelector('#lista-aluno form[data-audience="athlete"]'),
    ).not.toBeNull();
    expect(
      document.querySelector('#acesso-antecipado form[data-audience="coach"]'),
    ).not.toBeNull();
    for (const id of [
      "como-funciona",
      "app-do-aluno",
      "diferenciais",
      "perguntas",
    ]) {
      expect(document.getElementById(id), id).not.toBeNull();
    }
    expect(
      document.querySelectorAll("[aria-labelledby=problema-titulo] li svg"),
    ).toHaveLength(3);
  });
});
