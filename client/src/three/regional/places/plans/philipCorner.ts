import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The iron railings of 43 St Philip's Road at the corner of Sedgwick Street, from a picture named
// 2 September 2021 at https://capturingcambridge.org/romsey/st-philips-road/. The house stands too
// near to the mapped line for a front garden of the house kit. The gateway before the door and the
// height are estimates. Kerbs are in narrowStreets.ts.
const west: Vec2 = [1890.6, 510],
  east: Vec2 = [1895.6, 511.3]
const wide = Math.hypot(east[0] - west[0], east[1] - west[1])
const [dx, dz] = [(east[0] - west[0]) / wide, (east[1] - west[1]) / wide]
/** Metres along the front from No. 41, then out from it. */
const spot = (u: number, v: number): Vec2 => [west[0] + dx * u - dz * v, west[1] + dz * u + dx * v]

export const rails: [name: string, line: Vec2[]][] = [
  ['43-west', [spot(0.06, 0), spot(0.06, 0.97), spot(3.68, 0.88)]],
  ['43-east', [spot(4.76, 0.86), spot(5.12, 0.85), spot(5.12, 0.02)]],
]

/** Pale gritty ground behind them, from the wall to the pavement. */
export const strip: Vec2[] = [spot(0, -0.05), spot(5.2, -0.05), spot(5.2, 0.92), spot(0, 1.04)]

export default {
  bounds: [1889, 509, 1897, 513],
  walls: rails.map(([name, line]) => [name, line, 0.08, 1.05]),
} satisfies PlacePlan
