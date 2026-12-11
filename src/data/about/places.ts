/**
 * What a place is, in a sentence or two, written only from the pages cited with it (English Wikipedia or the
 * place's official site), each with the date it was read. A place missing here has no reliable page yet, and the
 * chapter says so rather than describe it. Keyed by place id; ids are unique across trips (checked in tests).
 */
export type AboutSource = { name: string; url: string; checkedAt: string };
export type PlaceAbout = { text: string; sources: AboutSource[] };

const CHECKED = "2026-12-11";
const wiki = (title: string, path: string): AboutSource => ({
  name: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${path}`,
  checkedAt: CHECKED,
});

export const PLACE_ABOUT: Readonly<Record<string, PlaceAbout>> = {
  // Verona and the Dolomites
  "piazza-bra": {
    text: "הכיכר הציבורית הגדולה בוורונה, במרכז ההיסטורי. בצפונה עומדת הזירה הרומית, ולאורכה הליסטון, טיילת הולכי הרגל של העיר.",
    sources: [wiki("Piazza Bra", "Piazza_Bra")],
  },
  castelvecchio: {
    text: "טירה בוורונה, מבנה הצבא החשוב של שושלת סקליגרי ששלטה בעיר בימי הביניים. היום שוכן בה מוזיאון קסטלווקיו.",
    sources: [wiki("Castelvecchio (Verona)", "Castelvecchio_(Verona)")],
  },
  adige: {
    text: "הנהר השני באורכו באיטליה, אחרי הפו. הוא יורד מדרום טירול וזורם 410 ק״מ דרך צפון־מזרח איטליה עד הים האדריאטי.",
    sources: [wiki("Adige", "Adige")],
  },
  lungolago: {
    text: "ריווה היא עיירה בקצה הצפוני של אגם גארדה. על שפת האגם עומדת הרוקה, מבצר מימי הביניים מוקף תעלה.",
    sources: [wiki("Riva del Garda", "Riva_del_Garda")],
  },
  mag: {
    text: "המוזיאון העירוני של ריווה שוכן ברוקה, מבצר מימי הביניים על שפת האגם, מוקף תעלה עם גשר נע.",
    sources: [
      wiki("Riva del Garda", "Riva_del_Garda"),
      { name: "MAG Museo Alto Garda", url: "https://www.museoaltogarda.it/en/", checkedAt: CHECKED },
    ],
  },
  varone: {
    text: "זוג מפלים שנופלים לתוך מערה אנכית, כשלושה ק״מ צפון־מערבית לקצה הצפוני של אגם גארדה ולריווה.",
    sources: [wiki("Cascate del Varone", "Cascate_del_Varone")],
  },
  ortisei: {
    text: "עיירה של כ־4,600 תושבים בעמק גרדנה שבדולומיטים, בדרום טירול.",
    sources: [wiki("Urtijëi", "Urtij%C3%ABi")],
  },
  gherdeina: {
    text: "המוזיאון המקומי של גרדנה, שנפתח ב־1960 באורטייזי. יש בו ממצאים גאולוגיים וארכאולוגיים מהאזור, ואוסף של פסלי עץ וצעצועים.",
    sources: [wiki("Museum Gherdëina", "Museum_Gherd%C3%ABina"), wiki("Urtijëi", "Urtij%C3%ABi")],
  },
  compatsch: {
    text: "קומפאטש יושבת על סייזר אלם, רמה בדולומיטים והאחו האלפיני הגבוה הגדול באירופה. יעד מרכזי לסקי ולהליכה.",
    sources: [wiki("Seiser Alm", "Seiser_Alm")],
  },
  // Austria
  hallstatt: {
    text: "עיירה קטנה באוסטריה עילית, בין החוף הדרום־מערבי של אגם הלשטט למדרונות התלולים של הדכשטיין, באזור זלצקמרגוט.",
    sources: [wiki("Hallstatt", "Hallstatt")],
  },
  gosausee: {
    text: "שלושה אגמים בחלק האלפיני של אוסטריה עילית, ליד העיירה גוזאו. סביבם הרי הדכשטיין, שהקרחונים שלהם עיצבו את הנוף.",
    sources: [wiki("Gosauseen", "Gosauseen")],
  },
  "haus-der-natur": {
    text: "המוזיאון לטבע ולטכנולוגיה של זלצבורג, לפי האתר המוזיאון הפופולרי בעיר, עם יותר מ־7,000 מ״ר של תצוגות.",
    sources: [{ name: "Haus der Natur", url: "https://www.hausdernatur.at/en/", checkedAt: CHECKED }],
  },
  "gollinger-wasserfall": {
    text: "מפל בגובה 76 מטר בהרי ברכטסגדן, ליד העיירה גולינג. הוא מוכרז כמונומנט טבע.",
    sources: [wiki("Golling an der Salzach", "Golling_an_der_Salzach")],
  },
  "salzwelten-hallein": {
    text: "מכרה מלח תת־קרקעי מעל האליין, שנכרה יותר מ־2,600 שנה. מאז מלחמת העולם הראשונה הוא מוזיאון, וידוע במגלשות העץ הארוכות בין המפלסים.",
    sources: [wiki("Hallein Salt Mine", "Hallein_Salt_Mine")],
  },
  "zell-am-see": {
    text: "עיירה על דלתא קטנה שבולטת לתוך אגם צל, אגם קטן באלפים באורך 4 ק״מ. אחד מאתרי הנופש החשובים באוסטריה, בקיץ ובחורף.",
    sources: [wiki("Lake Zell", "Lake_Zell"), wiki("Zell am See", "Zell_am_See")],
  },
  "alpentherme-gastein": {
    text: "מרחצאות בבאד הופגשטיין שבעמק גשטיין, עם שישה ״עולמות״ שונים, לפי האתר.",
    sources: [{ name: "Alpentherme Gastein", url: "https://www.alpentherme.com/en", checkedAt: CHECKED }],
  },
};
