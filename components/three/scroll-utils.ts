export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Three overlapping scroll phases for cross-fade morphing */
export function getScrollPhases(scroll: number) {
  const energy = 1 - smoothstep(0.18, 0.42, scroll);
  const gym =
    smoothstep(0.08, 0.28, scroll) * (1 - smoothstep(0.52, 0.72, scroll));
  const progress = smoothstep(0.48, 0.68, scroll);

  return { energy, gym, progress, scroll };
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
