import type { Child, IsoDate, Nap } from "../../domain/types";
import { childLabel } from "../../copy/format";

function NapWhen({ nap }: { nap: Nap }) {
  return (
    <span className="text-small text-ink-2">
      {nap.window && (
        <span className="font-num" dir="ltr">
          {nap.window.from}–{nap.window.to}
        </span>
      )}
      {nap.window && nap.note && ", "}
      {nap.note}
    </span>
  );
}

export function NapList({ naps, kids, asOf }: { naps: Nap[]; kids: Child[]; asOf: IsoDate }) {
  const kidsById = new Map(kids.map((child) => [child.id, child]));
  return (
    <ul className="card mt-3 divide-y divide-line px-4">
      {naps.map((nap) => {
        const child = kidsById.get(nap.childId);
        return (
          <li key={nap.childId} className="flex items-center justify-between gap-3 py-3.5">
            <span className="text-body font-medium text-ink">{child ? childLabel(child, asOf) : nap.childId}</span>
            <NapWhen nap={nap} />
          </li>
        );
      })}
    </ul>
  );
}
