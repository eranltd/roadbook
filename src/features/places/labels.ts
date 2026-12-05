import type { PlaceFilter } from "../../domain/places";
import type { FitLevel, StrollerAccess } from "../../domain/types";

export const FILTER_LABEL: Record<PlaceFilter, string> = {
  stroller: "עגלה",
  playground: "גן",
  toilets: "שירותים",
  changingTable: "החתלה",
  parking: "חניה",
  food: "אוכל",
  indoor: "מקורה",
  outdoor: "בחוץ",
  openSaturday: "פתוח בשבת",
  openSunday: "פתוח בראשון",
};

export const FIT_LABEL: Record<FitLevel, string> = {
  fits: "מתאים",
  caveat: "בהסתייגות",
  noFit: "לא מתאים",
};

export const FIT_DOT_CLASS: Record<FitLevel, string> = {
  fits: "bg-ok",
  caveat: "bg-warn",
  noFit: "bg-bad",
};

export const STROLLER_LABEL: Record<StrollerAccess, string> = {
  yes: "כן",
  partial: "חלקית",
  no: "לא",
};
