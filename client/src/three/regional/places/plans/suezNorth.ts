import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The mouth of Suez Road at Mill Road, between the corner houses and the first homes of the
// street. Walls close both yards. Seen on
//   https://www.geograph.org.uk/photo/6927544 (3 October 2020) and
//   https://www.geograph.org.uk/photo/4283983 (20 December 2014).
// Lengths along the street are read off these photographs and are estimates to about half a
// metre, heights to about 10 cm. The yards behind the walls are not seen.

/** From the bend of the street at Marmora Road to Mill Road. */
export const axis: Vec2[] = [
  [2263.8, 902.6],
  [2299.6, 785.8],
]
const [[x0, z0], [x1, z1]] = axis,
  long = Math.hypot(x1 - x0, z1 - z0)
/** Metres along the axis, and to the right of it, which is east. */
export const at = (s: number, r: number): Vec2 => [
  x0 + ((x1 - x0) * s - (z1 - z0) * r) / long,
  z0 + ((z1 - z0) * s + (x1 - x0) * r) / long,
]
/** Middle of the walls. The east side stands 0.4 m behind the back of the footway. */
export const west = -4.57,
  east = 4.98
/** Yard doors on the west side and the gate on the east side, from end to end. */
export const doors: Vec2[] = [
  [99.4, 100.3],
  [103.3, 104.2],
]
export const gate: Vec2 = [94, 97]
/** Mapped passages to the back lanes (w653215684) open on both sides here. On the west the way in is a doorway. */
export const passage: Vec2 = [86.25, 87.85]
/** Higher piece of wall with that doorway, and the brick store behind the wall north of it. */
export const portal = { from: 85.6, to: 88.5, high: 2.35 }
export const store = { from: 88.1, to: 90.7, deep: 6.2, high: 2.2 }
export const high = { west: 1.85, east: 1.7 }

export default {
  bounds: [2265, 786, 2306, 909],
  walls: [
    ['jamb', [at(portal.from, west), at(passage[0], west)], 0.24, portal.high],
    ['west', [at(passage[1], west), at(100.35, west)], 0.24, high.west],
    // The rear wing of 316 Mill Road stands here. Take this piece away when that house is built.
    ['wing', [at(100.35, west), at(103.25, west)], 0.24, high.west],
    ['west-end', [at(103.25, west), at(105.4, west)], 0.24, high.west],
    ['east', [at(passage[1] + 0.1, east), at(105.75, east)], 0.24, high.east],
  ],
  solids: [
    [
      'store',
      [
        at(store.from, west - 0.12),
        at(store.to, west - 0.12),
        at(store.to, west - 0.12 - store.deep),
        at(store.from, west - 0.12 - store.deep),
      ],
      store.high,
    ],
  ],
} satisfies PlacePlan
