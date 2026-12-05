import type { FitLevel } from "../../domain/types";

export const FIT_DOT_CLASS: Record<FitLevel, string> = {
  fits: "bg-ok",
  caveat: "bg-warn",
  noFit: "bg-bad",
};
