import type { CSSProperties } from "react";
import type { DatedDay } from "../../domain/itinerary";
import type { PlanStop } from "../../domain/types";
import { he } from "../../copy/he";
import { Car, CloudRain, Footprints, Route, Signpost } from "../../ui/icons";
import { Panel } from "../../ui/Panel";
import { DriveText } from "./DriveText";

function Stop({ stop }: { stop: PlanStop }) {
  return (
    <>
      <p className="text-body font-medium text-ink">{stop.title}</p>
      <p className="mt-1 text-small text-ink-2">{stop.detail}</p>
    </>
  );
}

/** The main plan, then the fallback and the rain plan, rising in one after the other. */
export function PlanPanels({ day }: { day: DatedDay }) {
  const DriveIcon = day.drive.kind === "walk" ? Footprints : Car;
  return (
    <div className="mt-5 grid gap-3">
      <div className="rise">
        <Panel featured icon={Route} title={he.day.main.title}>
          <p className="text-body text-ink-2">{day.main.detail}</p>
          <p className="well mt-3 flex items-center gap-2 px-3 py-2.5 text-small text-ink">
            <DriveIcon className="size-4.5 shrink-0 text-brand" aria-hidden="true" />
            <span className="sr-only">{he.day.drive}: </span>
            <DriveText drive={day.drive} />
          </p>
        </Panel>
      </div>
      <div className="rise" style={{ "--i": 1 } as CSSProperties}>
        <Panel icon={Signpost} title={he.day.alt.title}>
          <Stop stop={day.alt} />
        </Panel>
      </div>
      <div className="rise" style={{ "--i": 2 } as CSSProperties}>
        <Panel icon={CloudRain} title={he.day.rain.title}>
          <Stop stop={day.rain} />
        </Panel>
      </div>
    </div>
  );
}
