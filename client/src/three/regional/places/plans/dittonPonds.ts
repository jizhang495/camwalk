import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// OpenStreetMap w1013754904 and w1013754903. The October 2024 map note
// confirms that the first fence runs inside the west edge of w1013635747.
// Split the line at the two 80 cm gates recorded on 2 February 2026.
const north: Vec2[] = [
  [2615.88, -1614.97],
  [2606.57, -1595.5],
  [2593.72, -1567.67],
  [2589.43, -1557.27],
  [2586.71, -1550.43],
  [2586.49, -1546.19],
  [2587.7, -1542.9],
  [2589.74, -1540.36],
  [2592.917, -1537.173],
]
const bend: Vec2[] = [
  [2593.483, -1536.607],
  [2596.4, -1533.67],
  [2602.39, -1524.79],
  [2604.24, -1519.13],
  [2605.34, -1513.46],
  [2605.28, -1512.59],
]
const south: Vec2[] = [
  [2605.28, -1511.79],
  [2605.25, -1510.38],
  [2605.03, -1497.71],
  [2607.26, -1488.8],
  [2620.55, -1460.92],
]

// n13519557106 faces water. At n9351843868 leave the leaf swung east
// alongside the grass footpath, outside the mapped opening.
const wetGate = [north.at(-1)!, bend[0]]
const pathGate: Vec2[] = [
  [2605.34, -1511.74],
  [2606.1, -1511.64],
]

export default {
  bounds: [2582, -1691, 2652, -1458],
  walls: [
    ['north', north, 0.112, 1.1],
    ['bend', bend, 0.112, 1.1],
    ['south', south, 0.112, 1.1],
    ['water-gate', wetGate, 0.072, 1.04],
    ['path-gate', pathGate, 0.072, 1.04],
  ],
  // Estimate the young row on the strip between the cycleway and fence
  // from Geograph 7111934. Leave light through to the open water.
  trees: [
    [2601.79, -1503.45, 2.7, 1.15],
    [2601.65, -1498.15, 2.3, 0.9],
    [2602.81, -1493.75, 3, 1.32],
    [2604.93, -1488.37, 2.42, 1.08],
    [2607.57, -1483.77, 2.09, 0.85],
    [2610.36, -1478.45, 2.52, 1.12],
    [2612.75, -1473.72, 2.97, 1.23],
    [2615.13, -1468.98, 2.32, 0.91],
  ],
} satisfies PlacePlan
