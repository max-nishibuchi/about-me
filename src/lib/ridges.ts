// Painted ridge silhouettes for the multiplane scenes (hero, page headers,
// closing scene, timeline bands). Pure functions that run at build time: every
// page ships plain SVG paths and needs no JavaScript to draw them.

export const VIEW_W = 1600;
export const VIEW_H = 1000;

export interface Ridge {
  base: number; // where the ridge line sits (y; 0 is the top of the scene)
  amp: number; // how tall the peaks rise above `base`
  freq: number; // how many peaks fit across the scene
  seed: number; // phase offset: different seeds give different ranges
  rise?: number; // lifts the left side, so the nearest hills frame the text
  // with riseEnd (0..1 across the width) the lifted hill keeps a flat top, then
  // falls away between 60% and 100% of riseEnd; without it the lift tapers off
  riseEnd?: number;
}

// Deterministic pseudo-random numbers (mulberry32), so builds are reproducible.
export function random(seed: number) {
  let a = Math.floor(seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function ridgeY(r: Ridge, x: number, width = VIEW_W) {
  const f = r.freq;
  const s = r.seed;
  const wave =
    0.55 * Math.sin(x * f + s) +
    0.3 * Math.sin(x * f * 2.3 + s * 1.7) +
    0.15 * Math.sin(x * f * 5.1 + s * 0.4);
  const t = Math.min(1, Math.max(0, x / width));
  let lift = 0;
  if (r.rise && r.riseEnd) {
    const a = r.riseEnd * 0.6;
    const k = Math.min(1, Math.max(0, (t - a) / (r.riseEnd - a)));
    lift = r.rise * (1 - k * k * (3 - 2 * k));
  } else if (r.rise) {
    lift = r.rise * (1 - t) ** 2;
  }
  return r.base - r.amp * wave - lift;
}

// Closed path: the ridge line, then down to the bottom of the view. It overshoots
// both side edges so the painted-edge filter never shows a sliver of sky.
export function ridgePath(r: Ridge, width = VIEW_W, height = VIEW_H, step = 16) {
  let d = `M-40 ${height + 20} L-40 ${ridgeY(r, 0, width).toFixed(1)}`;
  for (let x = 0; x <= width + 40; x += step) {
    d += ` L${x} ${ridgeY(r, x, width).toFixed(1)}`;
  }
  return `${d} L${width + 40} ${height + 20} Z`;
}

// A line of pines standing on a ridge: hand-spaced at random, two tiers each.
export function pinesPath(r: Ridge, min: number, max: number, width = VIEW_W) {
  const rnd = random(r.seed + 0.5);
  let d = '';
  for (let x = -30; x < width + 30; x += 9 + rnd() * 26) {
    const h = min + rnd() * (max - min);
    const w = h * (0.34 + rnd() * 0.14);
    const y = ridgeY(r, x, width) + 8;
    const tier = y - h * 0.45;
    d +=
      `M${(x - w / 2).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y - h).toFixed(1)}L${(x + w / 2).toFixed(1)} ${y.toFixed(1)}Z` +
      `M${(x - w * 0.62).toFixed(1)} ${(tier + h * 0.3).toFixed(1)}L${x.toFixed(1)} ${(tier - h * 0.22).toFixed(1)}L${(x + w * 0.62).toFixed(1)} ${(tier + h * 0.3).toFixed(1)}Z`;
  }
  return d;
}

// A scatter of stars for the night sky (only visible in dark mode).
export function stars(count: number, seed: number, maxY = 420) {
  const rnd = random(seed);
  return Array.from({ length: count }, () => ({
    x: +(rnd() * VIEW_W).toFixed(1),
    y: +(rnd() * maxY).toFixed(1),
    r: +(0.8 + rnd() * 1.6).toFixed(2),
    o: +(0.35 + rnd() * 0.65).toFixed(2),
  }));
}
