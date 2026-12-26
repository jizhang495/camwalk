import type { Vec2 } from '../../geo'
import { frameAt, solidQuad, type Frame, type Solid } from './solidSpans'

// East House of Jesus College, in the frame of its long front to the drive:
// metres from the south end, then out to the east.
export const eastHouse = { id: 'w161063743', edge: 2, w: 24.1, deep: 12 }
const a: Vec2 = [544.6, -520],
  b: Vec2 = [552.4, -542.8]
export const eastHouseAt: Frame = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
/** South side: a lean-to under slates, and the iron stair to a door on the first floor. The way under its landing stays open. */
export const leanTo = { near: -0.35, far: -4.9, out: 1.75, low: 2.2, high: 3 }
export const stair = { far: -9.3, near: -5.05, out: 1.15, wide: 0.95, level: 2.95 }
/** Bay with the front door, on the drive. */
export const porch = { l: 17.4, r: 20.6, out: 0.95, high: 3 }
const box = (id: string, l: number, r: number, near: number, far: number, high: number) =>
  solidQuad('east-house-' + id, [eastHouseAt(l, near), eastHouseAt(r, near), eastHouseAt(r, far), eastHouseAt(l, far)], high)
export const eastHouseSolids: Solid[] = [
  box('lean-to', -leanTo.out, 0.1, leanTo.near, leanTo.far, leanTo.high),
  box('stair', -stair.out - stair.wide, -stair.out, stair.near, stair.far, stair.level),
  box('porch', porch.l, porch.r, porch.out, -0.1, porch.high),
]
