import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// On the 1 m returns the short, hipped end stands south and east
// of the mapped corner. Keep the public pavement and the grass path
// open along the bend. The south gable meets the side of the store.
export const alm = frameAt([-1632.368, 2495.105], Math.atan2(-18.582, -0.139))
export const span = 18.583
export const cob = frameAt([-1629.9, 2514.2], Math.atan2(-10.9, -1.2))
export const storeDepth = 4.02
export const storeWidth = 2.43
export const broadwayWalls = {
  w179316430: {
    corners: 4,
    parts: [[...alm(0, 0), ...alm(span, 0), ...alm(span, -5.07), ...alm(0, -5.07)]],
  },
  w179316415: {
    corners: 4,
    parts: [
      [...cob(0, 0), ...cob(10.97, 0), ...cob(10.97, -5.43), ...cob(0, -5.51)],
      [
        ...cob(0.19, 0),
        ...cob(0.19, storeDepth),
        ...cob(storeWidth + 0.19, storeDepth),
        ...cob(storeWidth + 0.19, 0),
      ],
    ],
  },
}

// https://www.geograph.org.uk/photo/6413541 and /6413542
export const first = [alm(-0.793, -4.267), alm(-0.794, 0.19), alm(-0.454, 0.729), alm(2.747, 1.722)]
export const rest = [alm(3.819, 2.06), alm(11.626, 4.513), alm(18.625, 6.716)]
export const drive = [rest[2], cob(0.071, 7.586), cob(0.066, storeDepth - 0.682)]
export const garden = [cob(2.967, 9.209), cob(5.512, 9.411)]
export const lawn = [cob(6.638, 9.489), cob(10.629, 9.798), cob(10.697, 0.154)]
export default {
  bounds: [-1642, 2493, -1627, 2526],
  walls: [
    ['corner', first, 0.243, 0.599],
    ['long', rest, 0.245, 0.644],
    ['side', drive, 0.242, 0.646],
    ['garden', garden, 0.267, 0.336],
    ['lawn', lawn, 0.267, 0.337],
  ],
} satisfies PlacePlan
