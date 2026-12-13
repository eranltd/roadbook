import type { Area, StayOption } from "../research/stays";
import { SAMPLE_TRIP } from "../sample/trip";
import type { Trip } from "../../domain/types";
import { AUSTRIA_DAYS, AUSTRIA_PLACES } from "./austria-data";
import type { TripEntry } from "./types";

const UNLISTED = { state: "unlisted" } as const;
const osm = (lat: number, lng: number) => `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;

/** Where the trip slept, as the sheet names it. Prices paid and booking details are not published. */
function stay(
  fields: Pick<StayOption, "id" | "name" | "kind" | "location" | "amenities" | "tldr"> & {
    coords: NonNullable<StayOption["coords"]>;
  },
): StayOption {
  return {
    ...fields,
    url: osm(fields.coords.lat, fields.coords.lng),
    price: null,
    noPrice: "המחיר ששולם לא מתפרסם כאן",
    distance: "לא צוין",
    kidFit: "לא צוין",
    bestFor: "הלינה בטיול",
    pick: true,
  };
}

const AREAS: Area[] = [
  {
    id: "balaton",
    name: "אגם בלטון",
    nights: 2,
    reason: "שני הלילות הראשונים: ריזורט הכל כלול ליד האגם, בלי לנהוג ביום הנחיתה.",
    stays: [
      stay({
        id: "movenpick-balaland",
        name: "Mövenpick Balaland",
        kind: "resort",
        location: "Szántód, אגם בלטון",
        coords: { lat: 46.87887, lng: 17.90528 },
        amenities: {
          breakfast: { state: "yes", note: "הכל כלול" },
          kitchen: UNLISTED,
          pool: { state: "yes" },
          parking: UNLISTED,
          familyRoom: UNLISTED,
        },
        tldr: "ריזורט הכל כלול עם בריכות, ליד האגם.",
      }),
    ],
  },
  {
    id: "salzkammergut",
    name: "זלצקמרגוט (אוברטראון)",
    nights: 7,
    reason: "בסיס אחד ליד אגם הלשטט; הלשטט, גוסאוזה ודכשטיין קרובים, השאר עד כשעתיים נסיעה.",
    stays: [
      stay({
        id: "dormio-obertraun",
        name: "Dormio Resort Obertraun",
        kind: "resort",
        location: "Obertraun, אגם הלשטט",
        coords: { lat: 47.55803, lng: 13.68084 },
        amenities: {
          breakfast: { state: "no" },
          kitchen: { state: "yes", note: "דירת נופש, מבשלים לבד" },
          pool: { state: "yes" },
          parking: UNLISTED,
          familyRoom: UNLISTED,
        },
        tldr: "דירות נופש בריזורט עם בריכה ומיני־מרקט; מבשלים לבד.",
      }),
    ],
  },
  {
    id: "budapest",
    name: "בודפשט",
    nights: 2,
    reason: "שני לילות בעיר לפני הטיסה הביתה.",
    stays: [
      stay({
        id: "stories-boutique",
        name: "Stories Boutique Hotel",
        kind: "hotel",
        location: "Budapest",
        coords: { lat: 47.4979, lng: 19.0402, approximate: true },
        amenities: { breakfast: UNLISTED, kitchen: UNLISTED, pool: UNLISTED, parking: UNLISTED, familyRoom: UNLISTED },
        tldr: "מלון בוטיק בעיר.",
      }),
    ],
  },
];

const TRIP: Trip = {
  id: "austria-2026",
  title: "אוסטריה והונגריה",
  country: "AT-HU",
  start: "2026-08-14",
  bases: [
    {
      id: "balaton",
      name: "אגם בלטון",
      local: "Balaton · Szántód",
      shortLabel: "בלטון",
      role: "ימים ראשונים: ריזורט ואגם",
      location: { lat: 46.87887, lng: 17.90528 },
    },
    {
      id: "salzkammergut",
      name: "זלצקמרגוט",
      local: "Salzkammergut · Obertraun",
      shortLabel: "זלצקמרגוט",
      role: "שבוע בהרים ובאגמים",
      location: { lat: 47.55803, lng: 13.68084 },
    },
    {
      id: "budapest",
      name: "בודפשט",
      local: "Budapest",
      shortLabel: "בודפשט",
      role: "העיר לפני הטיסה",
      location: { lat: 47.4979, lng: 19.0402 },
    },
  ],
  // The same two girls as the other trip, by age only.
  children: SAMPLE_TRIP.children,
  days: AUSTRIA_DAYS,
  places: AUSTRIA_PLACES,
};

export const AUSTRIA: TripEntry = {
  slug: "austria",
  title: "אוסטריה",
  short: "אוסטריה",
  photoBaseId: "salzkammergut",
  trip: TRIP,
  areas: AREAS,
  startLine: "מתחילים בבלטון",
  map: {
    region: "austria",
    stops: [
      { areaId: "balaton", at: { lat: 46.87887, lng: 17.90528 }, label: "below" },
      { areaId: "salzkammergut", at: { lat: 47.55803, lng: 13.68084 }, label: "below" },
      { areaId: "budapest", at: { lat: 47.4979, lng: 19.0402 }, label: "west" },
    ],
    areaFrame: { balaton: "balaton", salzkammergut: "salzkammergut", budapest: "budapest" },
    baseFrame: { balaton: "balaton", salzkammergut: "salzkammergut", budapest: "budapest" },
    sights: {
      salzkammergut: [
        { id: "hallstatt", name: "הלשטט", at: { lat: 47.5622, lng: 13.6493 } },
        { id: "krippenstein", name: "רכבל קריפנשטיין", at: { lat: 47.5305, lng: 13.6953 } },
        { id: "grundlsee", name: "גרונדלזה", at: { lat: 47.6271, lng: 13.8378 } },
      ],
      budapest: [
        { id: "parliament", name: "הפרלמנט", at: { lat: 47.5071, lng: 19.0456 } },
        { id: "castle", name: "גבעת הטירה", at: { lat: 47.4962, lng: 19.0396 } },
      ],
      balaton: [{ id: "siofok", name: "סיופוק", at: { lat: 46.9072, lng: 18.0544 } }],
    },
  },
};
