import type { TabId } from "../app/routing";
import type { HolidayId } from "../domain/holidays";
import type { PlaceFilter } from "../domain/places";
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
    tabs: { route: "מסלול", day: "יום", places: "מקומות", more: "עוד" } satisfies Record<TabId, string>,
  },
  header: {
    home: "למסלול",
    switchTo: { light: "מצב בהיר", dark: "מצב כהה" } satisfies Record<ThemeName, string>,
  },
  sample: {
    tag: "דוגמה",
    data: "נתוני דוגמה",
    tripEyebrow: "טיול לדוגמה",
    whatIsIt: "מה זה נתוני הדוגמה",
    routeFooter: "נתוני דוגמה · לא משפחה אמיתית. הבינה מסדרת. היא לא ממציאה.",
    dayFooter: "תוכנית לדוגמה, לא המלצה של משפחה.",
  },
  gate: {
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
    eyebrow: "משפחות ישראליות · אירופה בנהיגה",
    line1: "החבר לדרך",
    line2: "שמכיר את המקום",
    sub: "המלצה עם שם. תוכנית ליום, לגשם, ולשנת הצהריים.",
    weekdayRange: (from: string, to: string) => `${from} עד ${to}`,
    stats: { days: "ימים", bases: "בסיסים", children: "ילדים" },
    daysTitle: "הימים",
    daysSub: "עיקרית בכל שורה. ביום עצמו יש גם חלופה וגשם.",
  },
  day: {
    title: "סדר היום",
    sub: "עיקרית, חלופה, וגשם. ארוחת הערב במקום שבו היום נגמר.",
    railLabel: "ימי הטיול",
    main: { eyebrow: "התוכנית", title: "עיקרית" },
    alt: { eyebrow: "אם לא", title: "חלופה" },
    rain: { eyebrow: "אם יורד", title: "גשם" },
    drive: "נסיעה",
    walk: "ברגל מהבסיס",
    fromBase: (duration: string) => `${duration} מהבסיס`,
    naps: "שנת צהריים",
    meals: "ארוחות",
    meal: { breakfast: "בוקר", lunch: "צהריים", dinner: "ערב" } satisfies Record<keyof Meals, string>,
  },
  places: {
    eyebrow: "הבנק",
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
    eyebrow: "הטיול",
    title: "עוד לדרך",
    sub: "תאריכים, מסך הבית, ורשת. הטיול עצמו נשאר במסלול.",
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
      names: { dark: "כהה", light: "בהיר" } satisfies Record<ThemeName, string>,
      note: "כהה הוא ברירת המחדל. בהיר נשמר על המכשיר.",
    },
  },
} as const;
