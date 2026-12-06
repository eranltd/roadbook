import data from "./frames.json";

/** The map frames drawn by `npm run maps`: the whole region and one per area. */
export type FrameId = keyof typeof data;

type Frame = { bbox: [west: number, south: number, east: number, north: number]; width: number };
const frames = data as Record<FrameId, Frame>;

export type LatLng = { lat: number; lng: number };

/**
 * The same equirectangular projection as scripts/maps/build-maps.mjs: longitude is shrunk by the cosine of
 * the frame's middle latitude, so the maps keep their shape and a pin lands on its real spot.
 */
function projector(id: FrameId) {
  const {
    bbox: [w, s, e, n],
    width,
  } = frames[id];
  const k = Math.cos((((s + n) / 2) * Math.PI) / 180);
  const scale = width / ((e - w) * k);
  const height = Math.round((n - s) * scale * 10) / 10;
  return { width, height, at: ({ lat, lng }: LatLng) => ({ x: (lng - w) * k * scale, y: (n - lat) * scale }) };
}

/** A frame's size in its own viewBox units. */
export function frameSize(id: FrameId): { width: number; height: number } {
  const { width, height } = projector(id);
  return { width, height };
}

/** A point in the frame's viewBox units. */
export function project(id: FrameId, point: LatLng): { x: number; y: number } {
  return projector(id).at(point);
}

/** A point as percentages of the frame, for absolutely placed pins. */
export function toPercent(id: FrameId, point: LatLng): { left: number; top: number } {
  const { width, height, at } = projector(id);
  const { x, y } = at(point);
  return { left: (x / width) * 100, top: (y / height) * 100 };
}

export function inFrame(id: FrameId, { lat, lng }: LatLng): boolean {
  const [w, s, e, n] = frames[id].bbox;
  return lng >= w && lng <= e && lat >= s && lat <= n;
}
