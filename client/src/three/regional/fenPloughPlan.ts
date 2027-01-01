import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// w211724267, Green End. X increases uphill towards the lane. The level
// survey feet differ by 1.6 m across the pub, so roofs stay level and the
// walking routes and furniture follow the ground below them.
export const origin: Vec2 = [3455.1, -2217]
export const yaw = Math.atan2(1.4, 18.9)
export const at = frameAt(origin, yaw)
export const datum = 2
export const entrance = -8.69
export const gardenDoor = -7.434
export const bay: Vec2[] = [
  [0, -4.46],
  [-0.49, -4.01],
  [-0.49, -2.13],
  [0, -1.68],
]
export const counter: Vec2[] = [
  [1.83, -3.54],
  [6.62, -4.08],
  [8.95, -2.72],
  [10.04, -2.72],
]
export const bench = [4.49, 6.04, 7.59, 9.14]
export const tiledPier: Vec2 = [6.31, -12.553]
export const endTable: Vec2 = [3.036, -14.729]
export const tables: Vec2[] = [
  [1.2, -5.294],
  [5.22, -5.96],
  [8.108, -10.64],
  [11.17, -10.64],
  [11.28, -14.82],
  [-1.97, -11.79],
  [-1.97, -8.98],
  [7.988, -12.966],
  [11.198, -12.548],
]
export const glassTables: Vec2[] = [
  [-8.36, -11.96],
  [-5.198, -11.96],
  [-8.36, -10.257],
  [-8.36, -8.58],
  [-5.316, -8.932],
]

// The canopy of w211724247 straddles the two one-way lanes. Each opening
// has an uninterrupted path under its soffit. Its three supports are in
// the grounds plan with the other outdoor obstructions.
export const portals: Vec2[] = [
  [6.68, 11.137],
  [11.856, 17.841],
]
export const passage = { left: 1.29, right: 21.44, front: -30.73, back: -35.61, lintel: 3.22 }

const ring = (...points: Vec2[]) => points.flatMap(([x, z]) => at(x, z))
const rect = (l: number, r: number, back: number, front: number) =>
  ring([l, front], [r, front], [r, back], [l, back])
function above(low: number, high: number, r: number[]): [number, number, number[]] {
  // drawnWalls adds the terrain at the first corner.
  const dy = datum - terrainHeight(r[0], r[1])
  return [low + dy, high + dy, r]
}
export const fenPloughWalls = {
  corners: 8,
  parts: [
    // The eastern passage joins the bar, dining room and glazed terrace.
    // The kitchen, service quarters, staff side of the bar and upper floor stay closed.
    rect(12.2, 18.94, -6.69, 0),
    rect(12.2, 18.94, -13.53, -10.44),
    rect(12.2, 14.94, -17.5, -13.53),
    rect(18.75, 18.94, -10.44, entrance - 0.82),
    rect(18.75, 18.94, entrance + 0.82, -6.69),
    rect(0, 12.2, -0.19, 0),
    rect(0, 0.19, -4.83, -0.19),
    ring(...bay),
    rect(1.83, 10.04, -2.72, -0.19),
    ring(...counter.slice(0, 3), [8.95, -2.7], [1.83, -2.7]),
    rect(1.53, 12.2, -17.5, -17.31),
    rect(1.49, 1.68, -17.31, -13.42),
    rect(-4.14, 1.72, -13.52, -13.34),
    rect(-4.17, 0, -4.96, -4.78),
    rect(-4.18, -4, -7.04, -4.96),
    // The glass room opens towards the garden path, with a clear line
    // between the tables and through to the bar.
    rect(-9.48, -9.34, -13.44, -7.03),
    rect(-9.34, gardenDoor - 0.83, -13.44, -13.3),
    rect(gardenDoor + 0.83, -4.14, -13.44, -13.3),
    rect(-9.34, -4.14, -7.17, -7.03),
    rect(-4.21, -4.07, -13.34, -11.2),
    rect(-4.21, -4.07, -9.28, -7.03),
    rect(1.72, 9.94, -17.31, -16.59),
    rect(endTable[0] - 0.81, endTable[0] + 0.81, endTable[1] - 0.425, endTable[1] + 0.425),
    ...bench.map((x) => rect(x - 0.54, x + 0.54, -16.6, -15.12)),
    rect(tiledPier[0] - 0.21, tiledPier[0] + 0.21, tiledPier[1] - 0.54, tiledPier[1] + 0.54),
    rect(9.94, 10.1, -17.31, -14.94),
    rect(2.3, 3.71, -6.2, -5.99),
    rect(7.62, 8.32, -6.2, -5.99),
    ...tables.map(([x, z]) => rect(x - 0.82, x + 0.82, z - 0.37, z + 0.37)),
    ...glassTables.map(([x, z]) => rect(x - 0.92, x + 0.92, z - 0.49, z + 0.49)),
  ],
  above: [
    above(2.94, 3.24, rect(0, 8.45, -6.14, 0)),
    above(3.43, 3.67, rect(8.45, 12.2, -6.14, 0)),
    above(3.41, 3.88, rect(1.53, 12.2, -17.5, -6.14)),
    above(3.99, 4.3, rect(12.2, 18.94, -10.44, -6.69)),
    above(2.93, 3.25, rect(-4.14, 1.91, -13.52, -6.14)),
    above(2.26, 2.54, rect(-4.14, 0, -6.14, -4.78)),
    above(2.83, 3.12, rect(-9.48, -4.14, -13.44, -7.03)),
    ...portals.map(([l, r]) => above(passage.lintel, 4.61, rect(l, r, passage.back, passage.front))),
  ],
}
