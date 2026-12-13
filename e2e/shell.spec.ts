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

  const garda = AREAS[0];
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

test("switching areas on the stays tab replaces the heading and the map instead of stacking them", async ({ page }) => {
  await page.goto("/#dolomites/stays");
  for (const area of AREAS) {
    await page
      .getByRole("main")
      .getByRole("button", { name: area.name.split(" (")[0] ?? area.name, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`/stays/${area.id}$`));
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 2 })).toContainText(he.stays.nights(area.nights));
  }
});

test("each area's map has a numbered pin per place, and a pin marks its card", async ({ page }) => {
  for (const area of AREAS) {
    await page.goto(`/#stays/${area.id}`);
    const map = page.getByRole("group", { name: he.stays.map.label(area.name) });
    const pins = map.getByRole("button");
    await expect(pins).toHaveCount(area.stays.filter((stay) => stay.coords).length);
    await expectNoHorizontalOverflow(page);
  }

  const garda = AREAS[0];
  const second = garda?.stays[1];
  if (!garda || !second) throw new Error("the route needs a second area with two places");
  await page.goto(`/#stays/${garda.id}`);
  const pin = page.getByRole("button", { name: he.stays.map.pin(2, second.name, second.coords?.approximate === true) });
  await pin.click();
  await expect(page.locator(`#stay-${second.id}`)).toHaveClass(/stay-highlight/);
  await expect(page.locator(`#stay-${second.id}`)).toBeInViewport();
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
  // The shopping day is the third (the day before the cabin), so it is a Sunday when the trip starts on a Friday.
  const start = "2027-08-20";
  const end = "2027-09-03";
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

test("the Days tab opens a chapter, turns to the next, and jumps from the index", async ({ page }, testInfo) => {
  const chapter = he.chapter;
  await page.goto("/#dolomites/day");
  const title = page.locator("#chapter-title");
  await expect(title).toContainText(chapter.number(1));
  await expect(page.getByRole("navigation", { name: /איך לראות/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: he.chapter.timeline })).toBeVisible();

  await page.getByRole("link", { name: chapter.next }).click();
  await expect(page).toHaveURL(/\/day\/1$/);
  await expect(title).toContainText(chapter.number(2));
  // A described place shows its source; an undescribed one says so.
  await expect(page.getByRole("link", { name: "Wikipedia: Riva del Garda" }).first()).toBeVisible();
  await shot(page, testInfo, "chapter");

  await page.getByText(chapter.index).click();
  await page.getByRole("link", { name: /^8\b/ }).click();
  await expect(page).toHaveURL(/\/day\/7$/);
  await expect(title).toContainText(chapter.number(8));
  await expect(page.getByText(chapter.noAbout)).toBeVisible();
});

test("an old chapter link still opens the same chapter", async ({ page }) => {
  await page.goto("/#dolomites/day/1/read");
  await expect(page.locator("#chapter-title")).toContainText(he.chapter.number(2));
});

test("Austria's days are chapters too, with its places described from their sources", async ({ page }) => {
  await page.goto("/#austria/day/2");
  await expect(page.locator("#chapter-title")).toContainText(he.chapter.number(3));
  await expect(page.getByRole("heading", { name: "Hallstatt", level: 3 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Wikipedia: Hallstatt" })).toHaveAttribute("href", /wikipedia\.org/);
});

test("a chapter warns when shops are closed that day", async ({ page }, testInfo) => {
  // Day two of the sample is 15 August: Ferragosto, and a Sunday.
  await page.goto("/#dolomites/day");
  await page.getByText(he.chapter.index).click();
  await page.getByRole("link", { name: /^2\b/ }).click();
  await expect(page.locator("#chapter-title")).toContainText(he.chapter.number(2));
  await expect(page.getByText(he.shopping.holiday(he.holidays.ferragosto))).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await shot(page, testInfo, "chapter-holiday-light");
});

const TEL_AVIV = { latitude: 32.0853, longitude: 34.7818 };
const nearGiusti = { latitude: 45.4455 + 0.0032, longitude: 11.0012 }; // about 355 m north of the garden
const location = he.places.location;

test("places measure from the real GPS position: far away in km with no travel time, nearby in metres", async ({
  page,
  context,
}, testInfo) => {
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation(TEL_AVIV);
  await page.goto("/#places/verona");
  await expect(page.getByText(location.ready)).toBeVisible();
  const cards = page.getByRole("article");
  await expect(cards.first().getByText(/^[\d,]+ ק״מ ממך$/)).toHaveText(/^2,\d{3} ק״מ ממך$/);
  await expect(cards.getByText(/\(הערכה\)/)).toHaveCount(0);
  await shot(page, testInfo, "places-far");

  // Walking to the garden: the same screen, refreshed, now shows metres and a walking estimate.
  await context.setGeolocation(nearGiusti);
  await page.getByRole("button", { name: location.refresh }).click();
  await page.getByRole("searchbox", { name: he.places.search }).fill("GIUSTI");
  const giusti = cards.first();
  await expect(giusti.getByText(/^3[56]0 מ׳ ממך$/)).toBeVisible();
  await expect(giusti.getByText(/הליכה \(הערכה\)/)).toBeVisible();
  await shot(page, testInfo, "places-near");
});

test("closest sorts by the real position", async ({ page, context }) => {
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation(nearGiusti);
  await page.goto("/#places/verona");
  await expect(page.getByText(location.ready)).toBeVisible();
  await page.getByRole("button", { name: he.places.sorts.closest }).click();
  await expect(page.getByRole("article").first().getByRole("heading", { level: 3 })).toHaveText("גן ג'וסטי");
});

test("without permission there are no distances, a calm note, and a retry that works once allowed", async ({
  page,
  context,
  browserName,
}) => {
  await page.goto("/#places/verona");
  const note = page.getByText(new RegExp(`${location.denied}|${location.unavailable}`));
  await expect(note).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText(/ממך|ממש לידך/)).toHaveCount(0);
  await expect(page.getByText(he.places.airDistance)).toHaveCount(0);

  // WebKit remembers a refusal for the whole context, so the retry-once-allowed step is checked in Chromium.
  test.skip(browserName === "webkit", "WebKit keeps the earlier refusal until the context is recreated");
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation(TEL_AVIV);
  await page.getByRole("button", { name: location.retry }).click();
  await expect(page.getByText(location.ready)).toBeVisible();
  await expect(
    page
      .getByRole("article")
      .first()
      .getByText(/ק״מ ממך$/),
  ).toBeVisible();
});

test("the Dolomites leg is 11 nights in two stays: the cabin for 8 and Falkensteiner Kronplatz for 3", async ({
  page,
}, testInfo) => {
  const copy = he.stays;
  // Route: three stays (Verona is only where the flight lands, with no night), and where the stays fall in the 11.
  await page.goto("/#dolomites/route");
  const rows = page.getByRole("table", { name: he.route.tableLabel }).getByRole("row");
  await expect(rows).toHaveCount(3 + 2);
  await expect(rows.nth(1)).toContainText("14–17");
  await expect(page.getByText(copy.leg(1, 8, 11, "הדולומיטים"))).toBeVisible();
  await expect(page.getByText(copy.leg(9, 11, 11, "הדולומיטים"))).toBeVisible();
  await expect(page.getByText(he.route.total(14))).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await shot(page, testInfo, "route-split");

  // Stays: the cabin's dates, then Kronplatz with both board prices and the pick marked.
  await page.goto("/#dolomites/stays/dolomites");
  await expect(page.getByTestId("area-dates")).toContainText("17–25");
  await expect(page.getByRole("heading", { name: "Transmontana", level: 3 })).toBeVisible();
  await page.goto("/#dolomites/stays/kronplatz");
  await expect(page.getByTestId("area-dates")).toContainText("25–28");
  await expect(page.getByTestId("area-dates")).toContainText(copy.leg(9, 11, 11, "הדולומיטים"));
  const falken = page.locator("#stay-falkensteiner-kronplatz");
  await expect(falken).toContainText("$864");
  await expect(falken).toContainText("€2,643");
  await expect(falken).toContainText("כ־€21");
  await expect(falken.getByRole("link", { name: new RegExp(copy.site) })).toHaveAttribute(
    "href",
    "https://www.falkensteiner.com/en/hotel-kronplatz",
  );
  const huber = page.locator("#stay-hotel-huber");
  await expect(huber).toContainText("€3,870");
  await expect(huber).not.toHaveClass(/border-brand/);
  await expect(falken).toHaveClass(/border-brand/);
  await expect(huber.getByRole("link", { name: /Waze|נווט/ })).toHaveCount(0);
  // One pin on the map: Huber has no known spot.
  await expect(page.getByRole("group", { name: copy.map.label("קרונפלץ (מלון)") }).getByRole("button")).toHaveCount(1);
  await expectNoHorizontalOverflow(page);
  await shot(page, testInfo, "stays-kronplatz");
});

test("each day says where the night is slept, and the days follow the split", async ({ page }, testInfo) => {
  const lodging = page.getByTestId("chapter-lodging");
  // Landing day: no night in Verona, the first night is at the lake.
  await page.goto("/#dolomites/day/0");
  await expect(lodging).toContainText("Hotel Sole");
  await expect(lodging).not.toContainText("ורונה,");
  await page.goto("/#dolomites/day/3");
  await expect(lodging).toContainText("Transmontana");
  await expect(lodging).toContainText(he.stays.legSuffix(1, 11, "הדולומיטים"));
  await page.goto("/#dolomites/day/10");
  await expect(lodging).toContainText(he.stays.legSuffix(8, 11, "הדולומיטים"));
  await page.goto("/#dolomites/day/11");
  await expect(lodging).toContainText("Falkensteiner Hotel Kronplatz");
  await expect(lodging).toContainText(he.stays.legSuffix(9, 11, "הדולומיטים"));
  await expect(page.locator("#chapter-title")).toContainText(he.chapter.number(12));
  await shot(page, testInfo, "chapter-kronplatz");
  // The last day sleeps nowhere, and Kronplatz has no described places yet.
  await page.goto("/#dolomites/day/14");
  await expect(lodging).toHaveCount(0);
  await page.goto("/#dolomites/places/kronplatz");
  await expect(page.getByText(he.places.noneYet("קרונפלץ"))).toBeVisible();
});
