import type { Vec2 } from '../../geo'
import { solidLine, solidPost } from './solidSpans'

// The wall and gate between Bridge Street and the Master's Lodge of St John's
// College, on the line of the map. Heights are read from
// https://www.geograph.org.uk/photo/5224414 (18 June 2016).
const between = (a: Vec2, b: Vec2, metres: number): Vec2 => {
  const t = metres / Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
/** From the corner of North Court to the far pier. The gates stand open between the piers. */
const corner: Vec2 = [-25.5, -565.8],
  turn: Vec2 = [-24.1, -572.6]
export const pier = { size: 0.66, height: 2.42 }
export const wall = { thick: 0.36, height: 2.02, coping: 0.13 }
export const piers: Vec2[] = [between(corner, turn, 2.76), between(corner, turn, 6.72)]
const hinges: Vec2[] = [between(corner, turn, 3.12), between(corner, turn, 6.36)]
export const leaf = { w: 1.58, height: 2.1 }
/** Each leaf runs from its hinge back into the court. */
export const leaves = hinges.map((h, i): [Vec2, Vec2] => {
  const side = i ? -0.12 : 0.12
  return [h, [h[0] - leaf.w * 0.975, h[1] - leaf.w * 0.2 + side]]
})

const south: Vec2 = [-14.1, -587.3],
  shops: Vec2 = [-40.45, -612.45]
/** The opening beside 37 Bridge Street, measured along the wall. */
const opening = [26.95, 28.35]
export const runs: Vec2[][] = [
  [corner, between(corner, turn, 2.44)],
  [turn, [-21.8, -578.2], [-18, -584], south, between(south, shops, opening[0])],
  [between(south, shops, opening[1]), shops],
]

/** Flags between the wall and the pavement of Bridge Street. */
export const pavement: Vec2[] = [south, shops, [-37.5, -615.5], [-11.2, -590.3]]

/** Dark hollies and clipped shrubs in the entrance court: place, width and height. */
export const holly: [Vec2, number, number] = [[-28.7, -566.4], 4.6, 5.6]
/** Two tall clipped masses against the garden front, on https://www.geograph.org.uk/photo/2358504 */
export const ivy: [Vec2, number, number][] = [
  [[-53.3, -558], 3.3, 6],
  [[-44.4, -553.4], 2.1, 5.8],
]
export const bollard: Vec2 = [-21.4, -572.2]

export const lodgeSolids = [
  ...runs.flatMap((run, i) => solidLine(`lodge-wall-${i}`, run, wall.thick, wall.height + wall.coping)),
  ...piers.map((p, i) => solidPost(`lodge-pier-${i}`, p, pier.size, pier.height)),
  ...leaves.flatMap((run, i) => solidLine(`lodge-gate-${i}`, run, 0.1, leaf.height)),
  solidPost('lodge-holly', holly[0], holly[1] * 0.7, holly[2]),
  ...ivy.map(([p, w, h], i) => solidPost(`lodge-ivy-${i}`, p, w * 0.7, h, 0.49)),
  solidPost('lodge-bollard', bollard, 0.16, 1.05),
  // The column below the balcony of 33A Bridge Street, as in blocks/w165370806.ts.
  solidPost('bridge-street-balcony-column', [-79.3, -627.8], 0.32, 5),
]

/** Edges of the gravel drive from the pavement to the gate, beside the two lawns. */
export const drive: { north: Vec2[]; south: Vec2[] } = {
  north: [
    [1.2, -573.4],
    [-1.8, -571.3],
    [-8.9, -568.1],
    [-15.5, -566.6],
    [-21, -566.7],
    [-23.6, -567.5],
    [-24.6, -568.9],
  ],
  south: [
    [-1.6, -577.4],
    [-4.7, -575.4],
    [-9.5, -573.4],
    [-14.5, -572.4],
    [-19, -572],
    [-22, -571.9],
    [-23.8, -571.9],
  ],
}
/** The gravel court before the Lodge and the oval lawn in it. */
export const court: Vec2[] = [
  [-25.1, -568.8],
  [-33.6, -564.2],
  [-71, -583.9],
  [-73.6, -589.7],
  [-67.6, -597.7],
  [-50, -599.5],
  [-29, -593.5],
  [-20.2, -582],
  [-24.3, -572],
]
export const lawn: Vec2[] = [
  [-42.2, -578.2],
  [-38, -576.1],
  [-33, -575.8],
  [-29.9, -578.3],
  [-28.8, -583.3],
  [-31.7, -588.6],
  [-36.2, -591.5],
  [-40.5, -591.7],
  [-43.3, -591.1],
  [-45.3, -588],
  [-45.4, -582.9],
]
