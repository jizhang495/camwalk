import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { leafCard } from '../plants'

// White precast concrete and dark bronze carried through from Cripps Court.
// The cycle stores also carry the lead finish over from the court.
export const precast = 'portland:#f4f1e7'
export const bronze = 'enamel:#493c36'
export const lead = 'metal:#9fa9b4'

// The store, yard and ramp all have short splayed returns. Keep the finish
// aligned with the actual edge, with positive z always to the outside.
export function edge(k: Kit, [x, z]: Vec2, [u, v]: Vec2, draw: (width: number) => void) {
  k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => draw(Math.hypot(u - x, v - z)))
}

// Trained climbers viewed at arm's length along the service lane.
// The spread of each patch is measured as [height, left, right].
export function climber(k: Kit, rows: [number, number, number][]) {
  for (const [i, [h, left, right]] of rows.entries()) {
    if (i > 0) {
      const [base, a, b] = rows[i - 1]
      const core = 'foliage:#a7b989'
      k.tri([a, base, 0.079], [b, base, 0.079], [right, h, 0.079], core)
      k.tri([a, base, 0.079], [right, h, 0.079], [left, h, 0.079], core)
    }
    const count = Math.ceil((right - left) / 0.33)
    for (let j = 0; j <= count; j++) {
      const x = left + (j * (right - left)) / count
      const side = j === 0 ? -1 : j === count ? 1 : Math.sin(7 * i + 2 * j)
      const spread = 0.166 + 0.069 * Math.cos(4 * j + i)
      const y = h - 0.19 + 0.1 * Math.sin(j + 3 * i)
      leafCard(
        k,
        (u, v) => [
          x + u * spread + side * v * 0.176,
          y + 0.427 * v - u * side * 0.092,
          0.132 + u * 0.015 + v * 0.037,
        ],
        (i + j) % 2 ? '#aaca96' : '#cce7aa',
        [0.83, 1.21]
      )
    }
  }
}

// Convex aprons only, in the same perimeter order as edge().
export function deck(k: Kit, outline: Vec2[], y: number, material: string) {
  const [x, z] = outline[0]
  for (let i = 2; i < outline.length; i++) {
    const [a, b] = outline[i - 1],
      [u, v] = outline[i]
    k.tri([x, y, z], [a, y, b], [u, y, v], material)
  }
}
