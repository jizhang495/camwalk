import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// 172 High Street. The paired doors face the road at z = 0. CAMRA
// welcomes visitors to the games room but identifies a separate private hall.
export const origin: Vec2 = [1806.3, -1569.1]
export const yaw = Math.atan2(-4.2, -6.8)
export const clubPoint = frameAt(origin, yaw)
export const door = 4.05
export const counter = -7.11
export const hall = -9.76
export const poolAt: Vec2 = [1.823, -4.27]
export const footballAt: Vec2 = [6.788, -5.309]
export const snugAt: Vec2 = [1.17, -7.71]
export const picnicAt: Vec2 = [6.39, 1.08]
export const bikeAt: Vec2 = [0.719, 1.119]
export const lampAt: Vec2 = [7.526, 2.575]
export const boardAt: Vec2 = [5.19, 0.376]
export const returns = [0.28, 7.44]
const rect = (l: number, r: number, b: number, f: number) => [
  ...clubPoint(l, f),
  ...clubPoint(r, f),
  ...clubPoint(r, b),
  ...clubPoint(l, b),
]
const centred = ([x, z]: Vec2, w: number, d: number) => rect(x - w / 2, x + w / 2, z - d / 2, z + d / 2)

export const chestertonWmcWalls = {
  corners: 4,
  parts: [
    rect(0, 8, -14.76, hall),
    rect(0, 0.18, hall, 0),
    rect(7.82, 8, hall, 0),
    rect(0, door - 0.68, -0.18, 0),
    rect(door + 0.68, 8, -0.18, 0),
    ...[-1, 1].map((s) => centred([door + s * 0.626, -0.431], 0.066, 0.853)),
    // Include the whole staff space behind the short serving shelf.
    rect(2.395, 5.985, hall, counter),
    centred(poolAt, 1.23, 2.1),
    centred(footballAt, 1.02, 1.36),
    centred(snugAt, 1.44, 2.14),
    // Forecourt returns, hand rail, low planter, board and picnic bench.
    ...returns.flatMap((x) => [rect(x - 0.09, x + 0.09, 0, 2.27), rect(x - 0.2, x + 0.2, 2.08, 2.46)]),
    rect(3.17, 3.23, 0.01, 1.01),
    rect(1.72, 2.68, 0.06, 0.28),
    centred(bikeAt, 0.489, 1.738),
    centred(lampAt, 0.18, 0.18),
    centred(boardAt, 0.58, 0.44),
    centred(picnicAt, 1.36, 1.33),
  ],
  above: [[2.64, 3.12] as [number, number]],
}
