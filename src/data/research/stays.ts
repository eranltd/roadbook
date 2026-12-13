/**
 * Where to sleep: the route split into areas, and real places to stay in each, for two adults and two girls aged
 * 2 and 5, 14–28 August 2027: Verona 1 night, Garda 2, then 11 nights in the Dolomites in two stays (a cabin for 8,
 * a hotel at Kronplatz for 3).
 *
 * These are real public places, researched from their own sites, Airbnb, Booking.com and trivago. Nothing here is
 * a booking. Every price names where it came from and the day it was read; a range read from a price trend for
 * another year is marked as an estimate. An amenity the source does not mention is "unlisted", never guessed.
 */

export type Amenity = "breakfast" | "kitchen" | "pool" | "parking" | "familyRoom";

/** yes: the source says so · paid: available at a charge · no: the source says it is not offered · unlisted. */
export type AmenityState = { state: "yes" | "paid" | "no" | "unlisted"; note?: string };

export type Currency = "USD" | "EUR";

/** US dollars for one unit of a source currency, from a named day's published rate. */
export type FxRate = {
  usdPerUnit: number;
  source: string;
  sourceUrl: string;
  /** ISO date the rate was published. */
  date: string;
};

/**
 * The ECB euro reference rate for 4 December 2026 (the latest working day as of 6 December:
 * ECB does not publish on weekends). 1 EUR = 1.0801 USD, from the official daily feed.
 */
export const EUR_USD: FxRate = {
  usdPerUnit: 1.0801,
  source: "European Central Bank euro foreign exchange reference rate",
  sourceUrl: "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml",
  date: "2026-12-04",
};

/** The figure as the source published it. `to` makes it a per-night range; `nights` is how many nights `amount` covers. */
export type QuotedPrice = {
  currency: Currency;
  amount: number;
  to?: number;
  nights: number;
};

type PriceBase = {
  /** One short line on what the number is: room, nights, what is in it. */
  basis: string;
  source: string;
  /** Unset when the source is a document rather than a page. */
  sourceUrl?: string;
  /** Other offers the same source gave for the same nights and currency, e.g. another board or room type. */
  alsoQuoted?: { label: string; amount: number }[];
  /** Something outside the quoted figure, e.g. a local tax the source says may be added. */
  extraNote?: string;
  /** ISO date the price was read. */
  checked: string;
  /** A trend or a range, not a quote for these dates and this family. */
  estimate: boolean;
};

export type PriceInfo =
  | (PriceBase & { original: QuotedPrice & { currency: "USD" } })
  | (PriceBase & { original: QuotedPrice & { currency: "EUR" }; rate: FxRate });

function isEuro(price: PriceInfo): price is PriceBase & { original: QuotedPrice & { currency: "EUR" }; rate: FxRate } {
  return price.original.currency === "EUR";
}

function toUsd(amount: number, price: PriceInfo): number {
  return isEuro(price) ? amount * price.rate.usdPerUnit : amount;
}

/** Per-night USD, rounded to the nearest dollar. A range keeps both ends. */
export function usdPerNight(price: PriceInfo): { from: number; to?: number } {
  const nights = price.original.nights;
  const from = Math.round(toUsd(price.original.amount, price) / nights);
  if (price.original.to === undefined) return { from };
  return { from, to: Math.round(toUsd(price.original.to, price) / nights) };
}

/** "$375" or "$177–$289", always USD, with a thousands separator. */
export function formatUsdPerNight(price: PriceInfo): string {
  const { from, to } = usdPerNight(price);
  const one = (n: number) => `$${n.toLocaleString("en-US")}`;
  return to === undefined ? one(from) : `${one(from)}–${one(to)}`;
}

export type StayOption = {
  id: string;
  name: string;
  kind: "hotel" | "house" | "resort";
  /** Town and street or neighbourhood. */
  location: string;
  /**
   * Where the pin goes. From OpenStreetMap (Nominatim, ODbL): the hotel itself where OSM has it.
   * `approximate` means only the village is known (holiday rentals hide their exact address until booking).
   * Unset when the research does not say where the place is: it gets no pin and no navigation.
   */
  coords?: { lat: number; lng: number; approximate?: true };
  /** The place's own site, when the source gave one. */
  url?: string;
  price: PriceInfo | null;
  /** Why there is no price, when there is none. */
  noPrice?: string;
  amenities: Record<Amenity, AmenityState>;
  /** Distance to the centre and to the main sights, short. */
  distance: string;
  kidFit: string;
  /** The one-line verdict. */
  tldr: string;
  /** Short "best for" label, e.g. "הכי משתלם". */
  bestFor: string;
  /** The one to choose in this area, if you choose nothing else. */
  pick?: boolean;
};

/** One stop of a longer leg that sleeps in more than one place: nights `fromNight` to `fromNight + nights - 1` of `total`. */
export type Leg = { name: string; total: number; fromNight: number };

export type Area = {
  id: string;
  name: string;
  nights: number;
  /** Set when this area is one of several stays within the same leg (the Dolomites: a cabin, then a hotel). */
  leg?: Leg;
  /** Something to know about the prices here, shown above the places. */
  note?: string;
  reason: string;
  stays: StayOption[];
};

/** Where the trip starts: the flight lands at Verona. */
export const START = "ורונה (שדה התעופה VRN)";

/** The party every sourced price above was read for: two adults and two children. */
export const PRICED_FOR = { adults: 2, children: 2 } as const;

const TRIVAGO_NOTE = "מגמת מחירים לאוגוסט 2026 בחיפוש ברירת מחדל, לא ל־2+2";

export const AREAS: Area[] = [
  {
    id: "verona",
    name: "ורונה",
    nights: 1,
    reason: "ערב הנחיתה: בלי עוד נסיעה עם ילדות עייפות.",
    stays: [
      {
        id: "giulietta-e-romeo",
        name: "Hotel Giulietta e Romeo",
        kind: "hotel",
        location: "ורונה, העיר העתיקה · Vicolo Tre Marchetti 3",
        coords: { lat: 45.4402218, lng: 10.994694 },
        url: "https://www.giuliettaeromeo.it/en",
        price: {
          original: { currency: "USD", amount: 312, to: 820, nights: 1 },
          basis: TRIVAGO_NOTE,
          source: "trivago",
          sourceUrl: "https://www.trivago.com.au/en-AU/oar/hotel-giulietta-e-romeo-verona?search=100-20160",
          checked: "2026-12-06",
          estimate: true,
        },
        amenities: {
          breakfast: { state: "unlisted" },
          kitchen: { state: "no", note: "חדר מלון" },
          pool: { state: "unlisted" },
          parking: { state: "yes", note: "חניון פרטי שמור" },
          familyRoom: { state: "yes", note: "16 מ״ר, זוגית ומיטת קומותיים" },
        },
        distance: "ארנה 30 שניות · בית ג׳ולייטה 4 דק׳ הליכה",
        kidFit: "חדר משפחה עם מיטת קומותיים; לול 10 אירו ללילה",
        tldr: "הכי קרוב לארנה, עם חניון. הכי פשוט ללילה אחד.",
        bestFor: "הכי פשוט",
        pick: true,
      },
      {
        id: "mastino",
        name: "Hotel Mastino",
        kind: "hotel",
        location: "ורונה, ליד פיאצה ברה · Corso Porta Nuova 16",
        coords: { lat: 45.4372194, lng: 10.9907925 },
        url: "https://hotelmastino.it/en/room/quadruple-room/",
        price: {
          original: { currency: "EUR", amount: 164, to: 268, nights: 1 },
          rate: EUR_USD,
          basis: TRIVAGO_NOTE,
          source: "trivago",
          sourceUrl: "https://www.trivago.ie/en-IE/oar/hotel-mastino-verona?search=100-20165",
          checked: "2026-12-06",
          estimate: true,
        },
        amenities: {
          breakfast: { state: "unlisted" },
          kitchen: { state: "no", note: "חדר מלון" },
          pool: { state: "unlisted" },
          parking: { state: "yes", note: "לפי בקשה" },
          familyRoom: { state: "yes", note: "חדר לארבעה: זוגית ושתי יחיד" },
        },
        distance: "ליד פיאצה ברה והארנה, בכביש נוח לרכב",
        kidFit: "ארבע מיטות אמיתיות, בלי מיטה מתקפלת",
        tldr: "הטווח הזול מהשלושה, וארבע מיטות נפרדות.",
        bestFor: "הכי משתלם",
      },
      {
        id: "europa-verona",
        name: "Hotel Europa",
        kind: "hotel",
        location: "ורונה, העיר העתיקה · Via Roma 8",
        coords: { lat: 45.4388598, lng: 10.9905771 },
        url: "https://www.veronahoteleuropa.com/en/rooms/index.html",
        price: {
          original: { currency: "EUR", amount: 151, to: 347, nights: 1 },
          rate: EUR_USD,
          basis: TRIVAGO_NOTE,
          source: "trivago",
          sourceUrl: "https://www.trivago.ie/en-IE/oar/hotel-europa-verona?search=100-20158",
          checked: "2026-12-06",
          estimate: true,
        },
        amenities: {
          breakfast: { state: "unlisted" },
          kitchen: { state: "no", note: "חדר מלון" },
          pool: { state: "unlisted" },
          parking: { state: "paid", note: "חניון מקורה צמוד, 27 אירו ליום" },
          familyRoom: { state: "yes", note: "שני חדרים מחוברים" },
        },
        distance: "200 מ׳ מהארנה",
        kidFit: "שני חדרים מחוברים: ההורים ערים כשהבנות ישנות",
        tldr: "שני חדרים בלילה אחד, וחניה צמודה.",
        bestFor: "הכי הרבה פרטיות",
      },
    ],
  },
  {
    id: "garda",
    name: "אגם גארדה (ריווה)",
    nights: 2,
    note: "המחירים כאן נבדקו ל־14–17.8.2027 (3 לילות). הלילות בטיול הם 15–17.8, אז כדאי לבדוק מחדש לתאריכים האלה.",
    reason: "טיילת שטוחה לעגלה, חופים וגנים. שני לילות בלבד, לפני ההרים.",
    stays: [
      {
        id: "hotel-sole-riva",
        name: "Hotel Sole Relax & Panorama",
        kind: "hotel",
        location: "ריווה דל גארדה, מרכז, על האגם",
        coords: { lat: 45.8844233, lng: 10.8399603 },
        url: "https://www.hotelsoleriva.it/en/",
        price: {
          original: { currency: "USD", amount: 375, nights: 1 },
          basis: "סוויטה לארבעה עם נוף לאגם, ארוחת בוקר, 14–17.8.2027, 2+2 (בנות 2 ו־5)",
          source: "מנוע ההזמנה של המלון",
          sourceUrl: "https://simplebooking.hotelsoleriva.it/ibe2/hotel/5520?lang=EN&cur=USD",
          checked: "2026-12-05",
          estimate: false,
        },
        amenities: {
          breakfast: { state: "yes" },
          kitchen: { state: "no", note: "חדר מלון" },
          pool: { state: "unlisted", note: "לא מפורסמת בריכה; ספא פרטי בתשלום" },
          parking: { state: "paid", note: "חניון 150 מ׳, 10 אירו ללילה בהזמנה ישירה" },
          familyRoom: { state: "yes", note: "סוויטה עם נוף לאגם, 30 מ״ר, עד 4" },
        },
        distance: "במרכז, מול הטיילת",
        kidFit: "ילדים עד גיל 5 בחינם (לפי המלון); לול 10 אירו ללילה",
        tldr: "על האגם, במרכז, והזול מהשלושה.",
        bestFor: "הבחירה",
        pick: true,
      },
      {
        id: "grand-hotel-riva",
        name: "Grand Hotel Riva",
        kind: "hotel",
        location: "ריווה דל גארדה, מרכז · Piazza Garibaldi 10",
        coords: { lat: 45.8852342, lng: 10.8424915 },
        url: "https://www.grandhotelriva.it/en/",
        price: {
          original: { currency: "EUR", amount: 1103, nights: 3 },
          rate: EUR_USD,
          basis: "ג׳וניור סוויטה 40 מ״ר, 1,103 אירו ל־3 לילות, 14–17.8.2027, 2+2",
          source: "מנוע ההזמנה של המלון",
          sourceUrl: "https://www.grandhotelriva.it/en/",
          checked: "2026-12-05",
          estimate: false,
        },
        amenities: {
          breakfast: { state: "yes" },
          kitchen: { state: "no", note: "חדר מלון" },
          pool: { state: "yes", note: "בריכת אינפיניטי על הגג" },
          parking: { state: "paid", note: "חניון 10 אירו ליום, כ־300 מ׳, בלי הזמנה מראש" },
          familyRoom: { state: "no", note: "חדר המשפחה ל־2+1; ל־4 רק ג׳וניור סוויטה" },
        },
        distance: "במרכז, ליד מבצר לה רוקה והאגם",
        kidFit: "כיסא אוכל ולול לפי בקשה",
        tldr: "בריכת גג מול האגם, אבל לארבעה יש רק סוויטה אחת.",
        bestFor: "בריכה",
      },
      {
        id: "du-lac-et-du-parc",
        name: "Du Lac et Du Parc Grand Resort",
        kind: "resort",
        location: "ריווה דל גארדה, על האגם, מזרחית למרכז",
        coords: { lat: 45.882238, lng: 10.8528287 },
        url: "https://dulacetduparc.com/en/resort-overview/",
        price: null,
        noPrice: "מנוע ההזמנה לא הציע חדר ל־2+2 ל־14–17.8.2027 (נבדק 5.12.2026). לשאול את המלון על קוטג׳.",
        amenities: {
          breakfast: { state: "unlisted" },
          kitchen: { state: "yes", note: "מטבחון בבונגלו ובקוטג׳" },
          pool: { state: "yes", note: "שתי בריכות חוץ, אחת לילדים, ובריכה מקורה" },
          parking: { state: "yes", note: "חינם, במקום" },
          familyRoom: { state: "yes", note: "קוטג׳ עם נוף לאגם, 48 מ״ר, עד 4" },
        },
        distance: "בפארק על האגם, מחוץ למרכז",
        kidFit: "מועדון ילדים 3–10, פינת תינוקות 0–3, בריכת ילדים",
        tldr: "הכי טוב לילדות, אם יש מקום. לשאול ישירות.",
        bestFor: "הכי טוב לילדות",
      },
    ],
  },
  {
    id: "dolomites",
    name: "הדולומיטים (בקתה)",
    nights: 8,
    leg: { name: "הדולומיטים", total: 11, fromNight: 1 },
    reason: "קריר באוגוסט, כרי דשא ורכבלים. שמונה לילות בבקתה, 17–25.8, בלי לארוז כל יומיים.",
    stays: [
      {
        id: "transmontana",
        name: "Transmontana",
        kind: "house",
        location: "פיה אלו שילאר (Völs am Schlern), ליד קסטלרוטו",
        coords: { lat: 46.5177697, lng: 11.5027759, approximate: true },
        url: "https://www.airbnb.com/rooms/678174060256755574",
        price: {
          original: { currency: "USD", amount: 4847, nights: 8 },
          basis: "בית שלם, $4,847 ל־8 לילות כולל עמלות, 17–25.8.2027, 2+2",
          source: "Airbnb",
          sourceUrl: "https://www.airbnb.com/rooms/678174060256755574",
          checked: "2026-12-05",
          estimate: false,
        },
        amenities: {
          breakfast: { state: "no", note: "בית בשירות עצמי" },
          kitchen: { state: "unlisted" },
          pool: { state: "unlisted" },
          parking: { state: "yes", note: "שני מקומות במוסך" },
          familyRoom: { state: "yes", note: "3 חדרי שינה, 2.5 חדרי רחצה" },
        },
        distance: "אלפה די סיוזי 21 דק׳ · סצ׳דה 32 דק׳ נסיעה · אגם פיה 15 דק׳ הליכה",
        kidFit: "גינה ומדורה; סאונה פרטית ואח למבוגרים. 4.9 מתוך 39 ביקורות",
        tldr: "הכי ״בקתה״: בית שלם עם סאונה ואח. הכי יקר מהבתים.",
        bestFor: "הבחירה",
        pick: true,
      },
      {
        id: "house-fleures",
        name: "House Flëures",
        kind: "house",
        location: "סלבה, ואל גארדנה",
        coords: { lat: 46.5551877, lng: 11.7600992, approximate: true },
        url: "https://www.airbnb.com/rooms/20445096",
        price: {
          original: { currency: "USD", amount: 2772, nights: 8 },
          basis: "בית שלם, $2,772 ל־8 לילות, 17–25.8.2027, 2+2",
          source: "Airbnb",
          sourceUrl: "https://www.airbnb.com/rooms/20445096",
          checked: "2026-12-05",
          estimate: false,
        },
        amenities: {
          breakfast: { state: "no", note: "בית בשירות עצמי" },
          kitchen: { state: "yes", note: "מטבח מלא עם מדיח" },
          pool: { state: "unlisted" },
          parking: { state: "unlisted" },
          familyRoom: { state: "yes", note: "3 חדרי שינה, 2 חדרי רחצה" },
        },
        distance: "הליכה למרכז סלבה · סצ׳דה 16 דק׳ · מעבר סלה 20 דק׳ נסיעה",
        kidFit: "מרפסת עם נוף; הכי קרוב לרכבלים. 4.85 מתוך 75 ביקורות",
        tldr: "הזול והקרוב לרכבלים. הבית לא ענק.",
        bestFor: "הכי משתלם",
      },
      {
        id: "challet-os",
        name: "Challet OS",
        kind: "house",
        location: "סן קסיאנו, אלטה באדיה",
        coords: { lat: 46.5711429, lng: 11.9320941, approximate: true },
        url: "https://www.booking.com/hotel/it/camera-a-san-cassiano-san-cassiano3.html",
        price: {
          original: { currency: "USD", amount: 2899, nights: 8 },
          basis: "בית 158 מ״ר, $2,899 ל־8 לילות, ילדים בחינם, 17–25.8.2027",
          source: "Booking.com",
          sourceUrl: "https://www.booking.com/hotel/it/camera-a-san-cassiano-san-cassiano3.html",
          checked: "2026-12-05",
          estimate: false,
        },
        amenities: {
          breakfast: { state: "unlisted" },
          kitchen: { state: "unlisted" },
          pool: { state: "yes", note: "בריכה פרטית מקורה ומחוממת" },
          parking: { state: "unlisted" },
          familyRoom: { state: "yes", note: "4 חדרי שינה, 3 חדרי רחצה" },
        },
        distance: "מעבר סלה 41 דק׳ · סצ׳דה 59 דק׳ · אלפה די סיוזי 69 דק׳ נסיעה",
        kidFit: "חדר משחקים, לול בחינם. רק 3 ביקורות",
        tldr: "הכי הרבה מקום ובריכה פרטית. רחוק, ומעט ביקורות: לבקש תמונות.",
        bestFor: "הכי מרווח",
      },
    ],
  },
  {
    id: "kronplatz",
    name: "קרונפלץ (מלון)",
    nights: 3,
    leg: { name: "הדולומיטים", total: 11, fromNight: 9 },
    note: "המחירים כאן הם הסכום ל־3 הלילות, 25–28.8.2027, ל־2+2. ייתכן מס מקומי נוסף, כ־€21 לכל השהייה.",
    reason: "שלושת הלילות האחרונים: מלון עם ארוחות, אחרי שמונה לילות בבקתה.",
    stays: [
      {
        id: "falkensteiner-kronplatz",
        name: "Falkensteiner Hotel Kronplatz",
        kind: "hotel",
        location: "ריישאך (Reischach), ברוניקו · Seilbahnstrasse 1c",
        // OpenStreetMap (Nominatim): the hotel's own building.
        coords: { lat: 46.7744573, lng: 11.9425947 },
        url: "https://www.falkensteiner.com/en/hotel-kronplatz",
        price: {
          original: { currency: "EUR", amount: 2400, nights: 3 },
          rate: EUR_USD,
          basis: "סוויטה עם מרפסת ונוף להרים, €2,400 ל־3 לילות עם ארוחת בוקר, 25–28.8.2027, 2+2",
          source: "מחקר טיול הדולומיטים",
          alsoQuoted: [{ label: "אותה סוויטה עם חצי פנסיון (ארוחת בוקר וערב)", amount: 2643 }],
          extraNote: "ייתכן מס מקומי נוסף, כ־€21 לכל השהייה",
          checked: "2026-12-13",
          estimate: false,
        },
        amenities: {
          breakfast: { state: "yes", note: "כלולה ב־€2,400. חצי פנסיון (בוקר וערב) ב־€2,643" },
          kitchen: { state: "unlisted" },
          pool: { state: "unlisted" },
          parking: { state: "unlisted" },
          familyRoom: { state: "yes", note: "סוויטה עם מרפסת ונוף להרים, ל־2+2 לפי המחקר" },
        },
        distance: "מרחקים לאתרים לא נבדקו עדיין",
        kidFit: "לא נבדק עדיין",
        tldr: "המלון שנבחר ל־25–28.8: אותה סוויטה עם מרפסת ונוף להרים, בשתי אפשרויות ארוחות.",
        bestFor: "הבחירה",
        pick: true,
      },
      {
        id: "hotel-huber",
        name: "Hotel Huber",
        kind: "hotel",
        location: "המיקום לא צוין במחקר",
        price: {
          original: { currency: "EUR", amount: 2802, nights: 3 },
          rate: EUR_USD,
          basis: "חדר עם מרפסת ושלוש ארוחות ביום, €2,802 ל־3 לילות, 25–28.8.2027, 2+2. נוף הרים לא צוין לחדר הזה",
          source: "מחקר טיול הדולומיטים",
          alsoQuoted: [{ label: "סוויטה עם נוף להרים", amount: 3870 }],
          extraNote: "ייתכן מס מקומי נוסף, כ־€21 לכל השהייה",
          checked: "2026-12-13",
          estimate: false,
        },
        amenities: {
          breakfast: { state: "yes", note: "שלוש ארוחות ביום כלולות" },
          kitchen: { state: "unlisted" },
          pool: { state: "unlisted" },
          parking: { state: "unlisted" },
          familyRoom: { state: "unlisted" },
        },
        distance: "לא נבדק: המחקר לא מציין איפה המלון",
        kidFit: "לא נבדק עדיין",
        tldr: "אפשרות נוספת, לא הבחירה: €2,802 עם שלוש ארוחות בחדר בלי נוף הרים, או €3,870 לסוויטה עם נוף.",
        bestFor: "שלוש ארוחות ביום",
      },
    ],
  },
];
