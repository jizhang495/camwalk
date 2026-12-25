import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidPost, type Solid } from './solidSpans'

// Things round no. 128 and no. 130 Suez Road which the map leaves out. Places
// and heights come from the Environment Agency survey of 11 December 2019,
// moved by 1.7 m and 4.6 m to fit the map.

/** Front corner of no. 128 and the direction of its front. X runs along it to the north, Z to the road. */
const front = frameAt([2181.5, 1208.6], Math.atan2(1208.6 - 1195.9, 2184.2 - 2181.5))
/** Flat garage behind no. 128. It stands in the survey but not on the map. */
export const garage = { x: [10.4, 16.3] as Vec2, z: [-19.2, -12.97] as Vec2, top: 2.86 }
/** Small tree between the two homes. */
export const homesTree: Vec2 = [2169.7, 1209.9]
export const suezHomesSolids: Solid[] = [
  solidBox(
    'suez-garage-128',
    front,
    (garage.x[0] + garage.x[1]) / 2,
    (garage.z[0] + garage.z[1]) / 2,
    garage.x[1] - garage.x[0],
    garage.z[1] - garage.z[0],
    garage.top
  ),
  solidPost('suez-tree-130', homesTree, 0.45, 3, 0),
]
