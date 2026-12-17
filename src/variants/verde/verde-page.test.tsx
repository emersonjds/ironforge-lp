import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VerdePage } from "./verde-page";

vi.mock("next/font/local", () => ({
  default: (options: { variable: string }) => ({ variable: options.variable }),
}));

const SECTION_TITLES = [
  "Monte o treino uma vez. A turma inteira recebe.",
  "Um dia seu, com o IronForge no meio",
  "O que o seu aluno vê no celular",
  "Pague pelo plano, não por aluno",
  "Perguntas frequentes",
  "Comece amanhã às 06h. Garanta seu acesso.",
];

const STEPS = [
  ["06h", "Monta o mesociclo antes do primeiro aluno"],
  ["07h", "Atribui para a turma inteira de uma vez"],
  ["12h", "Seu aluno abre o app e já sabe o que treinar"],
  ["18h", "Treinou pela metade? Conta."],
  ["22h", "Você fecha o dia sem copiar planilha"],
];

describe("VerdePage", () => {
  it("loads Ubuntu only, on the verde theme root", () => {
    const { container } = render(<VerdePage />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute("data-theme", "modelo-1");
    expect(root?.className).toContain("--font-ubuntu-local");
    expect(root?.className).not.toMatch(/archivo|figtree|manrope/);
  });

  it("renders the spec sections in order", () => {
    render(<VerdePage />);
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
      SECTION_TITLES[5],
    );
    expect(
      screen.getByText(
        "200+ alunos no piloto · iOS e Android · treino pela metade conta",
      ),
    ).toBeInTheDocument();
  });

  it("puts the mark and the compact pill in the header", () => {
    render(<VerdePage />);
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
    render(<VerdePage />);
    const primaries = screen.getAllByRole("link", {
      name: "Quero meu acesso antecipado",
    });
    const slots = primaries.map(
      (link) =>
        link.closest("[data-cta]")?.getAttribute("data-cta") ?? "missing",
    );
    expect(slots).toEqual([
      "hero",
      "day-end",
      "offer",
      "offer",
      "offer",
      "sticky",
    ]);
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
    expect(
      within(hero as HTMLElement).getByText("Registro em um toque · em breve"),
    ).toBeInTheDocument();
  });

  it("walks the day from 06h to 22h with 18h as the dark band", () => {
    render(<VerdePage />);
    const timeline = document.getElementById("como-funciona") as HTMLElement;
    const steps = timeline.querySelectorAll("ol > li");
    expect(
      [...steps].map((step) => [
        step.querySelector("[data-time]")?.textContent,
        step.querySelector("h3")?.textContent,
      ]),
    ).toEqual(STEPS);
    expect(
      [...steps].filter((step) => step.hasAttribute("data-dark")),
    ).toHaveLength(1);
    expect(steps[3]).toHaveAttribute("data-dark");
    expect(steps[3]).toHaveTextContent("1 de 1");
    expect(steps[4].querySelector("[data-cta=day-end]")).not.toBeNull();
  });

  it("shows each step's own screen inline, with no sticky phone", () => {
    render(<VerdePage />);
    expect(document.querySelector(".verde-stage, [data-screen]")).toBeNull();
    const steps = document.querySelectorAll("#como-funciona ol > li");
    for (const step of steps) {
      expect(step.querySelectorAll(".verde-inline")).toHaveLength(1);
    }
  });

  it("prices three tier cards with Pro recommended and a pill each", () => {
    render(<VerdePage />);
    const offer = document.getElementById("precos") as HTMLElement;
    const cards = [...offer.querySelectorAll("article")];
    expect(cards.map((card) => card.querySelector("h3")?.textContent)).toEqual([
      "Grátis",
      "Essencial",
      "Pro",
    ]);
    expect(cards[2]).toHaveTextContent("Recomendado");
    expect(cards[0]).not.toHaveTextContent("Recomendado");
    for (const card of cards) {
      expect(within(card).getByRole("link")).toHaveClass("rounded-full");
    }
    expect(within(offer).getByText(/30 dias grátis, sem cartão/)).toBeVisible();
  });

  it("fills the closing with the form, the phone and a wordmark row", () => {
    render(<VerdePage />);
    const closing = document.getElementById("acesso-antecipado") as HTMLElement;
    expect(
      closing.querySelector("[data-slot=closing-phone] [data-device=phone]"),
    ).not.toBeNull();
    expect(closing.querySelector(".verde-wordmark")?.className).toContain(
      "lg:col-span-12",
    );
  });

  it("only uses pill-shaped buttons and links", () => {
    render(<VerdePage />);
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
    const scope = css.slice(css.indexOf('[data-theme="modelo-1"] {'));
    expect(scope).toMatch(
      /\[data-slot="lead-form"\] :is\(button, label\)[^}]*border-radius: 999px/,
    );
  });

  it("lists the student app, offer rows and the two-step form", () => {
    render(<VerdePage />);
    expect(
      screen.getByText("Registro de série em um toque · em breve"),
    ).toBeInTheDocument();
    expect(screen.getByText("O aluno não paga nada. Nunca.")).toBeVisible();
    expect(document.querySelector('img[src="/qr/demo.svg"]')).not.toBeNull();
    const offer = document.getElementById("precos") as HTMLElement;
    for (const price of ["R$ 0", "R$ 39,90", "R$ 49,90"]) {
      expect(within(offer).getByText(price)).toBeInTheDocument();
    }
    expect(within(offer).getByText("Recomendado")).toBeInTheDocument();
    const form = document.getElementById("acesso-antecipado") as HTMLElement;
    expect(
      within(form).getByRole("button", { name: "Continuar" }),
    ).toBeInTheDocument();
  });
});
