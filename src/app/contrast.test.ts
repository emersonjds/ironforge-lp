import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const SPEC = readFileSync("docs/specs/IRON-201-distinct-versions.md", "utf8");
const CSS = readFileSync("src/app/globals.css", "utf8");
const VERSIONS = [{ name: "modelo-6", index: 2 }] as const;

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

const specTokens = (version: number) =>
  Object.fromEntries(
    SPEC.split("\n")
      .filter((line) => line.startsWith("| `--"))
      .map((line) => {
        const cells = line.split("|").slice(1, -1);
        const name = cells[0].match(/--[a-z0-9-]+/)?.[0] ?? "";
        const hex = cells[version + 1].match(/#[0-9a-f]{6}/)?.[0] ?? "";
        return [name, hex];
      }),
  );

const TEXT_PAIRS = [
  ["--text", "--bg"],
  ["--text", "--surface"],
  ["--muted", "--bg"],
  ["--muted", "--surface"],
  ["--primary", "--bg"],
  ["--primary", "--surface"],
  ["--on-primary", "--primary"],
  ["--mock-text", "--mock-card"],
  ["--mock-text", "--mock-bg"],
  ["--mock-muted", "--mock-card"],
  ["--mock-muted", "--mock-surface"],
  ["--mock-on-primary", "--mock-primary"],
  ["--mock-on-chrome", "--mock-chrome"],
] as const;

describe("palette contrast (WCAG 2.x)", () => {
  it.each(VERSIONS)(
    "$name text pairs clear 4.5:1 and the ring clears 3:1",
    ({ index }) => {
      const tokens = specTokens(index);
      const pairs = [
        ...TEXT_PAIRS,
        index === 0 ? ["--accent", "--bg"] : ["--text", "--accent"],
      ];

      for (const [foreground, background] of pairs) {
        expect(
          ratio(tokens[foreground], tokens[background]),
          `${foreground} on ${background}`,
        ).toBeGreaterThanOrEqual(4.5);
      }
      expect(ratio(tokens["--ring"], tokens["--bg"])).toBeGreaterThanOrEqual(3);
    },
  );

  it.each(VERSIONS)(
    "ships the $name spec tokens in globals.css",
    ({ name, index }) => {
      const tokens = specTokens(index);
      const block =
        CSS.match(
          new RegExp(`\\[data-theme="${name}"\\] \\{([^}]*)\\}`),
        )?.[1] ?? "";

      for (const [token, hex] of Object.entries(tokens)) {
        expect(block, token).toContain(`${token}: ${hex};`);
      }
    },
  );
});

const IRON_202 = readFileSync("docs/specs/IRON-202-six-templates.md", "utf8");

describe.each([
  { name: "modelo-1", column: 1, accentPair: ["--accent", "--bg"] },
] as const)("$name contrast (IRON-202)", ({ name, column, accentPair }) => {
  const tokens = Object.fromEntries(
    IRON_202.split("\n")
      .filter((line) => line.startsWith("| `--"))
      .map((line) => {
        const cells = line.split("|").slice(1, -1);
        return [
          cells[0].match(/--[a-z0-9-]+/)?.[0] ?? "",
          cells[column].match(/#[0-9a-f]{6}/i)?.[0].toLowerCase() ?? "",
        ];
      }),
  );

  it("clears 4.5:1 on every text pair and 3:1 on the ring", () => {
    for (const [foreground, background] of [...TEXT_PAIRS, accentPair]) {
      expect(
        ratio(tokens[foreground], tokens[background]),
        `${foreground} on ${background}`,
      ).toBeGreaterThanOrEqual(4.5);
    }
    expect(ratio(tokens["--ring"], tokens["--bg"])).toBeGreaterThanOrEqual(3);
  });

  it("ships the spec tokens in its theme scope", () => {
    const block =
      CSS.match(new RegExp(`\\[data-theme="${name}"\\] \\{([^}]*)\\}`))?.[1] ??
      "";
    for (const [token, hex] of Object.entries(tokens)) {
      expect(block, token).toContain(`${token}: ${hex};`);
    }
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

  it.each(["placar", "modelo-1", "modelo-4", "modelo-6"])(
    "clears 4.5:1 for --on-primary on --primary in %s",
    (name) => {
      const block =
        CSS.match(
          new RegExp(`\\[data-theme="${name}"\\] \\{([^}]*)\\}`),
        )?.[1] ?? "";
      const token = (key: string) =>
        block.match(new RegExp(`${key}: (#[0-9a-f]{6});`))?.[1] ?? "";
      expect(
        ratio(token("--on-primary"), token("--primary")),
      ).toBeGreaterThanOrEqual(4.5);
    },
  );
});
