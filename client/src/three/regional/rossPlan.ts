import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { solidLine, solidQuad, type Solid } from './solidSpans'

// Walls of the buildings on Ross Street that have a design of their own, where they
// leave their outlines on the map. U runs along one front from its left end, seen from
// outside, and v into the plot, in metres. The survey of 2019 lies one to three metres
// further south than the map here, so only sizes are taken from it, not places.
// This file holds no drawing code, because the route planner loads it.

const outline = (id: string) => region.buildings.find((b) => b.id === id)?.points
type Frame = (u: number, v: number) => Vec2
function frontOf(id: string, edge: number): Frame | undefined {
  const p = outline(id)
  if (!p || p.length <= edge) return
  const [a, b] = [p[edge], p[(edge + 1) % p.length]]
  const size = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [c, s] = [(b[0] - a[0]) / size, (b[1] - a[1]) / size]
  return (u, v) => [a[0] + c * u + s * v, a[1] + s * u - c * v]
}

/** 75 Ross Street. The flat rooms at the entrance are missing on the map. */
export const centre = {
  id: 'w129701100',
  edge: 0,
  /** Hall along the south side, behind the low rooms on the street. */
  hall: { from: 2.9, wide: 7, eaves: 3.9, ridge: 7.25 },
  /** Low rooms under a hipped roof. */
  low: { long: 13.4, deep: 12.65, eaves: 2.95, top: 4.1, run: 3.2 },
  /** Second gable at the back, with its ridge across the hall. */
  wing: { from: 18.7, to: 27.05, end: 8.1, ridge: 7.3 },
  /** Entrance and the lower flat rooms beside it. */
  entrance: { front: 12.9, to: 18.9, roof: 3.6 },
  rooms: { front: 13.1, to: 25.8, roof: 3.45 },
  /** Low wall from the corner along the pavement. */
  kerbWall: 3.6,
}

/** Tom Amey Court on the corner of St Philip's Road: two wings and the low stores behind them. */
export const tomAmey = {
  id: 'w129701096',
  edge: 0,
  corner: [0, 0] as Vec2,
  north: [
    [27.94, 0],
    [28.03, 7.82],
  ] as [Vec2, Vec2],
  inner: [7.22, 7.58] as Vec2,
  west: [
    [5.58, 22.65],
    [-2.12, 22.14],
  ] as [Vec2, Vec2],
  /** Stores along both sides of the court. */
  stores: { from: 10.2, to: 24.6, deep: 1.5 },
}

/** Range behind the community centre. */
export const ameyRange = {
  id: 'w129701106',
  edge: 0,
  wide: 19.94,
  deep: 5.75,
  /** Middles of the canted bays. */
  bays: [1.75, 11.75],
  bay: { half: 1.05, face: 0.62, out: 0.6 },
}

/** Cromarty Place. The front stands behind a planted bed, and cars pass under its south end. */
export const cromarty = {
  id: 'w129701924',
  edge: 2,
  /** The survey shows no gap to the range at the north end. */
  from: -1.65,
  to: 29.2,
  front: 1.5,
  back: 8.3,
  passage: [23.1, 28.8] as Vec2,
  /** Rails before the bed, between the ways to the three doors. */
  rails: [
    [-0.9, 1.7],
    [3.6, 9.3],
    [11, 17.1],
    [18.9, 22.4],
  ] as Vec2[],
  railAt: 0.12,
}
export const cromartyRange = { id: 'w129701923', edge: 3, wide: 18.6, deep: 5.15 }

/** Three town houses of 2022 at Holland Place, from the north. */
export const holland = {
  id: 'w1093985828',
  edge: 2,
  wide: 15.3,
  deep: 9.86,
  /** Back of the two storeys, over a flat single storey. */
  main: 7.9,
  /** Left and right side of each box bay, and the middle of each door. */
  bays: [
    [0.4, 2.8],
    [7.4, 9.8],
    [10.75, 13.15],
  ] as Vec2[],
  out: 0.75,
  doors: [4.15, 6.2, 14.05],
  /** Low walls before the houses. */
  yard: 1.95,
  walls: [
    [0.1, 3.45],
    [5.15, 5.2],
    [6.9, 13.35],
    [14.75, 15.3],
  ] as Vec2[],
}

/**
 * Terrace on Mill Road from 201 to the corner of Ross Street. V runs north from the
 * line of the end house. The survey puts the other fronts half a metre behind the
 * outline, and shows wings at the back which are missing on the map.
 */
export const millCorner = {
  id: 'w129700119',
  edge: 0,
  /** Front of 201 and 203, west of the bend, and its joint with the next three houses. */
  start: [-9.7, 2.48] as Vec2,
  joint: [0.08, 0.5] as Vec2,
  /** Party wall of the gabled end house, and its four corners. */
  party: 14.2,
  gable: [
    [14.2, 0],
    [19.38, 0],
    [21.94, 8.17],
    [16.35, 9.96],
  ] as [Vec2, Vec2, Vec2, Vec2],
  step: [15.72, 6.99] as Vec2,
  back: [1.46, 8.07] as Vec2,
  rear: [-7.75, 9.92] as Vec2,
  /** Lower wings behind the houses, each from its west side at the wall round to the east. */
  wings: [
    [
      [-7.2, 9.81],
      [-6.52, 13.14],
      [-2.92, 12.42],
      [-3.6, 9.09],
    ],
    [
      [1.9, 8.04],
      [2.2, 12],
      [5.9, 11.72],
      [5.6, 7.76],
    ],
    [
      [10.2, 7.41],
      [10.48, 11.1],
      [14.88, 10.77],
      [14.6, 7.08],
    ],
  ] as [Vec2, Vec2, Vec2, Vec2][],
  /** Gault wing of the end house, with a low room between it and the pavement of Ross Street. */
  gault: [
    [20.75, 8.55],
    [21, 13],
    [17.6, 13.3],
    [17.3, 9.66],
  ] as [Vec2, Vec2, Vec2, Vec2],
  room: [
    [21.93, 8.2],
    [21.95, 11.3],
    [20.9, 11.35],
  ] as [Vec2, Vec2, Vec2],
  /** Middle of each bay along its front, half its width and its depth. */
  bays: { west: [3.3, 6.95], row: [3.3, 6.4, 12.5], end: 2.75 },
  bay: { half: 1.4, front: 1.05, out: 0.68 },
  /** Back edge of the pavement of Mill Road, where the garden walls stand. */
  edgeLine: [
    [-9.9, -1.5],
    [0.1, -2.12],
    [14.2, -2.28],
    [19.25, -2.02],
  ] as Vec2[],
  /** Fence and walls on that line, by u. The gaps lead to the doors. */
  fences: [
    [-8.4, -2.7],
    [-2.7, 0.2],
    [1.6, 8.8],
    [10.1, 14.2],
    [14.2, 19.2],
  ] as Vec2[],
  /** Hedges behind the walls: from, to, depth from the pavement edge and height. */
  hedges: [
    [2.1, 8.4, 0.75, 1.75],
    [10.5, 13.9, 0.6, 1.25],
    [14.6, 18.9, 0.5, 1.15],
  ] as [number, number, number, number][],
}
/** Point on the back edge of the pavement of Mill Road. */
export function millEdge(u: number, behind = 0): Vec2 {
  const line = millCorner.edgeLine,
    i = Math.max(
      1,
      line.findIndex((p) => p[0] >= u)
    ),
    [a, b] = [line[i - 1], line[i]]
  return [u, a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]) + behind]
}
/** Four corners of a bay on the front from P to Q, the middle at `x` along it. */
export function millBay([a, b]: Vec2, [c, d]: Vec2, x: number, { half, front, out } = millCorner.bay): Vec2[] {
  const n = Math.hypot(c - a, d - b),
    [e, f] = [(c - a) / n, (d - b) / n]
  const on = (t: number, o: number): Vec2 => [a + e * t + f * o, b + f * t - e * o]
  return [on(x - half, 0), on(x - front, out), on(x + front, out), on(x + half, 0)]
}
/** Every bay of the terrace, from the west. */
export const millBays = () => {
  const { start, joint, party, gable, bays } = millCorner
  return [
    ...bays.west.map((x) => millBay(start, joint, x)),
    ...bays.row.map((x) => millBay(joint, [party, 0.5], x)),
    millBay(gable[0], gable[1], bays.end, { half: 1.75, front: 1.4, out: 0.75 }),
  ]
}

/** 80 and 82. The map cuts the pair along its ridge, and it stands behind the street edge. */
export const pair = {
  id: 'w129692323',
  other: 'w430376606',
  edge: 2,
  wide: 9.3,
  front: 4,
  /** Line between the two IDs, and the back of the main roof. */
  middle: 7.5,
  back: 11,
  wing: { from: 2.9, to: 6.9, end: 13.8 },
  doors: [3.88, 5.42],
  /** Garden wall on the back of the pavement, from north to south. */
  wall: [0.88, 0.63] as Vec2,
}

const rings: [string, Vec2[]][] = [],
  solids: Solid[] = []
const box = (at: Frame, id: string, [u0, u1]: Vec2, [v0, v1]: Vec2, high: number) =>
  solidQuad(id, [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], high)
{
  const { id, edge, low, entrance, rooms, wing, kerbWall } = centre,
    at = frontOf(id, edge)
  if (at) {
    rings.push([
      id,
      (
        [
          [0, 0],
          [low.long, 0],
          [low.long, low.deep],
          [entrance.front, low.deep],
          [entrance.front, entrance.to],
          [rooms.front, entrance.to],
          [rooms.front, rooms.to],
          [wing.end, rooms.to],
          [wing.end, wing.to],
          [0, wing.to],
        ] as Vec2[]
      ).map((p) => at(...p)),
    ])
    solids.push(
      ...solidLine('ross-centre-wall', [at(low.long, 0.15), at(low.long + kerbWall, 0.15)], 0.24, 0.8)
    )
  }
}
{
  const { id, edge, corner, north, inner, west, stores } = tomAmey,
    at = frontOf(id, edge)
  if (at)
    rings.push([
      id,
      [
        corner,
        north[0],
        north[1],
        [stores.to, 7.78] as Vec2,
        [stores.to, 7.78 + stores.deep] as Vec2,
        [stores.from, 7.62 + stores.deep] as Vec2,
        [stores.from, 7.62] as Vec2,
        inner,
        ...west,
      ].map((p) => at(...p)),
    ])
}
{
  const { id, edge, bays, bay } = ameyRange,
    at = frontOf(id, edge)
  if (at)
    bays.forEach((u, i) =>
      solids.push(
        solidQuad(
          'ross-range-bay-' + i,
          [at(u - bay.half, 0), at(u - bay.face, -bay.out), at(u + bay.face, -bay.out), at(u + bay.half, 0)],
          2.6
        )
      )
    )
}
/** Ground floor of Cromarty Place on both sides of its car passage. */
export const cromartyGround: OpenFloor | undefined = (() => {
  const { id, edge, from, to, front, back, passage, rails, railAt } = cromarty,
    at = frontOf(id, edge)
  if (!at) return
  const part = (a: number, b: number) =>
    (
      [
        [a, front],
        [b, front],
        [b, back],
        [a, back],
      ] as Vec2[]
    ).map((p) => at(...p))
  rails.forEach(([a, b], i) =>
    solids.push(...solidLine('cromarty-rail-' + i, [at(a, railAt), at(b, railAt)], 0.14, 0.62))
  )
  const mid = (passage[0] + passage[1]) / 2
  return {
    solid: [part(from, passage[0]), part(passage[1], to)],
    ceilings: [part(...passage)],
    walks: [[at(mid, -1.5), at(mid, back + 2)]],
  }
})()
{
  const { id, edge, wide, deep, bays, out, walls, yard } = holland,
    at = frontOf(id, edge)
  if (at) {
    rings.push([
      id,
      (
        [
          [0, 0],
          ...bays.flatMap(([a, b]): Vec2[] => [
            [a, 0],
            [a, -out],
            [b, -out],
            [b, 0],
          ]),
          [wide, 0],
          [wide, deep],
          [0, deep],
        ] as Vec2[]
      ).map((p) => at(...p)),
    ])
    walls.forEach(([a, b], i) => {
      if (b - a > 0.3) solids.push(...solidLine('holland-wall-' + i, [at(a, -yard), at(b, -yard)], 0.22, 0.95))
    })
    solids.push(
      ...solidLine('holland-party', [at(5.17, 0), at(5.17, -yard)], 0.2, 0.95),
      ...solidLine('holland-end', [at(wide - 0.11, 0), at(wide - 0.11, -yard)], 0.22, 0.95)
    )
  }
}
/** Yard of the corner of Mill Road: low wall, gate and the brick store, in map metres from the building. */
export const millYard = (() => {
  const at = frontOf(millCorner.id, millCorner.edge)
  if (!at) return
  const a = at(21.92, 8.1),
    // The ivy wall of 1A ends here.
    b: Vec2 = [2014.35, 734.9]
  const size = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [c, s] = [(b[0] - a[0]) / size, (b[1] - a[1]) / size]
  // V runs from the pavement into the yard.
  return { a, b, long: size, at: (u: number, v: number): Vec2 => [a[0] + c * u + s * v, a[1] + s * u - c * v] }
})()
export const millYardParts = { from: 3.25, low: 5, gate: 5.95, deep: 2.5 }
{
  const { id, edge, start, joint, party, gable, step, back, rear, wings, gault, room, fences, hedges } =
      millCorner,
    at = frontOf(id, edge)
  if (at && millYard) {
    const map = (ring: Vec2[]) => ring.map((p) => at(...p))
    const [west, middle, east] = wings.map((w) => w.slice().reverse())
    rings.push([
      id,
      map([
        joint,
        [party, joint[1]],
        gable[0],
        gable[1],
        gable[2],
        room[1],
        room[2],
        gault[1],
        gault[2],
        gault[3],
        gable[3],
        step,
        ...east,
        ...middle,
        back,
        ...west,
        rear,
        start,
      ]),
    ])
    const { from, low, gate, deep } = millYardParts,
      { long, at: yard } = millYard
    solids.push(
      ...millBays().map((ring, i) => solidQuad('mill-bay-' + i, map(ring) as [Vec2, Vec2, Vec2, Vec2], 3.4)),
      ...fences.flatMap(([a, b], i) =>
        solidLine(
          'mill-front-' + i,
          map(
            [a, ...millCorner.edgeLine.map((p) => p[0]).filter((u) => u > a && u < b), b].map((u) =>
              millEdge(u, 0.12)
            )
          ),
          0.2,
          0.9
        )
      ),
      ...hedges.flatMap(([a, b, deep, high], i) =>
        solidLine(
          'mill-hedge-' + i,
          map([millEdge(a, 0.3 + deep / 2), millEdge(b, 0.3 + deep / 2)]),
          deep,
          high
        )
      ),
      ...solidLine('mill-corner-wall', [yard(from, 0.12), yard(low, 0.12)], 0.24, 0.85),
      ...solidLine('mill-corner-gate', [yard(low, 0.2), yard(gate, 0.2)], 0.08, 1.95),
      box(yard, 'mill-corner-store', [gate, long], [0, deep], 2.5)
    )
  }
}
{
  const { id, other, edge, wide, front, middle, back, wing, doors, wall } = pair,
    at = frontOf(id, edge)
  if (at) {
    const map = (...ring: Vec2[]) => ring.map((p) => at(...p))
    rings.push(
      [id, map([0, front], [wide, front], [wide, middle], [0, middle])],
      [
        other,
        map(
          [0, middle],
          [wide, middle],
          [wide, back],
          [wing.to, back],
          [wing.to, wing.end],
          [wing.from, wing.end],
          [wing.from, back],
          [0, back]
        ),
      ]
    )
    const line = (u: number): Vec2 => [u, wall[0] + ((wall[1] - wall[0]) * u) / wide]
    pairWalls(doors).forEach(([a, b], i) =>
      solids.push(...solidLine('ross-80-wall-' + i, map(line(a), line(b)), 0.22, 0.85))
    )
    solids.push(...solidLine('ross-80-between', map(line(wide / 2), [wide / 2, front]), 0.12, 0.85))
  }
}
/** Pieces of the garden wall beside the ways to the doors. */
export function pairWalls([a, b]: number[]): Vec2[] {
  return [
    [0, a - 0.5],
    [a + 0.5, b - 0.5],
    [b + 0.5, pair.wide],
  ]
}
export const rossRings = rings
export const rossSolids: Solid[] = solids
