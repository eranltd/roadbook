import { useSyncExternalStore } from "react";

const standalone = () => window.matchMedia("(display-mode: standalone)");

function subscribe(onChange: () => void): () => void {
  const media = standalone();
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const readInstalled = () => standalone().matches || navigator.standalone === true;

/** True when the app runs from the home screen rather than in a browser tab. */
export function useInstalled(): boolean {
  return useSyncExternalStore(subscribe, readInstalled);
}
