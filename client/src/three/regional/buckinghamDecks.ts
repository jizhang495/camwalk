import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Floor } from './placeFloors'
import { frameOf, solidBox, type Solid } from './solidSpans'

// The raised passage between the two bars of Buckingham Court. It lies over
// the car park, one storey above the lawn, and steps up once on its way north.
// Three flights reach it through the gaps between the ranges. The painters, the
// walking floor and the collision all take their levels from here.
// Levels come from the 2022 surface, 9.27 m and 10.22 m above the sea.
type Point = [number, number, number]

/** Metres above the Cam. */
export const lower = 3.87,
  upper = 4.82

const mix = ([a, b]: Vec2, [c, d]: Vec2, t: number): Vec2 => [a + (c - a) * t, b + (d - b) * t]
/** The point d metres from a towards b. */
export const toward = (a: Vec2, b: Vec2, d: number) => mix(a, b, d / Math.hypot(b[0] - a[0], b[1] - a[1]))

// Corners of the mapped ranges beside the passage
const back304: Vec2 = [-190.8, -639.1],
  west304: Vec2 = [-205.8, -653.8],
  north304: Vec2 = [-200.1, -659.5],
  bar304: Vec2 = [-192.5, -637.5],
  joint: Vec2 = [-207.4, -652.2],
  south303: Vec2 = [-206.7, -654.6],
  east303: Vec2 = [-200.8, -660.2],
  west303: Vec2 = [-229.3, -676.5],
  north303: Vec2 = [-223.6, -682.1],
  west302: Vec2 = [-229.8, -677.3],
  north302: Vec2 = [-224.4, -682.7],
  north870: Vec2 = [-232.6, -676.7]

/**
 * The passage runs on past the mapped end of the south-east ranges to the parapet above the car
 * park door: both ends of that wall, on the side of the higher and of the lower bar.
 */
const end304: Vec2 = [-196.8, -630.1],
  corner304: Vec2 = [-183.4, -643.5]
export const doorWall: [gate: Vec2, start: Vec2] = [
  toward(end304, corner304, 8.4),
  toward(corner304, end304, 8.1),
]
/** The wall is this thick. */
export const doorDepth = 0.25
const closed: [Vec2, Vec2] = [toward(doorWall[0], bar304, doorDepth), toward(doorWall[1], back304, doorDepth)]
/** Outline of the south-east ranges for walkers, with the passage open as far as that wall. */
export const buckinghamRing = (ring: Vec2[]) =>
  ring.map((p) => {
    const is = ([x, z]: Vec2) => p[0] === x && p[1] === z
    return is(bar304) ? closed[0] : is(back304) ? closed[1] : p
  })

/** Brick parapet which closes the north end of the passage. */
export const parapet: [Vec2, Vec2, Vec2] = [west302, [-231.2, -677.05], north870]
export const parapetWall = { rise: 1.12, thick: 0.36 }
// The middle of each piece stands off the edge of the passage, so it rises from the ground below.
export const buckinghamSolids: Solid[] = parapet.slice(1).map((b, i) => {
  const a = parapet[i],
    at = frameOf(a, b)
  return solidBox(
    'buckingham-parapet-' + i,
    at,
    0,
    0.06,
    Math.hypot(b[0] - a[0], b[1] - a[1]),
    parapetWall.thick,
    upper + parapetWall.rise - terrainHeight(...at(0, 0.06))
  )
})

/** A level or a flight between two edges, each given from left to right looking along it. */
function floor(way: string, [a, b]: [Vec2, Vec2], [d, c]: [Vec2, Vec2], from: number | 'ground', to: number) {
  const at = ([x, z]: Vec2, y: number | 'ground'): Point => [
    x,
    y === 'ground' ? terrainHeight(x, z) + 0.032 : y,
    z,
  ]
  let ring: Floor['corners'] = [at(a, from), at(b, from), at(c, to), at(d, to)]
  const turn = ring.reduce((sum, [x, , z], i) => {
    const [u, , v] = ring[(i + 1) % 4]
    return sum + z * u - x * v
  }, 0)
  if (turn < 0) ring = [ring[1], ring[0], ring[3], ring[2]]
  return { way, corners: ring, rails: 0 }
}

/** A flight between two walls that starts `start` metres in and climbs for `run`. */
function gap(way: string, left: [Vec2, Vec2], right: [Vec2, Vec2], start: number, run: number, top: number) {
  const across = (d: number): [Vec2, Vec2] => [toward(...left, d), toward(...right, d)]
  return [
    floor(way, across(start), across(start + run), 'ground', top),
    floor(way, across(start + run), [left[1], right[1]], top, top),
  ]
}
const rise = (at: number): [Vec2, Vec2] => [toward(joint, north870, at + 1), toward(south303, west303, at)]

/** Where each flight begins, in metres from the face of the ranges. */
export const flights = { start: 0.9, run: 4.6, step: 0.7, stride: 1.9 }
const top = rise(flights.step + flights.stride)

const foot = (left: [Vec2, Vec2], right: [Vec2, Vec2], [a, b]: Vec2): Vec2[] => [
  toward(...left, -a),
  toward(...right, -b),
  toward(...right, flights.start),
  toward(...left, flights.start),
]
/** Ground in front of the two flights from the lawn, out to the edge of the mapped path. */
export const feet = {
  south: foot([north304, west304], [east303, south303], [0.27, 0.27]),
  north: foot([north303, west303], [north302, west302], [0.5, 0.02]),
}

export const buckinghamFloors: Floor[] = [
  // Up from the lawn between the two lower ranges
  ...gap('w137992341', [north304, west304], [east303, south303], flights.start, flights.run, lower),
  floor('w137992325', closed, [bar304, back304], lower, lower),
  floor('w137992325', [bar304, back304], [joint, west304], lower, lower),
  floor('w137992325', [joint, west304], rise(flights.step), lower, lower),
  // Six steps in the passage
  floor('w137992345', rise(flights.step), top, lower, upper),
  floor('w137992351', top, [north870, west303], upper, upper),
  // Up from the lawn again, past the Buckingham Room
  ...gap('w137992318', [north303, west303], [north302, west302], flights.start, flights.run, upper),
]
// The parapet stands on two edges of the last corner. The open edges are the
// passage and the head of the flight.
{
  const [q, r, s] = parapet
  const at = ([x, z]: Vec2): Point => [x, upper, z]
  buckinghamFloors.push({ way: 'w137992351', corners: [at(q), at(r), at(s), at(west303)], rails: 6 })
}
