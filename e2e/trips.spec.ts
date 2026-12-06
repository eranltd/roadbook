import { expect, test } from "@playwright/test";
import { he } from "../src/copy/he";
import { findTrip } from "../src/data/trips";

const austria = findTrip("austria");
const dolomites = findTrip("dolomites");
const copy = he.picker;

test("the setup sheet shows until saved, then edits from עוד and the header", async ({ page }) => {
  if (!austria || !dolomites) throw new Error("both trips must exist");
  await page.goto("/");
  const sheet = page.getByRole("dialog", { name: copy.title });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("button", { name: copy.close })).toHaveCount(0);

  // Reloading before saving shows it again.
  await page.reload();
  await expect(sheet).toBeVisible();

  await sheet.getByText(austria.title).click();
  await sheet.getByRole("button", { name: copy.more(copy.children) }).click();
  await sheet.getByRole("button", { name: copy.more(copy.childAge(1)) }).click();
  await expect(sheet.getByRole("group", { name: copy.childAge(1) }).locator("output")).toHaveText(copy.years(6));
  await sheet.getByRole("button", { name: copy.save }).click();

  await expect(sheet).toHaveCount(0);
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
  const sheet = page.getByRole("dialog", { name: copy.title });
  await expect(sheet.getByRole("radio", { name: new RegExp(austria?.title ?? "") })).toBeChecked();
  await sheet.getByRole("button", { name: copy.save }).click();
  await expect(page.getByRole("searchbox", { name: he.places.search })).toBeVisible();
});
