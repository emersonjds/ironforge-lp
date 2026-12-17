import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VitrinePage } from "./vitrine-page";

vi.mock("next/font/local", () => ({
  default: (options: { variable: string }) => ({ variable: options.variable }),
}));

const SECTION_TITLES = [
  "Você monta no painel. Seu aluno treina no app.",
  "Um clique no painel, uma tela no celular",
  "Quanto custa por aluno na sua carteira?",
  "Veja o app do aluno no seu celular agora",
  "Testado com uma carteira de 200+ alunos",
  "Dúvidas de quem atende muitos alunos",
  "Sua carteira inteira, um painel só",
];

const RESULTS = [
  ["15", "R$ 2,66", "R$ 3,33", "30 min"],
  ["40", "R$ 1,00", "R$ 1,25", "1h20"],
  ["100", "R$ 0,40", "R$ 0,50", "3h20"],
  ["200", "R$ 0,20", "R$ 0,25", "6h40"],
];

describe("VitrinePage", () => {
  it("loads Figtree only, on the vitrine theme root", () => {
    const { container } = render(<VitrinePage />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute("data-theme", "modelo-4");
    expect(root?.className).toContain("--font-figtree-local");
    expect(root?.className).not.toMatch(/bricolage/);
  });

  it("renders the spec sections in order", () => {
    render(<VitrinePage />);
    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);
    expect([
      screen.getByRole("heading", { level: 1 }).textContent,
      ...titles,
    ]).toEqual(SECTION_TITLES);
    expect(document.getElementById("como-funciona")).toHaveTextContent(
      SECTION_TITLES[1],
    );
    expect(document.getElementById("acesso-antecipado")).toHaveTextContent(
      SECTION_TITLES[6],
    );
  });

  it("puts the mark and the compact pill in the header", () => {
    render(<VitrinePage />);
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
    render(<VitrinePage />);
    const primaries = screen.getAllByRole("link", {
      name: "Quero meu acesso antecipado",
    });
    const slots = primaries.map(
      (link) =>
        link.closest("[data-cta]")?.getAttribute("data-cta") ?? "missing",
    );
    expect(slots).toEqual(["hero", "calculator", "proof", "sticky"]);
    for (const link of primaries) {
      expect(link).toHaveAttribute("href", "#acesso-antecipado");
    }
    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    expect(
      within(hero as HTMLElement).getByRole("link", {
        name: "Ver como funciona",
      }),
    ).toHaveAttribute("href", "#como-funciona");
    expect(
      within(hero as HTMLElement).getByText("30 dias grátis, sem cartão"),
    ).toBeInTheDocument();
  });

  it("only uses pill-shaped buttons and links", () => {
    render(<VitrinePage />);
    const shaped = document.querySelectorAll(
      'a[href="#acesso-antecipado"], a[href="#como-funciona"], button',
    );
    for (const element of shaped) {
      if (element.closest("[data-slot=lead-form], nav")) continue;
      expect(element.className, element.textContent ?? "").toContain(
        "rounded-full",
      );
    }
    const css = readFileSync("src/app/globals.css", "utf8");
    const scope = css.slice(css.indexOf('[data-theme="modelo-4"] {'));
    expect(scope).toMatch(
      /\[data-slot="lead-form"\] :is\(button, label\)[^}]*border-radius: 999px/,
    );
  });

  it("offers the calculator radios with every result in the DOM", () => {
    render(<VitrinePage />);
    const band = document.getElementById("precos") as HTMLElement;
    const group = within(band).getByRole("group", {
      name: "Quantos alunos você atende?",
    });
    for (const [students] of RESULTS) {
      expect(within(group).getByRole("radio", { name: students })).toBeTruthy();
    }
    expect(within(group).getByRole("radio", { name: "40" })).toBeChecked();
    for (const [students, essencial, pro, time] of RESULTS) {
      const block = band.querySelector(`[data-n="${students}"]`);
      expect(block).toHaveTextContent(essencial);
      expect(block).toHaveTextContent(pro);
      expect(block).toHaveTextContent(time);
    }
    expect(band.querySelector("[aria-live=polite]")).not.toBeNull();
  });

  it("shows the demo QR, the store badges and the drawn connector", () => {
    render(<VitrinePage />);
    expect(document.querySelector('img[src="/qr/demo.svg"]')).not.toBeNull();
    expect(
      screen.getAllByRole("link", { name: "Baixar na App Store" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "Disponível no Google Play" }).length,
    ).toBeGreaterThan(0);
    expect(document.querySelector(".vitrine-connector path")).not.toBeNull();
    expect(screen.getByText(/Registro de série em um toque/)).toHaveTextContent(
      "em breve",
    );
  });

  it("points the hero connector at the phone with an arrowhead", () => {
    render(<VitrinePage />);
    const path = document.querySelector(".vitrine-connector path");
    expect(path?.getAttribute("marker-end")).toBe("url(#vitrine-arrowhead)");
    expect(document.getElementById("vitrine-arrowhead")?.tagName).toBe(
      "marker",
    );
  });

  it("lays each pair out as panel, arrow, phone with captions under screens", () => {
    render(<VitrinePage />);
    const pairs = document.querySelectorAll(".vitrine-pair");
    expect(pairs).toHaveLength(3);
    for (const pair of pairs) {
      expect(
        [...pair.children].map(
          (child) => child.getAttribute("class")?.split(" ")[0],
        ),
      ).toEqual([
        "vitrine-pair-trainer",
        "vitrine-arrow",
        "vitrine-pair-student",
      ]);
    }
    const css = readFileSync("src/app/globals.css", "utf8");
    const scope = css.slice(css.indexOf('[data-theme="modelo-4"] {'));
    expect(scope).toMatch(
      /\.vitrine-pair \{[^}]*grid-template-columns: minmax\(0, 55fr\) auto minmax\(0, 45fr\)/,
    );
  });

  it("splits the calculator band into question and result columns", () => {
    render(<VitrinePage />);
    const band = document.getElementById("precos") as HTMLElement;
    const result = band.querySelector(".calc-result") as HTMLElement;
    expect(result).not.toBeNull();
    expect(result.querySelector("[data-cta=calculator]")).not.toBeNull();
    for (const row of result.querySelectorAll(".calc-row")) {
      expect(row.querySelectorAll(".calc-figures > .calc-figure")).toHaveLength(
        2,
      );
    }
  });

  it("keeps the lead form two-step", () => {
    render(<VitrinePage />);
    const form = document.getElementById("acesso-antecipado") as HTMLElement;
    expect(
      within(form).getByRole("button", { name: "Continuar" }),
    ).toBeInTheDocument();
  });
});
