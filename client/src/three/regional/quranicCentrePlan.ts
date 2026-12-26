import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { clip, toLocal, toWorld, type Frame, type Plane } from './homePlan'
import { solidBox, solidLine, type Solid } from './solidSpans'

// Plan of the Cambridge Quranic Centre at Radegund Road, once the meeting room of the
// Brethren. blocks/w172783942.ts draws it and names the sources.
//
// U runs along the front from the viewer's left, V away from the road. The hall is a
// true rectangle, turned a degree from the mapped front so that its long walls stay
// within 0.2 m of the outline and its ridge is level.
export const hallSite = region.buildings.find((b) => b.id === 'w172783942')!
const { points } = hallSite
const [a, b] = [points[4], points[0]]
const turn = Math.atan2(b[1] - a[1], b[0] - a[0]) + 0.02
export const frame: Frame = { x: a[0], z: a[1], dx: Math.cos(turn), dz: Math.sin(turn) }
const at = (u: number, v: number) => toWorld(frame, [u, v])

/** Hall: sides, back wall, eaves and ridge. */
export const hall = { left: 0.18, right: 7.58, back: 18, eaves: 2.5, ridge: 6.1 }
export const middle = (hall.left + hall.right) / 2
/** Porch before its gable. */
export const porch = { wide: 5.2, out: 2.7, eaves: 2.45, ridge: 5.25 }
/** Slim piers at its two front corners. */
export const pier = { wide: 0.45, high: 3.75, u: porch.wide / 2 + 0.06 }

const pitch = (hall.ridge - hall.eaves) / (middle - hall.left)
export const hallRing: Vec2[] = [
  [hall.left, 0],
  [hall.right, 0],
  [hall.right, hall.back],
  [hall.left, hall.back],
]
/** The two long slopes and the hip at the back. */
export const hallPlanes: Plane[] = [
  [pitch, 0, hall.eaves - pitch * hall.left],
  [-pitch, 0, hall.eaves + pitch * hall.right],
  [0, -pitch, hall.eaves + pitch * hall.back],
]
const steep = (porch.ridge - porch.eaves) / (porch.wide / 2)
export const porchRing: Vec2[] = [
  [middle - porch.wide / 2, -porch.out],
  [middle + porch.wide / 2, -porch.out],
  [middle + porch.wide / 2, 0],
  [middle - porch.wide / 2, 0],
]
export const porchPlanes: Plane[] = [
  [steep, 0, porch.ridge - steep * middle],
  [-steep, 0, porch.ridge + steep * middle],
]
/** Low building behind the hall, as far as the outline goes. */
export const rearRing = clip(
  points
    .slice(-1)
    .concat(points.slice(0, -1))
    .map((p) => toLocal(frame, p)),
  [0, 1, 0.1 - hall.back]
)

// The front lies where the neighbours have their garden walls and hedges.
export const line = -12.2
/** Brown hedge on the left of the way in. */
export const hedges = [
  { from: [-6.8, line + 0.15] as Vec2, to: [-4.2, line + 0.1] as Vec2, high: 1.6, deep: 0.8, tint: '#8a6a4c' },
]
/**
 * Red brick piers with a pair of tall metal gates before the porch and a small gate beside
 * them. The pair is shut, as in 2017. The small one stands open here.
 */
export const front = {
  v: line - 0.15,
  piers: [0.7, 5.15, 7.2],
  pier: 0.5,
  high: 1.55,
  gate: [0.98, 4.87] as Vec2,
  small: [5.44, 6.95] as Vec2,
  /** Wall on to the boundary of No. 1. */
  wall: [7.45, 8.7] as Vec2,
}
/** Green gates between the garage of 1a and the hall: the left leaf is shut, the right one lies against the wall. */
export const gates = { v: 0.9, from: -5.35, to: -2.5, high: 1.8, open: [1.1, 3.6] as Vec2 }
/** Tarmac round the hall, in two convex parts. */
export const yard: Vec2[][] = [
  [
    [-7, line - 0.1],
    [7.9, line - 0.45],
    [7.9, 0.1],
    [-7, 0.1],
  ],
  [
    [-5.4, 0.1],
    [hall.left, 0.1],
    [hall.left + 0.5, 23.4],
    [-2.4, 23.4],
  ],
]
/** The blue car of 2017 beside the way in. */
export const car = { u: -4.7, v: -6.6, yaw: 0.25 }

export const hallSolids: Solid[] = [
  ...[-1, 1].map((s) =>
    solidBox('quranic-pier' + s, at, middle + s * pier.u, -porch.out - 0.02, pier.wide, pier.wide, pier.high)
  ),
  solidBox('quranic-porch', at, middle, -porch.out / 2, porch.wide, porch.out, porch.eaves),
  ...hedges.flatMap(({ from, to, high, deep }, i) =>
    solidLine('quranic-hedge' + i, [at(...from), at(...to)], deep, high)
  ),
  ...front.piers.map((u, i) =>
    solidBox('quranic-front' + i, at, u, front.v, front.pier, front.pier, front.high)
  ),
  ...solidLine('quranic-gates', [at(front.gate[0], front.v), at(front.gate[1], front.v)], 0.08, 1.5),
  ...solidLine(
    'quranic-small-gate',
    [at(front.small[0], front.v), at(front.small[0], front.v + 1.1)],
    0.06,
    1.35
  ),
  ...solidLine('quranic-wall', [at(front.wall[0], front.v), at(front.wall[1], front.v)], 0.23, 0.95),
  ...solidLine('quranic-gate', [at(gates.from, gates.v), at(gates.to, gates.v)], 0.1, gates.high),
  solidBox(
    'quranic-car',
    (u, v) => {
      const [c, s] = [Math.cos(car.yaw), Math.sin(car.yaw)]
      // The kit turns the car the other way round, because V runs away from the road.
      return at(car.u + u * c + v * s, car.v - u * s + v * c)
    },
    0,
    0,
    1.75,
    4.3,
    1.6
  ),
]
