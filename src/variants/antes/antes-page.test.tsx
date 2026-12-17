import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Model5, { metadata } from "@/app/modelo-5/page";
import { AntesPage } from "./antes-page";

vi.mock("next/font/local", () => ({
  default: (options: { variable: string }) => ({ variable: options.variable }),
}));

const SECTION_TITLES = [
  "Mesmos alunos. Outra semana.",
  "A ficha da semana para todos os alunos.",
  "O aluno que sumiu sem ninguém perceber.",
  "Treino pela metade ainda é treino.",
  "O que muda, com nota de rodapé.",
  "Quanto custa e outras dúvidas",
  "Fique com o “com”. 30 dias para comparar.",
];

const STATS = [
  ["1h20", "1", "por semana de volta, com 40 alunos"],
  [
    "1",
    "2",
    "atribuição para a turma inteira, em vez de uma mensagem por aluno",
  ],
  ["200+", "3", "alunos de um personal no piloto"],
  [
    "82%",
    "4",
    "dos treinos começados terminam registrados, inteiros ou parciais",
  ],
];

describe("AntesPage", () => {
  it("loads Nunito only, on the modelo-5 theme root", () => {
    const { container } = render(<AntesPage />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute("data-theme", "modelo-5");
    expect(root?.className).toContain("--font-nunito-local");
  });

  it("renders the spec sections in order", () => {
    render(<AntesPage />);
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
    render(<AntesPage />);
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
    render(<AntesPage />);
    const primaries = screen.getAllByRole("link", {
      name: "Quero meu acesso antecipado",
    });
    expect(
      primaries.map(
        (link) =>
          link.closest("[data-cta]")?.getAttribute("data-cta") ?? "missing",
      ),
    ).toEqual(["hero", "constancia", "price", "sticky"]);
    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    expect(
      within(hero as HTMLElement).getByRole("link", {
        name: "Ver como funciona",
      }),
    ).toHaveAttribute("href", "#como-funciona");
  });

  it("toggles the week with a radio pair, Com checked by default", () => {
    render(<AntesPage />);
    const group = screen.getByRole("group", { name: "Veja sua semana" });
    const without = within(group).getByRole("radio", { name: "Sem IronForge" });
    const withIt = within(group).getByRole("radio", { name: "Com IronForge" });
    expect(without).toHaveAttribute("id", "sem");
    expect(without).not.toBeChecked();
    expect(withIt).toHaveAttribute("id", "com");
    expect(withIt).toBeChecked();
    expect(group.closest("main")).not.toBeNull();
    expect(screen.getByText("Mostrando: com IronForge")).toBeInTheDocument();
    expect(screen.getByText("Mostrando: sem IronForge")).toBeInTheDocument();
  });

  it("keeps both the before and after states in the DOM for every flip area", () => {
    render(<AntesPage />);
    const areas = document.querySelectorAll(".ba");
    expect(areas.length).toBeGreaterThanOrEqual(4);
    for (const area of areas) {
      expect(area.querySelector('[data-state="sem"]')).not.toBeNull();
      expect(area.querySelector('[data-state="com"]')).not.toBeNull();
    }
    for (const text of [
      "Uma aba por aluno.",
      "Uma atribuição só.",
      "Você descobre três semanas depois.",
      "Você vê quem treinou.",
      "Fez metade? Não conta.",
      "Parcial conta na frequência.",
      "Radar de retenção · em breve",
    ]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });

  it("shows four footnoted stats and the notes list", () => {
    render(<AntesPage />);
    const items = document.querySelectorAll(".ba-stats > li");
    expect(items).toHaveLength(4);
    items.forEach((item, index) => {
      const [value, note, label] = STATS[index];
      const ref = within(item as HTMLElement).getByRole("link", {
        name: `Nota ${note}`,
      });
      expect(ref).toHaveAttribute("href", `#nota-${note}`);
      expect(ref).toHaveAttribute("id", `ref-${note}`);
      expect(ref.closest("sup")).not.toBeNull();
      expect(item).toHaveTextContent(`${value}${note}`);
      expect(item).toHaveTextContent(label);
    });
    const notes = screen.getByRole("heading", { name: "Notas" })
      .nextElementSibling as HTMLElement;
    const noteItems = within(notes).getAllByRole("listitem");
    expect(noteItems).toHaveLength(4);
    noteItems.forEach((item, index) => {
      expect(item).toHaveAttribute("id", `nota-${index + 1}`);
      expect(
        within(item).getByRole("link", { name: "Voltar ao número" }),
      ).toHaveAttribute("href", `#ref-${index + 1}`);
    });
    expect(noteItems[3]).toHaveTextContent("Placeholder para aprovação.");
  });

  it("only uses pill-shaped buttons and links", () => {
    render(<AntesPage />);
    const shaped = document.querySelectorAll(
      'a[href="#acesso-antecipado"], a[href="#como-funciona"], button, [type=radio]',
    );
    for (const element of shaped) {
      if (element.closest("[data-slot=lead-form], nav")) continue;
      expect(element.className, element.textContent ?? "").toContain(
        "rounded-full",
      );
    }
    const css = readFileSync("src/app/globals.css", "utf8");
    const scope = css.slice(css.indexOf('[data-theme="modelo-5"] {'));
    expect(scope).toMatch(
      /\[data-slot="lead-form"\] :is\(button, label\)[^}]*border-radius: 999px/,
    );
  });

  it("keeps the two-step form, five FAQ picks and the price line", () => {
    render(<AntesPage />);
    const form = document.getElementById("acesso-antecipado") as HTMLElement;
    expect(
      within(form).getByRole("button", { name: "Continuar" }),
    ).toBeInTheDocument();
    expect(document.querySelectorAll("details")).toHaveLength(5);
    expect(document.getElementById("precos")).toHaveTextContent(
      "Grátis até 2 alunos · Essencial R$ 39,90/mês · Pro R$ 49,90/mês com turma inteira.",
    );
  });

  it("serves the route noindex with the canonical on /", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.alternates).toEqual({ canonical: "/" });
    render(<Model5 />);
    expect(document.querySelector('[data-theme="modelo-5"]')).not.toBeNull();
  });
});
