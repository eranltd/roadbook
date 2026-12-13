import { useCallback, useEffect, useRef, useState } from "react";
import type { LatLng } from "../domain/types";

/**
 * Where the device is, from the browser's own geolocation (free, no service, no key). The position stays in
 * memory: it is never stored or sent anywhere. `position` is only ever a real fix; it is null while loading the
 * first time, and after a denial or a failure, so nothing downstream can show a distance that was not measured.
 */
export type UserLocation = {
  status: "loading" | "ready" | "denied" | "unavailable";
  position: LatLng | null;
  /** Ask again: a new fix, or the permission prompt again where the browser allows it. */
  refresh: () => void;
};

/** Entering the screen may reuse a fix up to a minute old; a tap on refresh or retry always asks for a fresh one. */
const options = (fresh: boolean): PositionOptions => ({
  enableHighAccuracy: false,
  timeout: 10_000,
  maximumAge: fresh ? 0 : 60_000,
});

type State = Pick<UserLocation, "status" | "position">;

const hasGeolocation = () => typeof navigator !== "undefined" && "geolocation" in navigator;

export function useUserLocation(): UserLocation {
  const [state, setState] = useState<State>(() => ({
    status: hasGeolocation() ? "loading" : "unavailable",
    position: null,
  }));
  // Counts asks; an answer to anything but the latest one (or after leaving the screen) is ignored.
  const asks = useRef(0);

  const locate = useCallback((fresh: boolean) => {
    const ticket = ++asks.current;
    if (!hasGeolocation()) return;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (ticket !== asks.current) return;
        const fix = { lat: coords.latitude, lng: coords.longitude };
        setState(
          Number.isFinite(fix.lat) && Number.isFinite(fix.lng)
            ? { status: "ready", position: fix }
            : { status: "unavailable", position: null },
        );
      },
      (error) => {
        if (ticket !== asks.current) return;
        setState({ status: error.code === error.PERMISSION_DENIED ? "denied" : "unavailable", position: null });
      },
      options(fresh),
    );
  }, []);

  useEffect(() => {
    locate(false);
    const counter = asks;
    return () => {
      counter.current++;
    };
  }, [locate]);

  // A refresh keeps the last real fix on screen until the new answer arrives.
  const refresh = useCallback(() => {
    setState((current) =>
      hasGeolocation() ? { status: "loading", position: current.position } : { status: "unavailable", position: null },
    );
    locate(true);
  }, [locate]);

  return { ...state, refresh };
}
