const KEY = "rb-start";
const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function startFromStored(value: string | null, fallback: string): string {
  return value && ISO.test(value) ? value : fallback;
}

export function readStart(fallback: string): string {
  try {
    return startFromStored(localStorage.getItem(KEY), fallback);
  } catch {
    return fallback;
  }
}

export function writeStart(iso: string): void {
  try {
    localStorage.setItem(KEY, iso);
  } catch {
    /* private mode: the shift still applies for this visit */
  }
}
