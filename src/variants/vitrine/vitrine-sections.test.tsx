import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { VitrinePage } from "./vitrine-page";

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "font-local" }),
}));

const sectionById = (id: string) => document.getElementById(id) as HTMLElement;

describe("VitrinePage closing sections", () => {
  beforeEach(() => {
    render(<VitrinePage />);
  });

  it("no longer renders any section of version A", () => {
    expect(
      document.querySelector(
        ".compare, .spot, .footer-wordmark, [data-theme=dark], [data-theme=forest], [data-theme=lime]",
      ),
    ).toBeNull();
  });

  it("shows the three app screens under a serif heading with an italic phrase", () => {
    const section = sectionById("app-do-aluno");
    const heading = within(section).getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent(
      "Seu aluno abre o app e sabe o que fazer",
    );
    expect(heading.querySelector("em")).not.toBeNull();
    expect(within(section).getAllByRole("img")).toHaveLength(3);
    expect(section).toHaveTextContent("Treino encerrado pela metade conta.");
  });

  it("lists six differentiators and marks the three upcoming ones", () => {
    const section = sectionById("diferenciais");
    expect(within(section).getAllByRole("article")).toHaveLength(6);
    expect(within(section).getAllByText("Em breve")).toHaveLength(3);
    expect(section).toHaveTextContent("Constância, não completude.");
  });

  it("compares the three options in a light table", () => {
    const table = within(sectionById("comparacao")).getByRole("table");
    expect(within(table).getAllByRole("row")).toHaveLength(9);
    expect(
      within(table).getByRole("columnheader", { name: "IronForge" }),
    ).toBeInTheDocument();
    expect(table).toHaveTextContent("Preço público, sem taxa de adesão");
  });

  it("shows three testimonial cards with initials, name and role", () => {
    const figures = within(sectionById("depoimentos")).getAllByRole("figure");
    expect(figures).toHaveLength(3);
    expect(figures[0]).toHaveTextContent("TV");
    expect(figures[0]).toHaveTextContent("Thiago Valmoro");
    expect(figures[0]).toHaveTextContent("Personal de hipertrofia");
  });

  it("prices the tiers, recommends Pro and offers the Rede band", () => {
    const section = sectionById("precos");
    expect(section).toHaveClass("pricing");
    expect(
      within(section).getByRole("radio", { name: "Anual (2 meses grátis)" }),
    ).toBeInTheDocument();
    const tiers = within(section).getAllByRole("article");
    expect(tiers[0]).toHaveTextContent("R$ 0");
    expect(tiers[1]).toHaveTextContent("R$ 39,90");
    expect(tiers[1]).toHaveTextContent("R$ 399");
    expect(tiers[2]).toHaveTextContent("R$ 49,90");
    expect(tiers[2]).toHaveTextContent("Recomendado");
    expect(tiers[3]).toHaveTextContent("Plano Rede para academias e redes");
    expect(tiers[3]).toHaveTextContent("mínimo de 3 personais");
  });

  it("condenses the plan comparison into five feature groups", () => {
    const table = within(sectionById("precos")).getByRole("table", {
      name: "Compare os planos",
    });
    expect(within(table).getAllByRole("row")).toHaveLength(6);
    expect(table).toHaveTextContent("Licenças e painel da academia");
  });

  it("answers the fourteen questions in native accordions", () => {
    const items = sectionById("perguntas").querySelectorAll("details");
    expect(items).toHaveLength(14);
    expect(items[0]).toHaveAttribute("open");
  });

  it("keeps the two-step lead form in the final call to action", () => {
    const section = sectionById("acesso-antecipado");
    expect(
      within(section).getByRole("heading", { level: 2 }),
    ).toHaveTextContent(
      "Seu próximo aluno já pode entrar sem mais uma planilha.",
    );
    expect(within(section).getByText("Passo 1 de 2")).toBeInTheDocument();
    expect(within(section).getByText("Passo 2 de 2")).toBeInTheDocument();
    expect(
      within(section).getByRole("button", { name: "Continuar" }),
    ).toBeInTheDocument();
  });

  it("closes with a light footer and a teal sticky trainer call to action", () => {
    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("link", { name: "Política de Privacidade" }),
    ).toHaveAttribute("href", "/privacidade/");
    expect(footer).toHaveTextContent("IronForge");
    const sticky = document.querySelector(".sticky-cta") as HTMLElement;
    expect(
      within(sticky).getByRole("link", { name: "Quero meu acesso antecipado" }),
    ).toHaveClass("vitrine-cta");
  });
});
