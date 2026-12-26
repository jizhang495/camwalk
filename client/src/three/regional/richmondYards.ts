import type { Feature, Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Fences on both sides of the gravel path between the two terraces, and the wall that
// closes the yard towards Thompson's Lane. The walk reads them without the models.
// The path itself, the passage under the houses and the way to St John's Road stay open.
// Lines are estimates: photographs show board fences here, but not their course.
const start: Vec2 = [55, -740.1]
const [c, s] = [0.5797, -0.8149]
/** A point t metres along the path from the passage, u metres to its right (east). */
const beside = (t: number, u: number): Vec2 => [start[0] + t * c - u * s, start[1] + t * s + u * c]

/** Long runs along the path, turned back to the end houses. */
export const pathFences: Record<string, Vec2[]> = {
  richmond: [[55.1, -744.9], beside(4.7, -1.35), beside(50.5, -1.35), [77.5, -785.5]],
  johns: [[59.7, -742.4], beside(5.4, 1.35), beside(46.5, 1.35), [86.5, -773.75]],
}
/** Between the yards, from the back of a wing or wall to the long fence. */
export const yardFences: [string, Vec2, Vec2][] = (
  [
    ['richmond', [57.9, -751.6]],
    ['richmond', [62.6, -760.35]],
    ['richmond', [66.1, -766.3]],
    ['richmond', [68.9, -770.95]],
    ['richmond', [72.7, -776.95]],
    ['richmond', [75.8, -782.65]],
    ['johns', [64.05, -747.5]],
    ['johns', [70.6, -755.25]],
    ['johns', [75, -760.4]],
    ['johns', [80.85, -767.05]],
  ] as [string, Vec2][]
).map(([side, from], i) => {
  const t = (from[0] - start[0]) * c + (from[1] - start[1]) * s
  return [side + i, from, beside(t, side === 'johns' ? 1.4 : -1.4)]
})
/** Brick wall with a boarded door between the corner houses. */
export const laneWall: [Vec2, Vec2] = [
  [38.95, -723.95],
  [45.2, -719.55],
]
export const laneWallHeight = 2.1,
  fenceHeight = 1.75

const span = (id: string, a: Vec2, b: Vec2, wide: number, height: number) => ({
  ...boundarySpan(a, b, wide),
  id: 'richmond-yard-' + id,
  height,
})
export const richmondEdges: (Feature & { height: number })[] = [
  ...Object.entries(pathFences).flatMap(([name, line]) =>
    line.slice(1).map((b, i) => span(name + '-path-' + i, line[i], b, 0.12, fenceHeight))
  ),
  ...yardFences.map(([name, a, b]) => span(name, a, b, 0.12, fenceHeight)),
  span('lane', ...laneWall, 0.26, laneWallHeight),
]

// The pavement in front of a terrace is nearly level, so each has one datum in metres.
export const johnsLevel = 2.21,
  richmondLevel = 1.64,
  /** Underside of the rooms over the passage, above that pavement. */
  ceiling = 2.95

/** Ends of the walls on either side of the passage: street corner and garden corner. */
export const passages = {
  // Between 3 and 4 St John's Road, seen from that road.
  johns: {
    left: [
      [65.5, -729.8],
      [59, -735.6],
    ],
    right: [
      [66.6, -731.4],
      [59.99, -736.81],
    ],
    depths: [
      [4.2, 8.71],
      [3.8, 8.75],
    ],
  },
  // Between 5 and 4 Richmond Terrace, seen from that street.
  richmond: {
    left: [
      [42.7, -747.5],
      [49.94, -743.64],
    ],
    right: [
      [42.6, -746.1],
      [49.7, -742.3],
    ],
    depths: [
      [4, 8.45],
      [4, 8.05],
    ],
  },
} satisfies Record<string, { left: [Vec2, Vec2]; right: [Vec2, Vec2]; depths: [Vec2, Vec2] }>

/** Camera ceilings: the first floor over the passage of each terrace. */
export const richmondCeilings = (
  [
    [passages.johns, johnsLevel],
    [passages.richmond, richmondLevel],
  ] as const
).map(([{ left, right }, level]) => ({
  roof: [left[0], right[0], right[1], left[1]] as Vec2[],
  low: level + ceiling,
  high: level + 8.5,
}))

/** Metres cut off both walls at the corner under each turret. */
export const cornerCuts = { johns: 1.05, richmond: 1.1 }
/** Walking outlines without those two corners, so that people reach the door and the sash. */
export const richmondRings = (points: (id: string) => Vec2[]) =>
  (
    [
      ['w172404662', 0, cornerCuts.johns],
      ['w172405857', 11, cornerCuts.richmond],
    ] as const
  ).flatMap(([id, corner, cut]): [string, Vec2[]][] => {
    const ring = points(id),
      v = ring[corner]
    if (!v) return []
    const toward = ([x, z]: Vec2): Vec2 => {
      const l = Math.hypot(x - v[0], z - v[1])
      return [v[0] + ((x - v[0]) * cut) / l, v[1] + ((z - v[1]) * cut) / l]
    }
    const [before, after] = [ring[(corner + ring.length - 1) % ring.length], ring[(corner + 1) % ring.length]]
    return [[id, ring.flatMap((p, i) => (i === corner ? [toward(before), toward(after)] : [p]))]]
  })
