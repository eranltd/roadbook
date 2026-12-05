import { SAMPLE_TRIP } from "../data/sampleTrip";
import { inclusiveDays, rangeParts, weekdayName } from "../lib/dates";
import { Chip, Container, HeroTitle, Panel, SectionTitle, StatTile } from "../components/ui";

const PRINCIPLES = [
  {
    title: "לכל בת בנפרד",
    text: "ירוק, צהוב או אדום. גיל מינימום, עגלה, ושנת צהריים — לא תג כללי של «מתאים למשפחות».",
  },
  {
    title: "מי אמר את זה",
    text: "שם של מי שהמליץ, לא כוכב עם מספר. מה שמשפחה אמרה נשאר לחוד ממה שנבדק או שלא אומת.",
  },
  {
    title: "שלוש תוכניות ליום",
    text: "עיקרית, חלופה, וגשם. חלון שנת צהריים, ארוחות, וזמן נסיעה מהבסיס. ארוחת ערב הולכת לאן שהיום נגמר.",
  },
];

export function RouteScreen() {
  const { numeric, rest } = rangeParts(SAMPLE_TRIP.start, SAMPLE_TRIP.end);
  const days = inclusiveDays(SAMPLE_TRIP.start, SAMPLE_TRIP.end);
  const sameDay = weekdayName(SAMPLE_TRIP.start) === weekdayName(SAMPLE_TRIP.end);

  return (
    <Container className="pt-6">
      <HeroTitle
        id="page-title"
        eyebrow="משפחות ישראליות · אירופה בנהיגה"
        line1="החבר לדרך"
        line2="שמכיר את המקום"
        sub="המלצה עם שם. תוכנית ליום, לגשם, ולשנת הצהריים."
      />

      <div className="mt-6">
        <Panel
          hero
          id="trip"
          eyebrow="טיול לדוגמה"
          title={SAMPLE_TRIP.title}
          sub={sameDay ? `${weekdayName(SAMPLE_TRIP.start)} עד ${weekdayName(SAMPLE_TRIP.end)}` : undefined}
          badge={<Chip tone="people">דוגמה</Chip>}
          info="טיול לדוגמה בלבד: משפחה עם שתי בנות, בנות 5 ו־2, טסים לוורונה וממשיכים לאגם גארדה ואז לדולומיטים. אין כאן פרטים של משפחה אמיתית, והבינה לא המציאה את המקומות."
          infoLabel="מה זה נתוני הדוגמה"
        >
          <p className="flex flex-wrap items-baseline gap-x-2 text-ink">
            <span className="font-num text-[28px] leading-none font-bold tracking-[-0.03em]" dir="ltr">
              {numeric}
            </span>
            <span className="text-[15px] text-ink-2">{rest}</span>
          </p>
          <ol className="mt-4">
            {SAMPLE_TRIP.bases.map((base, i) => {
              const last = i === SAMPLE_TRIP.bases.length - 1;
              return (
                <li key={base.id} className="grid grid-cols-[22px_minmax(0,1fr)] gap-3">
                  <div className="flex flex-col items-center">
                    <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-desk shadow-[0_0_10px_var(--desk-glow)]" />
                    {!last && <span className="my-1 w-px flex-1 bg-line-3" />}
                  </div>
                  <div className={last ? "" : "pb-4"}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="headline text-[22px] text-ink">{base.name}</span>
                      <span className="micro">{base.role}</span>
                    </div>
                    <p className="font-num mt-0.5 text-[12px] text-ink-3" dir="ltr">
                      {base.local}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-4 flex flex-wrap gap-2">
            {SAMPLE_TRIP.children.map((child) => (
              <Chip key={child.id} tone="neutral">
                {child.label}
              </Chip>
            ))}
            <Chip tone="ghost">נתוני דוגמה</Chip>
          </div>
        </Panel>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatTile label="ימים" value={String(days)} />
        <StatTile label="בסיסים" value={String(SAMPLE_TRIP.bases.length)} />
        <StatTile label="בנות" value={String(SAMPLE_TRIP.children.length)} />
      </div>

      <section className="mt-28" aria-labelledby="principles-title">
        <SectionTitle id="principles-title" eyebrow="השיטה" title="מה שונה כאן" size="md" />
        <ol className="mt-4 grid gap-2">
          {PRINCIPLES.map((item, i) => (
            <li key={item.title} className="tile px-4 py-3">
              <p className="flex items-baseline gap-2">
                <span className="font-num text-[12px] font-semibold text-desk">{String(i + 1).padStart(2, "0")}</span>
                <span className="headline text-[20px] text-ink">{item.title}</span>
              </p>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="mt-6 mb-2 text-[12.5px] leading-relaxed text-ink-3">
        נתוני דוגמה · אוגוסט 2027 · לא משפחה אמיתית. הבינה מסדרת. היא לא ממציאה.
      </p>
    </Container>
  );
}
