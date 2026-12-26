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
/** From the road axis to the middle of a bed, and its width. It keeps to the kerb side of the footway. */
export const bedAt = 3.55,
  bedWide = 1
export const girth = 0.15

type Tree = [along: number, h: number, r: number]
type Row = [segment: number, side: -1 | 1, from: number, to: number, ...trees: Tree[]]
// Side 1 is east. Beds end short of the paths to the front doors.
const rows: Row[] = [
  [0, -1, 3, 5.6, [4, 9, 2.6]],
  // Clipped hedge in front of 133 and 135, without a tree: rightmove 160884524 (2026).
  [0, 1, 5.4, 9.6],
  [2, 1, 0.4, 2.8, [1.5, 8.4, 2.3]],
  [3, -1, 2.8, 6.3, [3.2, 11, 2.8], [5.9, 8.6, 2.2]],
  [4, 1, 5.6, 8.4, [6.9, 10, 2.8]],
  [5, -1, 6.9, 9.5, [8.8, 7.6, 2.2]],
  [5, -1, 40.8, 43.4, [41.7, 6.8, 1.9]],
  [5, 1, 42.9, 45.3, [43.5, 7.4, 2.1]],
  [5, -1, 48.4, 50.6, [49.3, 7.6, 2.2]],
  [5, -1, 55.4, 58.2, [57.4, 11, 3]],
  [5, 1, 57.2, 60.2, [58.7, 12, 3.2]],
  [5, 1, 93.2, 96.2, [94.6, 10, 2.8]],
  [5, -1, 98.7, 101.3, [99.7, 8.4, 2.4]],
  [5, 1, 117.2, 119.6, [117.9, 11, 3]],
  [5, -1, 134.5, 137, [135.2, 8.8, 2.5]],
]
export const bramptonBeds = rows.map(([segment, side, from, to, ...trees]) => {
  const [[x, z], [u, v]] = [bramptonAxis[segment], bramptonAxis[segment + 1]]
  const d = Math.hypot(u - x, v - z),
    dx = (u - x) / d,
    dz = (v - z) / d
  const at = (s: number): Vec2 => [x + dx * s - dz * side * bedAt, z + dz * s + dx * side * bedAt]
  return {
    segment,
    side,
    long: to - from,
    ends: [at(from), at(to)] as [Vec2, Vec2],
    centre: at((from + to) / 2),
    /** The X axis runs along the street and Z to the right of it. */
    yaw: Math.atan2(-dz, dx),
    trees: trees.map(([s, h, r]) => ({ at: at(s), h, r })),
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
