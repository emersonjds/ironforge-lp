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
      screen.getByRole("link", { name: "Acesso antecipado" }),
    ).toHaveAttribute("href", "/#acesso-antecipado");
  });
});

describe("hero", () => {
  it("states the promise with both CTAs and a priority panel screenshot", () => {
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
    expect(screen.getByText("Dados de exemplo")).toBeInTheDocument();

    const image = screen.getByRole("img", { name: /Painel do personal/ });
    expect(image).toHaveAttribute("fetchpriority", "high");
    expect(image).toHaveAttribute("loading", "eager");
    expect(image).toHaveAttribute("width");
    expect(image).toHaveAttribute("height");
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
});
