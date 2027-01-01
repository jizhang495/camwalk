import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, parked, plot, type Yard } from '../../yardPlan'

// The porch sits behind the projecting hipped roof. Leave a continuous
// walking route from Milton Road past the noses of the two parked cars.
export const front: Vec2[] = [
  [1258, -2043.3],
  [1263.3, -2047.7],
]
export const at = (u: number, d: number) => offset(front, u, -d)
const yaw = Math.atan2(4.4, 5.3)
export const yard = {
  paving: [
    {
      ring: [
        at(-1.48, 0.106),
        at(-1.194, -9.801),
        at(1.831, -9.902),
        at(3.47, -10.28),
        at(4.85, -10.85),
        at(5.698, -11.91),
        at(6.216, -13.721),
        at(13.693, -13.378),
        at(14.454, -1.011),
        at(6.862, -0.95),
        at(6.875, 0.147),
      ],
      finish: 'brick:#ae896b',
      y: -0.022,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(14.691, -2.196), at(14.527, -6.741), at(14.014, -11.371)],
      depth: 0.714,
      height: 1.548,
      tint: '#506333',
    },
  ],
  cars: [
    parked(at(2.953, -5.608), at(5.521, -5.751), 6, 0.974),
    parked(at(2.243, -8.325), at(4.323, -8.271), 3, 0.993),
  ],
  shrubs: [
    [...at(-0.84, -2.393), 2.194, '#496123'],
    [...at(0.153, -1.042), 1.742, '#457029'],
    [...at(3.52, -0.51), 0.555, '#526c36'],
    [...at(11.967, -2.426), 1.179, '#759140'],
    [...at(13.321, -2.672), 1.922, '#45641b'],
    [...at(12.682, -2.308), 3.527, '#5e7b34'],
    [...at(12.372, -2.813), 2.119, '#8f9755'],
  ],
} satisfies Yard
const boundary = guards(yard)

export default {
  bounds: [1256, -2052, 1278, -2034],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ['porch-pier', plot(at(4.078, -0.91), yaw, 0.31, 0.305), 2.419],
    ['urn', plot(at(3.69, -1.219), yaw, 0.471, 0.471), 0.947],
    ['palm', plot(at(2.22, -0.984), yaw, 0.584, 0.584), 1.867],
  ],
} satisfies PlacePlan
