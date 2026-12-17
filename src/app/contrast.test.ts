import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const CSS = readFileSync("src/app/globals.css", "utf8");

const channel = (value: number) => {
  const scaled = value / 255;
  return scaled <= 0.04045 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
  const [red, green, blue] = [1, 3, 5].map((index) =>
    channel(Number.parseInt(hex.slice(index, index + 2), 16)),
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const ratio = (foreground: string, background: string) => {
  const [light, dark] = [luminance(foreground), luminance(background)].sort(
    (first, second) => second - first,
  );
  return (light + 0.05) / (dark + 0.05);
};

describe("modelo-6 Bento contrast (IRON-205)", () => {
  const TOKENS: Record<string, string> = {
    "--bg": "#ffffff",
    "--surface": "#f5f3ff",
    "--text": "#140f2e",
    "--muted": "#4d4866",
    "--primary": "#5b3df5",
    "--on-primary": "#ffffff",
    "--strong": "#140f2e",
    "--on-strong": "#ffffff",
    "--border": "#e6e2f5",
  };

  it.each([
    ["--text", "--bg"],
    ["--muted", "--bg"],
    ["--text", "--surface"],
    ["--muted", "--surface"],
    ["--primary", "--bg"],
    ["--primary", "--surface"],
    ["--on-primary", "--primary"],
    ["--on-strong", "--strong"],
  ])("clears 4.5:1 for %s on %s", (foreground, background) => {
    expect(
      ratio(TOKENS[foreground], TOKENS[background]),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("clears 4.5:1 for the violet tint on the ink band", () => {
    expect(ratio("#b9aaff", TOKENS["--strong"])).toBeGreaterThanOrEqual(4.5);
  });

  it("ships the brief tokens in its theme scope", () => {
    const block = CSS.match(/\[data-theme="modelo-6"\] \{([^}]*)\}/)?.[1] ?? "";
    for (const [token, hex] of Object.entries(TOKENS)) {
      expect(block, token).toContain(`${token}: ${hex};`);
    }
  });
});

describe("modelo-1 Verde contrast (IRON-205)", () => {
  const block = CSS.match(/\[data-theme="modelo-1"\] \{([^}]*)\}/)?.[1] ?? "";
  const token = (key: string) =>
    block.match(new RegExp(`${key}: (#[0-9a-f]{6});`))?.[1] ?? "";
  const LIME = "#c6f432";
  const MINT = "#74c69d";

  it("ships the brief palette", () => {
    expect(token("--bg")).toBe("#ffffff");
    expect(token("--surface")).toBe("#f3f8f1");
    expect(token("--text")).toBe("#01160e");
    expect(token("--muted")).toBe("#3c4d45");
    expect(token("--primary")).toBe(LIME);
    expect(token("--mock-chart-1")).toBe(MINT);
    expect([LIME, MINT]).not.toContain(token("--mock-primary"));
  });

  it("clears 4.5:1 on every text pair and 3:1 on the ring", () => {
    for (const [foreground, background] of [
      ["--text", "--bg"],
      ["--text", "--surface"],
      ["--muted", "--bg"],
      ["--muted", "--surface"],
      ["--on-primary", "--primary"],
      ["--on-strong", "--strong"],
      ["--mock-text", "--mock-card"],
      ["--mock-text", "--mock-bg"],
      ["--mock-muted", "--mock-card"],
      ["--mock-muted", "--mock-surface"],
      ["--mock-on-primary", "--mock-primary"],
      ["--mock-on-chrome", "--mock-chrome"],
    ]) {
      expect(
        ratio(token(foreground), token(background)),
        `${foreground} on ${background}`,
      ).toBeGreaterThanOrEqual(4.5);
    }
    expect(ratio(token("--ring"), token("--bg"))).toBeGreaterThanOrEqual(3);
  });

  it("never sets lime or mint as text on white", () => {
    expect(ratio(LIME, "#ffffff")).toBeLessThan(4.5);
    expect(ratio(MINT, "#ffffff")).toBeLessThan(4.5);
    for (const text of ["--text", "--heading", "--muted", "--accent"]) {
      expect([LIME, MINT], text).not.toContain(token(text));
    }
    expect(ratio(LIME, token("--strong"))).toBeGreaterThanOrEqual(4.5);
  });
});

describe("modelo-4 Vitrine contrast (IRON-205)", () => {
  const TOKENS: Record<string, string> = {
    "--bg": "#ffffff",
    "--surface": "#f3f5ff",
    "--text": "#0b1033",
    "--muted": "#464c6b",
    "--primary": "#1f3bff",
    "--on-primary": "#ffffff",
    "--border": "#e3e6f2",
  };

  it.each([
    ["--text", "--bg"],
    ["--muted", "--bg"],
    ["--text", "--surface"],
    ["--muted", "--surface"],
    ["--primary", "--bg"],
    ["--primary", "--surface"],
    ["--on-primary", "--primary"],
  ])("clears 4.5:1 for %s on %s", (foreground, background) => {
    expect(
      ratio(TOKENS[foreground], TOKENS[background]),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("ships the brief tokens in its theme scope", () => {
    const block = CSS.match(/\[data-theme="modelo-4"\] \{([^}]*)\}/)?.[1] ?? "";
    for (const [token, hex] of Object.entries(TOKENS)) {
      expect(block, token).toContain(`${token}: ${hex};`);
    }
  });
});

describe("modelo-2 Manifesto contrast (IRON-205)", () => {
  const TOKENS: Record<string, string> = {
    "--bg": "#ffffff",
    "--surface": "#f4f4f5",
    "--text": "#18181b",
    "--muted": "#52525b",
    "--muted-headline": "#71717a",
    "--primary": "#e11d48",
    "--on-primary": "#ffffff",
    "--band": "#18181b",
    "--band-muted": "#a1a1aa",
    "--border": "#e4e4e7",
  };

  it.each([
    ["--text", "--bg"],
    ["--muted", "--bg"],
    ["--text", "--surface"],
    ["--muted", "--surface"],
    ["--muted-headline", "--bg"],
    ["--primary", "--bg"],
    ["--on-primary", "--primary"],
    ["--on-primary", "--band"],
    ["--band-muted", "--band"],
  ])("clears 4.5:1 for %s on %s", (foreground, background) => {
    expect(
      ratio(TOKENS[foreground], TOKENS[background]),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ["--primary", "--band"],
    ["--primary", "--surface"],
  ])("clears 3:1 large text and UI for %s on %s", (foreground, background) => {
    expect(
      ratio(TOKENS[foreground], TOKENS[background]),
    ).toBeGreaterThanOrEqual(3);
  });

  it("ships the brief tokens in its theme scope", () => {
    const block = CSS.match(/\[data-theme="modelo-2"\] \{([^}]*)\}/)?.[1] ?? "";
    for (const [token, hex] of Object.entries(TOKENS)) {
      expect(block, token).toContain(`${token}: ${hex};`);
    }
  });
});

describe("modelo-5 Antes e depois contrast (IRON-205)", () => {
  const TOKENS: Record<string, string> = {
    "--bg": "#ffffff",
    "--surface": "#f3f4f6",
    "--text": "#111827",
    "--muted": "#4b5563",
    "--muted-headline": "#6b7280",
    "--primary": "#0f766e",
    "--on-primary": "#ffffff",
    "--strong": "#111827",
    "--on-strong": "#ffffff",
    "--decor": "#0d9488",
    "--border": "#e5e7eb",
  };

  it.each([
    ["--text", "--bg"],
    ["--muted", "--bg"],
    ["--text", "--surface"],
    ["--muted", "--surface"],
    ["--muted-headline", "--bg"],
    ["--primary", "--bg"],
    ["--primary", "--surface"],
    ["--on-primary", "--primary"],
    ["--on-strong", "--strong"],
  ])("clears 4.5:1 for %s on %s", (foreground, background) => {
    expect(
      ratio(TOKENS[foreground], TOKENS[background]),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("clears 3:1 for the decorative teal on the canvas", () => {
    expect(ratio(TOKENS["--decor"], TOKENS["--bg"])).toBeGreaterThanOrEqual(3);
  });

  it("ships the brief tokens in its theme scope", () => {
    const block = CSS.match(/\[data-theme="modelo-5"\] \{([^}]*)\}/)?.[1] ?? "";
    for (const [token, hex] of Object.entries(TOKENS)) {
      expect(block, token).toContain(`${token}: ${hex};`);
    }
  });
});

describe("placar light contrast (IRON-205)", () => {
  const TOKENS: Record<string, string> = {
    "--bg": "#ffffff",
    "--surface": "#fff4ee",
    "--text": "#0f0f0f",
    "--muted": "#574f4a",
    "--primary": "#ff5b14",
    "--on-primary": "#0f0f0f",
    "--accent": "#c2410c",
    "--border": "#eee4de",
  };

  it.each([
    ["--text", "--bg"],
    ["--muted", "--bg"],
    ["--text", "--surface"],
    ["--muted", "--surface"],
    ["--accent", "--bg"],
    ["--accent", "--surface"],
    ["--on-primary", "--primary"],
    ["--primary", "--text"],
  ])("clears 4.5:1 for %s on %s", (foreground, background) => {
    expect(
      ratio(TOKENS[foreground], TOKENS[background]),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("ships the brief tokens in its theme scope", () => {
    const block = CSS.match(/\[data-theme="placar"\] \{([^}]*)\}/)?.[1] ?? "";
    for (const [token, hex] of Object.entries(TOKENS)) {
      expect(block, token).toContain(`${token}: ${hex};`);
    }
  });
});

const SKIP_LINK = readFileSync("src/components/skip-link.tsx", "utf8");

describe("skip link (IRON-204)", () => {
  it("paints with the theme primary pair", () => {
    expect(SKIP_LINK).toContain("bg-primary");
    expect(SKIP_LINK).toContain("text-on-primary");
  });

  it.each([
    "placar",
    "modelo-1",
    "modelo-2",
    "modelo-4",
    "modelo-5",
    "modelo-6",
  ])("clears 4.5:1 for --on-primary on --primary in %s", (name) => {
    const block =
      CSS.match(new RegExp(`\\[data-theme="${name}"\\] \\{([^}]*)\\}`))?.[1] ??
      "";
    const token = (key: string) =>
      block.match(new RegExp(`${key}: (#[0-9a-f]{6});`))?.[1] ?? "";
    expect(
      ratio(token("--on-primary"), token("--primary")),
    ).toBeGreaterThanOrEqual(4.5);
  });
});
