import type { TabId } from "../app/routing";
import type { HolidayId } from "../domain/holidays";
import type { PlaceFilter } from "../domain/places";
import type { Amenity, AmenityState } from "../data/research/stays";
import type { FitLevel, Meals, StrollerAccess } from "../domain/types";
import type { ThemeName } from "../lib/theme";

/**
 * Every Hebrew string the app shows, in one place. Trip content (plans, places, family quotes) belongs to the
 * trip data, not here. Dates, numbers and distances go through Intl in ./format.
 */
export const he = {
  app: {
    skipToContent: "לתוכן",
    offlineBar: "בלי רשת · המסלול שמור על המכשיר",
  },
  update: {
    message: "יש גרסה חדשה של Roadbook.",
    later: "אחר כך",
    reload: "לרענן",
  },
  nav: {
    label: "ניווט ראשי",
    tabs: { route: "מסלול", stays: "לינה", day: "ימים", places: "מקומות", more: "עוד" } satisfies Record<TabId, string>,
  },
  header: {
    home: "למסלול",
    switchTo: { light: "מצב בהיר", dark: "מצב ערב" } satisfies Record<ThemeName, string>,
  },
  sample: {
    tag: "דוגמה",
    data: "נתוני דוגמה",
    whatIsIt: "מה זה נתוני הדוגמה",
    routeFooter: "נתוני דוגמה · לא משפחה אמיתית. הבינה מסדרת. היא לא ממציאה.",
    dayFooter: "תוכנית לדוגמה, לא המלצה של משפחה.",
  },
  gate: {
    greeting: "ברוכים הבאים",
    title: "הטיול נעול",
    sub: "הסיסמה אצל ערן.",
    label: "סיסמה",
    submit: "לפתוח",
    wrong: "הסיסמה לא נכונה.",
    unavailable: "הדפדפן לא מאפשר בדיקת סיסמה בדף לא מאובטח.",
  },
  info: "הסבר",
  shopping: {
    closedOnShoppingDay: (dates: string) => `יום הקניות יוצא ביום שהחנויות סגורות (${dates}).`,
    shopsClosed: "חנויות סגורות",
    holiday: (name: string) => `${name}, חג לאומי. רוב החנויות והסופרים סגורים.`,
    sunday: "יום ראשון. באיטליה רוב החנויות והסופרים סגורים.",
  },
  holidays: {
    newYear: "ראש השנה האזרחית",
    epiphany: "חג ההתגלות",
    easterMonday: "שני של פסחא",
    liberation: "יום השחרור",
    labour: "יום העבודה",
    republic: "יום הרפובליקה",
    ferragosto: "פרראגוסטו",
    allSaints: "יום כל הקדושים",
    immaculate: "חג ההתעברות",
    christmas: "חג המולד",
    stStephen: "יום סטפנוס הקדוש",
  } satisfies Record<HolidayId, string>,
  route: {
    title: "המסלול",
    sub: "מאיפה מתחילים, באיזה סדר, וכמה לילות. לשתי בנות, 2 ו־5.",
    weekdayRange: (from: string, to: string) => `${from} עד ${to}`,
    start: "מתחילים בוורונה",
    tableLabel: "האזורים לפי הסדר",
    cols: { area: "אזור", nights: "לילות", why: "למה" },
    total: (nights: number) => `סה״כ ${nights} לילות`,
    toStays: "איפה לישון",
    note: "המלצה, לא הזמנה. ימי הדוגמה בלשונית «ימים» עדיין בחלוקה הישנה.",
  },
  stays: {
    title: "איפה לישון",
    sub: "מקומות אמיתיים בכל אזור, זה לצד זה.",
    area: "אזור",
    nights: (count: number) => (count === 1 ? "לילה אחד" : `${count} לילות`),
    quickLabel: (area: string) => `השוואה מהירה: ${area}`,
    cols: { name: "מקום", price: "ללילה", best: "הכי טוב ל" },
    pick: "הבחירה",
    perNight: "ללילה",
    estimate: "הערכה",
    noPrice: "אין מחיר",
    checked: (source: string, date: string) => `${source} · נבדק ${date}`,
    converted: (rate: string, date: string) => `הומר מיורו לפי שער ${rate}, ${date}`,
    amenity: {
      breakfast: "ארוחת בוקר",
      kitchen: "מטבח",
      pool: "בריכה",
      parking: "חניה",
      familyRoom: "חדר משפחה",
    } satisfies Record<Amenity, string>,
    state: { yes: "יש", paid: "בתשלום", no: "אין", unlisted: "לא צוין" } satisfies Record<
      AmenityState["state"],
      string
    >,
    distance: "מרחק",
    kids: "לילדות",
    details: "מה בדיוק",
    site: "לאתר",
    map: {
      label: (area: string) => `מפת המקומות: ${area}`,
      pin: (n: number, name: string, approximate: boolean) =>
        `${n}. ${name}${approximate ? " (מיקום משוער: הכפר)" : ""}, הצגת הכרטיס`,
      legend: "המספרים כמו בטבלה. נגיעה במספר מראה את הכרטיס.",
      approximate: "מסגרת מקווקוות: ידוע רק הכפר; דירות נופש חושפות כתובת רק אחרי הזמנה.",
    },
    disclaimer:
      "מקומות אמיתיים, שום דבר לא הוזמן. ליד כל מחיר כתוב המקור ומתי נבדק; «הערכה» היא טווח ממגמת מחירים, לא הצעה לתאריכים. «לא צוין» אומר שהמקור לא מזכיר.",
  },
  day: {
    title: "סדר היום",
    sub: "עיקרית, חלופה, וגשם. ארוחת הערב במקום שבו היום נגמר.",
    railLabel: "ימי הטיול",
    main: { title: "התוכנית" },
    alt: { title: "אם לא מסתדר" },
    rain: { title: "אם יורד גשם" },
    drive: "נסיעה",
    walk: "ברגל מהבסיס",
    fromBase: (duration: string) => `${duration} מהבסיס`,
    naps: "שנת צהריים",
    meals: "ארוחות",
    meal: { breakfast: "בוקר", lunch: "צהריים", dinner: "ערב" } satisfies Record<keyof Meals, string>,
  },
  places: {
    title: "בנק המקומות",
    sub: "קודם אזור. בתוכו: מי המליץ, אחר כך ההתאמה, אחר כך המרחק.",
    area: "אזור",
    filtersLabel: "סינון",
    filters: {
      stroller: "עגלה",
      playground: "גן",
      toilets: "שירותים",
      changingTable: "החתלה",
      parking: "חניה",
      food: "אוכל",
      indoor: "מקורה",
      outdoor: "בחוץ",
      openSaturday: "פתוח בשבת",
      openSunday: "פתוח בראשון",
    } satisfies Record<PlaceFilter, string>,
    sourceKindsLabel: "סוגי מקור",
    sourceKinds: { family: "ממשפחה", lookup: "נבדק", unverified: "לא אומת" },
    count: (count: number, baseName: string) => `${count === 1 ? "מקום אחד" : `${count} מקומות`} ב${baseName}`,
    empty: "אין מקום שעומד בכל הסינונים באזור הזה.",
    fit: { fits: "מתאים", caveat: "בהסתייגות", noFit: "לא מתאים" } satisfies Record<FitLevel, string>,
    minAge: (age: number) => `גיל ${age}+`,
    stroller: (access: StrollerAccess) => `עגלה ${{ yes: "כן", partial: "חלקית", no: "לא" }[access]}`,
    openingUnchecked: "שעות פתיחה לא נבדקו",
    openEveryDay: "פתוח כל יום לפי האתר",
    closedOn: (weekdays: string) => `סגור ב${weekdays} לפי האתר`,
    recommendedBy: (names: string) => `המליצו ${names}`,
    lookupSource: "נבדק · לא ממשפחה",
    unverifiedSource: "לא אומת",
  },
  more: {
    title: "עוד לדרך",
    sub: "תאריכים, מסך הבית, רשת וקרדיטים. הטיול עצמו נשאר במסלול.",
    dates: {
      title: "התאריכים",
      start: "יום היציאה",
      resetSample: "חזרה לתאריכי הדוגמה",
      reset: "חזרה לתאריכים המקוריים",
    },
    install: {
      title: "מסך הבית",
      installed: "Roadbook על מסך הבית. אפשר לסגור את הספארי.",
      intro: "באייפון אין כפתור התקנה. מוסיפים ממסך השיתוף, וזה נשאר גם בלי רשת.",
      steps: [
        "בספארי לוחצים על כפתור השיתוף.",
        "בוחרים «הוספה למסך הבית».",
        "Roadbook נפתח במסך מלא, עם הפס העליון שקוף.",
      ],
    },
    network: {
      title: "רשת",
      online: "יש רשת",
      offline: "בלי רשת",
      note: "אחרי פתיחה אחת האפליקציה נשארת על המכשיר. בהרים, בלי קליטה, המסלול עדיין כאן.",
    },
    theme: {
      title: "מראה",
      names: { light: "בהיר", dark: "ערב" } satisfies Record<ThemeName, string>,
      note: "בהיר הוא ברירת המחדל, לאור יום. ערב נשמר על המכשיר.",
    },
    credits: {
      title: "קרדיטים",
      intro: "הצילומים מוויקישיתוף (Wikimedia Commons), ברישיון חופשי. נחתכו והוקטנו לאפליקציה.",
      photoBy: (artist: string) => `צילום: ${artist}`,
      source: "דף הקובץ",
      maps: "מפות: © OpenStreetMap contributors, ברישיון ODbL.",
      icons: "אייקונים: Lucide (ISC). גופנים: Assistant ו־Gveret Levin (OFL).",
    },
  },
} as const;
