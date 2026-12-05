import type { DatedDay } from "../../domain/itinerary";
import type { PlanStop } from "../../domain/types";
import { Panel } from "../../ui/Panel";
import { DriveText } from "./DriveText";

function Stop({ stop }: { stop: PlanStop }) {
  return (
    <>
      <p className="text-body font-semibold text-ink">{stop.title}</p>
      <p className="mt-1.5 text-small leading-relaxed text-ink-2">{stop.detail}</p>
    </>
  );
}

/** The main plan, then the fallback and the rain plan. */
export function PlanPanels({ day }: { day: DatedDay }) {
  return (
    <>
      <div className="mt-4">
        <Panel hero eyebrow="התוכנית" title="עיקרית">
          <p className="text-body leading-relaxed text-ink-2">{day.main.detail}</p>
          <p className="mt-3 text-small text-ink">
            <span className="micro me-2">נסיעה</span>
            <DriveText drive={day.drive} />
          </p>
        </Panel>
      </div>
      <div className="mt-3 grid gap-3">
        <Panel eyebrow="אם לא" title="חלופה">
          <Stop stop={day.alt} />
        </Panel>
        <Panel eyebrow="אם יורד" title="גשם">
          <Stop stop={day.rain} />
        </Panel>
      </div>
    </>
  );
}
