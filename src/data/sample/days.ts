import type { DayPlan, Nap } from "../../domain/types";

/** Sample plans for the Dolomites trip: a fictional schedule over real geography. Not a family's notes. */

const USUAL_NAPS: Nap[] = [
  { childId: "younger", window: { from: "13:00", to: "15:00" } },
  { childId: "older", window: { from: "13:30", to: "14:30" }, note: "לא חובה" },
];

export const SAMPLE_DAYS: DayPlan[] = [
  {
    baseId: "verona",
    drive: { kind: "transfer", minutes: 20, route: "משדה התעופה" },
    main: {
      placeIds: ["piazza-bra"],
      title: "נחיתה, ואז סיבוב קצר בפיאצה ברה",
      detail: "ישר למלון. אם נשאר אור — עגלה סביב הזירה, בלי להיכנס פנימה.",
    },
    alt: { title: "רק המלון", detail: "גינה או לובי. היום הראשון לא חייב יעד." },
    rain: { title: "ארוחת ערב מקורה ליד הפיאצה", detail: "בלי לשוטט בסמטאות עם העגלה." },
    meals: { breakfast: "לפני הטיסה", lunch: "בטיסה", dinner: "מוקדם, ליד פיאצה ברה" },
    naps: [
      { childId: "younger", note: "בטיסה או ברכב" },
      { childId: "older", note: "מנוחה ברכב" },
    ],
  },
  {
    baseId: "verona",
    drive: { kind: "local", minutes: 10 },
    main: {
      placeIds: ["castelvecchio", "adige"],
      title: "חצר קסטלווקיו וגדת הנהר",
      detail: "חצר שטוחה שהעגלה נכנסת אליה, ואחר כך האדיג'ה. לא נכנסים למבוך של הסמטאות.",
    },
    alt: { title: "גן משחקים בפארק", detail: "אם החצר עמוסה. אותו רדיוס מהמלון." },
    rain: {
      placeIds: ["verona-museum"],
      title: "המוזיאון להיסטוריה של הטבע",
      detail: "דינוזאורים, בתוך הבית. מתאים לבת 5, עם מקום לעגלה.",
    },
    meals: { breakfast: "במלון", lunch: "ליד הקסטלווקיו", dinner: "במרכז, איפה שנגמר הסיבוב" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "riva",
    drive: { kind: "transfer", minutes: 75, route: "מוורונה" },
    main: {
      placeIds: ["lungolago"],
      title: "מעבר לריווה, ואז רק הטיילת",
      detail: "יוצאים אחרי הבוקר. בריווה הולכים על הטיילת השטוחה. לא עולים למבצר היום.",
    },
    alt: { title: "ישר למלון בריווה", detail: "אם הפקקים או העייפות גברו. האגם לא בורח." },
    rain: { placeIds: ["mag"], title: "MAG, המוזיאון על האגם", detail: "מקורה, קרוב לטיילת, אפשר עם עגלה." },
    meals: { breakfast: "בוורונה", lunch: "בדרך, עצירה אחת", dinner: "בריווה, על הטיילת או ממש לידה" },
    naps: [
      { childId: "younger", window: { from: "13:00", to: "15:00" }, note: "ברכב" },
      { childId: "older", note: "מנוחה ברכב" },
    ],
  },
  {
    baseId: "riva",
    drive: { kind: "walk" },
    main: {
      placeIds: ["lungolago"],
      title: "בוקר על האגם",
      detail: "דשא וטיילת בקצה השקט. מגרש משחקים קטן. חוזרים לפני החום.",
    },
    alt: { title: "חצר הרוקה, בלי המדרגות", detail: "רק המפלס התחתון. למעלה יש מדרגות." },
    rain: { placeIds: ["mag"], title: "MAG, או הבריכה המקורה", detail: "נשארים ביבשה. לא מתעקשים על החוף." },
    meals: { breakfast: "במלון", lunch: "פיקניק על הטיילת", dinner: "בריווה, קרוב למלון" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "riva",
    drive: { kind: "local", minutes: 15 },
    main: {
      placeIds: ["arco-park"],
      title: "הפארק בארקו",
      detail: "רבע שעה צפונה. מדשאות שטוחות ועגלה. חוזרים לריווה לשנת הצהריים.",
    },
    alt: {
      placeIds: ["varone"],
      title: "המפל התחתון בווארונה",
      detail: "יש מדרגות ואין עגלה. רק אם בת 5 מובילה ובת 2 במנשא, וחוזרים מהר.",
    },
    rain: { placeIds: ["mag"], title: "נשארים בריווה", detail: "MAG. לא יוצאים לארקו בגשם עם שתי בנות." },
    meals: { breakfast: "במלון", lunch: "בפארק או בדרך חזרה", dinner: "בריווה" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "riva",
    drive: { kind: "local", minutes: 10 },
    main: { title: "טורבולה הלוך וחזור", detail: "עשר דקות לאורך האגם. גלידה, ספסל, חזרה. יום קצר בכוונה." },
    alt: { placeIds: ["lungolago"], title: "הטיילת של ריווה", detail: "אם הרוח בטורבולה חזקה. אותו סוג של יום." },
    rain: { title: "אחר צהריים במלון", detail: "בוקר קצר אם יש חלון, ואז בתוך הבית." },
    meals: { breakfast: "במלון", lunch: "גלידה ופירות בטורבולה", dinner: "בריווה" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "riva",
    needsShops: true,
    drive: { kind: "walk" },
    main: {
      title: "יום שקט, וקניות לדרך",
      detail: "בוקר על הדשא. קונים אוכל להרים — ביום ראשון בהרים הסופרים סגורים.",
    },
    alt: { title: "חצר הרוקה", detail: "רק אם הבוקר על הדשא נגמר מהר מדי." },
    rain: { title: "סופר מקורה, ואז מלון", detail: "הקניות לא זזות. היעד כן." },
    meals: { breakfast: "במלון", lunch: "במלון או על הדשא", dinner: "מוקדם, אורזים בנחת" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "transfer", minutes: 135, route: "מריווה" },
    main: {
      placeIds: ["ortisei"],
      title: "הגעה לאורטייזי",
      detail: "שנת צהריים ברכב. בערב רק הכיכר והגן. לא עולים לרכבל ביום המעבר.",
    },
    alt: { title: "ישר למלון", detail: "אם מישהי נרדמה מאוחר. ההרים מחכים למחר." },
    rain: {
      placeIds: ["gherdeina"],
      title: "מוזיאון גרדנה, אם נשאר כוח",
      detail: "אחרת המלון. לא מחפשים תוכנית חדשה בגשם אחרי נסיעה.",
    },
    meals: { breakfast: "בריווה", lunch: "עצירה אחת בדרך", dinner: "באורטייזי, ליד המלון" },
    naps: [
      { childId: "younger", window: { from: "13:00", to: "15:00" }, note: "ברכב" },
      { childId: "older", note: "מנוחה ברכב" },
    ],
  },
  {
    baseId: "dolomites",
    drive: { kind: "walk" },
    main: {
      placeIds: ["ortisei"],
      title: "הכפר והגן",
      detail: "הליכה שטוחה בין הבתים וגן משחקים. בלי רכבל. החנויות סגורות היום.",
    },
    alt: { title: "שביל קצר לאורך הנחל", detail: "עד השטח הראשון שנהיה צר, וחוזרים." },
    rain: { placeIds: ["gherdeina"], title: "מוזיאון גרדנה", detail: "קטן, מקורה, במרכז הכפר." },
    meals: { breakfast: "במלון", lunch: "אוכל שקנינו בריווה", dinner: "באורטייזי" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "local", minutes: 10 },
    main: {
      placeIds: ["compatsch"],
      title: "המדשאות בקומפאטש",
      detail: "רכבל מהכפר, ואז רק השטח השטוח ליד התחנה. עגלה אפשרית. יורדים לפני שתיים.",
    },
    alt: { title: "נשארים בכפר", detail: "אם יש רוח, תור, או שנת לילה גרועה." },
    rain: { placeIds: ["gherdeina"], title: "לא עולים", detail: "מוזיאון גרדנה, ואחר כך הגן." },
    meals: { breakfast: "במלון", lunch: "פיקניק למעלה, או בכפר אם לא עלו", dinner: "באורטייזי" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "local", minutes: 20 },
    main: { title: "סנטה כריסטינה", detail: "עשרים דקות במעלה העמק. כיכר, גלידה, גן. לא שביל הר." },
    alt: { placeIds: ["ortisei"], title: "גן אורטייזי", detail: "אם מישהי לא ישנה. לא מתעקשים על הנסיעה." },
    rain: { placeIds: ["gherdeina"], title: "בית קפה מקורה בכפר", detail: "או המוזיאון באורטייזי. חוזרים מוקדם." },
    meals: { breakfast: "במלון", lunch: "בסנטה כריסטינה", dinner: "באורטייזי" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "local", minutes: 25 },
    main: {
      placeIds: ["malga"],
      title: "חווה בעמק",
      detail: "נסיעה קצרה למאלגה פתוחה. חיות, ספסל, אוכל פשוט. יורדים לשנת הצהריים.",
    },
    alt: { placeIds: ["ortisei"], title: "הגן במרכז", detail: "אם החווה סגורה. בודקים בבוקר, לא מניחים." },
    rain: { placeIds: ["gherdeina"], title: "מוזיאון גרדנה", detail: "לא עולים לחווה בגשם." },
    meals: { breakfast: "במלון", lunch: "בחווה, או במלון אם לא יוצאים", dinner: "באורטייזי" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "walk" },
    main: {
      placeIds: ["ortisei"],
      title: "בוקר חופשי, ואז הגן",
      detail: "כביסה, שקט, ושעה בגן. אין יעד. יום חיץ באמצע ההרים.",
    },
    alt: { title: "סנטה כריסטינה", detail: "רק אם משתעממים אחרי הצהריים, ובלי לאחר את החזרה." },
    rain: { placeIds: ["gherdeina"], title: "מלון ומוזיאון", detail: "הגן מחכה לחלון יבש, או למחר." },
    meals: { breakfast: "במלון", lunch: "במלון", dinner: "באורטייזי" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "local", minutes: 10 },
    main: {
      placeIds: ["vallunga"],
      title: "ואלונגה עד האחו הראשון",
      detail: "ההתחלה רחבה. פונים אחורה כשזה נהיה שביל. לא עד הסוף.",
    },
    alt: { placeIds: ["compatsch"], title: "שוב קומפאטש", detail: "אם הואלונגה עמוסה. רק המדשאה ליד התחנה." },
    rain: { placeIds: ["gherdeina"], title: "מוזיאון גרדנה", detail: "יום אחרון בהרים לא שווה שביל רטוב." },
    meals: { breakfast: "במלון", lunch: "פיקניק באחו או במלון", dinner: "באורטייזי, ארוחת ערב אחרונה" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "transfer", minutes: 150, route: "לשדה התעופה בוורונה" },
    main: { title: "יוצאים לוורונה", detail: "אחרי ארוחת בוקר, עם עצירה אחת. אין יעד בדרך." },
    alt: { title: "עוד שעה בגן, ואז יוצאים", detail: "רק אם הטיסה מאוחרת והבוקר רגוע." },
    rain: { title: "אותה נסיעה", detail: "העצירה במקום מקורה. לא מחליפים את היום." },
    meals: { breakfast: "במלון", lunch: "עצירה אחת בדרך", dinner: "לפי שעת הטיסה" },
    naps: [
      { childId: "younger", note: "ברכב, לפי השעה" },
      { childId: "older", note: "מנוחה ברכב" },
    ],
  },
];
