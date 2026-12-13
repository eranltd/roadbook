import { AREA_FRAME, BASE_FRAME, ROUTE_START, ROUTE_STOPS, SIGHTS } from "../maps/places";
import { AREAS } from "../research/stays";
import { SAMPLE_TRIP } from "../sample/trip";
import type { TripEntry } from "./types";

export const DOLOMITES: TripEntry = {
  slug: "dolomites",
  title: "ורונה והדולומיטים",
  short: "ורונה",
  photoBaseId: "dolomites",
  trip: SAMPLE_TRIP,
  areas: AREAS,
  startLine: "מתחילים בוורונה",
  map: {
    region: "region",
    start: ROUTE_START,
    stops: ROUTE_STOPS,
    areaFrame: AREA_FRAME,
    baseFrame: BASE_FRAME,
    sights: SIGHTS,
  },
};
