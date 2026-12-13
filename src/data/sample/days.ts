import type { DayPlan, Nap } from "../../domain/types";

/** Sample plans for the Dolomites trip: a fictional schedule over real geography. Not a family's notes. */

const USUAL_NAPS: Nap[] = [
  { childId: "younger", window: { from: "13:00", to: "15:00" } },
  { childId: "older", window: { from: "13:30", to: "14:30" }, note: "לא חובה" },
];

export const SAMPLE_DAYS: DayPlan[] = [
  {
    baseId: "riva",
    drive: { kind: "transfer", minutes: 75, route: "משדה התעופה של ורונה" },
    main: {
      placeIds: ["lungolago"],
      title: "נוחתים בוורונה, ואז רק הטיילת בריווה",
      detail: "אוספים את הרכב ונוסעים ישר לריווה. בריווה הולכים על הטיילת השטוחה. לא עולים למבצר היום.",
    },
    alt: {
      placeIds: ["piazza-bra"],
      title: "עצירה קצרה בפיאצה ברה (לא חובה)",
      detail: "רק אם הטיסה נחתה מוקדם והבנות במצב רוח. זה מאריך את הנסיעה, ולא בדקנו בכמה.",
    },
    rain: { placeIds: ["mag"], title: "MAG, המוזיאון על האגם", detail: "מקורה, קרוב לטיילת, אפשר עם עגלה." },
    meals: { breakfast: "לפני הטיסה", lunch: "בטיסה או בדרך, עצירה אחת", dinner: "בריווה, על הטיילת או ממש לידה" },
    naps: [
      { childId: "younger", window: { from: "13:00", to: "15:00" }, note: "בטיסה או ברכב" },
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
    needsShops: true,
    drive: { kind: "walk" },
    main: {
      title: "יום שקט, וקניות לדרך",
      detail: "בוקר על הדשא. קונים אוכל לבקתה, כי היא בשירות עצמי.",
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
      title: "הגעה לבקתה",
      detail: "שנת צהריים ברכב. בערב רק הכפר והגן באורטייזי. לא עולים לרכבל ביום המעבר.",
    },
    alt: { title: "ישר לבקתה", detail: "אם מישהי נרדמה מאוחר. ההרים מחכים למחר." },
    rain: {
      placeIds: ["gherdeina"],
      title: "מוזיאון גרדנה, אם נשאר כוח",
      detail: "אחרת המלון. לא מחפשים תוכנית חדשה בגשם אחרי נסיעה.",
    },
    meals: { breakfast: "בריווה", lunch: "עצירה אחת בדרך", dinner: "באורטייזי, ליד הבקתה" },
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
    meals: { breakfast: "בבקתה", lunch: "אוכל שקנינו בריווה", dinner: "באורטייזי" },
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
    meals: { breakfast: "בבקתה", lunch: "פיקניק למעלה, או בכפר אם לא עלו", dinner: "באורטייזי" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "local", minutes: 20 },
    main: { title: "סנטה כריסטינה", detail: "עשרים דקות במעלה העמק. כיכר, גלידה, גן. לא שביל הר." },
    alt: { placeIds: ["ortisei"], title: "גן אורטייזי", detail: "אם מישהי לא ישנה. לא מתעקשים על הנסיעה." },
    rain: { placeIds: ["gherdeina"], title: "בית קפה מקורה בכפר", detail: "או המוזיאון באורטייזי. חוזרים מוקדם." },
    meals: { breakfast: "בבקתה", lunch: "בסנטה כריסטינה", dinner: "באורטייזי" },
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
    meals: { breakfast: "בבקתה", lunch: "בחווה, או בבקתה אם לא יוצאים", dinner: "באורטייזי" },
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
    rain: { placeIds: ["gherdeina"], title: "הבקתה ומוזיאון", detail: "הגן מחכה לחלון יבש, או למחר." },
    meals: { breakfast: "בבקתה", lunch: "בבקתה", dinner: "באורטייזי" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "dolomites",
    drive: { kind: "local", minutes: 10 },
    main: {
      placeIds: ["ortisei", "compatsch"],
      title: "יום גמיש: חוזרים למה שהבנות אהבו",
      detail: "בוחרים בבוקר אחד משני המקומות שכבר ביקרנו בהם, הגן באורטייזי או המדשאות בקומפאטש. בלי תוכנית חדשה.",
    },
    alt: { title: "יום בבקתה", detail: "גינה ומדורה, ואם מזג האוויר לא משתף פעולה, נשארים בבית." },
    rain: { placeIds: ["gherdeina"], title: "מוזיאון גרדנה", detail: "מקורה. אחרת נשארים בבקתה." },
    meals: { breakfast: "בבקתה", lunch: "פיקניק, או בבקתה", dinner: "באורטייזי, או בבקתה" },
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
    rain: { placeIds: ["gherdeina"], title: "מוזיאון גרדנה", detail: "לא שווה שביל רטוב." },
    meals: { breakfast: "בבקתה", lunch: "פיקניק באחו או בבקתה", dinner: "באורטייזי" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "kronplatz",
    drive: { kind: "unlisted" },
    main: {
      title: "עוברים לקרונפלץ",
      detail: "יוצאים אחרי ארוחת בוקר בבקתה, עם עצירה אחת. במלון שנת צהריים, ואז רק מה שהבנות מבקשות.",
    },
    alt: { title: "ישר למלון", detail: "אם הנסיעה התארכה. אין יעד בדרך." },
    rain: { title: "אותה נסיעה", detail: "העצירה במקום מקורה. לא מחליפים את היום." },
    meals: { breakfast: "בבקתה", lunch: "עצירה אחת בדרך", dinner: "במלון, או ליד המלון" },
    naps: [
      { childId: "younger", window: { from: "13:00", to: "15:00" }, note: "ברכב או במלון" },
      { childId: "older", note: "מנוחה ברכב" },
    ],
  },
  {
    baseId: "kronplatz",
    drive: { kind: "walk" },
    main: {
      title: "יום פנוי במלון ובסביבתו",
      detail: "אין עדיין מקום מהרשימה באזור קרונפלץ, אז אין כאן תוכנית. מוסיפים כשנאסוף המלצות ממשפחות.",
    },
    alt: { title: "נשארים במלון", detail: "סוויטה עם מרפסת ונוף להרים." },
    rain: { title: "נשארים במלון", detail: "בלי יעד חדש בגשם." },
    meals: { breakfast: "במלון", lunch: "לפי היום", dinner: "במלון, או ליד המלון" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "kronplatz",
    drive: { kind: "walk" },
    main: {
      title: "עוד יום פנוי בקרונפלץ",
      detail: "אין עדיין מקום מהרשימה באזור קרונפלץ, אז אין כאן תוכנית. מוסיפים כשנאסוף המלצות ממשפחות.",
    },
    alt: { title: "נשארים במלון", detail: "סוויטה עם מרפסת ונוף להרים." },
    rain: { title: "נשארים במלון", detail: "בלי יעד חדש בגשם." },
    meals: { breakfast: "במלון", lunch: "לפי היום", dinner: "במלון, או ליד המלון" },
    naps: USUAL_NAPS,
  },
  {
    baseId: "kronplatz",
    drive: { kind: "unlisted" },
    main: { title: "יוצאים לשדה התעופה בוורונה", detail: "אחרי ארוחת בוקר, עם עצירה אחת. אין יעד בדרך." },
    alt: { title: "עוד בוקר במלון, ואז יוצאים", detail: "רק אם הטיסה מאוחרת והבוקר רגוע." },
    rain: { title: "אותה נסיעה", detail: "העצירה במקום מקורה. לא מחליפים את היום." },
    meals: { breakfast: "במלון", lunch: "עצירה אחת בדרך", dinner: "לפי שעת הטיסה" },
    naps: [
      { childId: "younger", note: "ברכב, לפי השעה" },
      { childId: "older", note: "מנוחה ברכב" },
    ],
  },
];
