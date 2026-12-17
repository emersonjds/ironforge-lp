import { existsSync, readdirSync, readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { manropeFont } from "../bento-fonts";
import { BigWordmark, BrandLink, IronForgeMark } from "../brand-mark";
import { PillButton, PillLink } from "../pill";
import { figtreeFont } from "../template-fonts";
import { ubuntuFont } from "../verde-fonts";
import { AvatarStack } from "./avatar-stack";
import { DemoQr } from "./demo-qr";
import { Phone } from "./phone";
import { PhoneFan } from "./phone-fan";
import { Sticker } from "./sticker";
import { StoreBadges } from "./store-badges";

vi.mock("next/font/local", () => ({
  default: ({ variable }: { variable: string }) => ({ variable }),
}));

describe("brand mark", () => {
  it("draws the slanted I and F, sized by height", () => {
    const { container } = render(<IronForgeMark size={44} />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 170 88");
    expect(svg).toHaveAttribute("height", "44");
    expect(svg).toHaveAttribute("width", "85");
    const letters = [...(svg?.querySelectorAll("polygon") ?? [])];
    expect(letters).toHaveLength(2);
    for (const letter of letters) {
      expect(letter).toHaveAttribute("fill", "currentColor");
    }
    expect(svg?.querySelector("rect")).toBeNull();
    expect(svg).toHaveClass("brand-mark");
  });

  it("paints the mark in the page accent, darker lime on Verde", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    expect(css).toMatch(
      /\.brand-mark\s*{\s*color: var\(--mark, var\(--primary\)\);/,
    );
    const verde = css.slice(css.indexOf('[data-theme="modelo-1"] {'));
    expect(verde.slice(0, verde.indexOf("}"))).toContain("--mark: #4d7c0f;");
  });

  it("links the header lockup to the top", () => {
    render(<BrandLink />);
    const link = screen.getByRole("link", { name: "IronForge, início" });
    expect(link).toHaveAttribute("href", "#topo");
    expect(link).toHaveTextContent("IronForge");
  });

  it("hides the big wordmark from screen readers", () => {
    const { container } = render(<BigWordmark />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(container).toHaveTextContent("IronForge");
  });
});

describe("pill buttons", () => {
  it.each(["primary", "secondary", "compact"] as const)(
    "%s is a full pill at least 44 px tall",
    (variant) => {
      render(
        <>
          <PillLink href="#acesso-antecipado" variant={variant}>
            Link
          </PillLink>
          <PillButton variant={variant}>Botão</PillButton>
        </>,
      );
      for (const pill of [
        screen.getByRole("link", { name: "Link" }),
        screen.getByRole("button", { name: "Botão" }),
      ]) {
        expect(pill).toHaveClass("rounded-full");
        expect(pill.className).toMatch(/\bmin-h-(11|12|14)\b/);
      }
    },
  );

  it("fills the primary from the theme tokens and shows an icon", () => {
    render(
      <PillLink href="#x" icon={<svg data-testid="icon" />}>
        Quero meu acesso antecipado
      </PillLink>,
    );
    const link = screen.getByRole("link", {
      name: "Quero meu acesso antecipado",
    });
    expect(link).toHaveClass("bg-primary", "text-on-primary", "min-h-14");
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("keeps the secondary transparent with an ink border", () => {
    render(<PillButton variant="secondary">Ver como funciona</PillButton>);
    expect(screen.getByRole("button")).toHaveClass("border-fg", "text-fg");
  });
});

describe("showcase", () => {
  it("frames a screen as a labelled image", () => {
    render(<Phone label="Treino de hoje no app do aluno">tela</Phone>);
    const phone = screen.getByRole("img", {
      name: "Treino de hoje no app do aluno",
    });
    expect(phone.querySelector("[data-device=phone]")).toHaveTextContent(
      "tela",
    );
  });

  it("fans three phones with the centre on top", () => {
    const { container } = render(<PhoneFan />);
    expect(screen.getAllByRole("img")).toHaveLength(3);
    expect(container.querySelectorAll("[data-fan]")).toHaveLength(3);
    expect(
      container.querySelector("[data-fan=centre] [role=img]"),
    ).toHaveAccessibleName(/treino de hoje/i);
  });

  it("tilts a sticker and dashes the em breve variant", () => {
    render(
      <>
        <Sticker rotate={-4}>Pro</Sticker>
        <Sticker soon>Registro em um toque · em breve</Sticker>
      </>,
    );
    expect(screen.getByText("Pro")).toHaveStyle({ rotate: "-4deg" });
    expect(screen.getByText("Pro")).toHaveClass("bg-primary");
    expect(screen.getByText(/em breve/)).toHaveClass("border-dashed");
  });

  it("points the camera at the committed QR on desktop only", () => {
    const { container } = render(<DemoQr />);
    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/qr/demo.svg",
    );
    expect(container.firstElementChild).toHaveClass("hidden", "lg:flex");
    expect(screen.getByText("Aponte a câmera")).toBeInTheDocument();
  });

  it("lists both stores with the placeholder rating", () => {
    render(<StoreBadges />);
    expect(
      screen.getByRole("link", { name: "Baixar na App Store" }),
    ).toHaveAttribute("href", "#");
    expect(
      screen.getByRole("link", { name: "Disponível no Google Play" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/4,8 na App Store · ★ 4,7 no Google Play/),
    ).toBeInTheDocument();
  });

  it("stacks five avatars beside the line", () => {
    const { container } = render(<AvatarStack />);
    expect(container.querySelectorAll("img")).toHaveLength(5);
    expect(screen.getByText("+200 alunos no piloto")).toBeInTheDocument();
  });
});

describe("assets", () => {
  it("ships the demo QR as an SVG", () => {
    expect(readFileSync("public/qr/demo.svg", "utf8")).toMatch(/^<\?xml|^<svg/);
  });

  it("lists every placeholder file in the manifest", () => {
    const manifest = readFileSync("assets/PLACEHOLDERS.md", "utf8");
    const files = ["photos", "qr", "badges"].flatMap((folder) =>
      readdirSync(`public/${folder}`, { recursive: true, encoding: "utf8" })
        .filter((file) => /\.(webp|svg)$/.test(file))
        .map((file) => `public/${folder}/${file}`),
    );
    expect(files.length).toBeGreaterThan(20);
    for (const file of files) expect(manifest, file).toContain(file);
  });

  it("self-hosts Ubuntu at 400 and 700 with its licence", () => {
    expect(ubuntuFont).toContain("--font-ubuntu-local");
    expect(existsSync("assets/fonts/UFL-Ubuntu.txt")).toBe(true);
    for (const weight of [400, 700]) {
      expect(existsSync(`assets/fonts/ubuntu-latin-${weight}.woff2`)).toBe(
        true,
      );
    }
  });

  it.each([
    ["figtree", figtreeFont, "OFL-Figtree.txt"],
    ["manrope", manropeFont, "OFL-Manrope.txt"],
  ])("self-hosts the variable %s with its licence", (family, font, licence) => {
    expect(font).toContain(`--font-${family}-local`);
    expect(existsSync(`assets/fonts/${licence}`)).toBe(true);
    expect(existsSync(`assets/fonts/${family}-latin-variable.woff2`)).toBe(
      true,
    );
  });
});
