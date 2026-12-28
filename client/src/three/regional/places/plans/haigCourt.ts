import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Haig Court w131306529, John Salmon, 25 August 2009, Geograph 1458220.
// Estimated returns around the open porch. Keep the garden walls 35 cm
// inside the backs of both public footways. Break each run for a side gate.
export const high: Vec2[] = [
  [1477.48, -1511.7],
  [1478.87, -1511.64],
  [1481.11, -1509.54],
  [1481.01, -1506.52],
  [1476.92, -1503.63],
]
export const union: Vec2[] = [
  [1477.72, -1517.15],
  [1481.95, -1516.95],
  [1477.72, -1521.41],
]
const south: Vec2[] = [
  [1475.84, -1502.87],
  [1467.12, -1496.72],
]
const north: Vec2[] = [
  [1476.83, -1522.35],
  [1468.95, -1530.66],
]

export default {
  bounds: [1466, -1532, 1488, -1496],
  walls: [
    ['high', high, 0.24, 0.96],
    ['union', union, 0.24, 0.96],
    ['south', south, 0.24, 0.96],
    ['north', north, 0.24, 0.96],
  ],
} satisfies PlacePlan
