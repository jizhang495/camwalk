import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// Former National School, 23 High Street. Increasing X runs west along
// the front and positive Z points towards High Street.
export const origin: Vec2 = [3663.8, -1866.43]
export const yaw = Math.atan2(4.34, -11.95)
export const at = frameAt(origin, yaw)
export const datum = 7.053
export const centre = 6.357
export const inside = 12.464
export const rear = -7.192
export const arch = 9.618
export const display: Vec2 = [10.188, -3.462]
export const plinths: Vec2[] = [
  [11.787, -6.376],
  [11.708, -1.308],
]
export const tray: Vec2 = [9.757, -6.325]

const rect = (l: number, r: number, b: number, f: number) => [
  ...at(l, f),
  ...at(r, f),
  ...at(r, b),
  ...at(l, b),
]
const ceiling = rect(5.513, 12.714, -7.432, 0)
const soffit = datum + 2.854 - terrainHeight(ceiling[0], ceiling[1])
const opening = rect(centre - 0.592, centre + 0.592, -0.225, 0)
const head = datum + 2.175 - terrainHeight(opening[0], opening[1])
const above: [number, number, number[]][] = [
  [soffit, soffit + 0.252, ceiling],
  [head, head + 0.679, opening],
]

export const fenGalleryWalls = {
  corners: 6,
  parts: [
    // The public entrance and one exhibition room. The other side of the
    // passage and the full-depth return belong to a private home.
    rect(0, 5.513, -7.432, 0),
    rect(0.014, 6.858, -17.368, -7.432),
    rect(5.513, 6.679, -7.432, -4.4),
    rect(5.513, centre - 0.592, -0.225, 0),
    rect(centre + 0.592, 12.714, -0.225, 0),
    rect(5.732, 5.846, -1.447, -0.212),
    rect(inside, 12.714, rear, -0.225),
    rect(6.679, 12.714, -7.432, rear),
    rect(7.61, 12.421, -0.554, -0.225),
    rect(display[0] - 0.482, display[0] + 0.482, display[1] - 0.826, display[1] + 0.826),
    ...plinths.map(([x, z]) => rect(x - 0.226, x + 0.226, z - 0.226, z + 0.226)),
    rect(tray[0] - 0.264, tray[0] + 0.264, tray[1] - 0.264, tray[1] + 0.264),
  ],
  above,
}
