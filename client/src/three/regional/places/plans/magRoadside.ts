import type { Vec2 } from '../../../../geo'
import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Madingley Road, chainage west along w3373129 then w1065951994.
// Lady Margaret Road meets it at 106 m. Compare John Sutton's two views
// of the same reach in leaf (13 July) and bare (17 December 2020).
// https://www.geograph.org.uk/photo/6535782
// https://www.geograph.org.uk/photo/6706918
export const road = ruler([
  [-390.5, -675.8],
  [-400.3, -683],
  [-441.8, -707.3],
  [-476.4, -724.1],
  [-482.7, -727.7],
  [-521, -740.2],
  [-562.1, -750.1],
])
const { at, yaw } = road
export const east = (s: number) => yaw(s) - Math.PI / 2
// Splitter opposite the college gates, staggered crossing and T junction.
// The estimates fit between the two traffic tracks. Leave the middle of
// the crossing open and keep the signals off the two short cycle cut-throughs.
export const islands: Vec2[] = [
  [9.5, 14.6],
  [49.6, 53.8],
  [56.5, 60],
  [114.2, 119.6],
]
export const markers = [10.05, 14.05, 50.15, 59.45, 114.75, 119.05]
export const signals: [s: number, offset: number, towardsEast: boolean][] = [
  [51, -4.35, true],
  [51.1, 0, true],
  [58.5, 0, false],
  [58.4, 4.35, false],
  [94, -4.42, true],
  [115.8, 0, true],
  [118.1, 0, false],
  [117.8, 4.39, false],
]
export const lamps: Vec2[] = [
  [22, -4.48],
  [35, 4.45],
  [65, -5.05],
  [86, 4.44],
  [104, -5.6],
  [138.9, -7.7],
  [177.5, -6.6],
]
export const vergePosts: Vec2[] = [
  [100, 5.72],
  [138.4, -4.5],
  [141.6, -4.6],
  [145.7, -4.65],
]
export const stumps: Vec2[] = [
  [100.4, -5.1],
  [102, -4.7],
  [143, -9.23],
  [146.8, -9.17],
]
export const cabinet = at(107.7, -6.3)
export const plate: Vec2 = [-410.85, -679.32]
export const roundel = at(10.6, 5.58)

// Edge behind path w1539078378. Keep the short approaches to Queen's
// Road and the entrance to No. 3 open. The gap after the college wall
// on the opposite side is for the Westminster drive.
const south: Vec2[] = [
  [-410.2, -672.8],
  [-411.4, -677.7],
  [-412.45, -679.7],
  [-417, -684.6],
  [-434, -694],
  [-479.7, -716.9],
  [-490.7, -718.5],
  [-523, -726.5],
  [-569.6, -738.8],
]
const college: Vec2[] = [
  [-442.9, -718.9],
  [-444, -716.9],
  [-445.5, -716.7],
  [-469.5, -728.4],
  [-471.3, -729.9],
  [-472.1, -731.9],
  [-471.6, -734.4],
  [-467.2, -742.9],
]
const corner: Vec2[] = [
  [-480.6, -749.1],
  [-485.4, -739.8],
  [-486.4, -738.6],
  [-487.4, -737.9],
  [-488.9, -737.5],
  [-490.3, -737.5],
  [-499.9, -740.7],
]
const north: Vec2[] = [corner.at(-1)!, [-519, -747.1], [-550.6, -754.8], [-561.9, -757.6], [-574, -761.4]]

export default {
  bounds: [-575, -768, -394, -668],
  ways: ['w3373129', 'w1065951994'],
  walls: [
    ['south', south, 1.17, 2.4],
    ['college', college, 0.34, 1.95],
    ['corner', corner, 0.31, 1.42],
    ['north', north, 1.12, 2.7],
    // The lower canopy on the field side is dense down to the hedge.
    [
      'field',
      [
        [-413, -673.7],
        [-415, -680.5],
        [-431, -689.5],
      ],
      3.2,
      5.5,
    ],
    [
      'avenue',
      [
        [-461, -704.4],
        [-475, -711.7],
        [-496, -715.5],
        [-520, -721.8],
      ],
      3.8,
      5.2,
    ],
    [
      'lucy',
      [
        [-495, -742],
        [-516, -749],
        [-542, -755.2],
      ],
      2.7,
      5.1,
    ],
  ],
  solids: [
    ...solids.posts(
      'lamp',
      lamps.map(([s, r]) => at(s, r)),
      0.17,
      8.4
    ),
    ...solids.posts(
      'signal',
      signals.map(([s, r]) => at(s, r)),
      0.15,
      4
    ),
    ...solids.posts(
      'reflector',
      vergePosts.map(([s, r]) => at(s, r)),
      0.14,
      0.99
    ),
    ...solids.posts(
      'timber',
      stumps.map(([s, r]) => at(s, r)),
      0.13,
      0.67
    ),
    ...solids.posts(
      'keep-left',
      markers.map((s) => at(s, 0)),
      0.33,
      1.08
    ),
    ['control', boxAt(cabinet, yaw(108), 1.18, 0.46), 1.07],
    ['street', boxAt(plate, east(19), 1.17, 0.1), 1.02],
    ...solids.posts('roundel', [roundel], 0.085, 2.85),
  ],
  // Estimate stem positions and broad crowns from the Environment Agency
  // 1 m last-return minus bare earth (TL4055). The leaves reach well over
  // the junction. Put the stems behind the walls and keep the paths clear.
  // The tree with mistletoe stands out on the verge in the winter view.
  trees: [
    [-412.7, -676.6, 11, 9.5],
    [-419.1, -676.5, 10, 8.6],
    [-422.2, -683.9, 11.4, 9.6],
    [-428.8, -688.4, 7.3, 6.2],
    [-452.9, -701.2, 9, 7.8],
    [-463.5, -705.3, 11.3, 10.6],
    [-479, -714.6, 6.2, 5.5],
    [-487.4, -713.9, 10, 8.1],
    [-495.9, -717.4, 10.7, 9],
    [-502.7, -717.9, 17.2, 14.6],
    [-510.1, -718.7, 14.5, 10],
    [-518.7, -724.2, 10, 7],
    [-522.4, -731.7, 12, 8.5],
    [-527.8, -726.2, 9.2, 7.2],
    [-535.2, -727.6, 12, 8.5],
    [-541.1, -736.9, 10.8, 7.6],
    [-431, -715.6, 7.4, 6],
    [-425.1, -710.1, 8.8, 7.9, 'Taxus'],
    [-446.5, -725.1, 10.5, 8.1],
    [-454.3, -729.1, 10.7, 9.5],
    [-462.3, -733.8, 17.5, 15],
    [-467.1, -730.2, 15.7, 13],
    [-468.3, -737.7, 16.2, 13],
    [-487.7, -741.3, 21.2, 15.5],
    [-491.9, -740.8, 13.4, 11.8],
    [-496.3, -742.9, 8.7, 7.8],
    [-503.4, -745.1, 23.6, 15.5],
    [-510.3, -748.3, 12.3, 8.9],
    [-517.8, -749.2, 10, 8],
    [-520.4, -761.7, 19.6, 12.2],
    [-526.3, -755.4, 13.2, 10.6],
    [-535.4, -753.7, 14.3, 11.6],
    [-542.3, -759.2, 10, 8],
  ],
} satisfies PlacePlan
