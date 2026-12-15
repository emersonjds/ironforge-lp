import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScreenImage } from "./screen-image";

describe("screen image", () => {
  it("lazy loads with an AVIF source and a WebP fallback by default", () => {
    const { container } = render(
      <ScreenImage name="panel-plans" alt="Treinos" width={720} height={450} />,
    );

    expect(container.querySelector("source")).toHaveAttribute(
      "srcset",
      "/screens/panel-plans-720.avif 720w, /screens/panel-plans-1440.avif 1440w",
    );
    const image = screen.getByRole("img", { name: "Treinos" });
    expect(image).toHaveAttribute("src", "/screens/panel-plans-720.webp");
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).toHaveAttribute("decoding", "async");
    expect(image).not.toHaveAttribute("fetchpriority");
  });
});
