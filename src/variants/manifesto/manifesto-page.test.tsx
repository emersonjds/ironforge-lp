import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ManifestoPage } from "./manifesto-page";

vi.mock("next/font/local", () => ({
  default: (options: { variable: string }) => ({ variable: options.variable }),
}));

const SECTION_TITLES = [
  "Seu método merece mais que uma planilha.",
  "O que o IronForge é, e o que não é.",
  "O que tem dentro",
  "Seis coisas que todo personal sabe.",
  "Quem já assina o manifesto.",
  "Não é caro. É R$ 39,90 por mês.",
  "Assine embaixo. Seu acesso começa aqui.",
];

const STATEMENTS = [
  [
    "Não é planilha copiada aluno por aluno.",
    "É ficha com periodização por blocos, montada uma vez.",
  ],
  [
    "Não é PDF perdido na conversa.",
    "É o treino do dia no app do aluno, com vídeo em cada exercício.",
  ],
  [
    "Não é uma mensagem para cada aluno.",
    "É uma atribuição só para a turma inteira.",
  ],
  [
    "Não é treino perdido porque ficou pela metade.",
    "É treino parcial contando na frequência.",
  ],
  [
    "Não é mais uma conta para o aluno pagar.",
    "É grátis para ele. Quem assina é você.",
  ],
  ["Não é mais um app de treino.", "É IronForge."],
];

const BELIEFS = [
  "Treino parcial é treino. Constância vale mais que perfeição.",
  "Aluno não deveria perguntar qual é o treino de hoje.",
  "Periodização não cabe numa planilha copiada aluno por aluno.",
  "Vídeo de execução vem junto do exercício, não num link solto.",
  "Seu tempo é para treinar gente, não para mandar ficha.",
  "O aluno não paga nada. Quem escolhe a ferramenta é você.",
];

const NOUNS = [
  "Periodização por blocos",
  "Mesociclo",
  "Treino do dia",
  "Vídeo de execução",
  "Turma inteira",
  "Gestão de alunos",
  "Histórico",
  "Mapa de frequência",
  "Treino parcial",
  "Dieta montada por você",
  "App iOS e Android",
];

describe("ManifestoPage", () => {
  it("loads Plus Jakarta Sans only, on the manifesto theme root", () => {
    const { container } = render(<ManifestoPage />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute("data-theme", "modelo-2");
    expect(root?.className).toContain("--font-jakarta-local");
  });

  it("renders the spec sections in order", () => {
    render(<ManifestoPage />);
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
    render(<ManifestoPage />);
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
    render(<ManifestoPage />);
    const primaries = screen.getAllByRole("link", {
      name: "Quero meu acesso antecipado",
    });
    expect(
      primaries.map(
        (link) =>
          link.closest("[data-cta]")?.getAttribute("data-cta") ?? "missing",
      ),
    ).toEqual(["hero", "statement", "beliefs", "price", "sticky"]);
    for (const link of primaries) {
      expect(link).toHaveAttribute("href", "#acesso-antecipado");
    }
    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    expect(
      within(hero as HTMLElement).getByRole("link", {
        name: "Ver como funciona",
      }),
    ).toHaveAttribute("href", "#como-funciona");
  });

  it("states the six definitions by contrast, the last one resolving to the brand", () => {
    render(<ManifestoPage />);
    const section = document.getElementById("como-funciona") as HTMLElement;
    const items = within(section).getAllByRole("listitem");
    expect(items).toHaveLength(6);
    items.forEach((item, index) => {
      const [negation, definition] = STATEMENTS[index];
      expect(item).toHaveTextContent(`${index + 1}/6`);
      expect(item).toHaveTextContent(negation);
      expect(item).toHaveTextContent(definition);
    });
    expect(items[5].querySelector("[aria-hidden=true] svg")).not.toBeNull();
    expect(items[2]).toHaveTextContent("No plano Pro.");
    expect(section).toHaveTextContent(
      "Registro de série em um toque · em breve",
    );
  });

  it("lists the six beliefs in the single dark band", () => {
    render(<ManifestoPage />);
    const band = document.querySelector(".manifesto-band") as HTMLElement;
    expect(document.querySelectorAll(".manifesto-band")).toHaveLength(1);
    const items = within(band).getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual(
      BELIEFS.map(
        (belief, index) => `${String(index + 1).padStart(2, "0")}${belief}`,
      ),
    );
  });

  it("runs the marquee with every noun once for readers and a pause control", () => {
    render(<ManifestoPage />);
    const marquee = document.querySelector(".marquee") as HTMLElement;
    const list = within(marquee).getByRole("list");
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(NOUNS);
    expect(marquee.querySelector(".track")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    const pause = within(marquee).getByRole("checkbox", { name: /Pausar/ });
    expect(pause).toHaveAttribute("id", "pausar");
    expect(pause.closest("label")?.className).toContain("rounded-full");
    expect(marquee).toHaveTextContent("Continuar");
  });

  it("only uses pill-shaped buttons and links", () => {
    render(<ManifestoPage />);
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
    const scope = css.slice(css.indexOf('[data-theme="modelo-2"] {'));
    expect(scope).toMatch(
      /\[data-slot="lead-form"\] :is\(button, label\)[^}]*border-radius: 999px/,
    );
  });

  it("keeps the lead form two-step and the placeholders labelled", () => {
    render(<ManifestoPage />);
    const form = document.getElementById("acesso-antecipado") as HTMLElement;
    expect(
      within(form).getByRole("button", { name: "Continuar" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Depoimento de exemplo · placeholder para aprovação"),
    ).toBeInTheDocument();
    expect(screen.getAllByText("+200 alunos no piloto").length).toBeGreaterThan(
      0,
    );
  });
});
