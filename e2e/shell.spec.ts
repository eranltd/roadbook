import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { shortDate, weekdayName } from "../src/copy/format";
import { he } from "../src/copy/he";
import { AREAS } from "../src/data/research/stays";
import { SAMPLE_TRIP } from "../src/data/sample/trip";

// Text comes from the app's own copy and sample data, so a copy edit changes the app and the test together. What the
// tests pin is behaviour: which screen, which day, which warning, in which order.

const tab = (page: Page, id: keyof typeof he.nav.tabs) =>
  page.getByRole("link", { name: he.nav.tabs[id], exact: true });
const pageTitle = (page: Page, name: string) => page.getByRole("heading", { level: 1, name });
const shoppingWarning = (...dates: Parameters<typeof shortDate>[0][]) =>
  he.shopping.closedOnShoppingDay(dates.map(shortDate).join(", "));

// These tests open the Dolomites trip with saved details; the setup sheet has its own spec.
test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    if (!localStorage.getItem("rb-prefs"))
      localStorage.setItem("rb-prefs", JSON.stringify({ v: 1, slug: "dolomites", adults: 2, childAges: [5, 2] }));
  });
});

/** Screenshots are for people reviewing a run (CI uploads them); nothing compares them. */
async function shot(page: Page, testInfo: TestInfo, name: string) {
  const dir = `e2e/screenshots/${testInfo.project.name}`;
  await mkdir(dir, { recursive: true });
  await page.screenshot({ path: `${dir}/${name}.png`, animations: "disabled" });
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test("shell is Hebrew, RTL, and installable on the iPhone", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(pageTitle(page, he.route.title)).toBeVisible();
  await expect(page.getByRole("navigation", { name: he.nav.label })).toBeVisible();
  await expect(page.locator('meta[name="apple-mobile-web-app-status-bar-style"]')).toHaveAttribute(
    "content",
    "default",
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("href", /apple-touch-icon/);

  const manifest = await page.evaluate(async () => {
    const href = document.querySelector('link[rel="manifest"]')?.getAttribute("href");
    if (!href) throw new Error("missing manifest");
    const res = await fetch(href);
    return res.json() as Promise<{ lang: string; dir: string; display: string }>;
  });
  expect(manifest).toMatchObject({ lang: "he", dir: "rtl", display: "standalone" });

  await expectNoHorizontalOverflow(page);
  await shot(page, testInfo, "route-light");
});

test("photos come from the app itself and load, with credits on the more tab", async ({ page }) => {
  await page.goto("/#places");
  const first = page.locator("main img").first();
  await expect(first).toBeVisible();
  await expect.poll(() => first.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  const sources = await page
    .locator("main img")
    .evaluateAll((imgs) =>
      imgs.map((img) => new URL((img as HTMLImageElement).currentSrc || (img as HTMLImageElement).src).origin),
    );
  expect(new Set(sources)).toEqual(new Set([new URL(page.url()).origin]));

  await tab(page, "more").click();
  await expect(page.getByRole("heading", { name: he.more.credits.title })).toBeVisible();
  await expect(page.getByRole("link", { name: he.more.credits.source }).first()).toHaveAttribute(
    "href",
    /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
  );
});

test("every tab, in light and dark, and the choice survives a reload", async ({ page }, testInfo) => {
  await page.goto("/");
  const screens = [
    { id: "route", title: he.route.title },
    { id: "stays", title: he.stays.title },
    { id: "day", title: he.day.title },
    { id: "places", title: he.places.title },
    { id: "more", title: he.more.title },
  ] as const;

  for (const theme of ["light", "dark"] as const) {
    if (theme === "dark") {
      await page.getByRole("button", { name: he.header.switchTo.dark }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    }
    for (const screen of screens) {
      await tab(page, screen.id).click();
      await expect(tab(page, screen.id)).toHaveAttribute("aria-current", "page");
      await expect(pageTitle(page, screen.title)).toBeVisible();
      await expectNoHorizontalOverflow(page);
      await shot(page, testInfo, `${screen.id}-${theme}`);
    }
  }

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("the route is one table, and each area opens its stays to compare", async ({ page }, testInfo) => {
  await page.goto("/");
  const table = page.getByRole("table", { name: he.route.tableLabel });
  await expect(table.getByRole("row")).toHaveCount(AREAS.length + 2); // head, areas, total
  await expect(page.getByText(he.route.total(AREAS.reduce((sum, area) => sum + area.nights, 0)))).toBeVisible();
  await expectNoHorizontalOverflow(page);

  const garda = AREAS[1];
  if (!garda) throw new Error("the route needs a second area");
  await table.getByRole("link", { name: garda.name }).click();
  await expect(page).toHaveURL(new RegExp(`/stays/${garda.id}$`));
  await expect(pageTitle(page, he.stays.title)).toBeVisible();
  const quick = page.getByRole("table", { name: he.stays.quickLabel(garda.name) });
  await expect(quick.getByRole("row")).toHaveCount(garda.stays.length + 1);
  await expect(page.getByRole("article")).toHaveCount(garda.stays.length);
  for (const stay of garda.stays) {
    await expect(page.getByRole("heading", { level: 3, name: stay.name })).toBeVisible();
  }
  await expectNoHorizontalOverflow(page);
  await shot(page, testInfo, "stays-garda-light");
});

test("each area's map has a numbered pin per place, and a pin marks its card", async ({ page }) => {
  for (const area of AREAS) {
    await page.goto(`/#stays/${area.id}`);
    const map = page.getByRole("group", { name: he.stays.map.label(area.name) });
    const pins = map.getByRole("button");
    await expect(pins).toHaveCount(area.stays.length);
    await expectNoHorizontalOverflow(page);
  }

  const garda = AREAS[1];
  const second = garda?.stays[1];
  if (!garda || !second) throw new Error("the route needs a second area with two places");
  await page.goto(`/#stays/${garda.id}`);
  const pin = page.getByRole("button", { name: he.stays.map.pin(2, second.name, second.coords.approximate === true) });
  await pin.click();
  await expect(page.locator(`#stay-${second.id}`)).toHaveClass(/stay-highlight/);
  await expect(page.locator(`#stay-${second.id}`)).toBeInViewport();
});

test("a day has a main plan, a fallback, rain, naps, and a holiday warning", async ({ page }, testInfo) => {
  const [first, second] = SAMPLE_TRIP.days;
  if (!first || !second) throw new Error("the sample trip needs two days");

  await page.goto("/#day");
  await expect(pageTitle(page, he.day.title)).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: first.main.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: he.day.alt.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: he.day.rain.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: he.day.naps })).toBeVisible();

  // Day two of the sample is 15 August: Ferragosto, and a Sunday.
  const secondDate = "2027-08-15";
  await page.getByRole("link", { name: `${weekdayName(secondDate)} ${shortDate(secondDate)}` }).click();
  await expect(page.getByRole("heading", { level: 2, name: second.main.title })).toBeVisible();
  await expect(page.getByText(he.shopping.holiday(he.holidays.ferragosto))).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await shot(page, testInfo, "day-holiday-light");
});

test("places put family recommendations first, and filters narrow the list", async ({ page }, testInfo) => {
  await page.goto("/#places");
  const cards = page.getByRole("article");
  await expect(cards.first().getByText(he.places.recommendedBy(""), { exact: false })).toBeVisible();
  await expect(page.getByText(he.places.lookupSource).first()).toBeVisible();

  const before = await cards.count();
  await page.getByRole("button", { name: he.places.filters.stroller, exact: true }).click();
  await expect(page.getByRole("button", { name: he.places.filters.stroller, exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect.poll(() => cards.count()).toBeLessThan(before);

  const mountains = SAMPLE_TRIP.bases[2];
  if (!mountains) throw new Error("the sample trip needs a third base");
  await page.getByRole("button", { name: mountains.shortLabel, exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`/places/${mountains.id}$`));
  await expectNoHorizontalOverflow(page);
  await shot(page, testInfo, "places-mountains-light");
});

test("moving the trip moves every weekday, and warns when the shopping day lands on a closure", async ({
  page,
}, testInfo) => {
  const start = "2027-08-16";
  const end = "2027-08-30";
  await page.goto("/#more");
  await page.getByLabel(he.more.dates.start).fill(start);
  await expect(page.getByText(shoppingWarning("2027-08-22"))).toBeVisible();
  await shot(page, testInfo, "dates-form-light");

  await tab(page, "route").click();
  await expect(page.getByText(he.route.weekdayRange(weekdayName(start), weekdayName(end)))).toBeVisible();
  await expect(page.getByText(shoppingWarning("2027-08-22"))).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await shot(page, testInfo, "dates-shifted-light");
});

test("offline reload keeps the shell", async ({ page, context }, testInfo) => {
  await page.goto("/");
  await expect(pageTitle(page, he.route.title)).toBeVisible();
  // The worker installs on the first visit and controls the next one.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(pageTitle(page, he.route.title)).toBeVisible();
  await tab(page, "more").click();
  await expect(page.getByRole("status")).toContainText(he.more.network.offline);
  await expect(pageTitle(page, he.more.title)).toBeVisible();
  await shot(page, testInfo, "offline-more");
});

test("searching places filters the cards, and each card navigates with Google Maps and Waze", async ({ page }) => {
  await page.goto("/#places/verona");
  const cards = page.getByRole("article");
  const all = await cards.count();
  expect(all).toBeGreaterThan(1);

  const search = page.getByRole("searchbox", { name: he.places.search });
  await search.fill("GIUSTI");
  await expect(cards).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 3, name: "גן ג'וסטי" })).toBeVisible();

  const google = cards.first().getByRole("link", { name: /גוגל מפות/ });
  await expect(google).toHaveAttribute("href", "https://www.google.com/maps/dir/?api=1&destination=45.4455,11.0012");
  const waze = cards.first().getByRole("link", { name: /ווייז/ });
  await expect(waze).toHaveAttribute("href", "https://waze.com/ul?ll=45.4455,11.0012&navigate=yes");

  await search.fill("zzzz");
  await expect(cards).toHaveCount(0);
  await page.getByRole("button", { name: he.places.clearAll }).click();
  await expect(cards).toHaveCount(all);
});

test("the days read as chapters: open one, turn to the next, jump from the index", async ({ page }, testInfo) => {
  const chapter = he.chapter;
  await page.goto("/#dolomites/day");
  await page
    .getByRole("navigation", { name: he.day.modes.label })
    .getByRole("link", { name: he.day.modes.read })
    .click();
  await expect(page).toHaveURL(/\/day\/0\/read$/);
  const title = page.locator("#chapter-title");
  await expect(title).toContainText(chapter.number(1));
  await expect(page.getByRole("heading", { name: he.chapter.timeline })).toBeVisible();

  await page.getByRole("link", { name: chapter.next }).click();
  await expect(page).toHaveURL(/\/day\/1\/read$/);
  await expect(title).toContainText(chapter.number(2));
  // A described place shows its source; an undescribed one says so.
  await expect(page.getByRole("link", { name: "Wikipedia: Castelvecchio (Verona)" })).toBeVisible();
  await expect(page.getByText(chapter.noAbout)).toBeVisible();
  await shot(page, testInfo, "chapter");

  await page.getByText(chapter.index).click();
  await page.getByRole("link", { name: /^5\b/ }).click();
  await expect(page).toHaveURL(/\/day\/4\/read$/);
  await expect(title).toContainText(chapter.number(5));

  // The plan view stays one tap away.
  await page.getByRole("link", { name: chapter.alsoOpen }).click();
  await expect(page).toHaveURL(/\/day\/4$/);
  await expect(page.getByRole("list", { name: he.day.railLabel })).toBeVisible();
});

test("Austria has chapters too, with its places described from their sources", async ({ page }) => {
  await page.goto("/#austria/day/2/read");
  await expect(page.locator("#chapter-title")).toContainText(he.chapter.number(3));
  await expect(page.getByRole("heading", { name: "Hallstatt", level: 3 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Wikipedia: Hallstatt" })).toHaveAttribute("href", /wikipedia\.org/);
});
