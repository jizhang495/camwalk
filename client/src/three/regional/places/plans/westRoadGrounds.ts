// Trees, hedges, fences, parked cars and lamps round Ann's Court, West Road Concert Hall and the
// four Selwyn houses. Figures only, because the route planner loads this file.
// places/westRoadGrounds.ts draws them.
//
// Places, heights and spreads of the trees and hedges come from the Environment Agency 1 m
// surface, moved to the map. It was flown before the library was finished, so nothing on its
// building site is taken over. The car park, its cars and the young trees behind its fence:
// https://www.sel.cam.ac.uk/alumni/anns-court-north (aerial of 2017, page read December 2025),
// https://www.geograph.org.uk/photo/5011040 (30 April 2016) and /5525317 (20 May 2017).
// Trees in the railing of the library: https://www.geograph.org.uk/photo/8347356 (14 June 2026).
// Garden trees: https://commons.wikimedia.org/wiki/File:Ann%27s_Court,_Selwyn_College.jpg (9 April 2022).
// Shrub and bin beside the drive: https://www.westroad.org/about (undated).
// Estimates: every kind of tree but the two pines, single cars and bicycles, the lamps to about 2 m, the
// shrubs beside West-Bye Lane, and all of the walled store's fittings.
import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, frameOf } from '../../solidSpans'
import { brown } from '../../westRoadHousesPlan'
import { eastFront, hoops } from '../../westRoadMusicPlan'

type Quad = [Vec2, Vec2, Vec2, Vec2]
const block = ([x, z]: Vec2, yaw: number, w: number, d: number): Quad => {
  const at = frameAt([x, z], yaw)
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)]
}

/** Clipped hedges: name, line, depth, height and tint. */
export const hedges: [name: string, line: Vec2[], depth: number, height: number, tint: string][] = [
  // Yew along West Road before the hall, on from the hedge at the name board.
  [
    'hall',
    [
      [-677.6, 149.65],
      [-694, 151.35],
      [-707.6, 152.75],
    ],
    0.8,
    1,
    '#4d6b39',
  ],
  // Edge of the playing field on the other side of the road.
  [
    'field',
    [
      [-737, 141.2],
      [-700, 137.7],
      [-661.5, 134.6],
    ],
    1.3,
    1.7,
    '#5d7f3f',
  ],
  // From the end of the library railing along West Road.
  [
    'corner',
    [
      [-817.1, 163.3],
      [-806, 162.5],
      [-796.4, 161.8],
    ],
    1.1,
    1.6,
    '#6f8f52',
  ],
]

/** Dark boarded fence south of the way into the car park. */
export const fence: Vec2[] = [
  [-822.35, 229.8],
  [-822.9, 240],
  [-823.45, 252],
  [-823.8, 263],
]
export const fenceHigh = 1.2
/** Iron railing between the car park and the way to the cloister. */
export const railing: Vec2[] = [
  [-798.75, 216],
  [-799.2, 224.7],
]
export const railingHigh = 1.4

/** Loose shrubs: place, size and tint. */
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  // Beside the concert hall drive.
  [-672.4, 161.9, 2.9, '#4f7038'],
  // Strip behind the fence of the car park.
  [-819.6, 215.9, 1.1, '#7f9a58'],
  [-819.8, 218.7, 1.3, '#5d7f45'],
  [-820, 220.6, 0.9, '#93a35c'],
  [-820.3, 223.2, 1.2, '#6d8a4a'],
  [-818.2, 220.3, 0.8, '#7f9a58'],
  // Foot of the west front of 40 Grange Road, and beside its kitchen wing.
  [-816.9, 233.9, 1.3, '#3f5f33'],
  [-817.3, 243.6, 1.2, '#4f7038'],
  [-797.6, 229.6, 1.5, '#5d7f45'],
  [-794.6, 230.3, 1.2, '#7b9150'],
  // East and south-east of 21 West Road.
  [-733.9, 171.3, 1.3, '#4f7038'],
  [-735.3, 173.5, 1.3, '#5d7f45'],
  [-732.9, 174, 1, '#7b9150'],
  [-732.8, 168.7, 1, '#5d7f45'],
  // Beside West-Bye Lane.
  [-724.4, 157.2, 1.7, '#4f7038'],
  [-721.7, 157.6, 1.4, '#5d7f45'],
  [-720.4, 222.6, 1.9, '#4f7038'],
  [-718.7, 226.1, 1.6, '#5d7f45'],
  [-714.6, 230.9, 1.4, '#4f7038'],
  // Beside the way through the tower.
  [-755.3, 234.5, 1.1, '#5f7f3c'],
]

/** Parked cars: middle, yaw and paint. Those of the car park stand nose to the hedge or to the house. */
export const cars: [at: Vec2, yaw: number, paint: number][] = [
  [[-801.6, 218], 0.03, 2],
  [[-804.3, 218], 0.02, 6],
  [[-807.1, 217.9], 0.04, 6],
  [[-812.6, 217.7], 0.03, 0],
  [[-802.1, 228.2], Math.PI - 0.05, 2],
  [[-804.9, 228.3], Math.PI - 0.03, 4],
  [[-807.6, 228.4], Math.PI - 0.05, 1],
  [[-815.4, 228.7], Math.PI - 0.04, 6],
  // North of the hall.
  [[-718.3, 162.4], 0.12, 2],
  [[-688.6, 152.75], Math.PI / 2 - 0.1, 3],
]
export const carSize = { wide: 1.76, long: 4.15, high: 1.4 }

/** Lamps of Grange Road: place and yaw. The arm reaches over the road. */
export const lamps: [at: Vec2, yaw: number][] = [
  [[-819.55, 180.6], -Math.PI / 2],
  [[-823, 231.4], -Math.PI / 2],
]
export const lampHigh = 7.6
/** Two bicycles at the white hoops beside the hall's canopy: place and yaw. */
export const bikes = [0, 2].map((i): [at: Vec2, yaw: number] => {
  const [[a, b], [c, d]] = eastFront,
    [u, v] = hoops[i]
  return [frameOf(...eastFront)(u + (i ? -0.24 : 0.24), v), Math.atan2(b - d, c - a) - Math.PI / 2]
})
/** Green litter bin behind the end of the hedge. */
export const bin: Vec2 = [-662.75, 149.25]

/**
 * Walled store at the north-east corner of 21 West Road, in the frame of that house: outer walls,
 * height, the depth of the flat roof round its open middle, and the tiled lean-to on the south.
 */
export const store = { u0: 10.35, u1: 16.4, v0: -9.85, v1: -3.1, high: 2.4, deep: 1.7, leanTo: -4.95 }
const inStore = frameAt(brown.at, brown.turn)
const { u0, u1, v0, v1, leanTo } = store

export default {
  bounds: [-826, 133, -659, 265],
  trees: [
    // The conifer north of the library, and trees at the corner of the two roads.
    [-806.5, 170.4, 21.4, 8.6, 'Taxus'],
    [-801, 166.2, 7, 5.5],
    [-792.6, 164.2, 7.5, 6],
    // Young trees in the hedge before the stone front.
    [-817.5, 187.4, 4, 1.9],
    [-817.9, 193.6, 4.4, 2.1],
    [-818.4, 199.6, 3.8, 1.9],
    // Sumacs in the beds of the court.
    [-781, 186.2, 4.4, 3.4],
    [-774.6, 186.4, 3.4, 2.6],
    [-758.8, 187, 3.9, 3],
    // Car park and front gardens of Grange Road.
    [-818.5, 217.3, 5.2, 3.4],
    [-819.1, 222, 4.8, 3.2],
    [-820, 238.6, 6.8, 5.6],
    [-820.6, 245.4, 4, 3],
    [-820.6, 251.4, 19.9, 10.5, 'Taxus'],
    [-821.2, 259.2, 7.6, 4.4],
    [-798.9, 247.9, 9.2, 8],
    [-794.4, 264.6, 7.2, 6.5],
    // Garden south of the court. The map has the first two.
    [-762.4, 246.6, 13.2, 14],
    [-743.2, 251.1, 14.7, 14.5, 'Cedrus'],
    // Beside West-Bye Lane and the hall.
    [-722.4, 211, 11.1, 7.5],
    [-721.9, 218.2, 7.2, 5],
    [-714.8, 154.6, 6.7, 6.5],
    [-700.8, 219.6, 17.8, 9, 'Pinus'],
    [-667.3, 225.5, 24.8, 10, 'Pinus'],
    // Garden of 17 West Road.
    [-709.6, 244.4, 13.4, 7, 'Taxus'],
    [-678.6, 251, 8.2, 7],
  ],
  walls: [
    ...hedges.map(([name, line, depth, height]): [string, Vec2[], number, number] => [
      'hedge-' + name,
      line,
      depth * 0.9,
      height,
    ]),
    ['fence', fence, 0.1, fenceHigh],
    ['railing', railing, 0.08, railingHigh],
  ],
  solids: [
    ['store', [inStore(u0, v0), inStore(u1, v0), inStore(u1, leanTo), inStore(u0, leanTo)], store.high + 0.1],
    ['lean-to', [inStore(11.5, leanTo), inStore(u1, leanTo), inStore(u1, v1), inStore(11.5, v1)], 2.5],
    ...cars.map(([at, yaw], i): [string, Quad, number] => [
      'car-' + i,
      block(at, yaw, carSize.wide, carSize.long),
      carSize.high,
    ]),
    // Leaves stand out from the thick part of a shrub, so its solid is narrower.
    ...shrubs
      .filter(([, , size]) => size > 0.95)
      .map(([x, z, size], i): [string, Quad, number] => [
        'shrub-' + i,
        block([x, z], 0, 0.75 * size, 0.75 * size),
        0.95 * size,
      ]),
    ...lamps.map(([at], i): [string, Quad, number] => ['lamp-' + i, block(at, 0, 0.2, 0.2), 3]),
    ...bikes.map(([at, yaw], i): [string, Quad, number] => ['bike-' + i, block(at, yaw, 1.6, 0.4), 1]),
    ['bin', block(bin, 0, 0.56, 0.56), 1.1],
  ],
} satisfies PlacePlan
