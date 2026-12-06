import type { CSSProperties } from "react";
import { he } from "../../copy/he";
import { ROUTE_STOPS } from "../../data/maps/places";
import { frameSize, project, toPercent } from "../../data/maps/project";
import { AREAS } from "../../data/research/stays";
import { MapLayers } from "./MapLayers";

const FRAME = "region";

// Where each label sits around its stop, so none covers the line or the lake.
const LABEL_SIDE: Record<string, string> = {
  verona: "translate(12px, -50%)",
  garda: "translate(12px, -50%)",
  dolomites: "translate(-50%, 10px)",
};

/** The route drawn in ink over the region: Verona, Riva, the Dolomites, with the nights at each. */
export function RouteMap() {
  const { width, height } = frameSize(FRAME);
  const points = ROUTE_STOPS.map((stop) => project(FRAME, stop.at));
  // A gentle curve through the stops, bowing to one side like a hand-drawn line.
  const d = points
    .map((p, i) => {
      if (i === 0) return `M${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      const prev = points[i - 1] ?? p;
      const cx = (prev.x + p.x) / 2 + (p.y - prev.y) * 0.18;
      const cy = (prev.y + p.y) / 2 - (p.x - prev.x) * 0.18;
      return `Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    })
    .join("");

  return (
    <figure aria-hidden="true" className="route-map relative mx-auto mt-6 w-full max-w-[21rem]">
      <MapLayers frame={FRAME} className="map-strong" />
      <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full overflow-visible">
        <path
          d={d}
          pathLength={1}
          className="draw-line"
          fill="none"
          stroke="var(--brand)"
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={5}
            className="rise"
            style={{ "--i": i * 3 + 4 } as CSSProperties}
            fill="var(--surface)"
            stroke="var(--brand)"
            strokeWidth={2}
          />
        ))}
      </svg>
      {ROUTE_STOPS.map((stop, i) => {
        const area = AREAS.find((item) => item.id === stop.areaId);
        if (!area) return null;
        const { left, top } = toPercent(FRAME, stop.at);
        return (
          <span
            key={stop.areaId}
            className="absolute whitespace-nowrap"
            style={{ left: `${left}%`, top: `${top}%`, transform: LABEL_SIDE[stop.areaId] }}
          >
            <span
              className="hand ink-reveal block text-title leading-none"
              style={{ animationDelay: `${600 + i * 450}ms` }}
            >
              {area.name.split(" (")[0]}
            </span>
            <span className="font-num mt-0.5 block text-caption font-semibold text-ink-2">
              {he.stays.nights(area.nights)}
            </span>
          </span>
        );
      })}
    </figure>
  );
}
