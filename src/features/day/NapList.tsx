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
    <ul className="mt-2 grid gap-2">
      {naps.map((nap) => {
        const child = kidsById.get(nap.childId);
        return (
          <li key={nap.childId} className="tile flex items-center justify-between gap-3 px-3 py-3">
            <span className="text-body font-semibold text-ink">{child ? childLabel(child, asOf) : nap.childId}</span>
            <NapWhen nap={nap} />
          </li>
        );
      })}
    </ul>
  );
}
