import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, type Solid } from './solidSpans'

// Garden walls, gates and small outbuildings of 7 to 19 Emmanuel Road. None is
// on the map. The painters and the route planner read the same figures. This
// file holds no drawing code, because the planner loads it first.
// https://www.geograph.org.uk/photo/1182387 (17 February 2009, blue gates)
// https://www.geograph.org.uk/photo/4390186 (17 February 2015, low white wall)
// Cambridge Historic Core Appraisal, Emmanuel Road, about 2006 (gate and wall S of 15 and 16)
export type WallPart = {
  /** Metres along the line from its first point. */
  from: number
  to: number
  height: number
  kind: 'gault' | 'low' | 'white' | 'pier' | 'blue' | 'green' | 'brown' | 'arch'
}
export type WallLine = { id: string; host: string; a: Vec2; b: Vec2; depth: number; parts: WallPart[] }

/** Where the two garden walls of No. 13 would meet at the corner of Earl Street. */
const corner: Vec2 = [611.89, -188.66]
export const emmanuelRoadWalls: WallLine[] = [
  {
    // Low painted wall in front of the side entrance of No. 16. The way in stays open.
    id: 'north-court',
    host: 'w171463852',
    a: [626.52, -223.28],
    b: [623.7, -216.4],
    depth: 0.24,
    parts: [
      { from: 0, to: 4.3, height: 0.8, kind: 'white' },
      { from: 4.3, to: 4.65, height: 0.95, kind: 'white' },
    ],
  },
  {
    // From the south corner of No. 15 to No. 14.
    id: 'fifteen',
    host: 'w171463852',
    a: [618.6, -206],
    b: [617.9, -201.5],
    depth: 0.34,
    parts: [
      { from: 0.02, to: 0.55, height: 1.98, kind: 'pier' },
      { from: 0.55, to: 1.95, height: 1.96, kind: 'brown' },
      { from: 1.95, to: 4.55, height: 1.92, kind: 'gault' },
    ],
  },
  {
    // The garden of No. 14, along the road.
    id: 'fourteen',
    host: 'w172396399',
    a: [615.7, -196.5],
    b: corner,
    depth: 0.26,
    parts: [
      { from: 0.12, to: 1.5, height: 2.02, kind: 'arch' },
      { from: 1.5, to: 1.72, height: 1.75, kind: 'pier' },
      { from: 1.72, to: 3.12, height: 1.78, kind: 'green' },
      { from: 3.12, to: 3.56, height: 1.92, kind: 'pier' },
      { from: 3.56, to: 8.2, height: 0.98, kind: 'low' },
      { from: 8.2, to: 8.72, height: 1.9, kind: 'pier' },
    ],
  },
  {
    // The garden of No. 13, along Earl Street.
    id: 'thirteen',
    host: 'w172397102',
    a: corner,
    b: [619.6, -184.9],
    depth: 0.26,
    parts: [
      { from: 0.26, to: 3.3, height: 1.84, kind: 'blue' },
      { from: 3.3, to: 3.76, height: 1.9, kind: 'pier' },
      { from: 3.76, to: 8.58, height: 1.74, kind: 'gault' },
    ],
  },
  {
    // Between the back of No. 14 and No. 13. An estimate.
    id: 'between',
    host: 'w172397102',
    a: [623.7, -192.9],
    b: [626.3, -189.1],
    depth: 0.24,
    parts: [{ from: 0, to: 4.6, height: 1.8, kind: 'gault' }],
  },
  {
    // The yard of No. 12 behind its house, up to the garage. Its line is an estimate.
    id: 'earl',
    host: 'w171463872',
    a: [613.2, -173.8],
    b: [623.75, -169],
    depth: 0.24,
    parts: [{ from: 0.05, to: 5.6, height: 2, kind: 'gault' }],
  },
]
/** Side garage of No. 12, in the frame of the last wall. The service way starts 3 m beyond it. */
export const garage = { from: 5.6, to: 11.2, deep: 5, high: 2.45 }
/** White lean-to at the back of No. 7, in the frame of the Victoria Street front. */
export const leanTo = { wide: 2.75, deep: 4.3, high: 7.35, low: 5 }
/** White wall that continues its front, with its face this far behind that of No. 7. */
export const leanToWall = { long: 1, high: 1.35, depth: 0.3, back: 0.11 }
/** Two-storey bay of No. 18, from the party wall with No. 19. */
export const bay = { from: 0.12, to: 2.62, out: 0.7, cant: 0.5 }

export const along = ([x, z]: Vec2, [u, v]: Vec2, t: number, r = 0): Vec2 => {
  const w = Math.hypot(u - x, v - z)
  return [x + ((u - x) * t - (v - z) * r) / w, z + ((v - z) * t + (u - x) * r) / w]
}
/** The flat front of 1 and 2, between two points on the bent outline. The wedge before it is paved. */
export const cornerFront = (p: Vec2[]): [Vec2, Vec2] => [along(p[8], p[9], 1.7), along(p[9], p[10], 7.2)]
/** The red extension beside it turns into Parker Street on a curve. */
export function cornerCurve(p: Vec2[]): Vec2[] {
  const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const [a, b] = [along(p[10], p[9], 1.5), along(p[10], p[0], 1.5)]
  return Array.from({ length: 7 }, (_, i) => mix(mix(a, p[10], i / 6), mix(p[10], b, i / 6), i / 6))
}
/** The outline of 1 and 2 for walkers, along that front and that curve. */
export const oneAndTwoRing = (p: Vec2[]): Vec2[] => [...p.slice(0, 9), ...cornerFront(p), ...cornerCurve(p)]
const turn = ([x, z]: Vec2, [u, v]: Vec2) => Math.atan2(z - v, u - x)

function solids(): Solid[] {
  const walls = emmanuelRoadWalls.flatMap(({ id, a, b, depth, parts }) =>
    parts.flatMap((p, i) =>
      solidLine(
        `emmanuel-road-${id}-${i}`,
        [along(a, b, p.from), along(a, b, p.to)],
        p.kind === 'pier' ? depth + 0.12 : depth,
        p.height
      )
    )
  )
  const earl = emmanuelRoadWalls.at(-1)!,
    yard = frameAt(earl.a, turn(earl.a, earl.b))
  // Victoria Street front of No. 7, then the west front of No. 18.
  const [s, e]: Vec2[] = [
      [585.8, -136.8],
      [592.9, -133.3],
    ],
    [p, q]: Vec2[] = [
      [634.2, -236.2],
      [632.4, -232.5],
    ]
  return [
    ...walls,
    solidBox(
      'emmanuel-road-garage',
      yard,
      (garage.from + garage.to) / 2,
      garage.deep / 2,
      garage.to - garage.from,
      garage.deep,
      garage.high
    ),
    solidBox(
      'emmanuel-road-lean-to',
      frameAt(e, turn(s, e)),
      leanTo.wide / 2,
      -leanTo.deep / 2,
      leanTo.wide,
      leanTo.deep,
      leanTo.low
    ),
    solidBox(
      'emmanuel-road-lean-to-wall',
      frameAt(e, turn(s, e)),
      leanTo.wide + leanToWall.long / 2,
      -leanToWall.back - leanToWall.depth / 2,
      leanToWall.long,
      leanToWall.depth,
      leanToWall.high
    ),
    solidBox(
      'emmanuel-road-bay',
      frameAt(p, turn(p, q)),
      (bay.from + bay.to) / 2,
      bay.out / 2,
      bay.to - bay.from - bay.cant,
      bay.out,
      5.8
    ),
  ]
}
export const emmanuelRoadSolids = solids()
