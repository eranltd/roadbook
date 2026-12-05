import { SAMPLE_TRIP } from "./sampleTrip";
import { addDays, italySundayClosure, shortDate, shortWeekday, weekdayName } from "../lib/dates";

/**
 * Sample plans for the Dolomites trip. Fictional schedule, real geography.
 * Not a family's notes. Places are named so a later stage can attach fit and sources.
 */

export type PlanStop = { title: string; detail: string };

export type DayTemplate = {
  baseId: (typeof SAMPLE_TRIP.bases)[number]["id"];
  main: PlanStop;
  alt: PlanStop;
  rain: PlanStop;
  naps: { childId: string; window: string }[];
  meals: { breakfast: string; lunch: string; dinner: string };
  /** Car minutes from that day's lodging to the main plan. */
  driveMinutes: number;
  /** When the day itself is the drive between bases. */
  transfer?: string;
  /** A day that depends on shops being open. */
  shops?: boolean;
};

const NAP = [
  { childId: "age2", window: "13:00–15:00" },
  { childId: "age5", window: "13:30–14:30, לא חובה" },
];

export const DAY_TEMPLATES: DayTemplate[] = [
  {
    baseId: "verona",
    transfer: "20 דק׳ משדה התעופה",
    driveMinutes: 20,
    main: {
      title: "נחיתה, ואז סיבוב קצר בפיאצה ברה",
      detail: "ישר למלון. אם נשאר אור — עגלה סביב הזירה, בלי להיכנס פנימה.",
    },
    alt: { title: "רק המלון", detail: "גינה או לובי. היום הראשון לא חייב יעד." },
    rain: { title: "ארוחת ערב מקורה ליד הפיאצה", detail: "בלי לשוטט בסמטאות עם העגלה." },
    naps: [
      { childId: "age2", window: "בטיסה או ברכב" },
      { childId: "age5", window: "מנוחה ברכב" },
    ],
    meals: { breakfast: "לפני הטיסה", lunch: "בטיסה", dinner: "מוקדם, ליד פיאצה ברה" },
  },
  {
    baseId: "verona",
    driveMinutes: 10,
    main: {
      title: "חצר קסטלווקיו וגדת הנהר",
      detail: "חצר שטוחה שהעגלה נכנסת אליה, ואחר כך האדיג'ה. לא נכנסים למבוך של הסמטאות.",
    },
    alt: { title: "גן משחקים בפארק", detail: "אם החצר עמוסה. אותו רדיוס מהמלון." },
    rain: { title: "המוזיאון להיסטוריה של הטבע", detail: "דינוזאורים, בתוך הבית. מתאים לבת 5, עם מקום לעגלה." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "ליד הקסטלווקיו", dinner: "במרכז, איפה שנגמר הסיבוב" },
  },
  {
    baseId: "riva",
    transfer: "כשעה ורבע מוורונה",
    driveMinutes: 75,
    main: {
      title: "מעבר לריווה, ואז רק הטיילת",
      detail: "יוצאים אחרי הבוקר. בריווה הולכים על הטיילת השטוחה. לא עולים למבצר היום.",
    },
    alt: { title: "ישר למלון בריווה", detail: "אם הפקקים או העייפות גברו. האגם לא בורח." },
    rain: { title: "MAG, המוזיאון על האגם", detail: "מקורה, קרוב לטיילת, אפשר עם עגלה." },
    naps: [
      { childId: "age2", window: "13:00–15:00 ברכב" },
      { childId: "age5", window: "מנוחה ברכב" },
    ],
    meals: { breakfast: "בוורונה", lunch: "בדרך, עצירה אחת", dinner: "בריווה, על הטיילת או ממש לידה" },
  },
  {
    baseId: "riva",
    driveMinutes: 0,
    main: {
      title: "בוקר על האגם",
      detail: "דשא וטיילת בקצה השקט. מגרש משחקים קטן. חוזרים לפני החום.",
    },
    alt: { title: "חצר הרוקה, בלי המדרגות", detail: "רק המפלס התחתון. למעלה יש מדרגות." },
    rain: { title: "MAG, או הבריכה המקורה", detail: "נשארים ביבשה. לא מתעקשים על החוף." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "פיקניק על הטיילת", dinner: "בריווה, קרוב למלון" },
  },
  {
    baseId: "riva",
    driveMinutes: 15,
    main: {
      title: "הפארק בארקו",
      detail: "רבע שעה צפונה. מדשאות שטוחות ועגלה. חוזרים לריווה לשנת הצהריים.",
    },
    alt: {
      title: "המפל התחתון בווארונה",
      detail: "יש מדרגות ואין עגלה. רק אם בת 5 מובילה ובת 2 במנשא, וחוזרים מהר.",
    },
    rain: { title: "נשארים בריווה", detail: "MAG. לא יוצאים לארקו בגשם עם שתי בנות." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "בפארק או בדרך חזרה", dinner: "בריווה" },
  },
  {
    baseId: "riva",
    driveMinutes: 10,
    main: {
      title: "טורבולה הלוך וחזור",
      detail: "עשר דקות לאורך האגם. גלידה, ספסל, חזרה. יום קצר בכוונה.",
    },
    alt: { title: "הטיילת של ריווה", detail: "אם הרוח בטורבולה חזקה. אותו סוג של יום." },
    rain: { title: "אחר צהריים במלון", detail: "בוקר קצר אם יש חלון, ואז בתוך הבית." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "גלידה ופירות בטורבולה", dinner: "בריווה" },
  },
  {
    baseId: "riva",
    driveMinutes: 0,
    shops: true,
    main: {
      title: "יום שקט, וקניות לדרך",
      detail: "בוקר על הדשא. קונים אוכל להרים — ביום ראשון בהרים הסופרים סגורים.",
    },
    alt: { title: "חצר הרוקה", detail: "רק אם הבוקר על הדשא נגמר מהר מדי." },
    rain: { title: "סופר מקורה, ואז מלון", detail: "הקניות לא זזות. היעד כן." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "במלון או על הדשא", dinner: "מוקדם, אורזים בנחת" },
  },
  {
    baseId: "dolomites",
    transfer: "כשעתיים ורבע מריווה",
    driveMinutes: 135,
    main: {
      title: "הגעה לאורטייזי",
      detail: "שנת צהריים ברכב. בערב רק הכיכר והגן. לא עולים לרכבל ביום המעבר.",
    },
    alt: { title: "ישר למלון", detail: "אם מישהי נרדמה מאוחר. ההרים מחכים למחר." },
    rain: { title: "מוזיאון גרדנה, אם נשאר כוח", detail: "אחרת המלון. לא מחפשים תוכנית חדשה בגשם אחרי נסיעה." },
    naps: [
      { childId: "age2", window: "13:00–15:00 ברכב" },
      { childId: "age5", window: "מנוחה ברכב" },
    ],
    meals: { breakfast: "בריווה", lunch: "עצירה אחת בדרך", dinner: "באורטייזי, ליד המלון" },
  },
  {
    baseId: "dolomites",
    driveMinutes: 0,
    main: {
      title: "הכפר והגן",
      detail: "הליכה שטוחה בין הבתים וגן משחקים. בלי רכבל. החנויות סגורות היום.",
    },
    alt: { title: "שביל קצר לאורך הנחל", detail: "עד השטח הראשון שנהיה צר, וחוזרים." },
    rain: { title: "מוזיאון גרדנה", detail: "קטן, מקורה, במרכז הכפר." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "אוכל שקנינו בריווה", dinner: "באורטייזי" },
  },
  {
    baseId: "dolomites",
    driveMinutes: 10,
    main: {
      title: "המדשאות בקומפאטש",
      detail: "רכבל מהכפר, ואז רק השטח השטוח ליד התחנה. עגלה אפשרית. יורדים לפני שתיים.",
    },
    alt: { title: "נשארים בכפר", detail: "אם יש רוח, תור, או שנת לילה גרועה." },
    rain: { title: "לא עולים", detail: "מוזיאון גרדנה, ואחר כך הגן." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "פיקניק למעלה, או בכפר אם לא עלו", dinner: "באורטייזי" },
  },
  {
    baseId: "dolomites",
    driveMinutes: 20,
    main: {
      title: "סנטה כריסטינה",
      detail: "עשרים דקות במעלה העמק. כיכר, גלידה, גן. לא שביל הר.",
    },
    alt: { title: "גן אורטייזי", detail: "אם מישהי לא ישנה. לא מתעקשים על הנסיעה." },
    rain: { title: "בית קפה מקורה בכפר", detail: "או המוזיאון באורטייזי. חוזרים מוקדם." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "בסנטה כריסטינה", dinner: "באורטייזי" },
  },
  {
    baseId: "dolomites",
    driveMinutes: 25,
    main: {
      title: "חווה בעמק",
      detail: "נסיעה קצרה למאלגה פתוחה. חיות, ספסל, אוכל פשוט. יורדים לשנת הצהריים.",
    },
    alt: { title: "הגן במרכז", detail: "אם החווה סגורה. בודקים בבוקר, לא מניחים." },
    rain: { title: "מוזיאון גרדנה", detail: "לא עולים לחווה בגשם." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "בחווה, או במלון אם לא יוצאים", dinner: "באורטייזי" },
  },
  {
    baseId: "dolomites",
    driveMinutes: 0,
    main: {
      title: "בוקר חופשי, ואז הגן",
      detail: "כביסה, שקט, ושעה בגן. אין יעד. יום חיץ באמצע ההרים.",
    },
    alt: { title: "סנטה כריסטינה", detail: "רק אם משתעממים אחרי הצהריים, ובלי לאחר את החזרה." },
    rain: { title: "מלון ומוזיאון", detail: "הגן מחכה לחלון יבש, או למחר." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "במלון", dinner: "באורטייזי" },
  },
  {
    baseId: "dolomites",
    driveMinutes: 10,
    main: {
      title: "ואלונגה עד האחו הראשון",
      detail: "ההתחלה רחבה. פונים אחורה כשזה נהיה שביל. לא עד הסוף.",
    },
    alt: { title: "שוב קומפאטש", detail: "אם הואלונגה עמוסה. רק המדשאה ליד התחנה." },
    rain: { title: "מוזיאון גרדנה", detail: "יום אחרון בהרים לא שווה שביל רטוב." },
    naps: NAP,
    meals: { breakfast: "במלון", lunch: "פיקניק באחו או במלון", dinner: "באורטייזי, ארוחת ערב אחרונה" },
  },
  {
    baseId: "dolomites",
    transfer: "כשעתיים וחצי לשדה התעופה בוורונה",
    driveMinutes: 150,
    main: {
      title: "יוצאים לוורונה",
      detail: "אחרי ארוחת בוקר, עם עצירה אחת. אין יעד בדרך.",
    },
    alt: { title: "עוד שעה בגן, ואז יוצאים", detail: "רק אם הטיסה מאוחרת והבוקר רגוע." },
    rain: { title: "אותה נסיעה", detail: "העצירה במקום מקורה. לא מחליפים את היום." },
    naps: [
      { childId: "age2", window: "ברכב, לפי השעה" },
      { childId: "age5", window: "מנוחה ברכב" },
    ],
    meals: { breakfast: "במלון", lunch: "עצירה אחת בדרך", dinner: "לפי שעת הטיסה" },
  },
];

export type DatedDay = DayTemplate & {
  index: number;
  iso: string;
  dateLabel: string;
  weekday: string;
  weekdayShort: string;
  closure: string | null;
  baseName: string;
};

export function datedDays(startIso: string): DatedDay[] {
  return DAY_TEMPLATES.map((plan, index) => {
    const iso = addDays(startIso, index);
    const base = SAMPLE_TRIP.bases.find((b) => b.id === plan.baseId);
    return {
      ...plan,
      index,
      iso,
      dateLabel: shortDate(iso),
      weekday: weekdayName(iso),
      weekdayShort: shortWeekday(iso),
      closure: italySundayClosure(iso),
      baseName: base?.name ?? plan.baseId,
    };
  });
}

/** Shopping days that landed on an Italian Sunday after a date shift. */
export function shoppingOnSunday(startIso: string): DatedDay[] {
  return datedDays(startIso).filter((day) => day.shops && day.closure);
}

export function clampDay(index: number, count: number): number {
  if (!Number.isInteger(index) || index < 0) return 0;
  if (index >= count) return Math.max(0, count - 1);
  return index;
}
