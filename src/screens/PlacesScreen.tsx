import { Chip, Container, SectionTitle } from "../components/ui";

const RANK = [
  { n: "01", title: "מקור עם שם", text: "קודם מי המליץ. שני שמות מנצחים מקור אחד." },
  { n: "02", title: "התאמה לבנות", text: "אחר כך ירוק לפני צהוב לפני אדום, לכל בת." },
  { n: "03", title: "מרחק מהבסיס", text: "ובסוף מי קרוב יותר. אוכל נשאר בתחתית האזור." },
];

const FITS = [
  { tone: "up" as const, dot: "bg-up", title: "מתאים", text: "גיל, עגלה, וקצב שמתאימים." },
  { tone: "wait" as const, dot: "bg-wait", title: "בהסתייגות", text: "אפשרי, עם הערה: שינה, עגלה, או משך." },
  { tone: "down" as const, dot: "bg-down", title: "לא מתאים", text: "צעיר מדי, או בלי דרך סבירה עם עגלה." },
];

const SOURCES = [
  { tone: "people" as const, title: "ממשפחה", text: "נאמר בשם. זה מה שמדרגים." },
  { tone: "neutral" as const, title: "נבדק", text: "נמצא במדריך או באתר. מסומן, לא מעורבב." },
  { tone: "ghost" as const, title: "לא אומת", text: "עוד לא נבדק. נשאר עם התווית הזו." },
];

const FILTERS = ["עגלה", "גן משחקים", "שירותים", "החתלה", "חניה", "אוכל במקום", "מקורה", "בחוץ", "שבת", "ראשון"];

export function PlacesScreen() {
  return (
    <Container className="pt-6">
      <SectionTitle
        as="h1"
        id="page-title"
        eyebrow="הבנק"
        title="בנק המקומות"
        size="lg"
        sub="קודם אזור. בתוכו: מי המליץ, אחר כך ההתאמה, אחר כך המרחק."
      />

      <ol className="mt-5 grid gap-2">
        {RANK.map((step) => (
          <li key={step.n} className="tile flex items-start gap-3 px-4 py-3">
            <span className="font-num text-[13px] font-semibold text-desk">{step.n}</span>
            <span>
              <span className="block text-[16px] font-semibold text-ink">{step.title}</span>
              <span className="mt-0.5 block text-[14px] leading-snug text-ink-2">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>

      <section className="mt-5" aria-labelledby="fit-title">
        <h2 id="fit-title" className="headline text-[22px]">
          התאמה
        </h2>
        <ul className="mt-3 grid gap-2">
          {FITS.map((fit) => (
            <li key={fit.title} className="tile px-4 py-3">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${fit.dot}`} />
                <Chip tone={fit.tone}>{fit.title}</Chip>
              </div>
              <p className="mt-1.5 text-[14px] leading-snug text-ink-2">{fit.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-5" aria-labelledby="source-title">
        <h2 id="source-title" className="headline text-[22px]">
          מקור
        </h2>
        <ul className="mt-3 grid gap-2">
          {SOURCES.map((source) => (
            <li key={source.title} className="tile px-4 py-3">
              <Chip tone={source.tone}>{source.title}</Chip>
              <p className="mt-2 text-[14px] leading-snug text-ink-2">{source.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-5" aria-labelledby="filters-title">
        <h2 id="filters-title" className="micro">
          סינון מעשי
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {FILTERS.map((name) => (
            <li key={name}>
              <Chip tone="ghost">{name}</Chip>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
