import type { Vec2 } from '../../geo'
import { courtSeats } from './ashbyPlan'

// Where every plant of Ashby Court stands. The painter draws them, and the thick part of
// the taller shrubs stops walkers. The kinds are those of the views named in
// places/ashbyCourt.ts. The place of each plant is an estimate.
export type Plant = {
  at: Vec2
  kind: 'fine' | 'lavender' | 'tall' | 'shrub'
  n: number
  /** Metres to the edge of the bed. */
  gap: number
  /** Even numbers from 0 to 1 that belong to this plant. */
  unit: (t: number) => number
}

const inside = ([x, z]: Vec2, ring: Vec2[]) => {
  let odd = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < a + ((z - b) / (d - b)) * (c - a)) odd = !odd
  })
  return odd
}
const toEdge = ([x, z]: Vec2, ring: Vec2[]) =>
  Math.min(
    ...ring.map(([a, b], i) => {
      const [c, d] = ring[(i + 1) % ring.length],
        [u, v] = [c - a, d - b]
      const t = Math.min(1, Math.max(0, ((x - a) * u + (z - b) * v) / (u * u + v * v)))
      return Math.hypot(x - a - t * u, z - b - t * v)
    })
  )

// Seats stand on small pads, and the maple needs room for its trunk.
const maple: Vec2 = [-565.9, -135.2]
const clear = (p: Vec2) =>
  courtSeats.every(([at]) => Math.hypot(p[0] - at[0], p[1] - at[1]) > 1.35) &&
  Math.hypot(p[0] - maple[0], p[1] - maple[1]) > 0.7

/** Fine grasses at the front, lavender between them and shrubs behind. One list for each row of the bed. */
export function plantsIn(ring: Vec2[], seed: number, step = 0.92): Plant[][] {
  const xs = ring.map(([x]) => x),
    zs = ring.map(([, z]) => z)
  const [l, b] = [Math.min(...xs), Math.min(...zs)]
  const [across, down] = [Math.max(...xs) - l, Math.max(...zs) - b].map((d) => Math.ceil(d / step))
  return Array.from({ length: across }, (_, i) =>
    Array.from({ length: down }, (_, j) => j).flatMap((j): Plant[] => {
      const n = i * 31 + j * 17 + seed,
        chance = (t: number) => (Math.sin(n * 12.9898 + t * 78.233) * 43758.5453) % 1,
        unit = (t: number) => Math.abs(chance(t))
      const at: Vec2 = [
        l + (i + 0.5 + (j % 2) * 0.4 + (unit(1) - 0.5) * 0.45) * step,
        b + (j + 0.5 + (unit(2) - 0.5) * 0.45) * step,
      ]
      const gap = inside(at, ring) ? toEdge(at, ring) : 0
      if (gap < 0.3 || !clear(at)) return []
      // Groups of the same plant run across two or three places.
      const group = Math.abs(Math.sin((i >> 1) * 5.1 + (j >> 1) * 9.7 + seed * 1.7))
      const kind =
        gap < 0.75 && group < 0.36
          ? 'fine'
          : group > 0.36 && group < 0.47
            ? 'lavender'
            : group < 0.24 || (group > 0.5 && group < 0.62)
              ? 'tall'
              : 'shrub'
      return [{ at, kind, n, gap, unit }]
    })
  )
}
/** Size of a shrub, for `shrub` in placeParts.ts. */
export const shrubSize = ({ gap, unit }: Plant) => Math.min(1.25, 0.5 + gap * 0.42 + unit(3) * 0.3)
