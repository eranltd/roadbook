import { he } from "../../copy/he";
import { useTrip } from "../../app/TripContext";
import { frameSize, project } from "../../data/maps/project";
import { spread } from "../../data/maps/spread";
import type { Area } from "../../data/research/stays";
import { MapLayers } from "./MapLayers";

const copy = he.stays.map;

type StaysMapProps = {
  area: Area;
  selected: string | null;
  onPick: (stayId: string) => void;
};

/** A small map of the area: a numbered pin per place to stay (numbers match the table) and a few landmarks. */
export function StaysMap({ area, selected, onPick }: StaysMapProps) {
  const { map } = useTrip().entry;
  const frame = map.areaFrame[area.id];
  if (!frame) return null;
  const { width, height } = frameSize(frame);
  const pct = (x: number, y: number) => ({ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%` });

  const truth = area.stays.map((stay) => ({ stay, ...project(frame, stay.coords) }));
  // Pins about 2.2rem apart at the map's usual width, so close hotels stay tappable.
  const pins = spread(truth, width * 0.09);
  const anyApproximate = area.stays.some((stay) => stay.coords.approximate);

  return (
    <figure className="mt-4">
      <div className="card relative overflow-hidden" role="group" aria-label={copy.label(area.name)}>
        <MapLayers frame={frame} className="map-strong" />
        <div aria-hidden="true">
          {(map.sights[frame] ?? []).map((sight) => {
            const { x, y } = project(frame, sight.at);
            return (
              <span key={sight.id} className="map-sight" style={pct(x, y)}>
                <span className="map-sight-dot" />
                <span className="map-sight-name">{sight.name}</span>
              </span>
            );
          })}
          {truth.map(({ stay, x, y }) => (
            <span key={stay.id} className="map-true-spot" style={pct(x, y)} />
          ))}
        </div>
        {pins.map(({ stay, x, y }, index) => (
          <button
            key={stay.id}
            type="button"
            className="map-pin font-num"
            data-approximate={stay.coords.approximate ? "" : undefined}
            data-selected={selected === stay.id ? "" : undefined}
            aria-label={copy.pin(index + 1, stay.name, stay.coords.approximate === true)}
            style={pct(x, y)}
            onClick={() => onPick(stay.id)}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <figcaption className="mt-2 text-caption text-ink-3">
        {copy.legend}
        {anyApproximate && <span className="block">{copy.approximate}</span>}
      </figcaption>
    </figure>
  );
}
