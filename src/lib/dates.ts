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

export function weekdayName(iso: string): string {
  return DOW[parseISODate(iso).getDay()] ?? "";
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
