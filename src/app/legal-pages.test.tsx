import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/sections/site-footer";
import Privacy, { metadata as privacyMetadata } from "./privacidade/page";
import Terms, { metadata as termsMetadata } from "./termos/page";

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "font-placar" }),
}));

const PRIVACY_SECTIONS = [
  "Quem somos",
  "Quais dados tratamos",
  "Finalidades e bases legais",
  "Compartilhamento",
  "Transferência internacional",
  "Por quanto tempo guardamos",
  "Seus direitos",
  "Crianças e adolescentes",
  "Segurança",
  "Cookies",
  "Alterações desta política",
  "Contato e encarregado",
];

const TERMS_SECTIONS = [
  "Aceitação",
  "O serviço",
  "Conta e responsabilidade",
  "Responsabilidade profissional do personal",
  "Uso aceitável",
  "Planos, teste, pagamento e cancelamento",
  "Propriedade intelectual",
  "Disponibilidade e limitação de responsabilidade",
  "Suspensão e encerramento",
  "Alterações destes termos",
  "Lei aplicável e foro",
];

const expectLegalPage = (title: string, sections: string[]) => {
  expect(
    screen.getByRole("heading", { level: 1, name: title }),
  ).toBeInTheDocument();
  expect(screen.getByRole("main")).toHaveAttribute("id", "conteudo");
  expect(
    screen.getByText("Última atualização: 14 de dezembro de 2026"),
  ).toBeInTheDocument();
  const headings = screen
    .getAllByRole("heading", { level: 2 })
    .map((heading) => heading.textContent);
  expect(headings).toEqual(sections);
  const toc = screen.getByRole("navigation", { name: "Índice" });
  const tocLinks = within(toc).getAllByRole("link");
  expect(tocLinks.map((link) => link.textContent)).toEqual(sections);
  for (const link of tocLinks) {
    const target = link.getAttribute("href")?.slice(1) ?? "";
    expect(document.getElementById(target)).not.toBeNull();
  }
  expect(screen.getAllByText("[a definir]").length).toBeGreaterThan(0);
};

describe("privacy policy page", () => {
  it("renders the LGPD sections, the table of contents and the owner-only fields", () => {
    render(<Privacy />);
    expectLegalPage("Política de Privacidade", PRIVACY_SECTIONS);
    for (const label of [
      "Razão social e CNPJ:",
      "Endereço:",
      "Encarregado (DPO):",
      "E-mail de contato:",
    ]) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }
  });

  it("declares its own metadata, canonical path and noindex", () => {
    expect(privacyMetadata.title).toBe("Política de Privacidade | IronForge");
    expect(privacyMetadata.description).toMatch(/LGPD/);
    expect(privacyMetadata.alternates?.canonical).toBe("/privacidade/");
    expect(privacyMetadata.robots).toEqual({ index: false, follow: false });
  });
});

describe("terms of use page", () => {
  it("renders the CDC sections, the table of contents and the owner-only fields", () => {
    render(<Terms />);
    expectLegalPage("Termos de Uso", TERMS_SECTIONS);
    expect(screen.getByText(/30 dias grátis, sem cartão/)).toBeInTheDocument();
    expect(screen.getByText(/art\. 49/)).toBeInTheDocument();
  });

  it("declares its own metadata, canonical path and noindex", () => {
    expect(termsMetadata.title).toBe("Termos de Uso | IronForge");
    expect(termsMetadata.description).toMatch(/personal/);
    expect(termsMetadata.alternates?.canonical).toBe("/termos/");
    expect(termsMetadata.robots).toEqual({ index: false, follow: false });
  });
});

describe("site footer", () => {
  it("links to the privacy policy and the terms of use", () => {
    render(<SiteFooter />);
    expect(
      screen.getByRole("link", { name: "Política de Privacidade" }),
    ).toHaveAttribute("href", "/privacidade/");
    expect(screen.getByRole("link", { name: "Termos de Uso" })).toHaveAttribute(
      "href",
      "/termos/",
    );
  });
});
