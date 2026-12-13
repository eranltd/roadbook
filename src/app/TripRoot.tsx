import { useEffect, useMemo, useReducer, useSyncExternalStore } from "react";
import { TRIPS, TRIP_SLUGS, findTrip } from "../data/trips";
import { personalize } from "../data/trips/personalize";
import { readStart, writeStart } from "../lib/tripStart";
import { App } from "./App";
import { readPrefs, writePrefs } from "./prefs";
import { setTripSlugs, slugOf } from "./routing";
import { SetupSheet } from "./SetupSheet";
import { TripProvider } from "./TripContext";
import { PICKER_HASH, goTo, writeTripChoice } from "./tripChoice";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const readHash = () => window.location.hash;

/**
 * Until the family saves their trip details, the setup page shows on every open. After that the trip comes
 * from the URL's slug or the saved choice, personalised with their children's ages; #setup reopens the sheet
 * over the app to edit. The trip on screen is the saved trip: opening another trip's link saves it as the
 * choice, so a slug-less link, a reload or the edit sheet never jumps back to the other trip.
 */
export function TripRoot() {
  const hash = useSyncExternalStore(subscribe, readHash);
  // Saving may leave the hash as it is (a shared link), so it re-renders on its own.
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const prefs = readPrefs(TRIP_SLUGS);
  setTripSlugs(TRIP_SLUGS, null);
  const fromUrl = slugOf(hash);
  const base = findTrip(fromUrl) ?? findTrip(prefs?.slug ?? null);
  setTripSlugs(TRIP_SLUGS, prefs && base ? base.slug : null);

  const prefsKey = JSON.stringify(prefs);
  // A link into the other trip makes it the saved one (only once the family has saved their details).
  const urlDiffers = Boolean(prefs && fromUrl && prefs.slug !== fromUrl);
  useEffect(() => {
    if (!urlDiffers || !prefs || !fromUrl) return;
    writePrefs({ ...prefs, slug: fromUrl });
    writeTripChoice(fromUrl);
    rerender();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlDiffers, fromUrl]);
  const entry = useMemo(() => {
    if (!base || !prefs) return undefined;
    const start = readStart(base.trip.id) ?? base.trip.start;
    return { ...base, trip: personalize(base.trip, prefs.childAges, start) };
    // prefsKey stands for prefs, which is re-read on every render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, prefsKey]);

  const party = useMemo(
    () => (prefs ? { adults: prefs.adults, childAges: prefs.childAges } : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [prefsKey],
  );

  const sheet = (onClose?: () => void) => (
    <SetupSheet
      trips={TRIPS}
      initial={prefs}
      suggested={fromUrl ?? base?.slug ?? null}
      onClose={onClose}
      onSave={(next, start) => {
        const chosen = findTrip(next.slug);
        if (!chosen) return;
        writePrefs(next);
        writeTripChoice(next.slug);
        writeStart(chosen.trip.id, start === chosen.trip.start ? null : start);
        rerender();
        // A shared link keeps its page; otherwise the trip opens on its route.
        goTo(fromUrl === next.slug && hash !== PICKER_HASH ? hash : `#${next.slug}/route`);
      }}
    />
  );

  if (!entry || !party) return sheet();
  return (
    <>
      <TripProvider key={`${entry.slug}:${prefsKey}`} entry={entry} party={party}>
        <App />
      </TripProvider>
      {hash === PICKER_HASH &&
        sheet(() => {
          if (window.history.length > 1) window.history.back();
          else goTo(`#${entry.slug}/route`);
        })}
    </>
  );
}
