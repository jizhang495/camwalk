import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { plot, type Floor } from './placeFloors'
import { frameAt, frameOf, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plan of the west and north ranges of Wesley House, the café terrace of West
// Court behind them and the Greenhalgh Building. The painters, the walking
// floor and the route planner share these figures, so nothing here draws.
// The architects’ plans and sections of 2017 give the bays. They are fitted to
// the mapped outlines, which are up to a metre deeper.
// https://produzione.divisare.com/projects/379119-niall-mclaughlin-nick-kane-jesus-college

/** Floor of the ranges in metres above the Cam, level with the court. */
export const rangeFloor = 2.6

// ---- Canted stone bays of the library and the dining hall, outside the outline.
/** Reach from the wall, half the front and half the width at the wall. */
export const stoneBays = { deep: 0.56, front: 1.12, half: 1.62 }
/** Middles in metres along the court front, and along the front of the hall. */
export const courtBays = [18.1, 24.25, 30.4]
export const hallBay = 7.6
const webb = region.buildings.find((b) => b.id === 'w329732238')?.points ?? []
const bayRings = [...courtBays.map((x) => [14, x]), [10, hallBay]].flatMap(([i, x]) => {
  const [a, b] = webb.slice(i, i + 2)
  if (!b) return []
  const at = frameOf(a, b),
    u = x - Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
    { deep, front, half } = stoneBays
  return [[at(u - half, 0), at(u - front, deep), at(u + front, deep), at(u + half, 0)]]
}) as [Vec2, Vec2, Vec2, Vec2][]

// ---- Café terrace. U runs west along the garden front of the library from
// the mapped foot of path w408942232, V runs out into the garden.
const start: Vec2 = [302.5, -567.7],
  along: Vec2 = [-0.99826, -0.05899]
export const gardenAt = (u: number, v: number): Vec2 => [
  start[0] + along[0] * u - along[1] * v,
  start[1] + along[1] * u + along[0] * v,
]
export const gardenYaw = Math.atan2(-along[1], along[0])

/** Deck level. The survey has it 7 cm above the court and 1.2 m above the lawn.
 * The ground of the walk falls less on the east side, so the flights differ. */
export const deck = 2.72
export const terrace = {
  east: -1.36,
  west: 21.86,
  north: 11.98,
  /** Glazed room and the glass link to the library. */
  room: { east: 2.1, west: 17.95, south: 1.75, north: 7.3 },
  wall: 0.24,
  /** Outer posts from east to west, then the rows beside the room from the library outwards. */
  posts: [-1.05, 1.9, 5.65, 8.2, 11.85, 14.4, 18, 20.6],
  rows: [2.3, 5.4, 8.7],
  eaves: { east: -1.36, west: 21.86, north: 9.8, south: 1.2 },
}
const riser = 0.168
export type Flight = { from: number; to: number; ground: number; risers: number; head: number; foot: number }
function flight(from: number, to: number, going: number, foot: number): Flight {
  const [x, z] = gardenAt((from + to) / 2, foot + 0.1),
    ground = terrainHeight(x, z),
    risers = Math.max(2, Math.round((deck - ground) / riser))
  return { from, to, ground, risers, head: foot - going * (risers - 1), foot }
}
/** The two flights down to the lawn. The mapped path uses the east one. */
export const flights = {
  east: flight(-1.12, 1.4, 0.36, terrace.north),
  west: flight(18.15, 20.85, 0.3, terrace.north),
}

const toMap = ([v, u]: Vec2) => gardenAt(u, v),
  way = 'west-court-deck'
export const cafeFloors: Floor[] = (() => {
  const { room, east, west, north, wall } = terrace,
    { east: e, west: w } = flights,
    edge = north - wall
  // Each flight slopes through the middle of its treads.
  const steps = (name: string, f: Flight) => {
    const half = (f.foot - f.head) / (f.risers - 1) / 2
    return plot(
      toMap,
      name,
      [f.head, f.foot + half],
      [f.from, f.to],
      (v) => (v > f.head ? f.ground : deck),
      'ew'
    )
  }
  return [
    plot(toMap, way, [0, e.head], [east, room.east], deck, 'e'),
    plot(toMap, way, [room.north, e.head], [room.east, w.from], deck, ''),
    plot(toMap, way, [0, w.head], [room.west, west], deck, 'w'),
    // Between the flights the deck runs out to the parapet.
    plot(toMap, way, [e.head, edge], [e.to, w.from], deck, 'n'),
    plot(toMap, way, [Math.min(e.head, w.head), e.head], [room.east, w.from], deck, ''),
    plot(toMap, way, [w.head, edge], [w.to, west], deck, 'nw'),
    steps(way, e),
    steps('west-court-steps', w),
  ]
})()
/** The walls that a walker meets under the pergola: the glazed room and its link. */
export const cafeRing: Vec2[] = [
  gardenAt(terrace.room.west, 0.02),
  gardenAt(terrace.room.east, 0.02),
  gardenAt(terrace.room.east, terrace.room.north),
  gardenAt(terrace.room.west, terrace.room.north),
]

/** Sunk garden of the bar, west of the terrace. Its walls stand on the lawn. */
export const sunk: Vec2[] = [
  gardenAt(terrace.west, 11.86),
  gardenAt(30.4, 11.86),
  gardenAt(30.4, 2.6),
  gardenAt(terrace.west + 0.1, 2.6),
]
/** Retaining wall and planted bed east of the terrace. */
export const bed = { from: -12.4, to: -1.4, front: 11.9, back: 10.5 }

// ---- Railings on a dwarf wall along the north side, up to the new gable.
export const dwarf: Vec2[][] = [
  [
    [304.95, -571.5],
    [326.95, -568.75],
  ],
  [
    [331.75, -568.35],
    [336.3, -568.1],
  ],
]
/** Brick wall of the Fellows’ garden, seen behind the gable. The survey shows it as far as the lawn. */
export const gardenWall: Vec2[] = [
  [336.5, -568.1],
  [340.1, -576.1],
  [351.5, -574.5],
]
export const gardenWallHeight = 2.15

/** Chimney breast on the garden side of the Principal’s Lodge: its middle as a share of
 * the wall from the left, half its width, its reach and height. */
export const lodgeBreast = { at: 6.1 / 19.8, half: 0.95, out: 0.36, h: 8 }
function breastSolid(): Solid[] {
  const [a, b] = (region.buildings.find((p) => p.id === 'w408942231')?.points ?? []).slice(3, 5)
  if (!b) return []
  const { at, half, out, h } = lodgeBreast,
    u = (at - 0.5) * Math.hypot(b[0] - a[0], b[1] - a[1])
  return [solidBox('wesley-lodge-breast', frameOf(a, b), u, out / 2, 2 * half, out, h)]
}

// ---- Greenhalgh Building. The mapped outline is that of the house it
// replaced. The survey of 2022 shows a shorter one with a gable at each end.
export const greenhalgh = {
  west: [327.1, -568.2] as Vec2,
  gable: 4.55,
  /** Face of the north wall beside the gable. */
  north: -566.95,
  east: 335.35,
  south: -559.1,
  /** West side of the south gable, and its face. */
  bay: 331,
  front: -557.5,
}
const g = greenhalgh
export const greenhalghRing: Vec2[] = [
  [325.6, -559.2],
  [g.bay, g.south],
  [g.bay, g.front],
  [g.east, g.front],
  [g.east, g.north],
  [g.west[0] + g.gable, g.north],
  [g.west[0] + g.gable, -567.93],
  g.west,
]
/** The low room in the corner beside the 1930 range. */
export const corner: [Vec2, Vec2, Vec2, Vec2] = [
  [324.45, -564.2],
  [326.7, -564.2],
  [326.95, -567.05],
  [324.7, -567.05],
]
/** Glazed oak passage between the two west gables of the 1930 range. */
export const gallery: [Vec2, Vec2, Vec2, Vec2] = [
  [257.05, -559.2],
  [257.05, -553.7],
  [259.35, -553.7],
  [259.25, -559.2],
]

/** Tables on the open side of the deck: middle in U and V. */
export const tables: Vec2[] = [3.4, 6.3, 9.2, 12.1, 15].map((u) => [u, 10.75])
/** Oak posts under the pergola: along the front, then along both sides. */
export const posts: Vec2[] = [
  ...terrace.posts.map((u): Vec2 => [u, terrace.rows[2]]),
  ...[terrace.posts[0], terrace.posts[7]].flatMap((u) => terrace.rows.slice(0, 2).map((v): Vec2 => [u, v])),
]

/** Retaining walls and rails of the café terrace. Both flights of steps stay open between them. */
function terraceWalls(): Solid[] {
  const { east, west, north, wall } = terrace,
    { east: e, west: w } = flights,
    h = 2.4
  // A wall from one point of the plan to another, as wide as its brickwork and rail.
  const piece = (id: string, a: Vec2, b: Vec2, wide = wall) =>
    solidLine('west-court-' + id, [gardenAt(...a), gardenAt(...b)], wide, h)
  const front = north - wall / 2,
    rail = 0.06
  return [
    ...piece('front', [e.to, front], [w.from, front]),
    ...piece('cheek-0', [e.to + rail, e.head], [e.to + rail, north], 2 * rail),
    ...piece('cheek-1', [w.from - rail, w.head], [w.from - rail, north], 2 * rail),
    ...piece('cheek-2', [w.to + rail, w.head], [w.to + rail, north], 2 * rail),
    ...piece('front-west', [w.to, front], [west + 0.12, front]),
    ...piece('west', [west + rail, 0.15], [west + rail, north], 2 * rail),
    ...piece('east', [east - rail, 0.15], [east - rail, north], 2 * rail),
    // Brickwork between the east side and the flight of steps.
    ...piece(
      'front-east',
      [(east - 0.12 + e.from) / 2, e.head],
      [(east - 0.12 + e.from) / 2, north],
      e.from - east + 0.12
    ),
  ]
}

const [bedWest, bedEast] = [bed.to, bed.from],
  onDeck = frameAt(start, gardenYaw)
export const wesleyEdges: Solid[] = [
  ...solidLine('west-court-sunk', sunk, 0.24, 1.6),
  ...terraceWalls(),
  ...breastSolid(),
  solidQuad(
    'west-court-bed',
    [
      gardenAt(bedEast, bed.back),
      gardenAt(bedEast, bed.front),
      gardenAt(bedWest, bed.front),
      gardenAt(bedWest, bed.back),
    ],
    1.6
  ),
  ...dwarf.flatMap((line, i) => solidLine('wesley-dwarf-' + i, line, 0.3, 1.7)),
  ...solidLine('fellows-garden', gardenWall, 0.3, gardenWallHeight),
  solidQuad('greenhalgh-room', corner, 3.4),
  solidQuad('west-court-gallery', gallery, 6),
  ...bayRings.map((ring, i) => solidQuad('webb-bay-' + i, ring, 9)),
  ...posts.map(([u, v], i) => solidPost('west-court-post-' + i, gardenAt(u, v), 0.2, 2.7, gardenYaw)),
  ...tables.map(([u, v], i) => solidBox('west-court-table-' + i, onDeck, u, v, 1.9, 0.8, 0.85)),
]
