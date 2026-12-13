import type { FrameId, LatLng } from "./project";

/** Which map frame an area or a base belongs to. */
export const AREA_FRAME: Record<string, FrameId> = {
  garda: "garda",
  dolomites: "dolomites",
  kronplatz: "kronplatz",
};
export const BASE_FRAME: Record<string, FrameId> = {
  verona: "verona",
  riva: "garda",
  dolomites: "dolomites",
  kronplatz: "kronplatz",
};

export type Sight = { id: string; name: string; at: LatLng };

/** Two or three landmarks per area, so the stays map reads at a glance. Coordinates from OpenStreetMap. */
export const SIGHTS: Partial<Record<FrameId, Sight[]>> = {
  verona: [
    { id: "arena", name: "הארנה", at: { lat: 45.4391, lng: 10.9945 } },
    { id: "castelvecchio", name: "קסטלווקיו", at: { lat: 45.4404, lng: 10.9878 } },
    { id: "giusti", name: "גן ג'וסטי", at: { lat: 45.4455, lng: 11.0012 } },
  ],
  garda: [
    { id: "brione", name: "מונטה בריונה", at: { lat: 45.8866, lng: 10.8658 } },
    { id: "varone", name: "מפל ורונה", at: { lat: 45.9072, lng: 10.8355 } },
    { id: "arco", name: "ארקו", at: { lat: 45.9185, lng: 10.889 } },
  ],
  dolomites: [
    { id: "ortisei", name: "אורטייזי", at: { lat: 46.5762, lng: 11.6718 } },
    { id: "seceda", name: "סצ'דה", at: { lat: 46.6006, lng: 11.7258 } },
    { id: "compatsch", name: "אלפה די סיוזי", at: { lat: 46.5456, lng: 11.621 } },
  ],
  kronplatz: [
    { id: "bruneck", name: "ברוניקו", at: { lat: 46.7963, lng: 11.9355 } },
    { id: "reischach", name: "ריישאך", at: { lat: 46.7767, lng: 11.9503 } },
    { id: "kronplatz-peak", name: "הר קרונפלץ", at: { lat: 46.7388, lng: 11.9583 } },
  ],
};

/** Where the flight lands: the route begins here, but nobody sleeps here. */
export const ROUTE_START: { name: string; at: LatLng; label: "east" | "west" | "below" } = {
  name: "ורונה",
  at: { lat: 45.4384, lng: 10.9916 },
  label: "east",
};

/** The drawn route: where each leg sleeps, in order. */
export const ROUTE_STOPS: { areaId: string; at: LatLng; label: "east" | "west" | "below" }[] = [
  { areaId: "garda", at: { lat: 45.8852, lng: 10.8412 }, label: "east" },
  { areaId: "dolomites", at: { lat: 46.576, lng: 11.672 }, label: "west" },
  { areaId: "kronplatz", at: { lat: 46.7745, lng: 11.9426 }, label: "west" },
];
