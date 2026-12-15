import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";
import { DeviceFrame } from "./device-frame";

describe("badge", () => {
  it("states the status in text, not color only", () => {
    render(<Badge status="soon" />);

    expect(screen.getByText("Em breve")).toBeInTheDocument();
  });
});

describe("device frame", () => {
  it("wraps the screen in a phone or a laptop frame", () => {
    render(
      <>
        <DeviceFrame kind="phone">app</DeviceFrame>
        <DeviceFrame kind="laptop">painel</DeviceFrame>
      </>,
    );

    expect(screen.getByText("app")).toHaveAttribute("data-device", "phone");
    expect(screen.getByText("painel")).toHaveAttribute("data-device", "laptop");
  });
});
