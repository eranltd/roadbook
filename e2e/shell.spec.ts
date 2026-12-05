import { expect, test, type Page } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const SHOTS = "e2e/screenshots";

async function settle(page: Page) {
  await page.evaluate(async () => {
    const pending = document.getAnimations().filter((anim) => {
      const iterations = anim.effect?.getTiming().iterations;
      return iterations !== Infinity;
    });
    await Promise.all(pending.map((anim) => anim.finished.catch(() => undefined)));
  });
}

async function shot(page: Page, name: string) {
  await settle(page);
  await mkdir(SHOTS, { recursive: true });
  await page.screenshot({ path: `${SHOTS}/${name}.png` });
}

async function noHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
}

test("shell is Hebrew, RTL, and installable on the iPhone", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.getByRole("heading", { level: 1, name: "החבר לדרך" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "ניווט ראשי" })).toBeVisible();
  await expect(page.locator('meta[name="apple-mobile-web-app-status-bar-style"]')).toHaveAttribute("content", "black-translucent");
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("href", /apple-touch-icon/);

  const manifest = await page.evaluate(async () => {
    const href = document.querySelector('link[rel="manifest"]')?.getAttribute("href");
    if (!href) throw new Error("missing manifest");
    const res = await fetch(href);
    return res.json() as Promise<{ lang: string; dir: string; display: string; start_url: string }>;
  });
  expect(manifest.lang).toBe("he");
  expect(manifest.dir).toBe("rtl");
  expect(manifest.display).toBe("standalone");

  await noHorizontalOverflow(page);
  await shot(page, "route-dark");
});

test("main screens in light and dark", async ({ page }) => {
  await page.goto("/");
  const tabs = [
    { name: "מסלול", heading: "החבר לדרך", file: "route" },
    { name: "יום", heading: "סדר היום", file: "day" },
    { name: "מקומות", heading: "בנק המקומות", file: "places" },
    { name: "עוד", heading: "עוד לדרך", file: "more" },
  ];

  for (const theme of ["dark", "light"] as const) {
    if (theme === "light") {
      await page.getByRole("button", { name: "מצב בהיר" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    }
    for (const tab of tabs) {
      await page.getByRole("button", { name: tab.name, exact: true }).click();
      await expect(page.getByRole("heading", { level: 1, name: tab.heading })).toBeVisible();
      await noHorizontalOverflow(page);
      await shot(page, `${tab.file}-${theme}`);
    }
  }

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("offline reload keeps the shell", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "החבר לדרך" })).toBeVisible();
  // The worker installs on the first visit and controls the next one.
  await page.waitForFunction(async () => Boolean((await navigator.serviceWorker.getRegistration())?.active));
  if (!(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)))) {
    await page.reload();
  }
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1, name: "החבר לדרך" })).toBeVisible();
  await page.getByRole("button", { name: "עוד", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("בלי רשת");
  await expect(page.getByRole("heading", { level: 1, name: "עוד לדרך" })).toBeVisible();
  await shot(page, "offline-more");
});
