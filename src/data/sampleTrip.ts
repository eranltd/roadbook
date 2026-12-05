/**
 * Sample trip only. Fictional, clearly marked. No real family, no private notes.
 * Live case: fly into Verona, Lake Garda (Riva), then the Dolomites, 14–28 Aug 2027,
 * two girls aged 5 and 2.
 */
export const SAMPLE_TRIP = {
  id: "dolomites-2027-sample",
  sample: true as const,
  title: "ורונה, גארדה, הדולומיטים",
  start: "2027-08-14",
  end: "2027-08-28",
  flyInto: "ורונה",
  bases: [
    { id: "verona", name: "ורונה", local: "Verona", role: "נחיתה" },
    { id: "riva", name: "ריווה דל גארדה", local: "Riva del Garda", role: "האגם" },
    { id: "dolomites", name: "הדולומיטים", local: "Val Gardena", role: "ההרים" },
  ],
  children: [
    { id: "age5", label: "בת 5", age: 5 },
    { id: "age2", label: "בת 2", age: 2 },
  ],
} as const;
