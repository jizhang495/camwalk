import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Street trees of Brampton Road from 61 and 62 to Fairfax Road, which the map lacks. They stand
// in kerbed beds of clipped shrubs with the parked cars between them, as in
// https://www.geograph.org.uk/photo/6755382 (February 2021, bare) and
// https://www.geograph.org.uk/photo/5280977 (February 2017, bare). The Environment Agency 1 m
// height survey flown on 11 December 2019 gives their places to a metre or so. It misses the bare
// twigs at the top, so heights and spreads are estimates. No source names the species.
export const bramptonWay = 'w307506876'
/** The first points of the way, from Fairfax Road northwards. */
export const bramptonAxis: Vec2[] = [
  [2107.6, 177.9],
  [2104.1, 161.6],
  [2103, 151.1],
  [2103.9, 142.9],
  [2105.8, 136.8],
  [2112.6, 119.1],
  [2215.8, -113.8],
]
/** From the road axis to the kerb, to the middle of a bed, and its width. Beds are as wide as the parked cars. */
export const kerbAt = 4,
  bedWide = 1.85,
  bedAt = kerbAt - bedWide / 2,
  /** From the axis to a trunk. The survey has them 1.8 to 4.6 m out, 3.6 in the middle of the list. */
  trunkAt = 3.3
export const girth = 0.15

type Tree = [along: number, h: number, r: number]
type Row = [segment: number, side: -1 | 1, from: number, to: number, ...trees: Tree[]]
// Side 1 is east. Beds keep off the drives and the mouths of the lanes. Their lengths, 4 to 7 m, follow
// a view from the air of the street farther north: https://www.rightmove.co.uk/properties/87438057.
const rows: Row[] = [
  [0, -1, 3.2, 7.8, [4.1, 9, 2.6]],
  // Clipped hedge and loose shrubs in front of 131 to 135, without a tree: rightmove 160884524 (2026).
  [0, 1, 4.6, 11.8],
  [2, 1, 0.3, 4.6, [1.5, 8.4, 2.3]],
  [3, -1, 1.2, 6.2, [3.2, 11, 2.8], [5.4, 8.6, 2.2]],
  [4, 1, 4.4, 9.4, [6.9, 10, 2.8]],
  [5, -1, 6.6, 11.4, [8.8, 7.6, 2.2]],
  [5, -1, 39.6, 44, [41.7, 6.8, 1.9]],
  [5, 1, 41, 46, [43.5, 7.4, 2.1]],
  [5, -1, 48.4, 51.1, [49.7, 7.6, 2.2]],
  [5, -1, 55, 60.4, [57.4, 11, 3]],
  [5, 1, 58.2, 62.4, [59, 12, 3.2]],
  [5, 1, 92, 97.2, [94.6, 10, 2.8]],
  [5, -1, 97.2, 102.2, [99.7, 8.4, 2.4]],
  [5, 1, 115.4, 120.4, [117.9, 11, 3]],
  [5, -1, 133, 137.6, [135.2, 8.8, 2.5]],
]
/** Down the middle of the bed before 135: https://www.rightmove.co.uk/properties/160884524. */
export const clippedHedge: Vec2[] = [4.9, 9].map((along) => {
  const [[x, z], [u, v]] = bramptonAxis,
    d = Math.hypot(u - x, v - z)
  return [x + ((u - x) * along - (v - z) * bedAt) / d, z + ((v - z) * along + (u - x) * bedAt) / d]
})
export const bramptonBeds = rows.map(([segment, side, from, to, ...trees]) => {
  const [[x, z], [u, v]] = [bramptonAxis[segment], bramptonAxis[segment + 1]]
  const d = Math.hypot(u - x, v - z),
    dx = (u - x) / d,
    dz = (v - z) / d
  const at = (s: number, out = bedAt): Vec2 => [x + dx * s - dz * side * out, z + dz * s + dx * side * out]
  return {
    segment,
    side,
    long: to - from,
    ends: [at(from), at(to)] as [Vec2, Vec2],
    centre: at((from + to) / 2),
    /** The X axis runs along the street and Z to the right of it. */
    yaw: Math.atan2(-dz, dx),
    /** Shrubs in two rows, clear of the kerbs and the trunks. */
    shrubs: Array.from({ length: Math.floor((to - from - 0.5) / 0.6) * 2 }, (_, i) => {
      const n = Math.floor((to - from - 0.5) / 0.6)
      return at(
        from + 0.55 + (((i % n) + (i < n ? 0 : 0.35)) * (to - from - 1.2)) / (n - 0.6),
        bedAt + (i < n ? -0.42 : 0.42)
      )
    }).filter((p) => (segment || side < 0 || Math.hypot(p[0] - clippedHedge[1][0], p[1] - clippedHedge[1][1]) > 0.8 && p[1] < clippedHedge[1][1]) && trees.every(([s]) => Math.hypot(p[0] - at(s, trunkAt)[0], p[1] - at(s, trunkAt)[1]) > 0.4)),
    trees: trees.map(([s, h, r]) => ({ at: at(s, trunkAt), h, r })),
  }
})
/** An old tree in the gardens behind 136 to 140, known only from the survey. */
export const gardenTree = { at: [2060.6, 156.6] as Vec2, h: 11, r: 4.3 }

// Walkers go round the beds: the shrubs stand knee-high from edge to edge.
export const bramptonEdges = [
  ...bramptonBeds.map(({ ends }, i) => ({
    ...boundarySpan(...ends, bedWide),
    id: bramptonWay + '-bed-' + i,
    height: 0.75,
  })),
  ...[...bramptonBeds.flatMap((bed) => bed.trees), gardenTree].map(({ at: [x, z] }, i) => ({
    ...boundarySpan([x - girth, z], [x + girth, z], 'square'),
    id: bramptonWay + '-tree-' + i,
    height: 3,
  })),
]
