import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PricingTiers } from "./pricing-tiers";

describe("PricingTiers", () => {
  it("shows three tiers with Pro recommended and a pill CTA each", () => {
    render(<PricingTiers />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(3);
    expect(
      cards.map((card) => within(card).getByRole("heading").textContent),
    ).toEqual(["Grátis", "Essencial", "Pro"]);
    expect(within(cards[2]).getByText("Recomendado")).toBeInTheDocument();
    expect(within(cards[0]).queryByText("Recomendado")).toBeNull();
    expect(
      cards.map((card) => within(card).getByRole("link").textContent),
    ).toEqual(["Começar grátis", "Quero o Essencial", "Quero o Pro"]);
    for (const card of cards) {
      expect(within(card).getByRole("link")).toHaveAttribute(
        "href",
        "#acesso-antecipado",
      );
      expect(
        card.querySelectorAll("[data-feature]").length,
      ).toBeLessThanOrEqual(5);
    }
    expect(
      screen.getByText("Para quem tem turmas e atende em escala."),
    ).toBeInTheDocument();
    expect(screen.getByText("O aluno não paga nada.")).toBeInTheDocument();
  });
});
