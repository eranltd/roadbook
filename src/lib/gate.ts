/**
 * A client-side lock for the deployed app. It keeps casual visitors out; it is not security: the app's code and the
 * hash ship to every browser, so anything that matters must never be in the bundle.
 */

export const UNLOCK_KEY = "rb-unlocked";

/** Lower-case hex SHA-1, or null where the browser has no Web Crypto (an insecure page). */
export async function sha1Hex(text: string): Promise<string | null> {
  if (!globalThis.crypto?.subtle) return null;
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** The device stays unlocked by remembering which hash it unlocked with, so changing the password locks it again. */
export function isUnlocked(gateHash: string): boolean {
  try {
    return localStorage.getItem(UNLOCK_KEY) === gateHash;
  } catch {
    return false; // storage blocked: ask each visit
  }
}

export function rememberUnlock(gateHash: string): void {
  try {
    localStorage.setItem(UNLOCK_KEY, gateHash);
  } catch {
    // storage blocked: unlocked for this visit only
  }
}

export type PasswordCheck = "ok" | "wrong" | "unavailable";

export async function checkPassword(input: string, gateHash: string): Promise<PasswordCheck> {
  const hash = await sha1Hex(input.trim());
  if (hash === null) return "unavailable";
  return hash === gateHash.toLowerCase() ? "ok" : "wrong";
}
