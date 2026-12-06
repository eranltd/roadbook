/**
 * Nudges pins that would overlap apart, keeping each as close to its true spot as it can. Points are in the
 * frame's units; `gap` is the smallest distance two pins may be apart. The true spot stays drawn as a dot,
 * so a nudged pin is still honest about where the place is.
 */
export function spread<T extends { x: number; y: number }>(points: T[], gap: number, rounds = 40): T[] {
  const out = points.map((p) => ({ ...p }));
  for (let round = 0; round < rounds; round++) {
    let moved = false;
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const a = out[i];
        const b = out[j];
        if (!a || !b) continue;
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let distance = Math.hypot(dx, dy);
        if (distance >= gap) continue;
        if (distance === 0) {
          dx = 1;
          dy = 0;
          distance = 1;
        }
        const push = (gap - distance) / 2 + 0.01;
        a.x -= (dx / distance) * push;
        a.y -= (dy / distance) * push;
        b.x += (dx / distance) * push;
        b.y += (dy / distance) * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return out;
}
