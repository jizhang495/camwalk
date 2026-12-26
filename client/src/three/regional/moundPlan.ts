import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Floor } from './placeFloors'
import { solidBox, type Solid } from './solidSpans'

// The Mound in the garden of Newnham College: a level lawn a metre above the
// ground on eight sloping sides, with four flights of steps. The outline is
// the mapped lawn w160958909. Height and slope follow the 1 m surface model.
// This file holds no drawing code, because the route planner loads it.
export const rise = 1,
  bank = 1.8
/** Foot of the slope, anticlockwise from above from its south-west corner. */
export const foot: Vec2[] = [
  [-778, 478.5],
  [-768.6, 478.9],
  [-762.6, 474.5],
  [-762.1, 464.8],
  [-766.5, 458.2],
  [-776.7, 457.6],
  [-782.7, 463.4],
  [-783.3, 473.1],
]
export const centre: Vec2 = [-773, 469]
/** Where the mapped steps meet the slope: south, east, north and west, by the side of the outline. */
export const flights: { way: string; side: number; at: Vec2 }[] = [
  { way: 'w160958974', side: 0, at: [-773.8, 478.7] },
  { way: 'w160958971', side: 2, at: [-762.4, 470.45] },
  { way: 'w160958967', side: 4, at: [-772.2, 457.9] },
  { way: 'w160958952', side: 6, at: [-783.1, 468.3] },
]

// Each side of the level part runs parallel to the foot.
export const brow: Vec2[] = foot.map((p, i) => {
  const o = foot[(i + 7) % 8],
    q = foot[(i + 1) % 8]
  const unit = (a: Vec2, b: Vec2): Vec2 => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  }
  const [a, b] = [unit(o, p), unit(p, q)]
  // Inward normals of the two sides that meet here.
  const n: Vec2 = [a[1], -a[0]],
    m: Vec2 = [b[1], -b[0]],
    k = bank / (1 + n[0] * m[0] + n[1] * m[1])
  return [p[0] + (n[0] + m[0]) * k, p[1] + (n[1] + m[1]) * k]
})
export const crown = terrainHeight(...centre) + rise
const low = (p: Vec2) => terrainHeight(...p) + 0.01
const way = 'newnham-mound'
/** Banks and lawn as walking floors, listed in `placedFloors` in bridgeDecks.ts. */
export const moundFloors: Floor[] = [
  ...foot.map((a, i): Floor => {
    const b = foot[(i + 1) % 8],
      c = brow[(i + 1) % 8],
      d = brow[i]
    return {
      way,
      corners: [
        [a[0], low(a), a[1]],
        [b[0], low(b), b[1]],
        [c[0], crown, c[1]],
        [d[0], crown, d[1]],
      ],
      rails: 0,
    }
  }),
  ...[
    [0, 1, 2, 7],
    [7, 2, 3, 6],
    [6, 3, 4, 5],
  ].map(
    (ids): Floor => ({
      way,
      corners: ids.map((i) => [brow[i][0], crown, brow[i][1]]) as Floor['corners'],
      rails: 0,
    })
  ),
]

/** Stone seat round the sundial, half its width and its height. */
export const seat = { half: 1.25, high: 0.45 }
const place = (u: number, v: number): Vec2 => [centre[0] + u, centre[1] + v]
export const moundSolids: Solid[] = [
  solidBox('mound-seat', place, 0, 0, 2 * seat.half, 2 * seat.half, rise + seat.high + 0.75),
]
