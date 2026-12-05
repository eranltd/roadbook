/** Light is the default (a phone in daylight); dark is the evening theme, opt-in and remembered on the device. */

export type ThemeName = "dark" | "light";

export const THEME_KEY = "rb-theme";

/** The canvas colour of each theme, for the browser chrome (theme-color) and the manifest. */
export const THEME_COLOR: Record<ThemeName, string> = {
  light: "#f4f7f2",
  dark: "#10171e",
};

/** Anything other than an explicit "dark" stays on the light default. */
export function themeFromStored(value: string | null): ThemeName {
  return value === "dark" ? "dark" : "light";
}

export function readTheme(): ThemeName {
  try {
    return themeFromStored(localStorage.getItem(THEME_KEY));
  } catch {
    return "light"; // storage blocked: the default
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
 * Inline script for <head> (injected by vite.config.ts), so a dark-theme user
 * never sees a light first paint. Built from the same key and colours as above.
 */
export function themeBootScript(): string {
  return `try{if(localStorage.getItem(${JSON.stringify(THEME_KEY)})==="dark")(${setDocumentTheme.toString()})("dark",${JSON.stringify(THEME_COLOR.dark)})}catch(e){}`;
}
