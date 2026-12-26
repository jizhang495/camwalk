import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { frameAt } from './solidSpans'

/** Metres by which Denmore Lodge runs on north of its mapped outline, by the height survey of 2022. */
export const extra = 4
const a: Vec2 = [853.4, -472.5],
  b: Vec2 = [854.7, -463.1],
  at = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
const box = (l: number, r: number, near: number, far: number): [Vec2, Vec2, Vec2, Vec2] => [
  at(l, near),
  at(r, near),
  at(r, far),
  at(l, far),
]
export const solids: NonNullable<PlacePlan['solids']> = [
  ['north-end', box(-extra, 0.05, 0, -5.8), 6],
  ['north-bay', box(-extra + 0.23, -extra + 2.87, 0.92, -0.05), 5.5],
  ['south-bay', box(9.2 - 2.87, 9.2 - 0.23, 0.92, -0.05), 5.5],
]

/** Front garden wall beside the pavement of Brunswick Gardens, then a low wall with railings. */
export const walled: Vec2[] = [
  [846, -470.1],
  [846.75, -462],
]
export const railed: Vec2[] = [
  [846.75, -462],
  [847.4, -455],
]
export const wallHigh = 1.45
/** Boarded gate of the drive, beside the pavement. */
export const gate: Vec2[] = [
  [845.3, -472.6],
  [844.7, -476.7],
]
/** Hedges round the bed between the drive and the lawn. */
export const hedges: Vec2[][] = [
  [
    [845.45, -472.2],
    [852.45, -473.2],
  ],
  [
    [852.45, -473.2],
    [852.05, -476.4],
  ],
]
