import { readdirSync, readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BentoPage } from "./bento-page";

vi.mock("next/font/local", () => ({
  default: (options: { variable: string }) => ({ variable: options.variable }),
}));

const SECTION_TITLES = [
  "Menos tempo com planilha. Mais tempo com aluno.",
  "Quantas dessas você vive hoje?",
  "Constância vale mais que treino perfeito",
  "O que vem a seguir",
  "Um preço para cada fase da carteira",
  "Marcou alguma? Comece pelo acesso antecipado.",
];

const PAINS = [
  "Copio a mesma ficha para vários alunos",
  "Aluno pergunta no WhatsApp qual é o treino",
  "Mando vídeo de exercício por link solto",
  "Aluno some quando falta um treino",
  "Monto dieta em outro arquivo",
];

const CSS = readFileSync("src/app/globals.css", "utf8");
const BENTO_SCOPE = [
  ...CSS.matchAll(/\[data-theme="modelo-6"\] \{[\s\S]*?\n\}\n/g),
]
  .map((match) => match[0])
  .join("\n");
const BENTO_FILES = readdirSync("src/variants/bento")
  .filter((file) => !file.endsWith(".test.tsx"))
  .map((file) => readFileSync(`src/variants/bento/${file}`, "utf8"))
  .join("\n");

const isPinkOrCoral = (hex: string) => {
  const [red, green, blue] = [1, 3, 5].map(
    (index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255,
  );
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  if (max - min < 0.25 || max !== red) return false;
  const hue = (60 * (green - blue)) / (max - min);
  return Math.abs(hue) <= 45;
};

describe("BentoPage", () => {
  it("loads Manrope only, on the bento theme root", () => {
    const { container } = render(<BentoPage />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute("data-theme", "modelo-6");
    expect(root?.className).toContain("--font-manrope-local");
    expect(root?.className).not.toMatch(/space|grotesk/i);
  });

  it("renders the spec sections in order", () => {
    render(<BentoPage />);
    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);
    expect([
      screen.getByRole("heading", { level: 1 }).textContent,
      ...titles,
    ]).toEqual(SECTION_TITLES);
    expect(document.getElementById("diagnostico")).toHaveTextContent(
      SECTION_TITLES[1],
    );
    expect(
      document.getElementById("como-funciona")?.querySelectorAll("[data-tile]"),
    ).toHaveLength(7);
    expect(document.getElementById("acesso-antecipado")).toHaveTextContent(
      SECTION_TITLES[5],
    );
  });

  it("puts the mark and the compact pill in the header", () => {
    render(<BentoPage />);
    const header = screen.getByRole("banner");
    expect(
      within(header).getByRole("link", { name: "IronForge, início" }),
    ).toHaveAttribute("href", "#topo");
    expect(header.querySelector("svg polygon")).not.toBeNull();
    expect(
      within(header).getByRole("link", { name: "Acesso antecipado" }),
    ).toHaveAttribute("href", "#acesso-antecipado");
  });

  it("places one primary pill per CTA slot", () => {
    render(<BentoPage />);
    const slots = screen
      .getAllByRole("link", { name: "Quero meu acesso antecipado" })
      .map((link) => {
        expect(link).toHaveAttribute("href", "#acesso-antecipado");
        return link.closest("[data-cta]")?.getAttribute("data-cta");
      });
    expect(slots).toEqual(["hero", "grid", "pro", "sticky"]);
    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    expect(
      within(hero as HTMLElement).getByRole("link", {
        name: "Ver como funciona",
      }),
    ).toHaveAttribute("href", "#diagnostico");
  });

  it("wires each of the 5 quiz checkboxes to its tile", () => {
    render(<BentoPage />);
    const quiz = document.getElementById("diagnostico") as HTMLElement;
    PAINS.forEach((pain, index) => {
      const box = within(quiz).getByRole("checkbox", { name: pain });
      const number = index + 1;
      expect(box).toHaveAttribute("id", `q${number}`);
      expect(
        document.querySelector(`[data-tile="t${number}"]`),
      ).toHaveTextContent("Resolve isso");
      expect(CSS).toContain(
        `:has(#q${number}:checked) [data-tile="t${number}"]`,
      );
    });
    expect(within(quiz).getAllByRole("checkbox")).toHaveLength(5);
  });

  it("counts the ticks in a polite live region", () => {
    render(<BentoPage />);
    const result = document.querySelector("[aria-live='polite']");
    expect(result).toHaveTextContent(
      "Você marcou de 5. Cada uma tem resposta aqui embaixo.",
    );
    expect(result?.querySelector("[data-counter]")).not.toBeNull();
    expect(result).toHaveTextContent(
      "Marque pelo menos uma e veja o que muda.",
    );
    expect(BENTO_SCOPE).toContain("counter(dor)");
  });

  it("tags the one-tap log as coming soon", () => {
    render(<BentoPage />);
    expect(
      screen.getAllByText("Registro em um toque · em breve").length,
    ).toBeGreaterThan(0);
    expect(document.body).not.toHaveTextContent(/registra a série em um toque/);
  });

  it("draws every button and button-like link as a pill", () => {
    const { container } = render(<BentoPage />);
    const shaped = container.querySelectorAll(
      "a.bg-primary:not([href='#conteudo']), a[class*='border-'], button",
    );
    expect(shaped.length).toBeGreaterThan(4);
    for (const element of shaped) {
      if (element.closest('[data-slot="lead-form"]')) continue;
      expect(element.className, element.textContent ?? "").toContain(
        "rounded-full",
      );
    }
  });

  it("uses no pink or coral in the bento files or theme scope", () => {
    const hexes = `${BENTO_FILES}\n${BENTO_SCOPE}`.match(/#[0-9a-f]{6}\b/gi);
    expect(hexes?.length).toBeGreaterThan(5);
    expect(hexes?.filter(isPinkOrCoral)).toEqual([]);
    expect(isPinkOrCoral("#ff5c8a")).toBe(true);
    expect(isPinkOrCoral("#ff5b14")).toBe(true);
    expect(isPinkOrCoral("#5b3df5")).toBe(false);
  });
});
