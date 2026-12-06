import type { Drive } from "../../domain/types";
import { formatDuration } from "../../copy/format";
import { he } from "../../copy/he";

export function DriveText({ drive }: { drive: Drive }) {
  switch (drive.kind) {
    case "walk":
      return <span>{he.day.walk}</span>;
    case "local":
      return <span>{he.day.fromBase(formatDuration(drive.minutes))}</span>;
    case "transfer":
      return (
        <span>
          {formatDuration(drive.minutes)} {drive.route}
        </span>
      );
    case "unlisted":
      return <span>{he.day.driveUnlisted}</span>;
  }
}
