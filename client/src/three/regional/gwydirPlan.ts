import type { Feature, Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Everything solid outside the mapped outlines: the covered stair on the east
// side of the flat block and the open gates beside it and beside the old
// workshop. Map metres, so that the walk can use them without the models.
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
/** Stair against the east wall, in metres behind the south front and out from the wall. */
export const stair = { from: 0.55, to: 6.4, out: 1.3, wall: 4.67 }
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
    onMap(block, stair.wall + stair.out / 2, -stair.to),
    stair.out,
    3
  ),
  ...Object.entries(gates).flatMap(([name, leaves]) => {
    const front = name === 'block' ? block : shop
    return leaves.map(([p, q], i) =>
      span(`gwydir-gate-${name}-${i}`, onMap(front, ...p), onMap(front, ...q), 0.12, 1.8)
    )
  }),
]
