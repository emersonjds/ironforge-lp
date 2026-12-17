import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./hero";
import { Problem } from "./problem";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

describe("site header", () => {
  it("links the brand, the section anchors and the primary CTA", () => {
    render(<SiteHeader />);

    const nav = screen.getByRole("navigation", { name: "Principal" });
    const hrefs = within(nav)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([
      "/#como-funciona",
      "/#app-do-aluno",
      "/#diferenciais",
      "/#perguntas",
    ]);
    expect(
      screen.getByRole("link", { name: "Entrar na lista" }),
    ).toHaveAttribute("href", "/#acesso-antecipado");
  });

  it("wraps the bar in the shared pill that morphs on scroll", () => {
    const { container } = render(<SiteHeader />);

    expect(container.querySelector("header .site-header-pill")).not.toBeNull();
  });
});

describe("hero", () => {
  it("states the promise with both CTAs and a designed panel mockup", () => {
    render(<Hero />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Menos planilha. Mais aluno treinando.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/em um só lugar/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Quero meu acesso antecipado" }),
    ).toHaveAttribute("href", "#acesso-antecipado");
    expect(
      screen.getByRole("link", { name: "Ver como funciona" }),
    ).toHaveAttribute("href", "#como-funciona");
    expect(screen.queryByText("Dados de exemplo")).not.toBeInTheDocument();
  });

  it("floats the today-workout phone with three decorative chips", () => {
    const { container } = render(<Hero />);

    expect(
      screen.getByRole("img", { name: /treino de hoje/ }),
    ).toBeInTheDocument();
    const chips = container.querySelectorAll(".hero-chip");
    expect([...chips].map((chip) => chip.textContent)).toEqual([
      "Frequência de cada aluno",
      "Ficha para a turma toda",
      "30 dias grátis",
    ]);
    for (const chip of chips) {
      expect(chip).toHaveAttribute("aria-hidden", "true");
    }
  });
});

describe("problem", () => {
  it("names the trainer's three pains", () => {
    render(<Problem />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Seu treino é bom. Sua rotina é que não escala.",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText(/Ficha refeita do zero/)).toBeInTheDocument();
  });
});

describe("site footer", () => {
  it("shows the copyright line and only the legal links", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      "© 2026 IronForge. Todos os direitos reservados.",
    );
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("centers the links, the copyright and the wordmark", () => {
    const { container } = render(<SiteFooter />);

    expect(container.querySelector("footer > div")).toHaveClass("text-center");
    expect(screen.getByRole("list")).toHaveClass("justify-center");
    expect(screen.getByText("IronForge")).toHaveClass("footer-wordmark");
  });
});
