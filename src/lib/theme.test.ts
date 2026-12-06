// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { THEME_COLOR, THEME_KEY, applyTheme, readTheme, themeBootScript, writeTheme } from "./theme";

function headWithThemeMetas() {
  document.head.innerHTML = `<meta name="theme-color" content="${THEME_COLOR.light}"><meta name="color-scheme" content="light">`;
}

const meta = (name: string) => document.querySelector(`meta[name="${name}"]`)?.getAttribute("content");

afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

describe("theme choice", () => {
  it("stays light unless dark was chosen on this device", () => {
    expect(readTheme()).toBe("light");
    localStorage.setItem(THEME_KEY, "something else");
    expect(readTheme()).toBe("light");
    writeTheme("dark");
    expect(readTheme()).toBe("dark");
  });

  it("paints the page and the browser chrome", () => {
    headWithThemeMetas();
    applyTheme("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(meta("theme-color")).toBe(THEME_COLOR.dark);
    expect(meta("color-scheme")).toBe("dark");
  });
});

describe("the inline head script", () => {
  const runBootScript = () => new Function(themeBootScript())();

  it("applies a saved dark choice before the app loads", () => {
    headWithThemeMetas();
    localStorage.setItem(THEME_KEY, "dark");
    runBootScript();
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(meta("theme-color")).toBe(THEME_COLOR.dark);
  });

  it("leaves the light default alone", () => {
    headWithThemeMetas();
    runBootScript();
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(meta("theme-color")).toBe(THEME_COLOR.light);
  });
});
