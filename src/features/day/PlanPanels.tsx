import type { DatedDay } from "../../domain/itinerary";
import type { PlanStop } from "../../domain/types";
import { he } from "../../copy/he";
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
        <Panel hero eyebrow={he.day.main.eyebrow} title={he.day.main.title}>
          <p className="text-body leading-relaxed text-ink-2">{day.main.detail}</p>
          <p className="mt-3 text-small text-ink">
            <span className="micro me-2">{he.day.drive}</span>
            <DriveText drive={day.drive} />
          </p>
        </Panel>
      </div>
      <div className="mt-3 grid gap-3">
        <Panel eyebrow={he.day.alt.eyebrow} title={he.day.alt.title}>
          <Stop stop={day.alt} />
        </Panel>
        <Panel eyebrow={he.day.rain.eyebrow} title={he.day.rain.title}>
          <Stop stop={day.rain} />
        </Panel>
      </div>
    </>
  );
}
