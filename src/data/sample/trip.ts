import type { Trip } from "../../domain/types";
import { SAMPLE_DAYS } from "./days";
import { SAMPLE_PLACES } from "./places";

/**
 * Sample trip, fictional and labeled as such wherever it shows: fly into Verona,
 * Lake Garda (Riva), then the Dolomites (a cabin, then a hotel at Kronplatz), August 2027, two girls aged 5 and 2.
 */
export const SAMPLE_TRIP = {
  id: "dolomites-2027-sample",
  sample: {
    note: "טיול לדוגמה בלבד: משפחה עם שתי בנות, בנות 5 ו־2, טסים לוורונה וממשיכים לאגם גארדה ואז לדולומיטים, בבקתה ואחר כך במלון בקרונפלץ. אין כאן פרטים של משפחה אמיתית, והבינה לא המציאה את המקומות.",
  },
  title: "ורונה, גארדה, הדולומיטים",
  country: "IT",
  start: "2027-08-14",
  bases: [
    {
      id: "verona",
      name: "ורונה",
      local: "Verona",
      shortLabel: "ורונה",
      role: "נחיתה",
      location: { lat: 45.4384, lng: 10.9916 },
    },
    {
      id: "riva",
      name: "ריווה דל גארדה",
      local: "Riva del Garda",
      shortLabel: "ריווה",
      role: "האגם",
      location: { lat: 45.8852, lng: 10.8412 },
    },
    {
      id: "dolomites",
      name: "הדולומיטים",
      local: "Val Gardena",
      shortLabel: "הרים",
      role: "ההרים",
      location: { lat: 46.576, lng: 11.672 },
    },
    {
      id: "kronplatz",
      name: "קרונפלץ",
      local: "Kronplatz",
      shortLabel: "קרונפלץ",
      role: "המלון האחרון",
      location: { lat: 46.7745, lng: 11.9426 },
    },
  ],
  children: [
    { id: "older", gender: "girl", birthDate: "2022-03-10" },
    { id: "younger", gender: "girl", birthDate: "2025-01-20" },
  ],
  days: SAMPLE_DAYS,
  places: SAMPLE_PLACES,
} satisfies Trip;
