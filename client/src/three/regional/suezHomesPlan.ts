import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidPost, solidShrub, type Solid } from './solidSpans'

// Things round no. 128 and no. 130 Suez Road which the map leaves out. Places
// and heights come from the Environment Agency survey of 11 December 2019,
// moved by 1.7 m and 4.6 m to fit the map.

/** Front corner of no. 128 and the direction of its front. X runs along it to the north, Z to the road. */
const front = frameAt([2181.5, 1208.6], Math.atan2(1208.6 - 1195.9, 2184.2 - 2181.5))
/** Flat garage behind no. 128. It stands in the survey but not on the map. */
export const garage = { x: [10.4, 16.3] as Vec2, z: [-19.2, -12.97] as Vec2, top: 2.86 }
/** Small tree between the two homes. */
export const homesTree: Vec2 = [2169.7, 1209.9]
/** Shrubs in front of no. 128, which the survey shows: middle, width, height and leaves. */
export const shrubs: [x: number, z: number, wide: number, high: number, tint: string][] = [
  [2190.4, 1199.4, 1.9, 1.5, '#66774a'],
  [2190.2, 1201, 1.4, 1, '#7f8a52'],
  [2192, 1206.6, 1.5, 1.2, '#5b6c44'],
  [2191.4, 1208.4, 1.4, 1.05, '#6f7f4b'],
  [2188.4, 1209.3, 2.2, 1.6, '#5a6a41'],
  [2186.4, 1208.4, 1.7, 1.4, '#7d8455'],
  [2184, 1209.9, 1.1, 0.8, '#8b8a5a'],
  [2190.9, 1194.1, 1.7, 1.2, '#64744a'],
  [2189.3, 1192.9, 1.4, 0.9, '#76804f'],
]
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
  ...shrubs.flatMap(([x, z, wide, high], i) => solidShrub('suez-shrub-128-' + i, [x, z], wide, high)),
]
