import { useTrip } from "../app/TripContext";
import { shoppingDaysClosed } from "../domain/itinerary";
import { rangeParts, shortDate, shortWeekday, weekdayName } from "../lib/dates";
import { childLabel } from "../lib/format";
import { hashFor } from "../lib/nav";
import { Chip, Container, HeroTitle, Panel, StatTile } from "../components/ui";

export function RouteScreen() {
  const { trip, itinerary } = useTrip();
  const { start, end, days } = itinerary;
  const { numeric, rest } = rangeParts(start, end);
  const shoppingClosed = shoppingDaysClosed(itinerary);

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
          eyebrow={trip.sample ? "טיול לדוגמה" : undefined}
          title={trip.title}
          sub={`${weekdayName(start)} עד ${weekdayName(end)}`}
          badge={trip.sample ? <Chip tone="people">דוגמה</Chip> : undefined}
          info={trip.sample?.note}
          infoLabel="מה זה נתוני הדוגמה"
        >
          <p className="flex flex-wrap items-baseline gap-x-2 text-ink">
            <span className="font-num text-[28px] leading-none font-bold tracking-[-0.03em]" dir="ltr">
              {numeric}
            </span>
            <span className="text-[15px] text-ink-2">{rest}</span>
          </p>
          <ol className="mt-4">
            {trip.bases.map((base, i) => {
              const last = i === trip.bases.length - 1;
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
            {trip.children.map((child) => (
              <Chip key={child.id} tone="neutral">
                {childLabel(child, start)}
              </Chip>
            ))}
            {trip.sample && <Chip tone="ghost">נתוני דוגמה</Chip>}
          </div>
        </Panel>
      </div>

      {shoppingClosed.length > 0 && (
        <p className="mt-3 rounded-tile border border-wait/40 bg-wait/10 px-3 py-2.5 text-[14px] leading-snug text-wait">
          יום הקניות יוצא ביום שהחנויות סגורות ({shoppingClosed.map((day) => shortDate(day.date)).join(", ")}).
        </p>
      )}

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatTile label="ימים" value={String(days.length)} />
        <StatTile label="בסיסים" value={String(trip.bases.length)} />
        <StatTile label="ילדים" value={String(trip.children.length)} />
      </div>

      <section className="mt-16" aria-labelledby="days-title">
        <h2 id="days-title" className="headline text-[28px]">
          הימים
        </h2>
        <p className="mt-1.5 text-[14.5px] leading-snug text-ink-2">עיקרית בכל שורה. ביום עצמו יש גם חלופה וגשם.</p>
        <div className="mt-4 grid gap-5">
          {trip.bases.map((base) => (
            <div key={base.id}>
              <p className="kicker mb-2">{base.name}</p>
              <ol className="grid gap-2">
                {days
                  .filter((day) => day.base.id === base.id)
                  .map((day) => (
                    <li key={day.date}>
                      <a
                        href={hashFor("day", day.index)}
                        className="tile flex min-h-[64px] items-center gap-3 px-3 py-3"
                      >
                        <span className="w-12 shrink-0 text-center">
                          <span className="font-num block text-[15px] font-bold text-desk" dir="ltr">
                            {shortDate(day.date)}
                          </span>
                          <span className="mt-0.5 block text-[12px] text-ink-3">{shortWeekday(day.date)}</span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15.5px] font-semibold leading-snug text-ink">
                            {day.main.title}
                          </span>
                          {day.closure && <span className="mt-1 block text-[12.5px] text-wait">חנויות סגורות</span>}
                        </span>
                      </a>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {trip.sample && (
        <p className="mt-6 mb-2 text-[12.5px] leading-relaxed text-ink-3">
          נתוני דוגמה · לא משפחה אמיתית. הבינה מסדרת. היא לא ממציאה.
        </p>
      )}
    </Container>
  );
}
