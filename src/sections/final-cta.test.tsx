import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FinalCta } from "./final-cta";

const HEADING = "Seu próximo aluno já pode entrar sem mais uma planilha.";

describe("final CTA version A", () => {
  it("centers the heading, trust lines and form in a 560px column", () => {
    render(<FinalCta />);
    const heading = screen.getByRole("heading", { level: 2, name: HEADING });
    expect(heading).toHaveClass("text-center");
    expect(heading.parentElement).toHaveClass("mx-auto", "max-w-[560px]");
    for (const line of [
      "30 dias grátis, sem cartão. Cancele quando quiser.",
      "Seus dados ficam só com o IronForge.",
      "Respondemos em até 1 dia útil.",
      "Preço fundador travado para os 100 primeiros",
      "Feito com personal parceiro",
    ]) {
      expect(screen.getByText(line)).toBeInTheDocument();
    }
    expect(screen.queryByText(/spam/i)).toBeNull();
  });
});

describe("final CTA version B", () => {
  it("splits the form into two steps with student range chips", () => {
    const { container } = render(<FinalCta variant="b" />);
    const form = container.querySelector("form");
    expect(form).toHaveAttribute("data-steps");
    const steps = container.querySelectorAll("form > fieldset");
    expect(steps).toHaveLength(2);
    expect(steps[0].querySelector("legend")).toHaveTextContent("Passo 1 de 2");
    expect(steps[1].querySelector("legend")).toHaveTextContent("Passo 2 de 2");
    const chips = within(steps[0] as HTMLElement).getAllByRole("radio");
    expect(chips.map((chip) => chip.closest("label")?.textContent)).toEqual([
      "Até 15",
      "16 a 40",
      "41 a 100",
      "101 a 250",
      "Mais de 250",
    ]);
    expect(
      within(steps[0] as HTMLElement).getByRole("button", {
        name: "Continuar",
      }),
    ).toBeInTheDocument();
    expect(
      within(steps[1] as HTMLElement).getByRole("button", {
        name: "Garantir minha vaga",
      }),
    ).toHaveAttribute("type", "submit");
    expect(
      within(steps[1] as HTMLElement).getByRole("button", { name: "Voltar" }),
    ).toBeInTheDocument();
  });
});

describe("final CTA version C", () => {
  it("leads with the founder offer on the accent band", () => {
    const { container } = render(<FinalCta variant="c" />);
    expect(container.querySelector("section")).toHaveClass("bg-accent");
    expect(
      screen.getByRole("heading", { level: 3, name: "Preço fundador" }),
    ).toBeInTheDocument();
    const checklist = screen.getByRole("list", { name: "O que você leva" });
    expect(
      within(checklist)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual([
      "30 dias grátis, sem cartão",
      "Treino com vídeo de execução",
      "Atribua a ficha a vários alunos de uma vez",
      "Cancele quando quiser",
    ]);
    expect(
      screen.getByRole("button", { name: "Quero meu acesso antecipado" }),
    ).toBeInTheDocument();
  });
});
