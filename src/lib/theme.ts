/** Dark is the brand default (stocks-brain :root). Light is opt-in. */

export type ThemeName = "dark" | "light";

export const THEME_KEY = "rb-theme";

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
    return "dark";
  }
}

export function applyTheme(theme: ThemeName): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
}

export function writeTheme(theme: ThemeName): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* private mode: the toggle still applies for this visit */
  }
  applyTheme(theme);
}
