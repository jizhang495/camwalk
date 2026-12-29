import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../geo'
import type { Floor } from './regional/placeFloors'
import { frameAt, solidLine } from './regional/solidSpans'

// Christ's New Court. Work uphill along w147488063, then east towards
// the outer rail. The mapped steps run close to that rail. The path to
// the ground-floor doors, w147488045, stays entirely west of the cheek.
export const stairWall = 'w147488063'
export const lowWalkRail = 'w147488077'
export const stairYaw = Math.atan2(21.69, 2.68)
export const stairPoint = frameAt([363.9, -298.53], stairYaw)

type Point = [u: number, height: number, east: number]
type Section = [Point, Point]
type Piece = { bottom: Section; top: Section; rises: number; rails: number }

// EA 1 m composite, DSM minus DTM along the inner half of the flight.
// The three level strips stand about 3.2, 4.1 and 5.0 m above grade.
// The last edge follows p32–31–30 of w13219655, not a square end.
const first = terrainHeight(366.5, -307.35) + 3.18
const second = terrainHeight(368, -314.5) + 4.08
const upper = terrainHeight(368.4, -319.6) + 5
function threshold(x: number, z: number): Point {
  const u = x - 363.9,
    v = z + 298.53
  const c = Math.cos(stairYaw),
    s = Math.sin(stairYaw)
  return [u * c - v * s, upper, u * s + v * c]
}
const west = threshold(366.58, -320.22)
const joint = threshold(369.26, -319.43)
const east = threshold(371.1, -318.7)
const width = 3.24
export const stairStart = 1.1
const toe = (r: number): Point => [stairStart, terrainHeight(...stairPoint(stairStart, r)) + 0.01, r]
const pair = (u: number, y: number, w: number): Section => [
  [u, y, 0],
  [u, y, w],
]
const a: Section = [toe(0), toe(width)]
const b = pair(8.36, first, width)
const c = pair(10.65, first, width)
const d = pair(12.4, first, east[2])
const e = pair(14.43, second, east[2])
const f = pair(18.48, second, east[2])
const g = pair(20.34, upper, east[2])
const split: Point = [g[0][0], upper, joint[2]]

// Flight counts and the widening into the garden are estimates. On a
// landing share the exact corners of both neighbouring support planes.
export const stairPieces: Piece[] = [
  { bottom: a, top: b, rises: 21, rails: 3 },
  { bottom: b, top: c, rises: 0, rails: 3 },
  { bottom: c, top: d, rises: 0, rails: 3 },
  { bottom: d, top: e, rises: 6, rails: 3 },
  { bottom: e, top: f, rises: 0, rails: 3 },
  { bottom: f, top: g, rises: 5, rails: 3 },
  { bottom: [g[0], split], top: [west, joint], rises: 0, rails: 1 },
  { bottom: [split, g[1]], top: [joint, east], rises: 0, rails: 2 },
]

function world([u, y, r]: Point): [number, number, number] {
  const [x, z] = stairPoint(u, r)
  return [x, y, z]
}

// Walk continuously through the middle of the nosings. Rail bits close
// the full drop beside each flight without crossing the bottom approach.
export const typewriterFloors: Floor[] = stairPieces.map(({ bottom, top, rails }) => ({
  way: 'w147488024',
  corners: [world(bottom[0]), world(bottom[1]), world(top[1]), world(top[0])],
  rails,
}))

// Only the west cheek has a mapped wall for the whole run. Give the
// planner and landing masks the outer edge without a second collider.
const outside = [a, c, d, [joint, east]].map(([, [u, , r]]): Vec2 => stairPoint(u, r))
export const typewriterRail = solidLine('new-court-stair-east', outside, 0.08, 1)
