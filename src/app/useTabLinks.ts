import { useState } from "react";
import { hrefFor, type Route, type TabId } from "./routing";

type Remembered = { day: number; baseId: string | null; areaId: string | null };

/**
 * Hrefs for the bottom tabs. The day and places tabs return to the day and
 * area last open, so switching tabs does not lose your place.
 */
export function useTabLinks(route: Route): Record<TabId, string> {
  const [remembered, setRemembered] = useState<Remembered>({ day: 0, baseId: null, areaId: null });

  // Adjusting state while rendering, as React documents for values derived from a prop change.
  if (route.tab === "day" && route.day !== remembered.day) setRemembered({ ...remembered, day: route.day });
  if (route.tab === "places" && route.baseId !== remembered.baseId)
    setRemembered({ ...remembered, baseId: route.baseId });
  if (route.tab === "stays" && route.areaId !== remembered.areaId)
    setRemembered({ ...remembered, areaId: route.areaId });

  return {
    route: hrefFor({ tab: "route" }),
    stays: hrefFor({ tab: "stays", areaId: remembered.areaId }),
    day: hrefFor({ tab: "day", day: remembered.day }),
    places: hrefFor({ tab: "places", baseId: remembered.baseId }),
    more: hrefFor({ tab: "more" }),
  };
}
