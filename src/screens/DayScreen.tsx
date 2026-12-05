import { useEffect, useRef } from "react";
import { clampDay, datedDays, type DatedDay } from "../data/days";
import { SAMPLE_TRIP } from "../data/sampleTrip";
import { Chip, Container, Panel, SectionTitle } from "../components/ui";

function childLabel(id: string): string {
  return SAMPLE_TRIP.children.find((child) => child.id === id)?.label ?? id;
}

function Drive({ day }: { day: DatedDay }) {
  if (day.transfer) return <span>{day.transfer}</span>;
  if (day.driveMinutes === 0) return <span>ברגל מהבסיס</span>;
  return (
    <span>
      <span className="font-num" dir="ltr">
        {day.driveMinutes}
      </span>{" "}
      דק׳ מהבסיס
    </span>
  );
}

export function DayScreen({ day, onDay, start }: { day: number; onDay: (index: number) => void; start: string }) {
  const plan = datedDays(start);
  const index = clampDay(day, plan.length);
  const current = plan[index] ?? plan[0];
  const rail = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = rail.current?.querySelector<HTMLElement>("[data-current='true']");
    el?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [index]);

  if (!current) return null;

  return (
    <Container className="pt-5">
      <SectionTitle
        as="h1"
        id="page-title"
        eyebrow={current.baseName}
        title="סדר היום"
        size="lg"
        sub="עיקרית, חלופה, וגשם. ארוחת הערב במקום שבו היום נגמר."
      />

      <ol
        ref={rail}
        aria-label="ימי הטיול"
        className="no-scrollbar -mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1"
      >
        {plan.map((item) => {
          const on = item.index === index;
          return (
            <li key={item.iso} className="snap-start">
              <button
                type="button"
                data-current={on ? "true" : "false"}
                aria-pressed={on}
                aria-label={`${item.weekday} ${item.dateLabel}`}
                onClick={() => onDay(item.index)}
                className={`grid h-[64px] w-[68px] place-items-center rounded-tile border ${on ? "border-desk bg-desk/10 text-ink" : "border-line bg-surface-2 text-ink-2"}`}
              >
                <span className="font-num text-[15px] font-bold leading-none" dir="ltr">
                  {item.dateLabel}
                </span>
                <span className="text-[12px]">{item.weekdayShort}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="mt-4 text-[14px] text-ink-2">
        {current.weekday}
        <span className="mx-1.5 text-ink-3">·</span>
        <span className="font-num" dir="ltr">
          {current.dateLabel}
        </span>
      </p>
      <h2 className="headline mt-1 text-[30px] text-ink">{current.main.title}</h2>

      {current.closure && (
        <p className="mt-3 rounded-tile border border-wait/40 bg-wait/10 px-3 py-2.5 text-[14px] leading-snug text-wait">
          {current.closure}
        </p>
      )}

      <div className="mt-4">
        <Panel hero eyebrow="התוכנית" title="עיקרית">
          <p className="text-[15.5px] leading-relaxed text-ink-2">{current.main.detail}</p>
          <p className="mt-3 text-[14px] text-ink">
            <span className="micro me-2">נסיעה</span>
            <Drive day={current} />
          </p>
        </Panel>
      </div>

      <div className="mt-3 grid gap-3">
        <Panel eyebrow="אם לא" title="חלופה">
          <p className="text-[15px] font-semibold text-ink">{current.alt.title}</p>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{current.alt.detail}</p>
        </Panel>
        <Panel eyebrow="אם יורד" title="גשם">
          <p className="text-[15px] font-semibold text-ink">{current.rain.title}</p>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{current.rain.detail}</p>
        </Panel>
      </div>

      <section className="mt-5" aria-labelledby="naps-title">
        <h3 id="naps-title" className="micro">
          שנת צהריים
        </h3>
        <ul className="mt-2 grid gap-2">
          {current.naps.map((nap) => (
            <li key={nap.childId} className="tile flex items-center justify-between gap-3 px-3 py-3">
              <span className="text-[15px] font-semibold text-ink">{childLabel(nap.childId)}</span>
              <span className="font-num text-[14px] text-ink-2" dir={/[\u0590-\u05FF]/.test(nap.window) ? undefined : "ltr"}>
                {nap.window}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-5" aria-labelledby="meals-title">
        <h3 id="meals-title" className="micro">
          ארוחות
        </h3>
        <dl className="mt-2 tile px-3 py-1">
          {(
            [
              ["בוקר", current.meals.breakfast],
              ["צהריים", current.meals.lunch],
              ["ערב", current.meals.dinner],
            ] as const
          ).map(([slot, where]) => (
            <div key={slot} className="flex items-baseline justify-between gap-3 border-b border-line py-3 last:border-b-0">
              <dt className="text-[14px] text-ink-3">{slot}</dt>
              <dd className="text-end text-[14.5px] text-ink">{where}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-5 flex flex-wrap items-center gap-2 text-[12.5px] text-ink-3">
        <Chip tone="people">נתוני דוגמה</Chip>
        תוכנית לדוגמה, לא המלצה של משפחה.
      </p>
    </Container>
  );
}
