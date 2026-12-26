import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { plot, type Quad, type Shed } from './yardPlan'

// Plan of the shop and the hair salon at 4 Vinery Way, in metres. U runs along the street front from
// the party wall to the south-west (right as seen from the street), V away from the street.
export const shopCorners: [Vec2, Vec2] = [
  [2453.8, 277.5],
  [2447.1, 284.7],
]
const [[x, z], [bx, bz]] = shopCorners,
  d = Math.hypot(bx - x, bz - z),
  [dx, dz] = [(bx - x) / d, (bz - z) / d]
export const atShop = ([u, v]: Vec2): Vec2 => [x + u * dx + v * dz, z + u * dz - v * dx]
export const shopYaw = Math.atan2(-dz, dx)
export const shop = { wide: 9.9, deep: 8, eaves: 5.15, pitch: 0.51, over: 0.35 }
export const salon = { from: -6.35, deep: 21, eaves: 5.5, pitch: 0.78, over: 0.35 }
/** Flat rooms which fill the corner behind the shop, 3 m high in the survey of 11 December 2019. */
export const annex: Vec2[] = [
  [7.9, 8],
  [5.6, 17.6],
  [0, 17.6],
  [0, 8],
]
/** Steel stair to the flat over the shop: foot, landing and its end along the side wall. */
export const stair = { foot: 0.95, top: 3.75, end: 5.55, near: 9.98, far: 10.88, rise: 2.95 }
/** Flat garages or stores behind the salon, 2.6 m high in the survey. The map lacks them, and nobody photographed them. */
export const garages: Shed = {
  at: [2476.2, 284],
  yaw: -0.6435,
  size: [9.8, 4.6, 2.6, 2.6],
  walls: 'gault:#85695a',
  roof: '#4d4e4f',
  door: '#5d6466',
}
const box = (u0: number, u1: number, v0: number, v1: number): Quad => [
  atShop([u0, v0]),
  atShop([u1, v0]),
  atShop([u1, v1]),
  atShop([u0, v1]),
]
/** Boards which hide the bins under the stair. */
export const screen: Vec2[] = [
  [9.95, 0.3],
  [11.02, 0.3],
  [11.02, 3.5],
]
export const things = { letters: [-7.3, -1.5], bin: [6.9, -1.35], pole: [11.35, -0.7] } satisfies Record<string, Vec2>
export const hoops: Vec2[] = [
  [2.1, -1.35],
  [3.1, -1.35],
]
const [a, b, c, e] = annex.map(atShop)
export const shopSolids: [string, Quad, number][] = [
  ['annex', [a, b, c, e], 3],
  ['garages', plot(garages.at, garages.yaw, 9.8, 4.6), 2.6],
  ['stair', box(stair.near, stair.far, stair.foot, stair.end), 2.95],
  ['letters', box(-7.55, -7.05, -1.75, -1.25), 1.5],
  ['bin', box(6.6, 7.2, -1.65, -1.05), 1.1],
  ['pole', box(11.23, 11.47, -0.82, -0.58), 8],
  ...hoops.map(([u, v], i): [string, Quad, number] => ['hoop-' + i, box(u - 0.06, u + 0.06, v - 0.4, v + 0.4), 0.8]),
]
export const shopWalls: NonNullable<PlacePlan['walls']> = [['screen', screen.map(atShop), 0.1, 1.7]]
