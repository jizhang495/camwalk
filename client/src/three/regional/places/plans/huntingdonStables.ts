import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Local survey frame from the long north-east wall on w155194978.
// U increases to the north-west and V runs back from the service yard.
export const origin: Vec2 = [-2719.4, -2877.1]
export const yaw = Math.atan2(23, -27.6)
export const pensOrigin: Vec2 = [-2782.4, -2918.5]
export const pensYaw = Math.atan2(27.4, 23.6)
const main = frameAt(origin, yaw)
const west = frameAt(pensOrigin, pensYaw)
export const yard = (u: number, v: number) => main(u, -v)

// Several older outlines extend across what is now paved. Match the
// stepped roofs in the 1 m EA survey and the court on ecology sheet 22.
export type Span = [
  l: number,
  r: number,
  front: number,
  back: number,
  eaves: number,
  ridge: number,
  at?: number,
]
export const near: Span = [-25.67, -18.51, 20.19, 35.46, 7.87, 9.53, 27.86]
export const far: Span = [-6.72, 8.04, 20.19, 40.73, 7.67, 9.65, 28.32]
export const hall: Span[] = [
  near,
  far,
  [-24.6, -10.82, 6.19, 16.23, 7.75, 9.58, 11.04],
  [-22.1, -11.46, 16.23, 20.19, 7.57, 7.64],
  [-18.51, -6.72, 20.19, 27.39, 8.09, 9.57, 27.02],
  [-18.51, -6.72, 27.39, 35.46, 6.01, 6.12],
]
export const returns: Span[] = [
  [8.04, 45.01, 20.19, 37.41, 6.16, 7.71, 31.08],
  [8.04, 17.06, 37.41, 40.68, 5.99, 6.65, 37.66],
  [25.2, 37.39, 37.41, 40.68, 6.29, 6.98, 37.72],
  [-6.72, 44.62, 17.44, 20.19, 3.48, 3.86],
]
export const store: Span[] = [[50.61, 60.93, 24.63, 49.24, 5.1, 5.61]]
export const pens: Span[] = [
  [0.25, 35.92, 0.18, 10.21, 3.58, 5.29],
  [2.13, 27.31, 12.45, 21.03, 5.64, 6.5],
]
const floor = (ranges: Span[], frame = main): OpenFloor => ({
  solid: ranges.map(([l, r, f, b]) => [frame(l, -f), frame(r, -f), frame(r, -b), frame(l, -b)]),
  walks: [],
  ceilings: [],
})
export const huntingdonStablesGround = new Map<string, OpenFloor>([
  ['w155194945', floor(hall)],
  ['w155194978', floor(returns)],
  ['w155194979', floor(store)],
  ['w155194951', floor(pens, west)],
])
export const screen = [yard(-25.81, 35.48), yard(-25.81, 44.46)]
export const field = (u: number, v: number) => west(u, -v)
export default {
  bounds: [-2729, -2846, -2708, -2822],
  homes: [...huntingdonStablesGround.keys(), 'w155194950'],
  walls: [['screen', screen, 0.139, 2.46]],
} satisfies PlacePlan
