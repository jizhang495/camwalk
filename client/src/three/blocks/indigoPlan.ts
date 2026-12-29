import type { Vec2 } from '../../geo'
import { frameOf, solidBox } from '../regional/solidSpans'

export const indigoFront: [Vec2, Vec2] = [
  [47.92, -61.53],
  [44.27, -61.6],
]
export const indigoTable = { x: -0.821, z: 0.534, chair: 0.579 }
export const indigoBoard = { x: 0.323, z: 0.551 }

// The folding chairs are tucked under the sill along St Edward's Passage.
// Keep the right-hand threshold and the full length of the main path free.
const front = frameOf(...indigoFront)
export const indigoFurniture = [
  solidBox(
    'w1095394772-table',
    front,
    indigoTable.x,
    indigoTable.z,
    2 * indigoTable.chair + 0.468,
    0.545,
    0.74
  ),
  solidBox('w1095394772-board', front, indigoBoard.x, indigoBoard.z, 0.472, 0.431, 0.926),
]
