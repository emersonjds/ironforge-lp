import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const PANEL_URL = "https://web-production-fe757aee.up.railway.app";
const APP_URL = "http://localhost:8082";
const OUTPUT_DIR = ".screens-raw";

const requireEnv = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env ${name}`);
  return value;
};

const signIn = async (page, email, password) => {
  await page
    .locator('input[type="email"], input[name="email"]')
    .first()
    .fill(email);
  await page.locator('input[type="password"]').first().fill(password);
  await page.locator('input[type="password"]').first().press("Enter");
};

const shoot = async (page, name) => {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUTPUT_DIR}/${name}.png` });
  console.log(`captured ${name}`);
};

const attempt = async (name, step) => {
  try {
    await step();
  } catch (error) {
    console.log(`skipped ${name}: ${error.message.split("\n")[0]}`);
  }
};

const capturePanel = async (browser) => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  await page.goto(`${PANEL_URL}/signin`);
  await signIn(
    page,
    requireEnv("CAPTURE_EMAIL"),
    requireEnv("CAPTURE_PASSWORD"),
  );
  await page.waitForURL((url) => !url.pathname.startsWith("/signin"));
  await shoot(page, "panel-dashboard");
  await page.goto(`${PANEL_URL}/students`);
  await shoot(page, "panel-students");
  await page.goto(`${PANEL_URL}/plans`);
  await shoot(page, "panel-plans");
  await attempt("panel-builder", async () => {
    await page
      .locator('main a[href^="/plans/"]')
      .first()
      .click({ timeout: 5000 });
    await shoot(page, "panel-builder");
  });
  await context.close();
};

const captureApp = async (browser) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  await page.goto(APP_URL);
  await page.getByText("Sou Aluno", { exact: false }).first().click();
  await signIn(
    page,
    requireEnv("CAPTURE_APP_EMAIL"),
    requireEnv("CAPTURE_APP_PASSWORD"),
  );
  await page.waitForTimeout(4000);
  await shoot(page, "app-today");
  await attempt("app-workout", async () => {
    await page
      .getByText(/iniciar|começar|treino de hoje/i)
      .first()
      .click({ timeout: 8000 });
    await shoot(page, "app-workout");
  });
  await attempt("app-progress", async () => {
    await page.goto(`${APP_URL}/progress`);
    await shoot(page, "app-progress");
  });
  await context.close();
};

await mkdir(OUTPUT_DIR, { recursive: true });
const browser = await chromium.launch();
await attempt("panel", () => capturePanel(browser));
await attempt("app", () => captureApp(browser));
await browser.close();
