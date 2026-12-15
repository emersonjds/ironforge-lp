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

describe("designed app mockups", () => {
  it("puts the student home screen next to the laptop in the hero", () => {
    render(<Hero />);
    expect(screen.getAllByRole("img")).toHaveLength(2);
    expect(
      screen.getByRole("img", { name: /treino de hoje/ }),
    ).toBeInTheDocument();
  });

  it("shows three designed app mockups in the strip", () => {
    render(<AppPreview />);
    expect(screen.getAllByRole("img")).toHaveLength(3);
    expect(screen.getByRole("img", { name: /progresso/ })).toBeInTheDocument();
    expect(screen.queryByText("Dados de exemplo")).not.toBeInTheDocument();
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
  const card = (name: string) => {
    const article = screen
      .getByRole("heading", { level: 3, name })
      .closest("article");
    if (!article) throw new Error(`no card for ${name}`);
    return within(article);
  };

  it("lists the three tiers with monthly and annual prices behind a labelled toggle", () => {
    const { container } = render(<Pricing />);
    expect(container.querySelector("section")).toHaveAttribute("id", "precos");
    expect(screen.getByRole("radio", { name: "Mensal" })).toBeChecked();
    expect(
      screen.getByRole("radio", { name: "Anual (2 meses grátis)" }),
    ).not.toBeChecked();
    expect(card("Grátis").getAllByText("R$ 0")).toHaveLength(2);
    expect(card("Grátis").getByText("Até 2 alunos")).toBeInTheDocument();
    expect(card("Essencial").getByText("R$ 39,90")).toBeInTheDocument();
    expect(card("Essencial").getByText("R$ 399")).toBeInTheDocument();
    expect(card("Pro").getByText("R$ 49,90")).toBeInTheDocument();
    expect(card("Pro").getByText("R$ 499")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /Quero meu acesso antecipado/ }),
    ).toHaveLength(3);
    expect(screen.getByText(/Devolvemos 100%/)).toBeInTheDocument();
  });

  it("recommends only Pro", () => {
    render(<Pricing />);
    expect(screen.getAllByText("Recomendado")).toHaveLength(1);
    expect(card("Pro").getByText("Recomendado")).toBeInTheDocument();
  });

  it("shows the Rede band with a per-seat starting price and its CTA", () => {
    render(<Pricing />);
    const rede = card("Plano Rede para academias e redes");
    expect(rede.getByText(/a partir de/)).toHaveTextContent(
      "a partir de R$ 39,90 por personal/mês",
    );
    expect(rede.getByText("mínimo de 3 personais")).toBeInTheDocument();
    expect(
      rede.getByRole("link", { name: "Falar sobre o plano Rede" }),
    ).toHaveAttribute("href", "?plano=rede#acesso-antecipado");
  });

  it("marks as em breve only the planned items", () => {
    render(<Pricing />);
    const soonItems = screen
      .getAllByRole("listitem")
      .filter((item) =>
        Array.from(item.children).some(
          (child) => child.textContent === "Em breve",
        ),
      )
      .map((item) => item.textContent?.replace("Em breve", "").trim());
    expect(soonItems).toEqual([
      "dieta no app do aluno",
      "Anamnese, PAR-Q e avaliação física",
      "Radar de retenção com WhatsApp e check-in semanal",
      "Cobrança recorrente dos seus alunos",
      "Rascunho de ficha com IA, que o personal revisa",
      "A conta da academia distribui licenças Pro para os seus personais",
      "Cada personal mantém os próprios alunos e dados. A academia vê uso e constância, nunca os dados de saúde dos alunos",
      "Painel da academia e modelos de treino compartilhados entre os personais",
    ]);
    expect(card("Grátis").queryByText("Em breve")).toBeNull();
  });

  it("compares the plans with a row per feature and a column per tier", () => {
    render(<Pricing />);
    const table = screen.getByRole("table", { name: "Compare os planos" });
    expect(
      within(table)
        .getAllByRole("columnheader")
        .map((header) => header.textContent),
    ).toEqual(["Recurso", "Grátis", "Essencial", "Pro", "Rede"]);
    const rows = within(table).getAllByRole("row").slice(1);
    expect(rows).toHaveLength(10);
    for (const row of rows) {
      expect(within(row).getAllByRole("cell")).toHaveLength(4);
    }
    const radar = within(table)
      .getByRole("rowheader", { name: "Radar de retenção" })
      .closest("tr");
    if (!radar) throw new Error("no radar row");
    expect(within(radar).getAllByText("Em breve")).toHaveLength(2);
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

  it("points gyms to the Rede plan and prices the tiers", () => {
    const answerTo = (question: string) =>
      FAQ.find((item) => item.question === question)?.answer;
    expect(answerTo("O IronForge é para personal ou para academia?")).toContain(
      "plano Rede",
    );
    expect(answerTo("Quanto custa?")).toContain(
      "Essencial por R$ 39,90 e Pro por R$ 49,90",
    );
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
