/** Dark is the brand default; light is opt-in and remembered on the device. */

export type ThemeName = "dark" | "light";

export const THEME_KEY = "rb-theme";

/** The canvas colour of each theme, for the browser chrome (theme-color) and the manifest. */
export const THEME_COLOR: Record<ThemeName, string> = {
  dark: "#07080a",
  light: "#f1f0ec",
};

/** Anything other than an explicit "light" stays on the dark brand. */
export function themeFromStored(value: string | null): ThemeName {
  return value === "light" ? "light" : "dark";
}

export function readTheme(): ThemeName {
  try {
    return themeFromStored(localStorage.getItem(THEME_KEY));
  } catch {
    return "dark"; // storage blocked: the brand default
  }
}

export function writeTheme(theme: ThemeName): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // storage blocked: the choice holds for this visit only
  }
}

function setDocumentTheme(theme: ThemeName, color: string): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
}

export function applyTheme(theme: ThemeName): void {
  setDocumentTheme(theme, THEME_COLOR[theme]);
}

/**
 * Inline script for <head> (injected by vite.config.ts), so a light-theme user
 * never sees a dark first paint. Built from the same key and colours as above.
 */
export function themeBootScript(): string {
  return `try{if(localStorage.getItem(${JSON.stringify(THEME_KEY)})==="light")(${setDocumentTheme.toString()})("light",${JSON.stringify(THEME_COLOR.light)})}catch(e){}`;
}
