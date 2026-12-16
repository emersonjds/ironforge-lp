import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const route of [
  "/",
  "/modelo-2/",
  "/modelo-6/",
  "/modelo-1/",
  "/modelo-4/",
  "/modelo-5/",
]) {
  test.describe(route, () => {
    const VIEWPORTS = [
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
      { width: 375, height: 667 },
    ];

    for (const viewport of VIEWPORTS) {
      test(`shows the hero phone in the first viewport at ${viewport.width}x${viewport.height}`, async ({
        page,
      }, testInfo) => {
        test.skip(testInfo.project.name !== "mobile-375", "sets its own sizes");
        await page.setViewportSize(viewport);
        await page.goto(route);

        const phone = page.getByRole("img", { name: /treino de hoje/ }).first();
        const box = await phone.boundingBox();
        expect(box?.y ?? Number.POSITIVE_INFINITY).toBeLessThan(
          viewport.height,
        );
        if (viewport.width === 1440) {
          expect(box?.y).toBeGreaterThanOrEqual(0);
          expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(
            viewport.height,
          );
        }
      });
    }

    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 1024, height: 768 },
    ]) {
      test(`keeps both hero CTAs inside the first viewport at ${viewport.width}x${viewport.height}`, async ({
        page,
      }, testInfo) => {
        test.skip(
          testInfo.project.name !== "desktop-1440",
          "sets its own sizes",
        );
        await page.setViewportSize(viewport);
        await page.goto(route);

        for (const name of [
          "Quero meu acesso antecipado",
          "Ver como funciona",
        ]) {
          const box = await page
            .locator("main section")
            .first()
            .getByRole("link", { name })
            .boundingBox();
          expect(box?.y).toBeGreaterThanOrEqual(0);
          expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(
            viewport.height,
          );
        }
      });
    }

    test("shows at least 200px of the phone above the sticky bar at 375x667", async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name !== "mobile-375", "sets its own sizes");
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(route);

      const visibleHeight = await page.evaluate(() => {
        const phone = document.querySelector(".hero-phone") as HTMLElement;
        let { top, bottom } = phone.getBoundingClientRect();
        for (let node = phone.parentElement; node; node = node.parentElement) {
          if (getComputedStyle(node).overflowY !== "visible") {
            const clip = node.getBoundingClientRect();
            top = Math.max(top, clip.top);
            bottom = Math.min(bottom, clip.bottom);
          }
        }
        const barTop = document
          .querySelector(".sticky-cta")
          ?.getBoundingClientRect().top;
        return (
          Math.min(bottom, barTop ?? window.innerHeight) - Math.max(top, 0)
        );
      });
      expect(visibleHeight).toBeGreaterThanOrEqual(200);
    });

    for (const width of [375, 1440]) {
      test(`keeps the chips off the mockup text at ${width}px`, async ({
        page,
      }, testInfo) => {
        test.skip(testInfo.project.name !== "mobile-375", "sets its own sizes");
        await page.setViewportSize({ width, height: 900 });
        await page.goto(route);

        const overlaps = await page.evaluate(() => {
          const textRects: DOMRect[] = [];
          const screen = document.querySelector(".hero-phone [role='img']");
          const walker = document.createTreeWalker(
            screen as Node,
            NodeFilter.SHOW_TEXT,
          );
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (!node.textContent?.trim()) continue;
            const range = document.createRange();
            range.selectNodeContents(node);
            textRects.push(...range.getClientRects());
          }
          return [...document.querySelectorAll(".hero-chip")]
            .filter((chip) => getComputedStyle(chip).display !== "none")
            .flatMap((chip) => {
              const box = chip.getBoundingClientRect();
              return textRects
                .filter(
                  (text) =>
                    Math.min(box.right, text.right) -
                      Math.max(box.left, text.left) >
                      0 &&
                    Math.min(box.bottom, text.bottom) -
                      Math.max(box.top, text.top) >
                      0,
                )
                .map(() => chip.textContent);
            });
        });
        expect(overlaps).toEqual([]);
      });
    }

    test("fills the iPhone screen down to the tab bar at 1440x900", async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name !== "desktop-1440", "measures at 1440");
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route);

      const filled = await page.evaluate(() => {
        const screen = document.querySelector(
          ".hero-phone [data-part='screen']",
        ) as HTMLElement;
        const walker = document.createTreeWalker(
          screen.querySelector("[role='img']") as Node,
          NodeFilter.SHOW_TEXT,
        );
        let bottom = 0;
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (!node.textContent?.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          bottom = Math.max(bottom, range.getBoundingClientRect().bottom);
        }
        const box = screen.getBoundingClientRect();
        return (bottom - box.top) / box.height;
      });
      expect(filled).toBeGreaterThanOrEqual(0.85);
    });

    test("keeps the hero inside the viewport at 320px", async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name !== "mobile-375", "sets its own sizes");
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(route);

      const overflow = await page.evaluate(() => ({
        page: document.documentElement.scrollWidth - window.innerWidth,
        clipped: [
          ...document.querySelectorAll(
            "section[aria-labelledby=hero-titulo] :is(p, h1, a, .hero-chip)",
          ),
        ]
          .filter((element) => getComputedStyle(element).display !== "none")
          .filter((element) => {
            const box = element.getBoundingClientRect();
            return box.left < -1 || box.right > window.innerWidth + 1;
          })
          .map((element) => element.textContent?.slice(0, 30)),
      }));
      expect(overflow).toEqual({ page: 0, clipped: [] });
    });

    test("morphs the full-width header into a centered pill on scroll", async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name !== "desktop-1440", "measures at 1440");
      test.skip(route === "/modelo-6/", "version C starts as a pill");
      await page.goto(route);
      const pill = page.locator("header .site-header-pill");
      const measure = () =>
        pill.evaluate((element) => ({
          width: element.getBoundingClientRect().width,
          radius: Number.parseFloat(
            getComputedStyle(element).borderTopLeftRadius,
          ),
        }));

      expect((await measure()).width).toBe(
        await page.evaluate(() => document.documentElement.clientWidth),
      );

      await page.evaluate(() => window.scrollTo(0, 300));
      await expect
        .poll(async () => (await measure()).radius)
        .toBeGreaterThanOrEqual(100);
      expect((await measure()).width).toBeLessThanOrEqual(960);
    });

    test("shows the header as a centered pill from the start on version C", async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name !== "desktop-1440", "measures at 1440");
      test.skip(route !== "/modelo-6/", "only version C starts as a pill");
      await page.goto(route);
      const pill = await page
        .locator("header .site-header-pill")
        .evaluate((element) => ({
          width: element.getBoundingClientRect().width,
          radius: Number.parseFloat(
            getComputedStyle(element).borderTopLeftRadius,
          ),
        }));
      expect(pill.radius).toBeGreaterThanOrEqual(100);
      expect(pill.width).toBeLessThanOrEqual(960);
    });

    test("keeps the hero free of WCAG 2.2 AA violations", async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .include("main section:first-of-type")
        .include("header")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });
}

test("loads Instrument Serif and Instrument Sans only on modelo-2", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1440", "one run is enough");
  const fontsOf = async (route: string) => {
    const fonts: string[] = [];
    page.on("request", (request) => {
      if (request.resourceType() === "font") fonts.push(request.url());
    });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const preloads = await page
      .locator("link[rel=preload][as=font]")
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLLinkElement).href),
      );
    page.removeAllListeners("request");
    return new Set([...fonts, ...preloads]);
  };
  const home = await fontsOf("/");
  const model2 = await fontsOf("/modelo-2/");
  const isNuvemFont = (url: string) => /instrument/.test(url);
  expect([...home].filter(isNuvemFont)).toEqual([]);
  const nuvemFonts = [...model2].filter(isNuvemFont);
  expect(nuvemFonts.filter((url) => url.includes("serif"))).toHaveLength(1);
  expect(nuvemFonts.filter((url) => url.includes("sans"))).toHaveLength(1);
  expect([...model2].filter((url) => /fraunces|dm_sans/.test(url))).toEqual([]);
});

test("loads Space Grotesk and Manrope only on version C", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1440", "one run is enough");
  const fontsOf = async (route: string) => {
    const fonts: string[] = [];
    page.on("request", (request) => {
      if (request.resourceType() === "font") fonts.push(request.url());
    });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const preloads = await page
      .locator("link[rel=preload][as=font]")
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLLinkElement).href),
      );
    page.removeAllListeners("request");
    return [...new Set([...fonts, ...preloads])];
  };
  const isBentoFont = (url: string) => /space_grotesk|manrope/.test(url);
  expect((await fontsOf("/")).filter(isBentoFont)).toEqual([]);
  expect((await fontsOf("/modelo-2/")).filter(isBentoFont)).toEqual([]);
  const bentoFonts = (await fontsOf("/modelo-6/")).filter(isBentoFont);
  expect(
    bentoFonts.filter((url) => url.includes("space_grotesk")),
  ).toHaveLength(1);
  expect(bentoFonts.filter((url) => url.includes("manrope"))).toHaveLength(1);
  const isArchivo = (url: string) => /archivo/.test(url);
  expect((await fontsOf("/")).filter(isArchivo)).toEqual([]);
  expect((await fontsOf("/modelo-6/")).filter(isArchivo)).toEqual([]);
  expect((await fontsOf("/modelo-1/")).filter(isArchivo)).toHaveLength(2);
});

test("loads Bricolage Grotesque and Figtree only on modelo-4", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1440", "one run is enough");
  const fontsOf = async (route: string) => {
    const fonts: string[] = [];
    page.on("request", (request) => {
      if (request.resourceType() === "font") fonts.push(request.url());
    });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    page.removeAllListeners("request");
    return [...new Set(fonts)];
  };
  const isVitrineFont = (url: string) => /bricolage|figtree/.test(url);
  expect((await fontsOf("/")).filter(isVitrineFont)).toEqual([]);
  expect((await fontsOf("/modelo-2/")).filter(isVitrineFont)).toEqual([]);
  expect((await fontsOf("/modelo-4/")).filter(isVitrineFont)).toHaveLength(2);
});

test("loads Syne and IBM Plex Mono only on modelo-5", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1440", "one run is enough");
  const fontsOf = async (route: string) => {
    const fonts: string[] = [];
    page.on("request", (request) => {
      if (request.resourceType() === "font") fonts.push(request.url());
    });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    page.removeAllListeners("request");
    return [...new Set(fonts)];
  };
  const isRevistaFont = (url: string) => /syne|plex/.test(url);
  expect((await fontsOf("/")).filter(isRevistaFont)).toEqual([]);
  expect((await fontsOf("/modelo-4/")).filter(isRevistaFont)).toEqual([]);
  expect((await fontsOf("/modelo-5/")).filter(isRevistaFont)).toHaveLength(2);
});

test("loads Inter and Anton only on the Placar routes", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1440", "one run is enough");
  const fontsOf = async (route: string) => {
    const fonts: string[] = [];
    page.on("request", (request) => {
      if (request.resourceType() === "font") fonts.push(request.url());
    });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const preloads = await page
      .locator("link[rel=preload][as=font]")
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLLinkElement).href),
      );
    page.removeAllListeners("request");
    return [...new Set([...fonts, ...preloads])];
  };
  const isPlacarFont = (url: string) => /inter|anton/.test(url);
  for (const route of ["/", "/modelo-3/"]) {
    const placarFonts = (await fontsOf(route)).filter(isPlacarFont);
    expect(placarFonts.filter((url) => url.includes("inter"))).toHaveLength(1);
    expect(placarFonts.filter((url) => url.includes("anton"))).toHaveLength(1);
  }
  for (const route of [
    "/modelo-1/",
    "/modelo-2/",
    "/modelo-4/",
    "/modelo-5/",
    "/modelo-6/",
  ]) {
    expect((await fontsOf(route)).filter(isPlacarFont), route).toEqual([]);
  }
});
