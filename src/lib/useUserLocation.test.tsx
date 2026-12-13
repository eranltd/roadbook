import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useUserLocation } from "./useUserLocation";

type Success = (position: GeolocationPosition) => void;
type Failure = (error: GeolocationPositionError) => void;

/** A geolocation whose answers the test gives by hand. */
function fakeGeolocation() {
  const calls: { ok: Success; fail: Failure; options?: PositionOptions }[] = [];
  vi.stubGlobal("navigator", {
    geolocation: {
      getCurrentPosition: (ok: Success, fail: Failure, options?: PositionOptions) => calls.push({ ok, fail, options }),
    },
  });
  const fix = (lat: number, lng: number) =>
    ({ coords: { latitude: lat, longitude: lng } }) as unknown as GeolocationPosition;
  const error = (code: number) => ({ code, PERMISSION_DENIED: 1 }) as unknown as GeolocationPositionError;
  return { calls, fix, error };
}

afterEach(() => vi.unstubAllGlobals());

describe("useUserLocation", () => {
  it("asks once on entering, with calm options, and has no position while loading", () => {
    const geo = fakeGeolocation();
    const { result } = renderHook(() => useUserLocation());
    expect(geo.calls).toHaveLength(1);
    expect(geo.calls[0]?.options).toEqual({ enableHighAccuracy: false, timeout: 10_000, maximumAge: 60_000 });
    expect(result.current).toMatchObject({ status: "loading", position: null });
  });

  it("holds the real fix once granted", () => {
    const geo = fakeGeolocation();
    const { result } = renderHook(() => useUserLocation());
    act(() => geo.calls[0]?.ok(geo.fix(32.08, 34.78)));
    expect(result.current).toMatchObject({ status: "ready", position: { lat: 32.08, lng: 34.78 } });
  });

  it("reports a denial with no position, and asks again on retry", () => {
    const geo = fakeGeolocation();
    const { result } = renderHook(() => useUserLocation());
    act(() => geo.calls[0]?.fail(geo.error(1)));
    expect(result.current).toMatchObject({ status: "denied", position: null });

    act(() => result.current.refresh());
    expect(geo.calls[1]?.options).toMatchObject({ maximumAge: 0 }); // a retry never reuses an old fix
    expect(result.current.status).toBe("loading");
    expect(geo.calls).toHaveLength(2);
    act(() => geo.calls[1]?.ok(geo.fix(45, 10)));
    expect(result.current).toMatchObject({ status: "ready", position: { lat: 45, lng: 10 } });
  });

  it("treats a timeout or a missing fix as unavailable, never as a position", () => {
    const geo = fakeGeolocation();
    const { result } = renderHook(() => useUserLocation());
    act(() => geo.calls[0]?.fail(geo.error(3)));
    expect(result.current).toMatchObject({ status: "unavailable", position: null });

    act(() => result.current.refresh());
    act(() => geo.calls[1]?.ok(geo.fix(Number.NaN, 10)));
    expect(result.current).toMatchObject({ status: "unavailable", position: null });
  });

  it("is unavailable where the browser has no geolocation", () => {
    vi.stubGlobal("navigator", {});
    const { result } = renderHook(() => useUserLocation());
    expect(result.current).toMatchObject({ status: "unavailable", position: null });
  });

  it("keeps the last real fix while refreshing, drops it if the refresh fails, ignores stale answers", () => {
    const geo = fakeGeolocation();
    const { result } = renderHook(() => useUserLocation());
    act(() => geo.calls[0]?.ok(geo.fix(32, 34)));
    act(() => result.current.refresh());
    expect(result.current).toMatchObject({ status: "loading", position: { lat: 32, lng: 34 } });

    act(() => result.current.refresh()); // a second ask supersedes the first
    act(() => geo.calls[1]?.ok(geo.fix(1, 1))); // stale
    expect(result.current.status).toBe("loading");
    act(() => geo.calls[2]?.fail(geo.error(2)));
    expect(result.current).toMatchObject({ status: "unavailable", position: null });
  });

  it("ignores an answer that arrives after leaving the screen", () => {
    const geo = fakeGeolocation();
    const { unmount } = renderHook(() => useUserLocation());
    unmount();
    expect(() => act(() => geo.calls[0]?.ok(geo.fix(1, 1)))).not.toThrow();
  });
});
