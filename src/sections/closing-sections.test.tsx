import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FAQ } from "@/content/faq";
import { TESTIMONIALS } from "@/content/testimonials";
import { AppPreview } from "./app-preview";
import { Comparison } from "./comparison";
import { Faq } from "./faq";
import { FinalCta } from "./final-cta";
import { Hero } from "./hero";
import { Pricing } from "./pricing";
import { StickyCta } from "./sticky-cta";
import { Testimonials } from "./testimonials";

describe("real app screens", () => {
  it("puts the student home screen next to the laptop in the hero", () => {
    render(<Hero />);
    expect(screen.getAllByRole("img")).toHaveLength(2);
    expect(
      screen.getByRole("img", { name: /App do aluno na tela inicial/ }),
    ).toBeInTheDocument();
  });

  it("shows three captured app screens in the strip", () => {
    render(<AppPreview />);
    expect(screen.getAllByRole("img")).toHaveLength(3);
    expect(
      screen.getByRole("img", { name: /tela de progresso/ }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Dados de exemplo")).toHaveLength(3);
  });
});

describe("comparison", () => {
  it("compares three unnamed ways in a captioned table", () => {
    render(<Comparison />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "O que só o IronForge junta num lugar",
      }),
    ).toBeInTheDocument();
    const table = screen.getByRole("table", {
      name: /Comparação entre planilha com WhatsApp/,
    });
    expect(within(table).getAllByRole("columnheader")).toHaveLength(4);
    expect(within(table).getAllByRole("rowheader")).toHaveLength(8);
    expect(
      within(table).getByRole("rowheader", {
        name: "Periodização em blocos (mesociclo)",
      }),
    ).toBeInTheDocument();
    expect(within(table).getAllByText("Em breve").length).toBeGreaterThan(0);
  });
});

describe("testimonials", () => {
  it("shows three trainer personas with role, city, students and stat", () => {
    expect(TESTIMONIALS).toHaveLength(3);
    render(<Testimonials />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Quem treina e ensina com o IronForge",
      }),
    ).toBeInTheDocument();
    const cards = screen.getAllByRole("figure");
    expect(cards).toHaveLength(3);
    expect(cards[0]).toHaveTextContent("Thiago Valmoro");
    expect(cards[0]).toHaveTextContent("Campinas, SP");
    expect(cards[0]).toHaveTextContent("62 alunos");
    expect(cards[0]).toHaveTextContent("62 fichas atribuídas em uma tarde");
  });
});

describe("pricing", () => {
  it("lists four tiers with a labelled billing toggle and a CTA each", () => {
    const { container } = render(<Pricing />);
    expect(container.querySelector("section")).toHaveAttribute("id", "precos");
    expect(screen.getByRole("radio", { name: "Mensal" })).toBeChecked();
    expect(
      screen.getByRole("radio", { name: "Anual (2 meses grátis)" }),
    ).not.toBeChecked();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
    expect(screen.getByText("R$ 19,90")).toBeInTheDocument();
    expect(screen.getByText("R$ 199")).toBeInTheDocument();
    expect(screen.getByText("Mais escolhido")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /Quero meu acesso antecipado/ }),
    ).toHaveLength(4);
    expect(screen.getByText(/Devolvemos 100%/)).toBeInTheDocument();
  });
});

describe("faq", () => {
  it("has no empty question or answer", () => {
    for (const item of FAQ) {
      expect(item.question.trim()).not.toBe("");
      expect(item.answer.trim()).not.toBe("");
    }
    expect(FAQ[0].question).toBe("Quem paga: o personal ou o aluno?");
  });

  it("renders an exclusive native accordion with the first item open", () => {
    const { container } = render(<Faq />);
    expect(container.querySelector("section")).toHaveAttribute(
      "id",
      "perguntas",
    );
    const items = container.querySelectorAll("details[name='faq']");
    expect(items).toHaveLength(FAQ.length);
    expect(items[0]).toHaveAttribute("open");
    expect(items[1]).not.toHaveAttribute("open");
  });
});

describe("final cta", () => {
  it("closes with the early access heading", () => {
    const { container } = render(<FinalCta />);
    expect(container.querySelector("section")).toHaveAttribute(
      "id",
      "acesso-antecipado",
    );
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Seu próximo aluno já pode entrar sem mais uma planilha.",
      }),
    ).toBeInTheDocument();
  });

  it("offers a sticky mobile link to early access", () => {
    render(<StickyCta />);
    expect(
      screen.getByRole("link", { name: /Garantir acesso antecipado/ }),
    ).toHaveAttribute("href", "#acesso-antecipado");
  });
});
