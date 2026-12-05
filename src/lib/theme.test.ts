// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { THEME_COLOR, THEME_KEY, applyTheme, readTheme, themeBootScript, writeTheme } from "./theme";

function headWithThemeMetas() {
  document.head.innerHTML = `<meta name="theme-color" content="${THEME_COLOR.dark}"><meta name="color-scheme" content="dark">`;
}

const meta = (name: string) => document.querySelector(`meta[name="${name}"]`)?.getAttribute("content");

afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

describe("theme choice", () => {
  it("stays dark unless light was chosen on this device", () => {
    expect(readTheme()).toBe("dark");
    localStorage.setItem(THEME_KEY, "something else");
    expect(readTheme()).toBe("dark");
    writeTheme("light");
    expect(readTheme()).toBe("light");
  });

  it("paints the page and the browser chrome", () => {
    headWithThemeMetas();
    applyTheme("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(meta("theme-color")).toBe(THEME_COLOR.light);
    expect(meta("color-scheme")).toBe("light");
  });
});

describe("the inline head script", () => {
  const runBootScript = () => new Function(themeBootScript())();

  it("applies a saved light choice before the app loads", () => {
    headWithThemeMetas();
    localStorage.setItem(THEME_KEY, "light");
    runBootScript();
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(meta("theme-color")).toBe(THEME_COLOR.light);
  });

  it("leaves the dark default alone", () => {
    headWithThemeMetas();
    runBootScript();
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(meta("theme-color")).toBe(THEME_COLOR.dark);
  });
});
