import { expect, type Page, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/modelo-1/",
  "/modelo-2/",
  "/modelo-4/",
  "/modelo-5/",
  "/modelo-6/",
];

const VIEWPORTS = [
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];

const findOverlapsInView = () => {
  const TEXT = "h1, h2, h3, p, li, td, th, dt, dd, a, button, label";
  const MIN_OVERLAP = 2;
  const problems: string[] = [];
  const isShown = (element: Element) => {
    const rect = element.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < window.innerHeight &&
      getComputedStyle(element).visibility !== "hidden"
    );
  };
  const overlap = (first: DOMRect, second: DOMRect) =>
    Math.min(first.right, second.right) - Math.max(first.left, second.left) >
      MIN_OVERLAP &&
    Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top) >
      MIN_OVERLAP;
  const label = (element: Element) =>
    `${element.tagName.toLowerCase()} "${element.textContent?.trim().slice(0, 30)}"`;
  const textRect = (element: Element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect();
  };
  const clippingAncestor = (element: Element, rect: DOMRect) => {
    for (
      let ancestor = element.parentElement;
      ancestor;
      ancestor = ancestor.parentElement
    ) {
      const style = getComputedStyle(ancestor);
      const box = ancestor.getBoundingClientRect();
      if (
        (style.overflowX !== "visible" &&
          (rect.left < box.left - 1 || rect.right > box.right + 1)) ||
        (style.overflowY !== "visible" &&
          (rect.top < box.top - 1 || rect.bottom > box.bottom + 1))
      )
        return `${ancestor.tagName.toLowerCase()}.${ancestor.className.toString().split(" ")[0]}`;
    }
    return null;
  };

  const isPinned = (element: Element) => {
    for (let node: Element | null = element; node; node = node.parentElement)
      if (["sticky", "fixed"].includes(getComputedStyle(node).position))
        return true;
    return false;
  };
  const header = document.querySelector("header");
  const phones = [...document.querySelectorAll('[data-device="phone"]')].filter(
    isShown,
  );
  for (const phone of phones) {
    const phoneRect = phone.getBoundingClientRect();
    const phoneName = `phone "${phone.textContent?.trim().slice(0, 20)}"`;
    if (header && overlap(phoneRect, header.getBoundingClientRect())) {
      const headerRect = header.getBoundingClientRect();
      const x =
        (Math.max(phoneRect.left, headerRect.left) +
          Math.min(phoneRect.right, headerRect.right)) /
        2;
      const y =
        (Math.max(phoneRect.top, headerRect.top) +
          Math.min(phoneRect.bottom, headerRect.bottom)) /
        2;
      if (phone.contains(document.elementFromPoint(x, y)))
        problems.push(`${phoneName} covers the header`);
    }
    const figure = phone.closest("figure, [role='img']");
    for (const text of document.querySelectorAll(TEXT)) {
      if (
        !isShown(text) ||
        text.closest("[data-device]") ||
        text.contains(phone) ||
        header?.contains(text) ||
        isPinned(text) ||
        (figure?.contains(text) && text.closest("[aria-hidden='true']"))
      )
        continue;
      if (overlap(phoneRect, textRect(text)))
        problems.push(`${phoneName} covers ${label(text)}`);
    }
  }

  for (const text of document.querySelectorAll(TEXT)) {
    if (!isShown(text) || text.closest("[aria-hidden='true'], [data-device]"))
      continue;
    const clipper = clippingAncestor(text, textRect(text));
    if (clipper) problems.push(`${label(text)} clipped by ${clipper}`);
  }

  for (const sticker of document.querySelectorAll("[data-sticker]")) {
    if (!isShown(sticker)) continue;
    const rect = sticker.getBoundingClientRect();
    if (rect.left < 0 || rect.right > window.innerWidth)
      problems.push(`${label(sticker)} leaves the viewport`);
    const clipper = clippingAncestor(sticker, rect);
    if (clipper) problems.push(`${label(sticker)} clipped by ${clipper}`);
  }
  return problems;
};

const scrollAndCollect = async (page: Page) => {
  const problems = new Set<string>();
  const { scrollHeight, step } = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    step: Math.round(window.innerHeight * 0.6),
  }));
  for (let top = 0; top < scrollHeight; top += step) {
    await page.evaluate((y) => window.scrollTo(0, y), top);
    await page.waitForTimeout(50);
    for (const problem of await page.evaluate(findOverlapsInView))
      problems.add(`@${top}px ${problem}`);
  }
  return [...problems];
};

for (const route of ROUTES)
  for (const viewport of VIEWPORTS) {
    test(`no phone covers text and no sticker is clipped on ${route} at ${viewport.width}px`, async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name !== "desktop-1440", "sets its own size");
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto(route);
      await page.waitForTimeout(700);

      expect(await scrollAndCollect(page)).toEqual([]);
    });
  }

const findEmptyHalves = () => {
  const CONTENT =
    "h1, h2, h3, p, li, a, button, label, img, svg, form, figure, [data-device]";
  const problems: string[] = [];
  for (const section of document.querySelectorAll("section")) {
    const box = section.getBoundingClientRect();
    if (box.height <= 300 || section.closest('[data-layout="centered"]'))
      continue;
    const style = getComputedStyle(section);
    const width =
      box.width -
      Number.parseFloat(style.paddingLeft) -
      Number.parseFloat(style.paddingRight);
    let left = Number.POSITIVE_INFINITY;
    let right = Number.NEGATIVE_INFINITY;
    for (const element of section.querySelectorAll(CONTENT)) {
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      left = Math.min(left, rect.left);
      right = Math.max(right, rect.right);
    }
    const span = (right - left) / width;
    if (span < 0.7)
      problems.push(
        `section "${section.textContent?.trim().slice(0, 30)}" spans ${Math.round(span * 100)}%`,
      );
  }
  return problems;
};

for (const route of ROUTES)
  test(`no section leaves an empty half on ${route} at 1280px`, async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "sets its own size");
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    expect(await page.evaluate(findEmptyHalves)).toEqual([]);
  });
