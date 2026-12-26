import type { Vec2 } from '../../geo'

// Plan of Carlow, for its painter and the walk. The 2019 height survey shows parts of
// both long sides standing forward by about 1.3 m on the street and 0.8 m at the back.
// This file holds no drawing code.

export const carlowId = 'w3987104'
/** Parts that stand forward, in metres from the south end. */
const forward: Vec2[] = [
  [0, 2.3],
  [10.6, 14.9],
  [22.3, 26.9],
  [34, 37.1],
]
/** Corners in metres along the street front from its left end, and behind it. */
export function carlowSteps(width: number, deep: number) {
  const parts = forward.map(([a, b]): Vec2 => [a, Math.min(b, width)])
  parts[parts.length - 1][1] = width
  const line = (out: number, back: number): Vec2[] =>
    parts.flatMap(([a, b], i): Vec2[] => [
      ...(i ? ([[a, back]] as Vec2[]) : []),
      [a, out],
      [b, out],
      ...(i < parts.length - 1 ? ([[b, back]] as Vec2[]) : []),
    ])
  return { front: line(0, -1.3), rear: line(-deep, 0.8 - deep).reverse() }
}

/** Street front of Carlow on the map, from its left end to its right. */
const carlow: [Vec2, Vec2] = [
  [1378.9, -135.5],
  [1371.7, -171.9],
]
const depth = 10.2
export const stMatthewsBlockRings: [string, Vec2[]][] = [
  [
    carlowId,
    (() => {
      const [[x, z], [u, v]] = carlow,
        w = Math.hypot(u - x, v - z)
      const [c, s] = [(u - x) / w, (z - v) / w]
      const { front, rear } = carlowSteps(w, depth)
      return [...front, ...rear].map(([a, b]): Vec2 => [x + a * c + b * s, z - a * s + b * c])
    })(),
  ],
]
