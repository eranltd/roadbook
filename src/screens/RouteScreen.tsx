import { datedDays, shoppingOnSunday } from "../data/days";
import { SAMPLE_TRIP } from "../data/sampleTrip";
import { addDays, inclusiveDays, rangeParts, weekdayName } from "../lib/dates";
import { hashFor } from "../lib/nav";
import { Chip, Container, HeroTitle, Panel, StatTile } from "../components/ui";

export function RouteScreen({ start }: { start: string }) {
  const end = addDays(start, 14);
  const { numeric, rest } = rangeParts(start, end);
  const days = inclusiveDays(start, end);
  const plan = datedDays(start);
  const sameDay = weekdayName(start) === weekdayName(end);
  const shopping = shoppingOnSunday(start);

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

      {shopping.length > 0 && (
        <p className="mt-3 rounded-tile border border-wait/40 bg-wait/10 px-3 py-2.5 text-[14px] leading-snug text-wait">
          יום הקניות יוצא ביום ראשון ({shopping.map((day) => day.dateLabel).join(", ")}). באיטליה הסופרים סגורים.
        </p>
      )}

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatTile label="ימים" value={String(days)} />
        <StatTile label="בסיסים" value={String(SAMPLE_TRIP.bases.length)} />
        <StatTile label="בנות" value={String(SAMPLE_TRIP.children.length)} />
      </div>

      <section className="mt-16" aria-labelledby="days-title">
        <h2 id="days-title" className="headline text-[28px]">
          הימים
        </h2>
        <p className="mt-1.5 text-[14.5px] leading-snug text-ink-2">עיקרית בכל שורה. ביום עצמו יש גם חלופה וגשם.</p>
        <div className="mt-4 grid gap-5">
          {SAMPLE_TRIP.bases.map((base) => (
            <div key={base.id}>
              <p className="kicker mb-2">{base.name}</p>
              <ol className="grid gap-2">
                {plan
                  .filter((d) => d.baseId === base.id)
                  .map((d) => (
                    <li key={d.iso}>
                      <a
                        href={hashFor("day", d.index)}
                        className="tile flex min-h-[64px] items-center gap-3 px-3 py-3"
                      >
                        <span className="w-12 shrink-0 text-center">
                          <span className="font-num block text-[15px] font-bold text-desk" dir="ltr">
                            {d.dateLabel}
                          </span>
                          <span className="mt-0.5 block text-[12px] text-ink-3">{d.weekdayShort}</span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15.5px] font-semibold leading-snug text-ink">{d.main.title}</span>
                          {d.closure && <span className="mt-1 block text-[12.5px] text-wait">חנויות סגורות</span>}
                        </span>
                      </a>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-6 mb-2 text-[12.5px] leading-relaxed text-ink-3">
        נתוני דוגמה · אוגוסט 2027 · לא משפחה אמיתית. הבינה מסדרת. היא לא ממציאה.
      </p>
    </Container>
  );
}
