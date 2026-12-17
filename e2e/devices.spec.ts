import { devices, expect, type Page, test } from "@playwright/test";
import { findLayoutProblems } from "./helpers/layout";

const phone = { isMobile: true, hasTouch: true, deviceScaleFactor: 3 };
const preset = (name: string) => {
  const { defaultBrowserType: _browser, ...options } = devices[name];
  return options;
};

const DEVICES = [
  { name: "Galaxy Fold folded", width: 280, height: 653, ...phone },
  { name: "iPhone SE", ...preset("iPhone SE"), width: 320, height: 568 },
  { name: "Galaxy S8", ...preset("Galaxy S8"), width: 360, height: 740 },
  { name: "Galaxy Z Flip", width: 360, height: 780, ...phone },
  {
    name: "iPhone 13 mini",
    ...preset("iPhone 13 Mini"),
    width: 375,
    height: 812,
  },
  { name: "iPhone 15", ...preset("iPhone 15"), width: 393, height: 852 },
  { name: "Pixel 7", ...preset("Pixel 7"), width: 412, height: 915 },
  {
    name: "iPhone 15 Pro Max",
    ...preset("iPhone 15 Pro Max"),
    width: 430,
    height: 932,
  },
  { name: "iPhone Fold cover", width: 340, height: 740, ...phone },
  { name: "Galaxy Z Fold cover", width: 344, height: 882, ...phone },
  { name: "iPhone Fold open", width: 640, height: 800, ...phone },
  { name: "Galaxy Z Fold open", width: 673, height: 841, ...phone },
  { name: "iPhone Fold open landscape", width: 800, height: 640, ...phone },
  { name: "phone landscape", width: 844, height: 390, ...phone },
  { name: "iPad mini", ...preset("iPad Mini"), width: 768, height: 1024 },
];

const HOME_ROUTES = [
  "/",
  "/modelo-2/",
  "/modelo-4/",
  "/modelo-5/",
  "/modelo-6/",
  "/modelo-3/",
  "/modelo-1/",
];
const ROUTES = [...HOME_ROUTES, "/privacidade/", "/termos/"];
const ENDPOINT = "https://api-production-2a7c791b.up.railway.app/leads";
const SUCCESS =
  "Pronto! Sua vaga está reservada. Avisamos por e-mail quando abrir.";

const findSmallTargets = () =>
  [
    ...document.querySelectorAll(
      "a, button, input, select, summary, label[for]",
    ),
  ]
    .filter((element) => {
      const box = element.getBoundingClientRect();
      return (
        element.checkVisibility({
          opacityProperty: true,
          visibilityProperty: true,
        }) &&
        box.width > 1 &&
        box.height > 1 &&
        !element.closest('[role="img"], [aria-hidden="true"], .sr-only')
      );
    })
    .flatMap((element) => {
      const wrappingLabel = element.matches("[type=checkbox], [type=radio]")
        ? element.closest("label")
        : null;
      const box = (wrappingLabel ?? element).getBoundingClientRect();
      const inline = element.tagName === "A" && element.closest("p, label");
      const tooSmall = inline
        ? box.height < 24
        : box.width < 44 || box.height < 44;
      return tooSmall
        ? [
            `${element.tagName} "${element.textContent?.trim().slice(0, 30)}" ${Math.round(box.width)}x${Math.round(box.height)}`,
          ]
        : [];
    });

const findSmallFonts = () =>
  [
    ...document.querySelectorAll(
      "input:not([type=checkbox], [type=radio], [type=hidden]), select",
    ),
  ]
    .filter((field) => Number.parseFloat(getComputedStyle(field).fontSize) < 16)
    .map((field) => field.getAttribute("name") ?? field.id);

const unfinishedReveals = () =>
  CSS.supports("animation-timeline: view()")
    ? []
    : [...document.querySelectorAll(".reveal, .words-reveal .word")]
        .filter((element) => {
          const style = getComputedStyle(element);
          return (
            style.opacity !== "1" ||
            !["none", "matrix(1, 0, 0, 1, 0, 0)"].includes(style.transform)
          );
        })
        .map((element) => element.textContent?.trim().slice(0, 30));

const TWO_STEP_ROUTES = [
  "/",
  "/modelo-1/",
  "/modelo-2/",
  "/modelo-3/",
  "/modelo-4/",
  "/modelo-5/",
  "/modelo-6/",
];

const stickyBarCovers = (page: Page) =>
  page.evaluate(() => {
    const bar = document.querySelector(".sticky-cta");
    const focused = document.activeElement;
    if (
      !bar?.checkVisibility({ opacityProperty: true, visibilityProperty: true })
    )
      return false;
    const barBox = bar.getBoundingClientRect();
    if (barBox.top >= window.innerHeight) return false;
    const box = focused?.getBoundingClientRect();
    return Boolean(
      box && box.bottom > barBox.top + 1 && box.top < barBox.bottom - 1,
    );
  });

const mockApi = (page: Page) =>
  page.route(ENDPOINT, (route) =>
    route.fulfill({
      status: route.request().method() === "OPTIONS" ? 204 : 202,
      headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-headers": "content-type",
        "access-control-allow-methods": "POST",
      },
      contentType: "application/json",
      body: JSON.stringify({ status: "received" }),
    }),
  );

test.describe.configure({ mode: "parallel" });

for (const { name, width, height, ...options } of DEVICES) {
  test.describe(name, () => {
    test.use({ ...options, viewport: { width, height } });

    test(`fits every route on ${name} (${width}x${height})`, async ({
      page,
    }, testInfo) => {
      test.skip(
        testInfo.project.name === "desktop-1440",
        "runs once per engine",
      );
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(error.message));

      for (const route of ROUTES) {
        await page.goto(route);
        const at = `${route} on ${name}`;

        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          ),
          at,
        ).toBeLessThanOrEqual(0);
        expect(await page.evaluate(findLayoutProblems), at).toEqual([]);
        expect(await page.evaluate(findSmallTargets), at).toEqual([]);
        expect(await page.evaluate(findSmallFonts), at).toEqual([]);
        expect(await page.evaluate(unfinishedReveals), at).toEqual([]);

        const pill = await page
          .locator("header .site-header-pill")
          .boundingBox();
        expect(pill?.x ?? -1, at).toBeGreaterThanOrEqual(0);
        expect((pill?.x ?? 0) + (pill?.width ?? 0), at).toBeLessThanOrEqual(
          width,
        );

        if (!HOME_ROUTES.includes(route)) continue;

        const heroPhone = await page
          .locator("section[aria-labelledby=hero-titulo] [role=img]")
          .first()
          .boundingBox();
        expect(heroPhone?.y ?? height, at).toBeLessThan(height);

        const form = page.locator("#acesso-antecipado");
        await form.scrollIntoViewIfNeeded();
        await form
          .locator("input:not([type=radio], [tabindex='-1'])")
          .first()
          .focus();
        await expect.poll(() => stickyBarCovers(page), at).toBe(false);
        await form
          .getByRole("button", {
            name: TWO_STEP_ROUTES.includes(route)
              ? "Continuar"
              : "Quero meu acesso antecipado",
          })
          .focus();
        await expect.poll(() => stickyBarCovers(page), at).toBe(false);
      }
      expect(errors).toEqual([]);
    });

    if (!["iPhone SE", "Galaxy Z Fold open"].includes(name)) return;

    for (const route of HOME_ROUTES) {
      test(`submits ${route} by touch on ${name}`, async ({
        page,
      }, testInfo) => {
        test.skip(
          testInfo.project.name === "desktop-1440",
          "runs once per engine",
        );
        await mockApi(page);
        await page.goto(route);
        const coach = page.locator("#acesso-antecipado");
        if (TWO_STEP_ROUTES.includes(route)) {
          await coach.getByRole("radio", { name: "16 a 40" }).tap();
          await coach.getByLabel("E-mail").fill("ana@example.com");
          await coach.getByRole("button", { name: "Continuar" }).tap();
        } else {
          await coach.getByLabel("E-mail").fill("ana@example.com");
          await coach
            .getByLabel("Quantos alunos você atende?")
            .selectOption("16-40");
        }
        await coach.getByLabel("Nome").fill("Ana Souza");
        await coach.getByRole("checkbox").tap();
        await coach
          .getByRole("button", {
            name: TWO_STEP_ROUTES.includes(route)
              ? "Garantir minha vaga"
              : "Quero meu acesso antecipado",
          })
          .tap();

        await expect(page.getByText(SUCCESS)).toBeVisible();
      });
    }
  });
}
