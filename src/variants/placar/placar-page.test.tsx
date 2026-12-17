import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HomePage } from "@/app/home-page";
import { PLANS } from "@/content/product";

vi.mock("next/font/local", () => ({
  default: (options: { variable: string }) => ({ variable: options.variable }),
}));

const SECTION_TITLES = [
  "Sua ficha chega para 200 alunos numa atribuição só.",
  "Planilha, PDF e WhatsApp não são um sistema.",
  "O placar da sua semana com 40 alunos",
  "Três movimentos e a turma está treinando",
  "Quem já trocou a planilha",
  "Preço no placar, sem letra miúda",
  "Dúvidas de quem está decidindo",
  "Vire o placar a partir desta semana",
];

const ROUNDS = [
  ["Enviar o treino da semana", "40 mensagens", "1 atribuição"],
  ["Aluno achar o treino do dia", "1 pergunta por aluno", "0, abre no app"],
  ["Treino feito pela metade", "não conta", "conta na frequência"],
  ["Vídeo do exercício", "link solto", "em cada exercício"],
  ["Tempo por semana*", "~1h20", "minutos"],
];

describe("Placar home page", () => {
  it("loads Inter only, on the placar theme root", () => {
    const { container } = render(<HomePage />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute("data-theme", "placar");
    expect(root?.className).toContain("--font-inter-local");
    expect(root?.className).not.toMatch(/anton/);
  });

  it("renders the spec sections in order", () => {
    render(<HomePage />);
    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);
    expect([
      screen.getByRole("heading", { level: 1 }).textContent,
      ...titles,
    ]).toEqual(SECTION_TITLES);
    expect(document.getElementById("como-funciona")).toHaveTextContent(
      SECTION_TITLES[2],
    );
    expect(document.getElementById("precos")).toHaveTextContent(
      SECTION_TITLES[5],
    );
    expect(document.getElementById("acesso-antecipado")).toHaveTextContent(
      SECTION_TITLES[7],
    );
  });

  it("puts the mark and the compact pill in the header", () => {
    render(<HomePage />);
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
    render(<HomePage />);
    const primaries = screen.getAllByRole("link", {
      name: "Quero meu acesso antecipado",
    });
    expect(
      primaries.map(
        (link) => link.closest("[data-cta]")?.getAttribute("data-cta") ?? "",
      ),
    ).toEqual(["hero", "scoreboard", "prices", "sticky"]);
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
    render(<HomePage />);
    const shaped = document.querySelectorAll(
      'a[href="#acesso-antecipado"], a[href="#como-funciona"], button',
    );
    for (const element of shaped) {
      if (element.closest("[data-slot=lead-form], nav")) continue;
      expect(element.className, element.textContent ?? "").toContain(
        "rounded-full",
      );
      expect(element.className).not.toMatch(/rounded-\[2px\]|cta-primary/);
    }
    const css = readFileSync("src/app/globals.css", "utf8");
    const scope = css.slice(css.indexOf('[data-theme="placar"] {'));
    expect(scope).toMatch(
      /\[data-slot="lead-form"\] :is\(button, label\)[^}]*border-radius: 999px/,
    );
  });

  it("plays each scoreboard round, enemy against IronForge", () => {
    render(<HomePage />);
    const board = document.getElementById("como-funciona") as HTMLElement;
    const rows = board.querySelectorAll("[data-round]");
    expect(rows).toHaveLength(ROUNDS.length);
    ROUNDS.forEach(([round, enemy, ironforge], index) => {
      expect(rows[index]).toHaveTextContent(round);
      expect(rows[index].querySelector("[data-side=enemy]")).toHaveTextContent(
        enemy,
      );
      expect(
        rows[index].querySelector("[data-side=ironforge]"),
      ).toHaveTextContent(ironforge);
    });
    expect(board).toHaveTextContent("Planilha + WhatsApp");
  });

  it("prices every plan from PLANS with a monthly and annual toggle", () => {
    render(<HomePage />);
    const board = document.getElementById("precos") as HTMLElement;
    const group = within(board).getByRole("group", { name: "Cobrança" });
    expect(within(group).getByRole("radio", { name: "Mensal" })).toBeChecked();
    expect(
      within(group).getByRole("radio", { name: "Anual (pague 10, use 12)" }),
    ).not.toBeChecked();
    for (const plan of PLANS) {
      const row = board.querySelector(`[data-plan="${plan.name}"]`);
      expect(row).toHaveTextContent(plan.monthly);
      expect(row).toHaveTextContent(plan.annual);
    }
    expect(board.querySelector('[data-plan="Pro"]')).toHaveTextContent(
      "Recomendado",
    );
  });

  it("tags the one-tap log as coming soon and keeps the form two-step", () => {
    render(<HomePage />);
    expect(screen.getByText(/1 toque por série/)).toHaveTextContent("em breve");
    expect(
      screen.getByText("Veja a constância dos alunos"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Parcial conta ✓/)).not.toBeInTheDocument();
    const form = document.getElementById("acesso-antecipado") as HTMLElement;
    expect(
      within(form).getByRole("button", { name: "Continuar" }),
    ).toBeInTheDocument();
  });

  const placarScope = () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    return css.slice(css.indexOf('[data-theme="placar"] {\n  background'));
  };

  it("keeps every price on one line", () => {
    expect(placarScope()).toMatch(/\.placar-price \{[^}]*white-space: nowrap/);
  });

  it("styles the lead form buttons through the placar theme hook", () => {
    expect(placarScope()).toMatch(
      /\[data-slot="lead-form"\] button \{[^}]*font-weight: 700/,
    );
  });

  it("keeps photos out of the hero", () => {
    render(<HomePage />);
    expect(document.querySelector("main section")?.querySelector("img")).toBe(
      null,
    );
  });
});
