import type { CSSProperties } from "react";
import { frameSize, type FrameId } from "../../data/maps/project";

// Each frame is two one-colour SVGs (land lines, water); CSS masks paint them in theme colours.
const FILES = import.meta.glob<string>("../../assets/maps/*.svg", { eager: true, query: "?url", import: "default" });
const fileFor = (frame: FrameId, layer: "land" | "water") => FILES[`../../assets/maps/${frame}-${layer}.svg`] ?? "";

const mask = (url: string): CSSProperties => ({ maskImage: `url("${url}")`, WebkitMaskImage: `url("${url}")` });

type MapLayersProps = {
  frame: FrameId;
  /** "fit" keeps the frame's shape (the element takes its aspect ratio); "cover" fills a box of any shape. */
  fit?: "fit" | "cover";
  className?: string;
  style?: CSSProperties;
};

/** The drawn map of a frame: water under land. Purely decorative, so screen readers skip it. */
export function MapLayers({ frame, fit = "fit", className = "", style }: MapLayersProps) {
  const { width, height } = frameSize(frame);
  return (
    <div
      aria-hidden="true"
      className={`map-layers map-${fit} ${className}`}
      style={fit === "fit" ? { aspectRatio: `${width} / ${height}`, ...style } : style}
    >
      <span className="map-water" style={mask(fileFor(frame, "water"))} />
      <span className="map-land" style={mask(fileFor(frame, "land"))} />
    </div>
  );
}
