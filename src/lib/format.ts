import { ageOn } from "../domain/calendar";
import type { Closure } from "../domain/closures";
import type { HolidayId } from "../domain/holidays";
import type { Child, IsoDate } from "../domain/types";

/** "בת 5" / "בן 3", as of a given day. */
export function childLabel(child: Child, on: IsoDate): string {
  return `${child.gender === "girl" ? "בת" : "בן"} ${ageOn(child.birthDate, on)}`;
}

/** "20 דק׳", "שעה ו־15 דק׳", "שעתיים". */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} דק׳`;
  const hoursText = hours === 1 ? "שעה" : hours === 2 ? "שעתיים" : `${hours} שעות`;
  return rest === 0 ? hoursText : `${hoursText} ו־${rest} דק׳`;
}

export function formatKm(km: number): string {
  const rounded = Math.round(km * 10) / 10;
  if (rounded === 0) return "פחות מ־100 מ׳";
  return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)} ק״מ`;
}

const HOLIDAY_NAME: Record<HolidayId, string> = {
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
};

export function closureText(closure: Closure): string {
  switch (closure.kind) {
    case "holiday":
      return `${HOLIDAY_NAME[closure.holiday]}, חג לאומי. רוב החנויות והסופרים סגורים.`;
    case "sunday":
      return "יום ראשון. באיטליה רוב החנויות והסופרים סגורים.";
  }
}
