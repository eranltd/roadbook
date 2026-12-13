import { useEffect, useId, useRef, useState } from "react";
import { dateRange } from "../copy/format";
import { he } from "../copy/he";
import { basePhoto } from "../data/photos";
import type { TripEntry } from "../data/trips/types";
import { addDays, isIsoDate } from "../domain/calendar";
import type { IsoDate } from "../domain/types";
import { readStart } from "../lib/tripStart";
import { Check } from "../ui/icons";
import { PhotoImage } from "../ui/PhotoImage";
import { MAX_ADULTS, MAX_CHILDREN, MAX_CHILD_AGE, type TripPrefs } from "./prefs";

const copy = he.picker;

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
  format = String,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
}) {
  const button =
    "press grid size-11 place-items-center rounded-full border border-line-3 text-title-sm text-ink disabled:opacity-35";
  return (
    <div role="group" aria-label={label} className="flex items-center justify-between gap-3 py-2">
      <span className="text-body text-ink">{label}</span>
      <span className="flex items-center gap-2">
        <button
          type="button"
          className={button}
          aria-label={copy.less(label)}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          −
        </button>
        <output aria-live="polite" className="font-num min-w-16 text-center text-body font-semibold text-ink">
          {format(value)}
        </output>
        <button
          type="button"
          className={button}
          aria-label={copy.more(label)}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </span>
    </div>
  );
}

type SetupSheetProps = {
  trips: readonly TripEntry[];
  initial: TripPrefs | null;
  /** The trip to preselect: the one on screen, or a shared link's on first open. */
  suggested: string | null;
  /** Only an edit can be closed; the first setup must be saved. */
  onClose?: () => void;
  onSave: (prefs: TripPrefs, start: IsoDate) => void;
};

/**
 * Destination, dates and travellers. The first time it is the whole page (a welcome, not a drawer over nothing);
 * after that it opens over the app from עוד or the header: a sheet from the bottom on a phone, a centred dialog
 * on a wider screen. The save button sits in a footer that never scrolls away.
 */
export function SetupSheet({ trips, initial, suggested, onClose, onSave }: SetupSheetProps) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const [slug, setSlug] = useState(suggested ?? initial?.slug ?? trips[0]?.slug ?? "");
  const entry = trips.find((item) => item.slug === slug) ?? trips[0];
  const [starts, setStarts] = useState<Record<string, IsoDate>>({});
  const start = entry ? (starts[entry.slug] ?? readStart(entry.trip.id) ?? entry.trip.start) : "";
  const [adults, setAdults] = useState(initial?.adults ?? 2);
  const [ages, setAges] = useState<number[]>(initial?.childAges ?? []);

  useEffect(() => {
    panel.current?.querySelector<HTMLElement>("h1")?.focus();
  }, []);

  // Keep focus inside the dialog; Esc closes an edit. The first-open page is an ordinary page.
  useEffect(() => {
    if (!onClose) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const focusable = [...panel.current.querySelectorAll<HTMLElement>("button:not(:disabled), input, a[href]")];
      const first = focusable[0];
      const last = focusable.at(-1);
      const inside = panel.current.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!entry) return null;
  const end = addDays(start, entry.trip.days.length - 1);
  const range = dateRange(start, end);

  const fields = (
    <>
      <p className="hand mt-3 text-center text-script">{copy.hello}</p>
      <h1 id={titleId} tabIndex={-1} className="headline text-center text-display outline-none">
        {copy.title}
      </h1>
      <p className="mt-1 text-center text-small text-ink-2">{copy.sub}</p>

      <fieldset className="mt-5">
        <legend className="headline text-lead">{copy.destination}</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {trips.map((item) => {
            const photo = basePhoto(item.photoBaseId);
            const on = item.slug === entry.slug;
            return (
              <label
                key={item.slug}
                className={`card relative block cursor-pointer overflow-hidden ${on ? "ring-2 ring-brand" : ""}`}
              >
                <input
                  type="radio"
                  name="trip"
                  value={item.slug}
                  checked={on}
                  onChange={() => setSlug(item.slug)}
                  className="sr-only"
                />
                {photo && <PhotoImage photo={photo} width={240} height={240} alt="" className="aspect-[4/3] w-full" />}
                <span className="flex items-start justify-between gap-1 p-2.5">
                  <span>
                    <span className="headline block text-body text-ink">{item.title}</span>
                    <span className="block text-caption text-ink-3">{copy.nights(item.trip.days.length - 1)}</span>
                  </span>
                  {on && <Check className="size-4.5 shrink-0 text-brand" strokeWidth={2.6} aria-hidden="true" />}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className="headline text-lead">{copy.start}</span>
        <input
          type="date"
          value={start}
          onChange={(event) => {
            if (isIsoDate(event.target.value)) setStarts((all) => ({ ...all, [entry.slug]: event.target.value }));
          }}
          className="font-num mt-2 block min-h-12 w-full rounded-tile border border-line-2 bg-surface px-3.5 text-control text-ink focus:border-brand"
        />
      </label>
      <p className="mt-1.5 text-small text-ink-2">
        {copy.ends(`${range.days ?? ""} ${range.rest}`.trim())} · {copy.nights(entry.trip.days.length - 1)}
      </p>

      <fieldset className="mt-5">
        <legend className="headline text-lead">{copy.travelers}</legend>
        <div className="mt-1 divide-y divide-line">
          <Stepper label={copy.adults} value={adults} min={1} max={MAX_ADULTS} onChange={setAdults} />
          <Stepper
            label={copy.children}
            value={ages.length}
            min={0}
            max={MAX_CHILDREN}
            onChange={(count) => setAges((all) => (count > all.length ? [...all, 5] : all.slice(0, count)))}
          />
          {ages.map((age, index) => (
            <Stepper
              key={index}
              label={copy.childAge(index + 1)}
              value={age}
              min={0}
              max={MAX_CHILD_AGE}
              format={copy.years}
              onChange={(next) => setAges((all) => all.map((value, i) => (i === index ? next : value)))}
            />
          ))}
        </div>
      </fieldset>
    </>
  );
  const actions = (
    <>
      <button
        type="button"
        onClick={() => onSave({ v: 1, slug: entry.slug, adults, childAges: ages }, start)}
        className="press flex min-h-12 w-full items-center justify-center rounded-chip bg-brand px-5 text-body font-semibold text-on-brand"
      >
        {copy.save}
      </button>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="press mt-2 flex min-h-11 w-full items-center justify-center text-small text-ink-2"
        >
          {copy.close}
        </button>
      )}
    </>
  );

  if (!onClose) {
    return (
      <main aria-labelledby={titleId} className="min-h-dvh px-4 py-8 sm:grid sm:place-items-center sm:py-12">
        <div
          ref={panel}
          className="sheet-in mx-auto w-full max-w-lg sm:rounded-[1.75rem] sm:border sm:border-line sm:bg-bg sm:px-7 sm:py-8 sm:shadow-[var(--shadow-card)]"
        >
          {fields}
          <div className="mt-6">{actions}</div>
        </div>
      </main>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/25 sm:items-center sm:p-6">
      {/* A tap on the dimmed app behind closes the edit, as Esc does. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="sheet-in relative flex max-h-[94dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[1.75rem] bg-bg shadow-[var(--shadow-card)] sm:max-h-[min(90dvh,52rem)] sm:rounded-[1.75rem]"
      >
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-3 pb-4">
          <span aria-hidden="true" className="mx-auto block h-1 w-10 rounded-full bg-line-3 sm:hidden" />
          {fields}
        </div>
        <div className="safe-bottom border-t border-line bg-bg px-5 pt-3 pb-4">{actions}</div>
      </div>
    </div>
  );
}
