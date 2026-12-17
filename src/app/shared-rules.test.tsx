import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Model1 from "./modelo-1/page";
import Model2 from "./modelo-2/page";
import Model3 from "./modelo-3/page";
import Model4 from "./modelo-4/page";
import Model5 from "./modelo-5/page";
import Model6 from "./modelo-6/page";

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "font-local" }),
}));

describe("rules shared by the six pages", () => {
  it.each([
    ["modelo-1", Model1],
    ["modelo-2", Model2],
    ["modelo-3", Model3],
    ["modelo-4", Model4],
    ["modelo-5", Model5],
    ["modelo-6", Model6],
  ])("%s uses the shared tiers, badges and a clean footer", (_name, Page) => {
    const { container } = render(<Page />);
    expect(
      container.querySelectorAll("[data-slot='pricing-tiers']"),
    ).toHaveLength(1);
    expect(
      container.querySelectorAll("a[aria-label='Baixar na App Store']").length,
    ).toBeGreaterThan(0);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/Página de teste/);
    const withoutChatMock = text.replaceAll(
      /Fiz só metade( hoje)?, conta\?/g,
      "",
    );
    expect(withoutChatMock).not.toMatch(/metade|parcial/i);
  });
});
