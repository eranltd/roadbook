import type { AreaId } from "../lib/nav";

/** green fits, yellow needs a note, red does not fit this child. */
export type FitLevel = "green" | "yellow" | "red";

export type PlaceSource =
  | { kind: "family"; name: string; quote: string }
  | { kind: "lookup"; name: string; note: string }
  | { kind: "unverified"; note: string };

export type PlaceFilters = {
  stroller: boolean;
  playground: boolean;
  toilets: boolean;
  changingTable: boolean;
  parking: boolean;
  food: boolean;
  indoor: boolean;
  outdoor: boolean;
  saturday: boolean;
  sunday: boolean;
};

export type Place = {
  id: string;
  areaId: AreaId;
  name: string;
  local: string;
  lat: number;
  lng: number;
  minAge: number;
  stroller: "yes" | "partial" | "no";
  nap: string;
  fit: Record<string, { level: FitLevel; note: string }>;
  sources: PlaceSource[];
  filters: PlaceFilters;
};

const bothOpen = { saturday: true, sunday: true };
const shopsClosedSunday = { saturday: true, sunday: false };

/** Fictional families. The quotes are sample text, not anyone's real notes. */
export const PLACES: Place[] = [
  {
    id: "piazza-bra",
    areaId: "verona",
    name: "פיאצה ברה",
    local: "Piazza Bra",
    lat: 45.4386,
    lng: 10.992,
    minAge: 0,
    stroller: "yes",
    nap: "ספסלים בצל. לא חדר שקט.",
    fit: {
      age5: { level: "green", note: "רחבה פתוחה, אפשר לרוץ בלי להיכנס לזירה." },
      age2: { level: "green", note: "עגלה לכל האורך." },
    },
    sources: [
      { kind: "family", name: "משפחת כהן", quote: "סיבוב ערב עם העגלה, בלי כרטיס לזירה." },
      { kind: "family", name: "משפחת לוי", quote: "המקום היחיד ביום הנחיתה שלא התחרטנו עליו." },
    ],
    filters: { stroller: true, playground: false, toilets: true, changingTable: false, parking: false, food: true, indoor: false, outdoor: true, ...bothOpen },
  },
  {
    id: "castelvecchio",
    areaId: "verona",
    name: "חצר קסטלווקיו",
    local: "Castelvecchio",
    lat: 45.4404,
    lng: 10.9878,
    minAge: 0,
    stroller: "yes",
    nap: "חצר מוצלת. חוזרים למלון לשינה אמיתית.",
    fit: {
      age5: { level: "green", note: "מקום לרוץ בלי כביש." },
      age2: { level: "green", note: "החצר שטוחה. לא עולים על החומות." },
    },
    sources: [{ kind: "family", name: "משפחת כהן", quote: "חצי שעה הספיקה. לא נכנסנו למוזיאון." }],
    filters: { stroller: true, playground: false, toilets: true, changingTable: true, parking: false, food: false, indoor: false, outdoor: true, ...bothOpen },
  },
  {
    id: "verona-museum",
    areaId: "verona",
    name: "המוזיאון להיסטוריה של הטבע",
    local: "Museo di Storia Naturale",
    lat: 45.4432,
    lng: 10.9964,
    minAge: 2,
    stroller: "partial",
    nap: "שקט יחסית. בת 2 מתעייפת אחרי אולם אחד.",
    fit: {
      age5: { level: "green", note: "דינוזאורים. שעה, לא יותר." },
      age2: { level: "yellow", note: "אפשר בעגלה, אבל חשוך וצפוף." },
    },
    sources: [
      { kind: "family", name: "משפחת לוי", quote: "יום גשם. יצאנו כשבת 2 ביקשה ידיים." },
      { kind: "lookup", name: "אתר המוזיאון", note: "פתוח גם ביום ראשון בעונה. לא אומת מול הלוח של 2027." },
    ],
    filters: { stroller: true, playground: false, toilets: true, changingTable: true, parking: false, food: false, indoor: true, outdoor: false, ...bothOpen },
  },
  {
    id: "adige",
    areaId: "verona",
    name: "גדת האדיג'ה",
    local: "Adige",
    lat: 45.4362,
    lng: 10.989,
    minAge: 0,
    stroller: "yes",
    nap: "אין צל רצוף. לא מקום שינה.",
    fit: {
      age5: { level: "green", note: "הליכה קצרה לאורך המים." },
      age2: { level: "green", note: "טיילת רחבה." },
    },
    sources: [{ kind: "unverified", note: "מופיע במפות כטיילת. אף משפחה בדוגמה לא כתבה עליו." }],
    filters: { stroller: true, playground: true, toilets: false, changingTable: false, parking: false, food: false, indoor: false, outdoor: true, ...bothOpen },
  },
  {
    id: "giusti",
    areaId: "verona",
    name: "גן ג'וסטי",
    local: "Giardino Giusti",
    lat: 45.4455,
    lng: 11.0012,
    minAge: 5,
    stroller: "no",
    nap: "מדרגות וצל. לא עם עגלה, ולא לשנת צהריים.",
    fit: {
      age5: { level: "yellow", note: "יפה, אבל העלייה לתצפית לא לילדים עייפים." },
      age2: { level: "red", note: "מדרגות. אין מסלול עגלה." },
    },
    sources: [{ kind: "lookup", name: "מדריך העיר", note: "גן מדורג. לא המלצה של משפחה." }],
    filters: { stroller: false, playground: false, toilets: true, changingTable: false, parking: false, food: false, indoor: false, outdoor: true, ...shopsClosedSunday },
  },
  {
    id: "lungolago",
    areaId: "riva",
    name: "טיילת ריווה",
    local: "Lungolago",
    lat: 45.8858,
    lng: 10.8418,
    minAge: 0,
    stroller: "yes",
    nap: "דשא בקצה השקט. אפשר לפרוש שמיכה.",
    fit: {
      age5: { level: "green", note: "מגרש קטן על הדרך." },
      age2: { level: "green", note: "שטוח לכל האורך." },
    },
    sources: [
      { kind: "family", name: "משפחת כהן", quote: "כל בוקר שהתחיל כאן היה בוקר טוב." },
      { kind: "family", name: "משפחת לוי", quote: "המגרש בקצה, ואז חזרה לפני החום." },
    ],
    filters: { stroller: true, playground: true, toilets: true, changingTable: true, parking: true, food: true, indoor: false, outdoor: true, ...bothOpen },
  },
  {
    id: "arco-park",
    areaId: "riva",
    name: "הפארק בארקו",
    local: "Parco Arciducale",
    lat: 45.9185,
    lng: 10.889,
    minAge: 0,
    stroller: "yes",
    nap: "צל מתחת לעצים. חוזרים לריווה לשינה במיטה.",
    fit: {
      age5: { level: "green", note: "מדשאה בלי כביש." },
      age2: { level: "green", note: "עגלה על השבילים הרחבים." },
    },
    sources: [{ kind: "family", name: "משפחת כהן", quote: "רבע שעה נסיעה. שווה רק אם חוזרים לשנת הצהריים." }],
    filters: { stroller: true, playground: true, toilets: true, changingTable: false, parking: true, food: false, indoor: false, outdoor: true, ...bothOpen },
  },
  {
    id: "mag",
    areaId: "riva",
    name: "מוזיאון MAG",
    local: "MAG",
    lat: 45.8846,
    lng: 10.8426,
    minAge: 2,
    stroller: "yes",
    nap: "מקורה וקריר. בת 2 מחזיקה חצי שעה.",
    fit: {
      age5: { level: "green", note: "יום גשם אמיתי." },
      age2: { level: "yellow", note: "עגלה נכנסת, התוכן פחות בשבילה." },
    },
    sources: [{ kind: "family", name: "משפחת לוי", quote: "הגשם שלנו נגמר שם, לא בטיילת." }],
    filters: { stroller: true, playground: false, toilets: true, changingTable: true, parking: false, food: false, indoor: true, outdoor: false, ...shopsClosedSunday },
  },
  {
    id: "varone",
    areaId: "riva",
    name: "מפל ורונה",
    local: "Cascata del Varone",
    lat: 45.9072,
    lng: 10.8355,
    minAge: 4,
    stroller: "no",
    nap: "לח ורועש. לא ישנים שם.",
    fit: {
      age5: { level: "green", note: "קצר ומרשים, אם היא ערנית." },
      age2: { level: "red", note: "מדרגות רטובות. אין עגלה." },
    },
    sources: [{ kind: "lookup", name: "אתר המפל", note: "הגלריה התחתונה במדרגות. לא המלצת משפחה." }],
    filters: { stroller: false, playground: false, toilets: true, changingTable: false, parking: true, food: false, indoor: true, outdoor: true, ...bothOpen },
  },
  {
    id: "ortisei",
    areaId: "dolomites",
    name: "הכפר והגן באורטייזי",
    local: "Ortisei",
    lat: 46.5762,
    lng: 11.6718,
    minAge: 0,
    stroller: "yes",
    nap: "חוזרים למלון. הגן לא מחליף מיטה.",
    fit: {
      age5: { level: "green", note: "גן במרכז, בלי נסיעה." },
      age2: { level: "green", note: "רחובות שטוחים." },
    },
    sources: [
      { kind: "family", name: "משפחת כהן", quote: "יום ראשון בכפר, בלי רכבל, היה בדיוק נכון." },
      { kind: "family", name: "משפחת לוי", quote: "הגן במרכז. החנויות היו סגורות ולא היה אכפת." },
    ],
    filters: { stroller: true, playground: true, toilets: true, changingTable: true, parking: true, food: true, indoor: false, outdoor: true, ...bothOpen },
  },
  {
    id: "gherdeina",
    areaId: "dolomites",
    name: "מוזיאון גרדנה",
    local: "Museum Gherdëina",
    lat: 46.5768,
    lng: 11.6734,
    minAge: 3,
    stroller: "partial",
    nap: "שקט. קצר. מתאים לחלון שבין ארוחה לשינה.",
    fit: {
      age5: { level: "green", note: "עץ ופסלים, שעה." },
      age2: { level: "yellow", note: "אפשר להיכנס, אין שם הרבה בשבילה." },
    },
    sources: [{ kind: "family", name: "משפחת לוי", quote: "יום הגשם בהרים. יצאנו לפני שהיא ביקשה לצאת." }],
    filters: { stroller: true, playground: false, toilets: true, changingTable: false, parking: false, food: false, indoor: true, outdoor: false, ...shopsClosedSunday },
  },
  {
    id: "compatsch",
    areaId: "dolomites",
    name: "המדשאות בקומפאטש",
    local: "Compatsch",
    lat: 46.5456,
    lng: 11.621,
    minAge: 0,
    stroller: "yes",
    nap: "לא ישנים למעלה. יורדים לפני שתיים.",
    fit: {
      age5: { level: "green", note: "רק השטח ליד תחנת הרכבל, לא הלאה." },
      age2: { level: "green", note: "עגלה על המדשאה השטוחה." },
    },
    sources: [{ kind: "family", name: "משפחת כהן", quote: "רכבל, מדשאה, ירידה. מי שניסה שביל התחרט." }],
    filters: { stroller: true, playground: false, toilets: true, changingTable: true, parking: true, food: true, indoor: false, outdoor: true, ...bothOpen },
  },
  {
    id: "vallunga",
    areaId: "dolomites",
    name: "ואלונגה, האחו הראשון",
    local: "Vallunga",
    lat: 46.589,
    lng: 11.718,
    minAge: 2,
    stroller: "partial",
    nap: "הולכים רק עד שהשביל נהיה צר, וחוזרים לשינה.",
    fit: {
      age5: { level: "green", note: "ההתחלה רחבה וקלה." },
      age2: { level: "yellow", note: "עגלה רק בקטע הראשון. אחר כך מנשא או חזרה." },
    },
    sources: [{ kind: "family", name: "משפחת לוי", quote: "פנינו אחורה ברגע שנגמרה הדרך הרחבה." }],
    filters: { stroller: true, playground: false, toilets: false, changingTable: false, parking: true, food: false, indoor: false, outdoor: true, ...bothOpen },
  },
  {
    id: "malga",
    areaId: "dolomites",
    name: "חווה בעמק",
    local: "Malga",
    lat: 46.562,
    lng: 11.69,
    minAge: 0,
    stroller: "partial",
    nap: "לא נשארים לשנת צהריים. יורדים למלון.",
    fit: {
      age5: { level: "yellow", note: "חיות וספסל, אם פתוח באותו בוקר." },
      age2: { level: "yellow", note: "תלוי בדרך העפר עד השולחנות." },
    },
    sources: [{ kind: "unverified", note: "יש חוות פתוחות בעמק. לא נבדק איזו פתוחה באוגוסט 2027, ואין המלצת משפחה." }],
    filters: { stroller: true, playground: false, toilets: false, changingTable: false, parking: true, food: true, indoor: false, outdoor: true, ...bothOpen },
  },
];

export const BASE_POINT: Record<AreaId, { lat: number; lng: number }> = {
  verona: { lat: 45.4384, lng: 10.9916 },
  riva: { lat: 45.8852, lng: 10.8412 },
  dolomites: { lat: 46.576, lng: 11.672 },
};
