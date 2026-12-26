import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// The Institute of Criminology, Lecture Block A and the birch garden between them,
// as walkers and routes meet them. The painters read the same figures. Nothing here
// draws. Sources and estimates stand in blocks/w26987089.ts and blocks/w132558145.ts.
export const criminology = 'w26987089',
  lectures = 'w132558145'
const degrees = Math.PI / 180

/**
 * Frame of the garden and the institute: U runs east and V south from the inner
 * corner where the pavilion meets the north block, the mapped point 6.
 */
export const garden = { at: [-513.4, 268] as Vec2, turn: 6.9 * degrees }
export const inGarden = frameAt(garden.at, garden.turn)

/** Long block of the institute, on its mapped walls. */
export const block = { east: 12.2, north: -5.4, south: 44.35 }
/**
 * White box on columns. The map draws it 15 m by 10 m. The height survey, the
 * architects' plan and two photographs all give about 9 m by 7.2 m, against the
 * north wall of the mapped outline. The storeys start 2.8 m over the paving.
 */
export const pavilion = { west: -9.6, north: 0, south: 7.4, soffit: 2.8, top: 9.95 }
/** Glazed lobby under the box. Its north side stands back behind the porch. */
export const lobby = { west: -9.3, north: 1.9, south: 7.2 }
/** Round concrete columns. The two southern ones stand inside the glass. */
export const lobbyColumns: Vec2[] = [
  [-8.9, 0.85],
  [-3.4, 0.85],
  [-8.9, 6.45],
  [-3.4, 6.45],
]
/** What walkers cannot enter: the long block and the lobby. */
export const criminologyRing: Vec2[] = (
  [
    [lobby.west, lobby.south],
    [0, lobby.south],
    [-0.02, 44.32],
    [12.26, 44.39],
    [12.13, -5.38],
    [0.05, -5.43],
    [0, lobby.north],
    [lobby.west, lobby.north],
  ] as Vec2[]
).map((p) => inGarden(...p))

/**
 * Frame of Lecture Block A from its real north-west corner. The map draws the walls
 * of the ground floor. The four storeys above reach one bay further west, over the
 * covered way which the mapped terrace leaves out. The survey roof is 34 m long.
 */
export const hall = { at: [-528.81, 319.62] as Vec2, turn: 6.1 * degrees, long: 34.4, deep: 14.25 }
export const inHall = frameAt(hall.at, hall.turn)
/** West wall of the ground floor on the map, behind the covered way. */
export const inner = 6.75
/** Top of the concrete band in map height. It lies 3.4 m over the terrace. */
export const bandTop = 8.34
/** White stair tower on the north side, on its mapped walls. */
export const tower = { west: 19.15, east: 23.85, out: 4.3, chamfer: 0.6 }
/** Middle of the columns along the west edge, 0.72 m by 0.85 m. */
export const wayColumns: Vec2[] = [0.78, 7.15, 13.5].map((v) => [0.36, v])
/** Piers of green slate beside the outer doors of both staircases, by their middle along the wall. */
export const slate = { wide: 0.6, out: 0.42 }
export const slatePiers = [1.97, hall.deep - 1.97]
/** Notice boards in the covered way, turned towards both approaches. */
export const boards: Vec2[] = [
  [3, 3.5],
  [3.1, 8.5],
  [3, 12.3],
]
export const boardTurn = 0.75

/** Level of the terrace, laid with the steps of the Raised Faculty Building. */
export const terraceLevel = 4.94
/** The covered way is level from here to the south. North of it a slope leads to the path. */
export const slope = { foot: -1.6, head: 2.2 }
type Point = [number, number, number]
const over = ([x, z]: Vec2): Point => [x, terrainHeight(x, z) + 0.012, z]
const level = ([x, z]: Vec2): Point => [x, terraceLevel, z]
export const wayFloors: Floor[] = [
  {
    way: 'lecture-block-way',
    corners: [
      level(inHall(0, hall.deep + 0.03)),
      level(inHall(inner, hall.deep + 0.03)),
      level(inHall(inner, slope.head)),
      level(inHall(0, slope.head)),
    ],
    rails: 0,
  },
  {
    way: 'lecture-block-way',
    corners: [
      level(inHall(0, slope.head)),
      level(inHall(inner, slope.head)),
      over(inHall(inner, slope.foot)),
      over(inHall(0, slope.foot)),
    ],
    rails: 0,
  },
]

const roof = (at: (u: number, v: number) => Vec2, [l, r]: Vec2, [n, s]: Vec2) => [
  at(l, s),
  at(r, s),
  at(r, n),
  at(l, n),
]
/** Storeys over the covered way and over the porch, as ceilings for walkers and the camera. */
export const teachingCeilings = [
  { roof: roof(inHall, [0, inner], [0, hall.deep]), low: bandTop - 0.92, high: bandTop + 15 },
  {
    roof: roof(inGarden, [pavilion.west, 0], [pavilion.north, pavilion.south]),
    low: 4.18 + pavilion.soffit,
    high: 4.18 + pavilion.top,
  },
]

// The garden. The gravel and the row of planting are wider than on the map, in the
// proportions of the architects' photographs.
export const pool = { west: -18.5, east: -9.7, north: 1.9, south: 5.95 }
export const bridge = { west: -13.6, east: -11.4 }
export const gravel = { west: -16.4, east: -6.4, north: 8.4, south: 43.1 }
/** Precast wall with a rail beside the path along the Lecture Block. */
export const rampWall = { west: -16.4, east: -0.55, v: 43.32, deep: 0.32, high: 0.72 }
/** Stems by U and V, then a size. Twelve birches stood here in 2004. The places are estimates. */
export const birches: [number, number, number][] = [
  [-14.4, 11.8, 0.94],
  [-10.4, 14.7, 1.04],
  [-14.7, 17.4, 1],
  [-9.2, 19.9, 0.92],
  [-13, 22.4, 1.06],
  [-9.6, 25.6, 0.97],
  [-14.6, 27, 0.9],
  [-11.6, 30.2, 1.03],
  [-8.6, 33.2, 0.95],
  [-14.2, 33.9, 1],
  [-10.6, 37.6, 0.93],
  [-13.9, 40.1, 1.05],
]
/** Round glass rooflights of the basement, set in the planting. */
export const rooflights: Vec2[] = [
  [-4.9, 26],
  [-3.9, 31.3],
  [-3.1, 35.8],
  [-2.7, 40.3],
]
export const rooflight = { radius: 1.15, high: 0.42 }
export const poolSeat = { u: -13.25, v: 3.95, long: 2.3 }
/** Timber bench against the north block, clipped hedge and railing before the north door. */
export const wallBench = { u: -0.5, v: -2.5, long: 1.5 }
export const doorHedge = { from: 1, to: 3.9, v: -6.15, deep: 0.8, high: 0.95 }
export const doorRail = { from: 7.2, to: 12, v: -6.5 }
/** Post with the push pad beside the lobby doors. */
export const pushPost: Vec2 = [-6.15, 1.15]

/** Upright hornbeams on the setts south of the Lecture Block, from the photograph of 2000. */
export const hornbeams: Vec2[] = [
  [15.9, 19.6],
  [21.3, 22.9],
  [27.6, 16.8],
  [27.8, 26.5],
]
/** Cycle stands along the north front, in the frame of the hall. */
export const standRow = { from: 9.2, to: 17.2, v: -1.15, count: 9 }

const line = (id: string, a: Vec2, b: Vec2, deep: number, high: number, bay?: number) =>
  solidLine('teaching-' + id, [inGarden(...a), inGarden(...b)], deep, high, bay)
const box = (id: string, u: number, v: number, w: number, d: number, high: number) =>
  solidBox('teaching-' + id, inGarden, u, v, w, d, high)
const poolBox = (id: string, l: number, r: number) =>
  box(id, (l + r) / 2, (pool.north + pool.south) / 2, r - l, pool.south - pool.north, 0.5)
export const teachingSolids: Solid[] = [
  ...lobbyColumns.slice(0, 2).map((p, i) => solidPost('teaching-column-' + i, inGarden(...p), 0.44, 2.8)),
  ...wayColumns.map(([u, v], i) => solidBox('teaching-pier-' + i, inHall, u, v, 0.72, 0.85, 2.4)),
  ...slatePiers.map((v, i) =>
    solidBox('teaching-slate-' + i, inHall, inner - slate.out / 2, v, slate.out, slate.wide, 2.4)
  ),
  ...boards.map((p, i) =>
    solidBox('teaching-board-' + i, frameAt(inHall(...p), hall.turn + boardTurn), 0, 0, 1.5, 0.12, 2)
  ),
  poolBox('pool-west', pool.west, bridge.west),
  poolBox('pool-east', bridge.east, pool.east),
  ...line('bridge-rail', [bridge.east, pool.north], [bridge.east, pool.south], 0.08, 1.05),
  box('pool-seat', poolSeat.u, poolSeat.v, 0.5, poolSeat.long, 0.45),
  ...line('wall', [rampWall.west, rampWall.v], [rampWall.east, rampWall.v], rampWall.deep, 1.15),
  ...birches.map(([u, v], i) => solidPost('teaching-birch-' + i, inGarden(u, v), 0.24, 2)),
  ...rooflights.map(([u, v], i) =>
    box('rooflight-' + i, u, v, 2 * rooflight.radius, 2 * rooflight.radius, 0.45)
  ),
  box('bench', wallBench.u, wallBench.v, 0.6, wallBench.long, 0.85),
  box(
    'hedge',
    (doorHedge.from + doorHedge.to) / 2,
    doorHedge.v,
    doorHedge.to - doorHedge.from,
    doorHedge.deep,
    doorHedge.high
  ),
  ...line('door-rail', [doorRail.from, doorRail.v], [doorRail.to, doorRail.v], 0.08, 1.05),
  solidPost('teaching-post', inGarden(...pushPost), 0.14, 1),
  // Cycle hoops and rough stones stand in a ring round each trunk.
  ...hornbeams.flatMap((p, i) =>
    [
      [3.2, 1.9],
      [1.9, 3.2],
    ].map(([w, d], j) => solidBox(`teaching-hornbeam-${i}-${j}`, inHall, ...p, w, d, 0.7))
  ),
  solidBox(
    'teaching-stands',
    inHall,
    (standRow.from + standRow.to) / 2,
    standRow.v,
    standRow.to - standRow.from + 0.6,
    1.7,
    0.95
  ),
]
