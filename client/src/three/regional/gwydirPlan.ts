import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { yawOf } from '../roadPlan'
import { boundarySpan } from './boundarySpan'
import type { OpenFloor } from './homePlan'
import { frameAt } from './solidSpans'

// Everything solid outside the mapped outlines: the covered stair on the east
// side of the flat block and the open gates beside it and beside the old
// workshop, and the open passages under the fronts of 45 and 74. Map metres, so
// that the walk can use them without the models.
const block = [
  [1445.4, 33.2],
  [1450, 32.4],
] as const satisfies readonly Vec2[]
const shop = [
  [1454.1, 37],
  [1443.1, 39.4],
] as const satisfies readonly Vec2[]
function onMap([a, b]: readonly [Vec2, Vec2], x: number, z: number): Vec2 {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [c, s] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return [a[0] + x * c - z * s, a[1] + x * s + z * c]
}
/**
 * Stair against the east wall, in metres behind the south front and out from the wall. The steps
 * climb `rise` as far as `top`, and two posts carry the landing beyond.
 */
export const stair = { from: 0.55, top: 4.6, to: 6.4, out: 1.3, wall: 4.67, rise: 3.1, post: 0.1 }
/** Where the steps leave 2 m to walk under. */
const under = stair.from + ((stair.top - stair.from) * 2.12) / stair.rise
/** Gate leaves in front of each building: [x, z] of both ends. */
export const gates = {
  block: [
    [
      [2.55, 0.42],
      [4.75, 0.3],
    ],
    [
      [4.75, 0.3],
      [6.5, 0.3],
    ],
  ],
  shop: [
    [
      [1.15, 0.62],
      [2.92, 0.48],
    ],
    [
      [-0.35, 0.7],
      [1.15, 0.62],
    ],
  ],
} satisfies Record<string, [Vec2, Vec2][]>
const span = (id: string, a: Vec2, b: Vec2, wide: number, height: number) => ({
  ...boundarySpan(a, b, wide),
  id,
  height,
})
export const gwydirEdges: (Feature & { height: number })[] = [
  span(
    'gwydir-yard-stair',
    onMap(block, stair.wall + stair.out / 2, -stair.from),
    onMap(block, stair.wall + stair.out / 2, -under),
    stair.out,
    3
  ),
  ...[stair.top + 0.1, stair.to - 0.1].map((along, i) => {
    const at = (by: number) => onMap(block, stair.wall + stair.out - 0.06, by - along)
    return span('gwydir-yard-post-' + i, at(0.05), at(-0.05), stair.post, 3)
  }),
  ...Object.entries(gates).flatMap(([name, leaves]) => {
    const front = name === 'block' ? block : shop
    return leaves.map(([p, q], i) =>
      span(`gwydir-gate-${name}-${i}`, onMap(front, ...p), onMap(front, ...q), 0.12, 1.8)
    )
  }),
]

/**
 * Open passages from the street to the yard. X runs along the front from its left end, the depth is
 * that of the front range.
 */
export const passages = {
  // 45, the former Gwydir Arms. Its small yard has a wall on the outline and a shut gate.
  arms: { id: 'w860363290', edge: 1, x: 0.8, w: 0.82, top: 2.42, deep: 7, split: 4.9, wall: 0.2 },
  // 74, the former bakery. The range along the yard starts a little inside the passage.
  bakery: { id: 'w134412942', edge: 6, x: 1.38, w: 2.08, top: 2.78, deep: 7 },
}
/** One passage: the frame of its front with the depth into the plot, the wall on its left and its ceiling. */
function through({ id, edge, x, w, deep }: { id: string; edge: number; x: number; w: number; deep: number }) {
  const ring = region.buildings.find((b) => b.id === id)?.points
  if (!ring) return
  const [a, b] = [ring[edge], ring[(edge + 1) % ring.length]],
    front = frameAt(a, yawOf(a, b)),
    at = (u: number, v: number) => front(u, -v)
  const [l, r] = [x - w / 2, x + w / 2]
  return {
    ring,
    at,
    r,
    left: [a, at(l, 0), at(l, deep), at(0, deep)],
    ceilings: [[at(l, 0), at(r, 0), at(r, deep), at(l, deep)]],
  }
}
/** Ground floors of the two houses, for walkers. The storeys above stay closed to the camera. */
export const gwydirOpen = new Map<string, OpenFloor>()
const arms = through(passages.arms),
  bakery = through(passages.bakery)
if (arms) {
  const { ring, at, r, left, ceilings } = arms,
    { id, deep, split, wall } = passages.arms
  const [end, , b, side] = ring,
    back = Math.hypot(end[0] - ring[1][0], end[1] - ring[1][1])
  gwydirOpen.set(id, {
    solid: [
      left,
      [at(r, 0), b, side, at(split, back), at(split, deep), at(r, deep)],
      [at(0, deep), at(wall, deep), at(wall, back), end],
      [at(0, back - wall), at(split, back - wall), at(split, back), end],
    ],
    ceilings,
    // Too narrow for a planned route, and the yard has no other way out.
    walks: [],
  })
}
if (bakery) {
  const { ring, at, r, left, ceilings } = bakery,
    { id, deep } = passages.bakery
  const [b, kink, se, ne, corner] = ring
  gwydirOpen.set(id, {
    solid: [left, [at(r, 0), b, kink, se, ne, corner, at(r, deep)]],
    ceilings,
    // Clear of the corner of the range.
    walks: [[at(1.17, -1.2), at(1.17, deep + 2)]],
  })
}
