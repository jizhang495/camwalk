import type { Vec2 } from '../../geo'
import { frameOf, solidLine, solidShrub, type Frame, type Solid } from './solidSpans'
import { setback } from './parkParadePlan'

// 1 Park Parade, the corner house of the terrace towards Lower Park Street, with its stack, bay,
// front garden and the walled garage behind it. The walk reads this without the painters.
//
// Photographs, all by John Sutton or Martin Tester on Geograph:
// - the front: https://www.geograph.org.uk/photo/7978075 (18 February 2025) and 7493582 (26 May 2023)
// - the back with the garage, its terrace and the posts: https://www.geograph.org.uk/photo/7978078 (18 February 2025)
// - the side of the bay: https://www.geograph.org.uk/photo/7661614 (30 November 2023)
// Like the rest of the terrace the house is drawn 1.3 m behind its mapped front, which leaves the
// front garden of the photographs. Its back moves by as much, so that it keeps its depth of 7.2 m.
export const houseId = 'w100421529'

const toward = (a: Vec2, b: Vec2, d: number): Vec2 => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l]
}
const wing: Vec2 = [196.5, -666.9],
  jog: Vec2 = [201.4, -671.2],
  main: Vec2 = [203.7, -668.6],
  corner: Vec2 = [209.1, -673.4],
  shared: Vec2 = [204, -679.2],
  party: Vec2 = [193.6, -670.1]
/** Depth of the main range. */
export const depth = 7.2
const left = toward(corner, main, setback),
  right = toward(shared, party, setback)
export const house = {
  left,
  right,
  /** Back corners of the main range, on the street and on the party wall. */
  side: toward(corner, main, setback + depth),
  rear: toward(shared, party, setback + depth),
  /** The wing: its end on the party wall, its outer corner, and where it meets the house. */
  party,
  wing,
  jog: toward(jog, wing, setback),
  mapped: [corner, shared] as [Vec2, Vec2],
  /** Garage: the corner on the street, and the end of the wing next door. */
  street: [194.25, -664.95] as Vec2,
  end: [191.2, -668] as Vec2,
}

/** Middle, width and depth of the bay, by the distance from the left end of the front. */
export const bay = { x: 2.55, w: 3.3, out: 0.85 }
/** White stack against the side wall, measured from the front. */
export const stack = { from: 0.25, to: 1.3, out: 0.6 }
/** The wall on the street: how far the posts of the terrace and the low part of it reach from the garage. */
export const terrace = { long: 5.5, floor: 2.75, wall: 3.72, low: 2.65, gate: [8.2, 8.9] as Vec2 }

const span = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** The frame of a wall from its left end: u along it and v out of it. */
export const wallFrame = (a: Vec2, b: Vec2): Frame => {
  const at = frameOf(a, b),
    half = span(a, b) / 2
  return (u, v) => at(u - half, v)
}
const front = wallFrame(left, right),
  flank = wallFrame(house.side, left),
  long = span(house.side, left)

/** Walking outline with the bay, the stack, the garage and its yard. */
export const houseRing: Vec2[] = [
  house.end,
  house.street,
  house.side,
  flank(long - stack.to, 0),
  flank(long - stack.to, stack.out),
  flank(long - stack.from, stack.out),
  flank(long - stack.from, 0),
  left,
  front(bay.x - bay.w / 2, 0),
  front(bay.x - bay.w / 2, bay.out),
  front(bay.x + bay.w / 2, bay.out),
  front(bay.x + bay.w / 2, 0),
  right,
  party,
]

/** Low brick wall of the front garden, open at the path to the door. */
export const garden = { h: 0.6, d: 0.23, door: 6.85, gate: 1.05 }
const w = span(left, right)
export const gardenWalls: Vec2[][] = [
  [front(-0.95, -0.1), front(-0.95, setback - 0.12), front(garden.door - garden.gate / 2, setback - 0.12)],
  [front(garden.door + garden.gate / 2, setback - 0.12), front(w - 0.02, setback - 0.12)],
]
/** Where the tarmac of Lower Park Street meets the flags of Park Parade, square to the kerb. */
const joint: [Vec2, Vec2] = [front(-1.07, setback - 0.12), [210.44, -671.3]]
/** Paving from the front garden to just under the pavement. The map leaves it as grass. */
export const apron: Vec2[] = [
  joint[0],
  front(w, setback - 0.12),
  front(w, setback + 3.08),
  [213.8, -673.3],
  joint[1],
]
/** The same along the side wall, with the tarmac of that street: geograph.org.uk/photo/7493582. */
export const sideApron: Vec2[] = [
  house.side,
  left,
  front(-1.07, 0),
  ...joint,
  [205.99, -668.65],
  [202.84, -667.61],
]
/** Dense evergreen at the corner, over 3 m high. */
export const bush = { at: front(-0.4, 0.62), w: 2.3, h: 3.3 }
export const frontAt = front

export const houseSolids: Solid[] = [
  ...gardenWalls.flatMap((line, i) => solidLine('wall-' + i, line, garden.d, garden.h)),
  ...solidShrub('bush', bush.at, bush.w, bush.h),
].map((s) => ({ ...s, id: 'park-parade-1-' + s.id }))
