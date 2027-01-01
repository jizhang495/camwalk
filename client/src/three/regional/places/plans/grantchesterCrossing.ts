import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// FP 1 midway between the two grids. Follow the breaks in the 2022 EA
// canopy. Keep w917394972 south of the hedge and w917394974 north of it.
export const west: Vec2[] = [
  [-1408, 2350.4],
  [-1389, 2352.3],
  [-1374.2, 2355.8],
  [-1355.6, 2357.6],
  [-1346.9, 2357.1],
]
export const east: Vec2[] = [
  [-1340.4, 2357.4],
  [-1325, 2356.8],
  [-1309.4, 2356.2],
  [-1282, 2353.2],
]
export const turn: Vec2[] = [
  [-1346.9, 2349.4],
  [-1344.6, 2332.8],
  [-1338.5, 2307.7],
]
export const rail: Vec2[] = [
  [-1346.27, 2358.4],
  [-1345.8, 2356.36],
]
export const wire: Vec2[] = [
  [-1340.8, 2358.82],
  [-1335.8, 2358.7],
]

export default {
  bounds: [-1412, 2304, -1278, 2361],
  walls: [
    ['west', west, 2.3, 3.4],
    ['east', east, 2.5, 4.1],
    ['turn', turn, 1.94, 3.2],
    ['rail', rail, 0.09, 1.22],
    ['wire', wire, 0.1, 1.09],
  ],
} satisfies PlacePlan
