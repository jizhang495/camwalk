import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'

// Vicarage Terrace from St Matthew's Street to Sturton Street: a narrow road along the north side of
// its space, one pavement before the homes, and a long wall and hedge opposite. ../vicarageTerrace.ts
// draws it. The kerbs follow the measured fronts, with the road 4.8 m wide as in the photograph.
export const axis: Vec2[] = [
  [1384.6, -151.7],
  [1515.2, -150.3],
  [1529.2, -153.1],
]
/** Metres from St Matthew's Street and to the right of the mapped line, which is the south side. */
export const on = wayFrame(axis)
const at = (s: number, r: number) => on(s, r).at

export const north: Edge = [
  [0, 1.75, 2.05],
  [103, 1.75, 2.05],
  [105, 1.75, 3.1],
  [127, 1.7, 3.1],
  [129.5, 1.3, 2.6],
  [131.5, 0.8, 1.56],
  [141, 0.8, 1.6],
  [144.8, 0.8, 1.6],
]
export const south: Edge = [
  [0, 2.95, 4.3],
  [58, 3.05, 4.4],
  [61, 3.08, 4.67],
  [96.4, 3.05, 4.5],
  [123.8, 3.05, 4.7],
  [125.5, 3, 4.4],
  [129.5, 2.55, 3.6],
  [132, 2.05, 2.8],
  [141, 2, 2.68],
  [144.8, 2, 2.68],
]
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 9, 129],
  [1, 9, 55.5],
]
export const bays: [side: -1 | 1, from: number, to: number][] = [[1, 56, 124]]
/** Place and paint of each car are illustrative. They leave the doors open. */
export const cars = kerbCars(on, { [-1]: north, 1: south }, [
  [1, 73.2, 1],
  [1, 85.3, 4],
  [1, 96.7, 0],
  [1, 109.5, 2],
])

/** Old wall of pale brick, 1.95 m high, which comes down to the start of the hedge. */
export const wall = {
  line: [[1395.95, -154.55], at(11.6, -2.2), at(52.5, -2.2), at(57.4, -2.2)] as Vec2[],
  high: 1.95,
  low: 1.5,
}
export const hedge = {
  line: [at(57.9, -2.66), at(80, -2.72), at(102.4, -2.78)] as Vec2[],
  high: 2.7,
  deep: 1.05,
}
/** Boards from the corner of the day centre to the west gable of 19. */
export const fence = {
  line: [
    [1433.15, -144.62],
    [1445.62, -144.62],
  ] as Vec2[],
  high: 1.85,
}
/** Boards from the front of number 1 to the end house on Sturton Street. */
export const boards = {
  line: [
    [1508.6, -145.55],
    [1514, -146.35],
    [1517.95, -147.85],
  ] as Vec2[],
  high: 1.85,
}
/** Tree full of ivy before the fence, with the things that stand beside it. */
export const ivy = { at: [1443.4, -145.45] as Vec2, high: 5.2, wide: 1.25 }
export const sign: Vec2 = [1441.9, -146.85]
export const stone: Vec2 = [1442.6, -146.75]
export const stub: Vec2 = [1441.6, -145.3]

const post = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1384, -156, 1531, -144],
  ways: ['w3987025'],
  kerbs: { w3987025: { [-1]: north, 1: south } },
  // Tall trees lean over the wall in the photograph. Their places are from the 2019 height survey.
  trees: [
    [1405, -156.4, 9, 5.5],
    [1414.6, -155.9, 8.5, 5],
    [1433.6, -158.4, 13, 7],
    [1438.7, -156.4, 16, 9],
    [1447.2, -155.8, 14, 8],
    [1452.9, -158.2, 11, 6.5],
    [1458.2, -155.9, 9.5, 5],
    [1499.2, -154.6, 10, 5.5],
    [...ivy.at, 10.5, 6],
  ],
  walls: [
    ['wall', wall.line, 0.26, wall.high],
    ['hedge', hedge.line, 0.85, hedge.high],
    ['fence', fence.line, 0.1, fence.high],
    ['boards', boards.line, 0.1, boards.high],
  ],
  solids: [
    ...carSolids(cars),
    ['sign', post(sign, 0.05), 2.3],
    ['stone', post(stone, 0.12), 0.4],
    ['stub', post(stub, 0.1), 0.65],
    ['ivy', post(ivy.at, 0.42), 2.5],
  ],
} satisfies PlacePlan
