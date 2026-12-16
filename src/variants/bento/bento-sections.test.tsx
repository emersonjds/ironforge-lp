import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BentoPage } from "./bento-page";

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "font-bento" }),
}));

const sectionById = (id: string) => document.getElementById(id) as HTMLElement;

describe("BentoPage closing sections", () => {
  beforeEach(() => {
    render(<BentoPage />);
  });

  it("no longer renders any section of version A", () => {
    expect(
      document.querySelector(
        ".compare, .spot, .footer-wordmark, [data-theme=forest], [data-theme=lime], [data-theme=mint]",
      ),
    ).toBeNull();
  });

  it("shows the three app screens and the panel", () => {
    const section = sectionById("app-do-aluno");
    expect(
      within(section).getByRole("heading", { level: 2 }),
    ).toHaveTextContent("Seu aluno abre o app e sabe o que fazer");
    expect(within(section).getAllByRole("img")).toHaveLength(4);
    expect(section).toHaveTextContent("Treino encerrado pela metade conta.");
  });

  it("compares the three options in a dark table", () => {
    const table = within(sectionById("comparacao")).getByRole("table");
    expect(table).toHaveClass("bento-compare");
    expect(within(table).getAllByRole("row")).toHaveLength(9);
    expect(
      within(table).getByRole("columnheader", { name: "IronForge" }),
    ).toBeInTheDocument();
    expect(table).toHaveTextContent("Preço público, sem taxa de adesão");
  });

  it("shows three glass testimonial cards with initials, name and role", () => {
    const figures = within(sectionById("depoimentos")).getAllByRole("figure");
    expect(figures).toHaveLength(3);
    expect(figures[0]).toHaveClass("bento-tile");
    expect(figures[0]).toHaveTextContent("TV");
    expect(figures[0]).toHaveTextContent("Thiago Valmoro");
    expect(figures[0]).toHaveTextContent("Personal de hipertrofia");
  });

  it("prices the tiers, recommends Pro with a gradient border and offers the Rede band", () => {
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
    expect(tiers[2]).toHaveClass("bento-recommended");
    expect(tiers[3]).toHaveTextContent("Plano Rede para academias e redes");
    expect(tiers[3]).toHaveTextContent("mínimo de 3 personais");
    expect(tiers[3]).toHaveClass("bento-deep");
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

  it("leads the final call to action with the founder offer and the form", () => {
    const section = sectionById("acesso-antecipado");
    expect(section).toHaveClass("bento-section");
    expect(
      within(section).getByRole("heading", { level: 2 }),
    ).toHaveTextContent(
      "Seu próximo aluno já pode entrar sem mais uma planilha.",
    );
    expect(
      within(section).getByRole("heading", { name: "Preço fundador" }),
    ).toBeInTheDocument();
    const checklist = within(section).getByRole("list", {
      name: "O que você leva",
    });
    expect(within(checklist).getAllByRole("listitem")).toHaveLength(4);
    expect(checklist).toHaveTextContent("30 dias grátis, sem cartão");
    expect(section.querySelector("[data-slot=lead-form] form")).not.toBeNull();
  });

  it("closes with a footer and a floating sticky call to action", () => {
    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("link", { name: "Política de Privacidade" }),
    ).toHaveAttribute("href", "/privacidade/");
    expect(footer).toHaveTextContent("IronForge");
    const sticky = document.querySelector(".sticky-cta") as HTMLElement;
    expect(
      within(sticky).getByRole("link", { name: /^Sou personal/ }),
    ).toHaveAttribute("href", "#acesso-antecipado");
    expect(
      within(sticky).getByRole("link", { name: /^Sou aluno/ }),
    ).toHaveAttribute("href", "#lista-aluno");
  });
});
