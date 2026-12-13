import { he } from "../../copy/he";
import type { UserLocation } from "../../lib/useUserLocation";
import { LocateFixed } from "../../ui/icons";

const copy = he.places.location;

/** One calm line about where the distances come from, with a way to refresh or retry. */
export function LocationNote({ location, sortedByClosest }: { location: UserLocation; sortedByClosest: boolean }) {
  const { status } = location;
  const failed = status === "denied" || status === "unavailable";
  return (
    <div className="mt-3 flex items-center gap-2.5 text-small text-ink-2">
      <LocateFixed className="size-4.5 shrink-0 text-ink-3" aria-hidden="true" />
      <p role="status" className="min-w-0 flex-1">
        {copy[status]}
        {failed && sortedByClosest && <span className="mt-0.5 block text-caption text-ink-3">{copy.closestNeeds}</span>}
      </p>
      {status !== "loading" && (
        <button
          type="button"
          onClick={location.refresh}
          className="press min-h-11 shrink-0 rounded-chip border border-line-3 px-3.5 text-small font-medium text-brand"
        >
          {failed ? copy.retry : copy.refresh}
        </button>
      )}
    </div>
  );
}
