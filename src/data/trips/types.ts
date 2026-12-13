import type { FrameId, LatLng } from "../maps/project";
import type { Sight } from "../maps/places";
import type { Area } from "../research/stays";
import type { Trip } from "../../domain/types";

/**
 * One trip the app can open: the trip itself (days, bases, places) plus the route and stays tables and its
 * maps. Each trip has a slug, which leads the URL (#austria/route).
 */
export type TripEntry = {
  slug: string;
  /** The picker card's title and the header chip. */
  title: string;
  short: string;
  /** The base whose photo heads the picker card. */
  photoBaseId: string;
  trip: Trip;
  /** The route table, in order, each with its places to stay. */
  areas: Area[];
  /** The handwritten line above the route table. */
  startLine: string;
  map: {
    region: FrameId;
    /** Where the route begins when that is not a place to sleep: the airport the flight lands at. */
    start?: { name: string; at: LatLng; label: "east" | "west" | "below" };
    stops: { areaId: string; at: LatLng; label: "east" | "west" | "below" }[];
    areaFrame: Record<string, FrameId>;
    baseFrame: Record<string, FrameId>;
    sights: Partial<Record<FrameId, Sight[]>>;
  };
};
