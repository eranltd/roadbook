/** Calendar helpers. Dates are parsed as local calendar days, never as UTC midnight. */

const DOW = ["יום ראשון", "יום שני", "יום שלישי", "יום רביעי", "יום חמישי", "יום שישי", "שבת"] as const;

const MONTHS = [
  "בינואר",
  "בפברואר",
  "במרץ",
  "באפריל",
  "במאי",
  "ביוני",
  "ביולי",
  "באוגוסט",
  "בספטמבר",
  "באוקטובר",
  "בנובמבר",
  "בדצמבר",
] as const;

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function inclusiveDays(start: string, end: string): number {
  const ms = parseISODate(end).getTime() - parseISODate(start).getTime();
  return Math.round(ms / 86_400_000) + 1;
}

const DOW_SHORT = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "שבת"] as const;

export function weekdayName(iso: string): string {
  return DOW[parseISODate(iso).getDay()] ?? "";
}

export function shortWeekday(iso: string): string {
  return DOW_SHORT[parseISODate(iso).getDay()] ?? "";
}

export function addDays(iso: string, days: number): string {
  const d = parseISODate(iso);
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function shortDate(iso: string): string {
  const d = parseISODate(iso);
  return `${d.getDate()}.${d.getMonth() + 1}`;
}

/** Local shops. Sunday is the closure that matters in Italy; the warning follows the date. */
export function italySundayClosure(iso: string): string | null {
  if (parseISODate(iso).getDay() !== 0) return null;
  return "יום ראשון. באיטליה רוב החנויות והסופרים סגורים.";
}

/** Numeric run kept separate so the UI can pin it LTR inside Hebrew. */
export function rangeParts(start: string, end: string): { numeric: string; rest: string } {
  const a = parseISODate(start);
  const b = parseISODate(end);
  const month = MONTHS[a.getMonth()] ?? "";
  if (a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()) {
    return { numeric: `${a.getDate()}–${b.getDate()}`, rest: `${month} ${a.getFullYear()}` };
  }
  const monthB = MONTHS[b.getMonth()] ?? "";
  return {
    numeric: `${a.getDate()} ${month} – ${b.getDate()} ${monthB}`,
    rest: String(b.getFullYear()),
  };
}
