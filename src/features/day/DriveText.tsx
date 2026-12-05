import type { Drive } from "../../domain/types";
import { formatDuration } from "../../lib/format";

export function DriveText({ drive }: { drive: Drive }) {
  switch (drive.kind) {
    case "walk":
      return <span>ברגל מהבסיס</span>;
    case "local":
      return <span>{formatDuration(drive.minutes)} מהבסיס</span>;
    case "transfer":
      return (
        <span>
          {formatDuration(drive.minutes)} {drive.route}
        </span>
      );
  }
}
