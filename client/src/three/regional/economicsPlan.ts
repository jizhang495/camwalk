import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { yawOf } from '../roadPlan'
import type { OpenFloor } from './homePlan'
import { plot, type Floor } from './placeFloors'
import { frameAt, frameOf, solidBox, solidLine, type Solid } from './solidSpans'

// Plan of the Austin Robinson Building, the long brick range on the west side of the
// Sidgwick Site. The map cuts it into three outlines. The middle one stands on piers:
// both main entrances open off the covered space below it, and people walk through
// to the path on the west side. Nothing in this file draws, so that navigation can
// read the open ground floor. The sources stand in economicsFronts.ts.

/** The three outlines from south to north. */
export const south = 'w132558143',
  middle = 'w132558227',
  north = 'w26378137'
/** Top of the brick walls and underside of the first floor, in metres above the Cam. */
export const parapet = 18.4,
  underside = 8.25

const site = (id: string) => region.buildings.find((b) => b.id === id)
const points = (id: string) => site(id)?.points ?? []
const [, a, b] = points(middle)
/** The covered space: U runs north along the court side, V runs west from it. */
const court = a && b ? frameAt(a, yawOf(a, b)) : (): Vec2 => [0, 0]
export const hall = (u: number, v: number) => court(u, -v)

/** Depth of the covered space, and the brick rooms that stand forward on its south side. */
export const deep = 9.8
export const rooms = { out: 1.1, high: 2.62, door: [5.2, 6.9] as Vec2 }
/** South-east corners of the four concrete piers, which are square. */
export const pier = 0.56
export const piers: Vec2[] = [
  [1.8, 0.02],
  [10.2, 0.02],
  [1.8, deep - pier],
  [10.3, deep - pier],
]
/** Steel fence along the west side, with an open gate at the mapped steps. */
export const fence = { v: 9.62, runs: [[1.2, 4.4] as Vec2, [6.05, 10.4] as Vec2], high: 2.3 }
export const leaf = { u: 4.4, from: 8.05, to: 9.55 }

/**
 * Level of the paving, in metres above the Cam. It runs in level from the court,
 * which is laid at 5.02 m beside the Raised Faculty Building. The terrain below
 * falls by 0.2 m towards the west path. One centimetre keeps the two apart where
 * they overlap.
 */
export const paving = 5.01
/** How far the paving goes. On the east side it meets the paving of the court. */
export const paved = { from: -0.05, to: 10.85, west: 9.87 }
/** Way down at the gate, the mapped steps w133765508. */
export const steps = { from: 4.5, to: 5.95, foot: 11.09, risers: 3 }
const beside = (u: number, v: number) => terrainHeight(...hall(u, v)) + 0.012
/** The paving as walking floors, listed in `placedFloors` in bridgeDecks.ts. */
export const economicsFloors: Floor[] = (() => {
  const toMap = ([u, v]: Vec2) => hall(u, v),
    way = 'economics-entrance',
    wide: Vec2 = [paved.from, paved.to]
  return [
    plot(toMap, way, wide, [0, paved.west], paving, ''),
    plot(
      toMap,
      way,
      [steps.from, steps.to],
      [paved.west, steps.foot],
      (u, v) => (v === paved.west ? paving : beside(u, v)),
      ''
    ),
  ]
})()

const ring = (corners: Vec2[]) => corners.map(([u, v]) => hall(u, v))
const [from, to] = rooms.door
const solid = [
  ring([
    [-0.1, 0],
    [rooms.out, 0],
    [rooms.out, from],
    [0.05, from],
    [0.05, to],
    [rooms.out, to],
    [rooms.out, 9.7],
    [-0.1, 9.7],
  ]),
  ...piers.map(([u, v]) =>
    ring([
      [u, v],
      [u + pier, v],
      [u + pier, v + pier],
      [u, v + pier],
    ])
  ),
]
/** From the court to both doors, and through the gate to the path on the west side. */
export const hallWalks: Vec2[][] = [
  ring([
    [6, -2.5],
    [6, 4.9],
    [5.2, 7.6],
    [5.2, 12.4],
  ]),
  ring([
    [6, 4.9],
    [2.2, 6.05],
  ]),
  ring([
    [6, 4.9],
    [9.9, 4.9],
  ]),
]
/** The ground floor of the middle outline for walkers. */
export const economicsOpen = new Map<Feature, OpenFloor>(
  [site(middle)].flatMap((s) => (s ? [[s, { solid, ceilings: [], walks: hallWalks }]] : []))
)
/** The storeys above it. */
export const economicsCeilings = a && b ? [{ roof: points(middle), low: underside, high: parapet }] : []

// ------------------------------------------------ In front of the court side

const [, c, d] = points(south)
const front = c && d ? frameAt(c, yawOf(c, d)) : (): Vec2 => [0, 0]
/** Metres north along the court side of the south part, and out from its wall. */
export const terrace = (u: number, out: number) => front(u, out)
/** Glazed porch of the café. */
export const porch = { from: 21.5, to: 24.9, out: 1.15, high: 2.55 }
/** Shrubs along the foot of the wall: start, end, width and height. */
export const bushes: [from: number, to: number, out: number, high: number][] = [
  [0.6, 8.6, 1.5, 2.2],
  // Beside the glazed porch, 13 August 2024.
  [25.4, 27.6, 1.1, 2.5],
  [36.6, 41.6, 1.2, 1.7],
]

/** Doors of the library in the middle of the north side of the covered space, with what stands before them. */
export const libraryDoor = {
  wide: 3.3,
  /** Box for returned books: its middle before the left edge of the doors, front, width and depth. */
  box: { before: 1.325, out: 0.95, w: 0.85, d: 0.6 },
  /** Rails square to the wall, beside both edges of the doors. */
  rail: { aside: 0.35, out: 1.45 },
}
const [g, h] = points(north)
/** Metres from the middle of the library doors, and out into the covered space. */
export const atLibrary = g && h ? frameOf(g, h) : (): Vec2 => [0, 0]
const { wide, box, rail } = libraryDoor

/** Two shallow window bays of the library towards the garden: metres from the north end, width and depth. */
export const libraryBays = { at: [16.3, 19.5], wide: 2.6, out: 0.47 }
const ends = [points(north)[5], points(north)[0]],
  onGarden = ends[0] && ends[1] ? frameAt(ends[0], yawOf(ends[0], ends[1])) : (): Vec2 => [0, 0]

export const economicsSolids: Solid[] = [
  ...fence.runs.flatMap((run, i) =>
    solidLine('economics-fence-' + i, [hall(run[0], fence.v), hall(run[1], fence.v)], 0.08, fence.high)
  ),
  ...solidLine('economics-gate', [hall(leaf.u, leaf.from), hall(leaf.u, leaf.to)], 0.08, fence.high),
  solidBox(
    'economics-porch',
    terrace,
    (porch.from + porch.to) / 2,
    porch.out / 2,
    porch.to - porch.from,
    porch.out,
    porch.high
  ),
  solidBox('economics-books', atLibrary, -wide / 2 - box.before, box.out - box.d / 2, box.w, box.d, 1.35),
  ...[-1, 1].map((s) =>
    solidBox('economics-rail-' + s, atLibrary, s * (wide / 2 + rail.aside), rail.out / 2, 0.1, rail.out, 0.98)
  ),
  ...libraryBays.at.map((x, i) =>
    solidBox(
      'economics-bay-' + i,
      onGarden,
      x + libraryBays.wide / 2,
      libraryBays.out / 2,
      libraryBays.wide,
      libraryBays.out,
      3
    )
  ),
  ...bushes.map(([l, r, out, high], i) =>
    solidBox('economics-bushes-' + i, terrace, (l + r) / 2, out / 2, r - l, out, high)
  ),
]
