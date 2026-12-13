import { expect, test } from "@playwright/test";
import { he } from "../src/copy/he";
import { findTrip } from "../src/data/trips";

const austria = findTrip("austria");
const dolomites = findTrip("dolomites");
const copy = he.picker;

test("the setup sheet shows until saved, then edits from עוד and the header", async ({ page }) => {
  if (!austria || !dolomites) throw new Error("both trips must exist");
  await page.goto("/");
  // The first time it is a page of its own, not a dialog over nothing.
  const welcome = page.getByRole("main", { name: copy.title });
  const sheet = page.getByRole("dialog", { name: copy.title });
  await expect(welcome).toBeVisible();
  await expect(sheet).toHaveCount(0);
  await expect(welcome.getByRole("button", { name: copy.close })).toHaveCount(0);

  // Reloading before saving shows it again.
  await page.reload();
  await expect(welcome).toBeVisible();

  await welcome.getByText(austria.title).click();
  await welcome.getByRole("button", { name: copy.more(copy.children) }).click();
  await welcome.getByRole("button", { name: copy.more(copy.childAge(1)) }).click();
  await expect(welcome.getByRole("group", { name: copy.childAge(1) }).locator("output")).toHaveText(copy.years(6));
  await welcome.getByRole("button", { name: copy.save }).click();

  await expect(welcome).toHaveCount(0);
  await expect(page).toHaveURL(/#austria\/route$/);
  await expect(page.getByRole("table", { name: he.route.tableLabel }).getByRole("row")).toHaveCount(
    austria.areas.length + 2,
  );

  await page.reload();
  await expect(sheet).toHaveCount(0);
  await expect(page.getByRole("button", { name: copy.switchLabel(austria.title) })).toBeVisible();

  // Edit from עוד: the saved answers come back, Esc leaves without saving.
  await page.getByRole("link", { name: he.nav.tabs.more, exact: true }).click();
  await page.getByRole("button", { name: copy.edit, exact: true }).click();
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("group", { name: copy.childAge(1) }).locator("output")).toHaveText(copy.years(6));
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);

  // The header control switches the trip.
  await page.getByRole("button", { name: copy.switchLabel(austria.title) }).click();
  await sheet.getByText(dolomites.title).click();
  await sheet.getByRole("button", { name: copy.save }).click();
  await expect(page).toHaveURL(/#dolomites\/route$/);
  await expect(page.getByRole("table", { name: he.route.tableLabel }).getByRole("row")).toHaveCount(
    dolomites.areas.length + 2,
  );
});

test("a shared link preselects its trip in the sheet", async ({ page }) => {
  await page.goto("/#austria/places/budapest");
  const sheet = page.getByRole("main", { name: copy.title });
  await expect(sheet.getByRole("radio", { name: new RegExp(austria?.title ?? "") })).toBeChecked();
  await sheet.getByRole("button", { name: copy.save }).click();
  await expect(page.getByRole("searchbox", { name: he.places.search })).toBeVisible();
});

test("who travels shows across the app, and every switcher changes the trip", async ({ page }) => {
  if (!austria || !dolomites) throw new Error("both trips must exist");
  await page.goto("/");
  const welcome = page.getByRole("main", { name: copy.title });
  await welcome.getByText(dolomites.title).click();
  await welcome.getByRole("button", { name: copy.more(copy.adults) }).click();
  await welcome.getByRole("button", { name: copy.more(copy.children) }).click();
  await welcome.getByRole("button", { name: copy.save }).click();
  await expect(page.getByText(/נוסעים: 3 מבוגרים וילד\/ה אחד\/ת/)).toBeVisible();

  // Stays priced for 2+2 say so for a family of a different size.
  await page.goto("/#dolomites/stays");
  await expect(page.getByText(/המחירים כאן נבדקו ל־2 מבוגרים ו־2 ילדים/)).toBeVisible();

  // The edit sheet keeps the screen it opened from behind it.
  await page.getByRole("button", { name: copy.switchLabel(dolomites.title) }).click();
  await expect(page.getByRole("dialog", { name: copy.title })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: he.stays.title })).toBeAttached();
  await page.keyboard.press("Escape");

  // A link into the other trip switches and stays switched, through a reload and the logo.
  await page.evaluate(() => (window.location.hash = "#austria/places"));
  await expect(page.getByRole("button", { name: copy.switchLabel(austria.title) })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: copy.switchLabel(austria.title) })).toBeVisible();
  await page.getByRole("link", { name: new RegExp(he.header.home) }).click();
  await expect(page).toHaveURL(/#austria\/route$/);
  await expect(page.getByText(/נוסעים: 3 מבוגרים/)).toBeVisible();
});

test.describe("on a desktop screen", () => {
  test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false, deviceScaleFactor: 1 });

  test("the app is a page with tabs in the header, not a phone strip with a drawer", async ({ page }) => {
    await page.goto("/");
    const welcome = page.getByRole("main", { name: copy.title });
    await welcome.getByRole("button", { name: copy.save }).click();
    await expect(page.locator("header").getByRole("navigation", { name: he.nav.label })).toBeVisible();
    await expect(page.locator("nav.fixed")).toBeHidden();
    const width = await page
      .locator("main h1")
      .first()
      .evaluate((el) => el.closest("div.mx-auto")?.clientWidth ?? 0);
    expect(width).toBeGreaterThan(700);
    await page.locator("header").getByRole("link", { name: he.nav.tabs.stays, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name: he.stays.title })).toBeVisible();
  });
});
