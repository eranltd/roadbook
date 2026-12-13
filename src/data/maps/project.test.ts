import { describe, expect, it } from "vitest";
import { TRIPS } from "../trips";
import frames from "./frames.json";
import { frameSize, inFrame, toPercent } from "./project";
import { spread } from "./spread";

describe("map projection", () => {
  it("puts the frame corners at the corners", () => {
    const [w, s, e, n] = frames.garda.bbox as [number, number, number, number];
    expect(toPercent("garda", { lat: n, lng: w })).toEqual({ left: 0, top: 0 });
    const corner = toPercent("garda", { lat: s, lng: e });
    expect(corner.left).toBeCloseTo(100, 5);
    expect(corner.top).toBeCloseTo(100, 0);
  });

  it("keeps the frame's real shape", () => {
    const { width, height } = frameSize("verona");
    expect(width).toBe(400);
    expect(height).toBeGreaterThan(250);
    expect(height).toBeLessThan(400);
  });

  it("has every place to stay, landmark and route stop inside its map, in every trip", () => {
    for (const { slug, areas, map } of TRIPS) {
      if (map.start) expect(inFrame(map.region, map.start.at), `${slug} start`).toBe(true);
      for (const stop of map.stops) expect(inFrame(map.region, stop.at), `${slug} ${stop.areaId}`).toBe(true);
      for (const area of areas) {
        const frame = map.areaFrame[area.id];
        expect(frame, `${slug} ${area.id}`).toBeDefined();
        if (!frame) continue;
        for (const stay of area.stays) if (stay.coords) expect(inFrame(frame, stay.coords), stay.id).toBe(true);
        for (const sight of map.sights[frame] ?? []) expect(inFrame(frame, sight.at), sight.id).toBe(true);
      }
    }
  });
});

describe("spread", () => {
  it("pushes close pins at least the gap apart and leaves far ones alone", () => {
    const [a, b, c] = spread(
      [
        { x: 100, y: 100 },
        { x: 104, y: 100 },
        { x: 300, y: 300 },
      ],
      30,
    );
    expect(Math.hypot((b?.x ?? 0) - (a?.x ?? 0), (b?.y ?? 0) - (a?.y ?? 0))).toBeGreaterThanOrEqual(29.9);
    expect(c).toEqual({ x: 300, y: 300 });
  });
});
