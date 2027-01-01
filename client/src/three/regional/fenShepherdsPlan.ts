import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// Ancient Shepherds, 5 High Street. X increases westward. Keep the route
// through the mapped service lane open beside the east gable.
export const origin: Vec2 = [3775.71, -1824.85]
export const yaw = Math.atan2(6.91, -17.08)
export const at = frameAt(origin, yaw)
export const datum = 7.456
export const east = 0.601,
  west = 18.424
export const door = 6.211,
  lobby = 9.523
export const post: Vec2 = [3.317, -3.988]
export const bay: Vec2[] = [
  [7.375, 0],
  [7.792, 0.689],
  [9.302, 0.689],
  [9.719, 0],
]
export const tables: Vec2[] = [
  [2.181, -1.281],
  [3.714, -5.614],
  [7.496, -5.008],
  [12.426, -1.364],
  [16.478, -1.482],
]
export const fireside: Vec2 = [1.989, -3.972]
export const bayTable: Vec2 = [8.55, -1.279]

const rect = (l: number, r: number, b: number, f: number) => [
  ...at(l, f),
  ...at(r, f),
  ...at(r, b),
  ...at(l, b),
]
function roof(
  l: number,
  r: number,
  b: number,
  f: number,
  low: number,
  high: number
): [number, number, number[]] {
  const ring = rect(l, r, b, f)
  const offset = datum - terrainHeight(ring[0], ring[1])
  return [low + offset, high + offset, ring]
}

export const fenShepherdsWalls = {
  corners: 6,
  parts: [
    rect(east, west, -0.233, 0),
    bay.flatMap(([x, z]) => at(x, z)),
    rect(door - 0.697, door + 0.697, 0, 0.536),
    rect(east, 0.809, -6.634, -0.233),
    rect(east - 0.203, east, -6.434, -2.324),
    rect(18.204, west, -6.634, -0.233),
    // The staff side of the bar, kitchen and rear wing remain closed.
    // A short lobby connects to the car park beside the service counter.
    rect(east, 8.33, -8.77, -6.634),
    rect(10.712, west, -8.77, -6.634),
    rect(13.477, 18.45, -22.862, -8.77),
    rect(8.33, lobby - 0.736, -8.77, -8.578),
    rect(lobby + 0.736, 10.712, -8.77, -8.578),
    rect(8.789, 8.872, -8.578, -7.229),
    rect(13.483, 18.204, -6.634, -4.394),
    rect(10.712, 13.483, -6.634, -6.394),
    rect(0.809, 1.318, -5.012, -3.115),
    rect(post[0] - 0.091, post[0] + 0.091, post[1] - 0.092, post[1] + 0.092),
    rect(5.076, 5.594, -6.634, -3.928),
    rect(10.419, 10.658, -2.248, -0.233),
    rect(10.419, 10.658, -6.634, -4.487),
    ...tables.map(([x, z]) => rect(x - 0.854, x + 0.854, z - 0.402, z + 0.402)),
    rect(fireside[0] - 0.402, fireside[0] + 0.402, fireside[1] - 0.854, fireside[1] + 0.854),
    rect(bayTable[0] - 0.924, bayTable[0] + 0.924, bayTable[1] - 0.924, bayTable[1] + 0.924),
  ],
  above: [
    roof(east, west, -6.634, 0, 2.607, 2.89),
    roof(8.33, 10.712, -8.77, -6.634, 2.617, 2.736),
    roof(lobby - 0.736, lobby + 0.736, -8.77, -8.578, 2.421, 2.617),
  ],
}
