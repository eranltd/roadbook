import { useEffect, useRef } from "react";
import type { FrameId } from "../../data/maps/project";
import { MapLayers } from "./MapLayers";

/**
 * A faint, blurred map of where you are, behind every screen: the whole region on the route, the area on a
 * stay or a day. It drifts a little slower than the page (transform only, and not at all with reduced motion).
 */
export function PlaceBackdrop({ frame }: { frame: FrameId }) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frameId = 0;
    const move = () => {
      frameId = 0;
      const shift = Math.min(window.scrollY * 0.05, window.innerHeight * 0.08);
      if (layer.current) layer.current.style.transform = `translate3d(0, ${-shift}px, 0)`;
    };
    const onScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(move);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    move();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="place-backdrop" aria-hidden="true" data-frame={frame}>
      <div ref={layer} className="place-backdrop-drift">
        <MapLayers key={frame} frame={frame} fit="cover" className="map-fade size-full" />
      </div>
    </div>
  );
}
