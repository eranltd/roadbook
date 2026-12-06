const KEY = "rb-trip";

/** The trip chosen last, so the app reopens on it. */
export function readTripChoice(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function writeTripChoice(slug: string): void {
  try {
    localStorage.setItem(KEY, slug);
  } catch {
    // private mode: the choice lasts for this visit only
  }
}

/** The setup sheet lives at #setup, so the back button closes it. */
export const PICKER_HASH = "#setup";

/** Move to a hash and let listeners know at once. */
export function goTo(hash: string): void {
  window.location.hash = hash;
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export function openPicker(): void {
  window.location.hash = PICKER_HASH;
}
