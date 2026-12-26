import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Walls of the corner buildings and the newer houses round Catharine Street
// where they leave their outlines on the map. U runs along the street front
// from its left end, seen from the street, and v into the plot, in metres.
// This file holds no drawing code, because the route planner loads it.

const outline = (id: string) => region.buildings.find((b) => b.id === id)?.points
/** Frame of the front which starts at one corner of an outline. */
export function frontOf(id: string, edge: number) {
  const p = outline(id)
  if (!p || p.length <= edge) return
  const [a, b] = [p[edge], p[(edge + 1) % p.length]]
  const size = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [c, s] = [(b[0] - a[0]) / size, (b[1] - a[1]) / size]
  return (u: number, v: number): Vec2 => [a[0] + c * u + s * v, a[1] + s * u - c * v]
}

/** 73 Sedgwick Street. The upper floor hangs over a paved forecourt. */
export const warehouse = {
  id: 'w133504441',
  edge: 0,
  /** Sides of the house, and of the part under the gable. */
  left: -0.3,
  gable: 4.2,
  right: 5.45,
  /** Upper floor, wall below it, and the backs of the two storeys, the low link and the garden room. */
  over: 1.2,
  front: 2,
  back: 10.7,
  strip: 9,
  link: 15,
  end: 20,
  /** Left side of the garden room. */
  room: -0.9,
  /** Purple gate to the next house. */
  gate: 1.9,
  /** Old wall and gate of the garden on the left, as far as the corner house. */
  gardenLine: 1.4,
  gardenEnd: -18.7,
  /** Middle of the bicycle against the front. */
  bicycle: [2.5, 1.68] as Vec2,
}

/** Street range of School Court. The archway leads to the court behind. */
export const schoolCourt = {
  id: 'w133758816',
  edge: 6,
  /** Ends of the front, and its lines from north to south: the low link, the canted corner and the main wall. */
  wide: 18.5,
  link: -0.6,
  linkTo: 4,
  corner: [
    [4, -2],
    [6.2, -2],
    [7.4, -0.55],
  ] as Vec2[],
  front: -0.55,
  back: 5.2,
  /** Rooms under the long slope at the back. */
  lean: { from: 12.6, to: 8.4 },
  /** One-storey wing at the back, and its wider end. */
  wing: { left: 0.4, right: 5.8, step: 14.6, wide: 8, end: 21.7 },
  arch: { from: 8.8, to: 11.2 },
  /** On the forecourt: the timber planter with its turn, the brick pier and the iron gate beside No. 12. */
  planter: { at: [7.22, -1.625] as Vec2, turn: Math.PI - Math.atan2(1.45, -1.2), long: 1.5, deep: 0.5 },
  pier: { at: [18.72, -2.35] as Vec2, wide: 0.34 },
  gate: [
    [18.92, -2.35],
    [19.5, -2.35],
  ] as [Vec2, Vec2],
}

/**
 * Jubilee Terrace. U runs along its own front on St Philip's Road, which the
 * survey shows further west than the outline and turned by about two degrees.
 */
export const jubilee = {
  id: 'w133643337',
  edge: 4,
  /** Ends of its front in the frame of the outline. */
  start: [-7.1, -1.2] as Vec2,
  finish: [19.2, -0.1] as Vec2,
  wide: 26.3,
  /** Party walls of the five houses. The two flats stand east of the last. */
  homes: [0, 4.1, 8.2, 12.3, 16.4, 20.5],
  /** Cut corner towards Catharine Street. */
  splay: 1.5,
  back: 8.35,
  /** Backs of the ground floor, of the first house and of the others. */
  first: 9.3,
  rear: 9.75,
  /** Rooms of the first floor over it. */
  rooms: [
    [5.1, 7.7],
    [9.7, 12.3],
    [14.6, 16.4],
    [16.4, 18.5],
    [23.1, 25.8],
  ] as Vec2[],
  yard: 17,
}
/** Place on the map of a point on the front of Jubilee Terrace. */
export const onJubilee = (() => {
  const at = frontOf(jubilee.id, jubilee.edge)
  if (!at) return
  const [a, b] = [at(...jubilee.start), at(...jubilee.finish)]
  const size = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [c, s] = [(b[0] - a[0]) / size, (b[1] - a[1]) / size]
  return (u: number, v: number): Vec2 => [a[0] + c * u + s * v, a[1] + s * u - c * v]
})()

/** 19 to 33 Cavendish Place, from the north. The first two homes stand back. */
export const cavendish = {
  id: 'w133496590',
  edge: 2,
  step: 4.07,
  count: 8,
  back: [1.1, 1.1, 0, 0, 0, 0, 0, 0],
  /** Depth of a home, with its garden room, and the end of the yards. */
  deep: 10.9,
  yard: 18.4,
  /** Two-storey wing at the south end. */
  wing: { wide: 2.7, set: 0.3, deep: 8 },
  /** Kerb of the road before the north and the south end. */
  kerb: [6.95, 6.6],
  /** Low wall round the bed at the north corner. */
  planter: [
    [0.2, -1.5],
    [0.2, -4],
    [0.45, -4.75],
    [1.05, -5.15],
    [1.7, -5.05],
    [2.2, -4.5],
    [2.35, -3.8],
    [2.35, -1.5],
    [0.2, -1.5],
  ] as Vec2[],
  /** The maple between the drives of nos 21 and 23, the lamp at the kerb before it and the car of no. 23. */
  tree: { at: [8.25, -4.95] as Vec2, girth: 0.12 },
  lamp: [8.2, -6.4] as Vec2,
  car: { u: 9.85, v: -3.5 },
}

/** 67 and 69 Catharine Street, with a cut corner towards St Philip's Road. */
export const corner69 = {
  id: 'w133641306',
  edge: 2,
  /** Party wall between the homes, and the corners of the outline from the front round to the back. */
  party: 3.75,
  splay: [
    [7.6, 0],
    [9.42, 1.12],
  ] as [Vec2, Vec2],
  /** Inner sides of the back range and the ends of its two parts. */
  deep: 7.95,
  range: { left: 1.7, end: 12.3 },
  low: { left: 2.6, end: 14.7 },
}
/** 120 Catharine Street, between two gates. */
export const former120 = {
  id: 'w133636140',
  edge: 4,
  left: 0,
  right: 5.2,
  deep: 8.05,
  range: { right: 3.34, end: 17.28 },
}

type Ring = [string, Vec2[]]
const rings: Ring[] = [],
  solids: Solid[] = []
{
  const { id, edge, left, right, gable, front, link, end, room, gardenLine, gardenEnd } = warehouse,
    at = frontOf(id, edge)
  if (at) {
    rings.push([
      id,
      (
        [
          [left, front],
          [right, front],
          [right, link],
          [gable, link],
          [gable, end],
          [room, end],
          [room, link],
          [left, link],
        ] as Vec2[]
      ).map(([u, v]) => at(u, v)),
    ])
    solids.push(
      // Purple gate to the next house, the arched gate and the garden wall on the other side.
      ...solidLine('sedgwick-73-gate', [at(right, warehouse.gate), at(6.4, warehouse.gate)], 0.1, 1.95),
      ...solidLine('sedgwick-73-garden', [at(-1.6, gardenLine), at(left, gardenLine)], 0.12, 1.95),
      ...solidLine('sedgwick-73-wall', [at(gardenEnd, gardenLine), at(-1.6, gardenLine)], 0.23, 1.75),
      quad('sedgwick-73-bins', at, [left, 1.35], [0.85, front], 1.35),
      quad(
        'sedgwick-73-bicycle',
        at,
        [warehouse.bicycle[0] - 0.87, warehouse.bicycle[0] + 0.87],
        [warehouse.bicycle[1] - 0.22, front],
        1.1
      )
    )
  }
}
if (onJubilee) {
  const { id, wide, splay, first, rear, homes, yard } = jubilee,
    at = onJubilee
  const map = (...ring: Vec2[]) => ring.map(([u, v]) => at(u, v))
  rings.push([
    id,
    map(
      [0, 0],
      [wide - splay, 0],
      [wide, splay],
      [wide, rear],
      [homes[1], rear],
      [homes[1], first],
      [0, first]
    ),
  ])
  solids.push(
    ...solidLine('jubilee-back', map([0, first], [0, yard], [homes[5], yard]), 0.12, 1.8),
    ...homes.slice(1).flatMap((u, i) => solidLine('jubilee-side-' + i, map([u, rear], [u, yard]), 0.12, 1.8)),
    ...solidLine('jubilee-wall', map([homes[5] + 0.2, yard], [wide, yard]), 0.22, 2.25)
  )
}
{
  const { id, edge, step, count, back, deep, yard, wing } = cavendish,
    at = frontOf(id, edge)
  if (at) {
    const map = (...ring: Vec2[]) => ring.map(([u, v]) => at(u, v))
    const [turn, end] = [2 * step, count * step]
    rings.push([
      id,
      map(
        [0, back[0]],
        [turn, back[0]],
        [turn, 0],
        [end, 0],
        [end, wing.set],
        [end + wing.wide, wing.set],
        [end + wing.wide, wing.set + wing.deep],
        [end, wing.set + wing.deep],
        [end, deep],
        [turn, deep],
        [turn, deep + back[0]],
        [0, deep + back[0]]
      ),
    ])
    for (let i = 0; i <= count; i++) {
      const v = deep + (back[Math.min(i, count - 1)] ?? 0) + (i === 2 ? back[1] : 0)
      solids.push(...solidLine('cavendish-place-yard-' + i, map([i * step, v], [i * step, yard]), 0.12, 1.75))
    }
    solids.push(
      ...solidLine('cavendish-place-back', map([0, yard], [end, yard]), 0.12, 1.75),
      ...solidLine('cavendish-place-bed', map(...cavendish.planter), 0.2, 0.95),
      solidPost('cavendish-place-maple', at(...cavendish.tree.at), 2 * cavendish.tree.girth, 3),
      solidPost('cavendish-place-lamp', at(...cavendish.lamp), 0.17, 3),
      solidQuad(
        'cavendish-place-car',
        [
          [-0.91, 2.2],
          [0.91, 2.2],
          [0.91, -2.2],
          [-0.91, -2.2],
        ].map(([u, v]) => at(cavendish.car.u + u, cavendish.car.v + v)) as [Vec2, Vec2, Vec2, Vec2],
        1.46
      )
    )
  }
}
/** Points on the side of 67 and 69 to St Philip's Road, by their depth. */
export const besidePhilip = (v: number): Vec2 => [9.42 - 0.0899 * (v - 1.12), v]
{
  const { id, edge, deep, range, low, splay } = corner69,
    at = frontOf(id, edge)
  if (at)
    rings.push([
      id,
      (
        [
          [0, 0],
          ...splay,
          besidePhilip(low.end),
          [low.left, low.end],
          [low.left, range.end],
          [range.left, range.end],
          [range.left, deep],
          [0, deep],
        ] as Vec2[]
      ).map(([u, v]) => at(u, v)),
    ])
}
{
  const { id, edge, left, right, deep, range } = former120,
    at = frontOf(id, edge)
  if (at)
    rings.push([
      id,
      (
        [
          [left, 0],
          [right, 0],
          [right, deep],
          [range.right, deep],
          [range.right, range.end],
          [left, range.end],
        ] as Vec2[]
      ).map(([u, v]) => at(u, v)),
    ])
}
/** Ground floor of School Court on both sides of its archway. */
export const schoolCourtGround: OpenFloor | undefined = (() => {
  const { id, edge, wide, link, corner, front, back, lean, wing, arch } = schoolCourt,
    at = frontOf(id, edge)
  if (!at) return
  const map = (ring: Vec2[]) => ring.map(([u, v]) => at(u, v))
  const north: Vec2[] = [
    [0, link],
    [corner[0][0], link],
    ...corner,
    [arch.from, front],
    [arch.from, back],
    [wing.right, back],
    [wing.right, wing.step],
    [wing.wide, wing.step],
    [wing.wide, wing.end],
    [wing.left, wing.end],
    [wing.left, back],
    [0, back],
  ]
  const south: Vec2[] = [
    [arch.to, front],
    [wide, front],
    [wide, lean.to],
    [lean.from, lean.to],
    [lean.from, back],
    [arch.to, back],
  ]
  return {
    solid: [map(north), map(south)],
    ceilings: [
      map([
        [arch.from, front],
        [arch.to, front],
        [arch.to, back],
        [arch.from, back],
      ]),
    ],
    walks: [
      map([
        [10, -3.4],
        [10, back + 2],
      ]),
    ],
  }
})()

function quad(
  id: string,
  at: (u: number, v: number) => Vec2,
  [u0, u1]: Vec2,
  [v0, v1]: Vec2,
  high: number
): Solid {
  return solidQuad(id, [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], high)
}
{
  const { id, edge, planter, pier, gate } = schoolCourt,
    at = frontOf(id, edge)
  if (at) {
    const {
        at: [u, v],
        turn,
        long,
        deep,
      } = planter,
      [c, s] = [Math.cos(turn), Math.sin(turn)]
    const corner = (x: number, z: number) => at(u + x * c + z * s, v + x * s - z * c)
    const [x, z] = [long / 2, deep / 2]
    solids.push(
      solidQuad('school-court-planter', [corner(-x, -z), corner(x, -z), corner(x, z), corner(-x, z)], 0.65),
      quad(
        'school-court-pier',
        at,
        [pier.at[0] - pier.wide / 2, pier.at[0] + pier.wide / 2],
        [pier.at[1] - pier.wide / 2, pier.at[1] + pier.wide / 2],
        1.4
      ),
      ...solidLine(
        'school-court-gate',
        gate.map((p) => at(...p)),
        0.08,
        1.1
      )
    )
  }
}
export const catharineRings: Ring[] = rings
export const catharineSolids: Solid[] = solids
