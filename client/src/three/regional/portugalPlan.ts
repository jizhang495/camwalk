import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, type Frame, type Solid } from './solidSpans'

// Plan of the fronts of 9 to 29 Portugal Place and of the Maypole: where the
// doorsteps, iron guards, bays and railings stand outside the mapped walls. The
// lane is only 4.2 m wide, so every step ends within a metre of its wall.
// Positions are measured from photographs in perspective, good to about 0.4 m.
// https://commons.wikimedia.org/wiki/File:9-14_Portugal_Place,_Cambridge.jpg (31 October 2021)
// https://commons.wikimedia.org/wiki/File:23-27_Portugal_Place,_Cambridge.jpg (31 October 2021)
// Nothing in this file draws anything, so that navigation can read it.

/** Doorsteps: middle along the front, width and reach. Floors are measured from the foundation. */
export type Stoop = {
  x: number
  w: number
  out: number
  floor: number
  rail: 'lattice' | 'plain' | 'bars'
  /** The flight runs along the wall from the left instead of straight out, over this length. */
  side?: number
}
/** Bent iron bars over a cellar light. */
export type Cage = { x: number; w: number; out: number; high: number; rust?: true }
/** Canted bay: half its width at the wall and in front. An oriel starts at this height. */
export type Bay = { x: number; half: number; front: number; out: number; from?: number }
export type Front = {
  id: string
  edge: number
  corners: number
  stoops: Stoop[]
  cages?: Cage[]
  bays?: Bay[]
  /** Area railings: from, to and distance from the wall. */
  areas?: [l: number, r: number, out: number][]
}

/** Joints between 14, 13, 12, 11 and 10, from the north end. No. 9 turns the corner after them. */
export const southJoints = [0, 7.2, 10.62, 15, 20.3]
/** Width of each house of 23 to 27. No. 27 is the first from the left. */
export const plot = 5.16
/** Joint between 18 and the lower pink house. */
export const pinkFrom = 8

const five = [0, 1, 2, 3, 4]
export const fronts = {
  south: {
    id: 'w172399442',
    edge: 4,
    corners: 7,
    stoops: [
      { x: 5.05, w: 1.2, out: 0.98, floor: 0.4, rail: 'plain' },
      { x: 9.85, w: 1.1, out: 0.84, floor: 0.4, rail: 'plain' },
      { x: 11.35, w: 1.1, out: 0.84, floor: 0.4, rail: 'plain' },
      { x: 16.35, w: 1.1, out: 0.6, floor: 0.4, rail: 'plain' },
      { x: 21.9, w: 1.2, out: 0.5, floor: 0.4, rail: 'plain' },
    ],
    cages: [{ x: 24.4, w: 1.1, out: 0.42, high: 0.62 }],
    bays: [{ x: 2.65, half: 1.6, front: 0.86, out: 0.58 }],
    areas: [
      [5.8, 9.15, 0.72],
      [12.05, 15.5, 0.72],
    ],
  },
  nine: { id: 'w172399442', edge: 6, corners: 7, stoops: [], cages: [{ x: 0.9, w: 1.4, out: 0.34, high: 0.42 }] },
  north: {
    id: 'w172401325',
    edge: 0,
    corners: 4,
    stoops: five.map((i) => ({ x: i * plot + 1.2, w: 1.15, out: 0.96, floor: 0.74, rail: 'lattice' as const })),
    cages: five.map((i) => ({ x: i * plot + 3.75, w: 1.15, out: 0.46, high: 0.72 })),
  },
  pair: {
    id: 'w965569326',
    edge: 0,
    corners: 4,
    stoops: [
      { x: 1, w: 1.2, out: 0.92, floor: 0.76, rail: 'plain' },
      { x: 8.4, w: 1.1, out: 0.8, floor: 0.76, rail: 'lattice' },
    ],
    cages: [
      { x: 3.05, w: 1.25, out: 0.5, high: 0.74 },
      { x: 6.5, w: 1.15, out: 0.46, high: 0.7 },
    ],
  },
  hawks: {
    id: 'w172399440',
    edge: 6,
    corners: 8,
    stoops: [
      { x: 4.2, w: 1.3, out: 0.98, floor: 1, rail: 'bars', side: 1.25 },
      { x: pinkFrom + 4.85, w: 1.1, out: 0.95, floor: 0.92, rail: 'plain' },
    ],
    cages: [
      { x: pinkFrom + 2.35, w: 1.05, out: 0.5, high: 0.62, rust: true },
      { x: pinkFrom + 7.2, w: 1.15, out: 0.52, high: 0.66, rust: true },
    ],
  },
  yard: {
    id: 'w172399440',
    edge: 7,
    corners: 8,
    stoops: [{ x: 5.3, w: 1.1, out: 0.72, floor: 0.92, rail: 'plain' }],
  },
  calder: {
    id: 'w172401324',
    edge: 1,
    corners: 4,
    stoops: [{ x: 1.4, w: 1.5, out: 1.35, floor: 0.95, rail: 'plain' }],
  },
  nineteen: {
    id: 'w172401328',
    edge: 1,
    corners: 4,
    stoops: [],
    bays: [{ x: 1.7, half: 1.45, front: 0.8, out: 0.72, from: 3.1 }],
    areas: [[0.05, 3.35, 1.45]],
  },
  helix: {
    id: 'w172401331',
    edge: 1,
    corners: 4,
    stoops: [{ x: 2.9, w: 1.1, out: 1.5, floor: 1.05, rail: 'plain' }],
    bays: [{ x: 1.15, half: 1.05, front: 0.72, out: 0.6 }],
    areas: [[0.05, 2.25, 1.45]],
  },
  hythe22A: {
    id: 'w172401327',
    edge: 0,
    corners: 4,
    stoops: [],
    bays: [{ x: 1.4, half: 1.15, front: 0.68, out: 0.72 }],
  },
  hythe22: {
    id: 'w172401329',
    edge: 0,
    corners: 4,
    stoops: [],
    bays: [{ x: 3.1, half: 1.2, front: 0.7, out: 0.75 }],
  },
  hythe21: {
    id: 'w172401330',
    edge: 2,
    corners: 7,
    stoops: [],
    bays: [{ x: 1.65, half: 1.25, front: 0.72, out: 0.75 }],
  },
} satisfies Record<string, Front>

export const maypoleId = 'w45827856',
  doveId = 'w172410438'
const wanted = new Set([maypoleId, doveId, ...Object.values(fronts).map((f) => f.id)])
const rings = new Map(region.buildings.filter((b) => wanted.has(b.id)).map((b) => [b.id, b.points]))
const lineFrame = (a: Vec2, b: Vec2): Frame => frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))

/** Map positions in front of a wall: metres from its left end, then out from it. */
export function frontFrame({ id, edge, corners }: Front): Frame | undefined {
  const p = rings.get(id)
  // A resurvey of the map leaves the walls bare until this plan follows it.
  return p?.length === corners ? lineFrame(p[edge], p[(edge + 1) % corners]) : undefined
}

function solidsOf(name: string, front: Front): Solid[] {
  const at = frontFrame(front)
  if (!at) return []
  return [
    ...front.stoops.map(({ x, w, out, side = 0 }, i) =>
      solidBox(`${name}-steps${i}`, at, x - side / 2, out / 2, w + side + 0.04, out, 1.5)
    ),
    ...(front.cages ?? []).map(({ x, w, out, high }, i) =>
      solidBox(`${name}-cage${i}`, at, x, out / 2, w, out, Math.max(0.6, high))
    ),
    ...(front.bays ?? []).flatMap(({ x, half, front: f, out, from = 0 }, i) =>
      from
        ? []
        : [solidQuad(`${name}-bay${i}`, [at(x - half, 0), at(x - f, out), at(x + f, out), at(x + half, 0)], 6)]
    ),
    ...(front.areas ?? []).flatMap(([l, r, out], i) =>
      solidLine(`${name}-area${i}`, [at(l, 0), at(l, out), at(r, out), at(r, 0)], 0.1, 1.2)
    ),
  ]
}

/**
 * The bar of the Maypole wraps the east gable below the first floor. The map leaves it out. Its corner,
 * its reach and the pier of the canopy follow the 2022 lidar surface and the photograph of 8 March 2019,
 * drawn back by half a metre in the south for the mapped path to the door.
 * https://www.geograph.org.uk/photo/6082347
 */
export const bar = { out: 1.75, canopy: 1.5, high: 2.85, pier: 0.36 }
const pub = rings.get(maypoleId)
export const maypoleRings: [string, Vec2[]][] = []
export const barCorners: Vec2[] = []
let canopyPier: Vec2 | undefined
const bench: Solid[] = []
if (pub?.length === 6) {
  const [a, b] = [pub[2], pub[3]],
    east = lineFrame(a, b)
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  barCorners.push(east(0, bar.out), east(w, bar.out))
  maypoleRings.push([maypoleId, [pub[0], pub[1], ...barCorners, pub[4], pub[5]]])
  bench.push(solidBox('portugal-maypole-bench', lineFrame(pub[1], a), 9.6, 0.3, 1.9, 0.36, 0.5))
  canopyPier = east(-bar.canopy + bar.pier / 2, bar.out - bar.pier / 2)
}

/** Low front walls of 21 to 22A, with a gate for every path, and the hedge behind them. */
export const hytheGarden = (() => {
  const p = rings.get('w172401325'),
    q = rings.get('w172401330')
  if (p?.length !== 4 || q?.length !== 7) return undefined
  const start: Vec2 = [p[1][0] + 0.3, p[1][1] - 0.45],
    end: Vec2 = [q[3][0] + 2.75, q[3][1] + 1.75],
    d = Math.hypot(end[0] - start[0], end[1] - start[1])
  const at = (s: number): Vec2 => [
    start[0] + ((end[0] - start[0]) * s) / d,
    start[1] + ((end[1] - start[1]) * s) / d,
  ]
  const gates: [number, number][] = [
    [3.3, 4.3],
    [d - 2.3, d - 1.3],
  ]
  return { d, at, gates, corner: q[3] }
})()

export const portugalPlaceSolids: Solid[] = [
  ...Object.entries(fronts).flatMap(([name, front]) => solidsOf('portugal-' + name, front)),
  ...(canopyPier ? [solidPost('portugal-maypole-pier', canopyPier, bar.pier, bar.high)] : []),
  ...bench,
]
export const maypolePier = canopyPier
