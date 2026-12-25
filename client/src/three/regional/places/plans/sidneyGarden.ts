import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The Fellows' Garden of Sidney Sussex College behind its wall on Jesus Lane, and the
// pavement on both sides of the lane from Park Street to the garden gate.
// ../sidneyGarden.ts draws what is not a tree and names the photographs.
//
// Trees stand where the 1 m height survey of 11 December 2019 has a crown. Most were bare
// that day and returned only a few points, so their crowns are widened to what hangs over
// the wall in the photographs of 2014 to 2023. Kinds are known only as evergreen or not.

/** Signal for drivers from the east, by the wall. From https://www.geograph.org.uk/photo/7602071 */
export const signalPost: { at: Vec2; yaw: number } = { at: [226.3, -497.75], yaw: 2.1 }
/** Black lamp column where No. 18 meets No. 19, in the same view. */
export const lampPost: { at: Vec2; yaw: number } = { at: [222.2, -504.85], yaw: 0.54 }
/** Speed limit sign by the front of Wesley House and the steel cabinet at its west corner.
 * From https://www.geograph.org.uk/photo/7438441 (23 March 2023), within about 1 m. */
export const limitPost: { at: Vec2; yaw: number } = { at: [266.6, -521.95], yaw: 1.6 }
export const cabinet: { at: Vec2; yaw: number } = { at: [259.3, -522.35], yaw: 0.05 }

/** The two deciduous trees that lean over the wall into the lane: where, height, reach and girth. */
export const overLane: { at: Vec2; h: number; r: number; girth: number }[] = [
  { at: [222.6, -487.4], h: 17.5, r: 8.2, girth: 0.42 },
  { at: [210.6, -477.2], h: 13.4, r: 5.6, girth: 0.3 },
]

/** Clipped evergreens round the west and south of the lawn, up to the college path. */
export const lawnHedge: Vec2[] = [
  [239.4, -500.6],
  [241.2, -494.6],
  [244.8, -487],
  [248.6, -479.6],
  [252, -474.4],
]
export const southHedge: Vec2[] = [
  [260.6, -466.1],
  [268, -468.4],
  [276, -471.2],
]
/** Shrubs of the border under the wall and east of the path: X, Z and size. */
export const border: [x: number, z: number, size: number][] = [
  [240.9, -502.2, 1.9],
  [243.6, -503, 2.3],
  [246.4, -504.1, 1.7],
  [249.2, -504.9, 2.2],
  [252, -505.6, 1.8],
  [254.6, -506.1, 2.4],
  [271.6, -506.4, 1.9],
  [274.2, -505.9, 2.3],
  [276.6, -505.2, 1.6],
  [271.8, -503.2, 1.4],
  [274.4, -502.4, 1.6],
  [284.4, -503.9, 1.9],
  [284.6, -500.6, 1.6],
  [284.3, -497, 2.1],
  [284, -493.4, 1.7],
  [283.7, -489.8, 2.2],
  [283.6, -486.2, 1.6],
]

const square = ([x, z]: Vec2, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]

export default {
  bounds: [172, -525, 288, -463],
  trees: [
    // Dark conifers by the wall opposite No. 7a.
    [172.7, -449.1, 13.2, 4.8, 'Taxus'],
    [175.4, -446.6, 13.6, 5, 'Taxus'],
    [178.4, -453.2, 8.4, 4.6],
    [196.6, -456.2, 11, 6.4],
    [203, -451.4, 15, 6.6, 'Taxus'],
    // Behind the squash court. The one at its corner is in `overLane`.
    [208.6, -469.4, 17, 10],
    [219.4, -457.6, 15.6, 11.5],
    // At the bend. The broad crown before it, over the lane, is in `overLane`.
    [236, -487.4, 9.5, 7],
    [244.8, -492.4, 14, 11],
    [255.4, -469.4, 17.4, 10],
    [264.2, -457.2, 10, 9.4, 'Taxus'],
    [272.6, -447.2, 11.4, 9.6],
    [286, -457.4, 8.8, 6.6],
    [284.2, -476, 8, 5.4],
  ],
  walls: [
    ['lawn-hedge', lawnHedge, 0.9, 1.5],
    ['south-hedge', southHedge, 0.9, 1.3],
  ],
  solids: [
    ['signal', square(signalPost.at, 0.09), 3.4],
    ['lamp', square(lampPost.at, 0.1), 3],
    ['limit', square(limitPost.at, 0.07), 3],
    ['cabinet', square(cabinet.at, 0.36), 1.25],
    ...overLane.map(({ at, girth }, i): NonNullable<PlacePlan['solids']>[number] => [
      'trunk-' + i,
      square(at, girth * 1.2),
      4,
    ]),
    ...border.map(([x, z, size], i): NonNullable<PlacePlan['solids']>[number] => [
      'shrub-' + i,
      square([x, z], size * 0.42),
      size * 0.8,
    ]),
  ],
} satisfies PlacePlan
