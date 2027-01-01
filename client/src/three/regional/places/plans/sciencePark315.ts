import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

export const entry315 = [1417.8, 0, -3314.5, Math.atan2(44.5, 25.2)] as const
const yaw = entry315[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [entry315[0] + x * c + z * s, entry315[2] - x * s + z * c]
}

export const shelters: Vec2[] = [
  [-2.759, 12.263],
  [47.566, 17.459],
]
export const lamps: Vec2[] = [
  [10.821, 23.114],
  [31.115, 22.919],
  [-4.964, 18.973],
]
export const beds: Vec2[][] = [
  [
    [9.254, 23.271],
    [35.924, 22.804],
  ],
  [
    [12.721, 6.577],
    [17.741, 6.516],
  ],
  [
    [46.337, 22.589],
    [51.926, 22.792],
  ],
]
export default {
  bounds: [1414, -3361, 1464, -3300],
  solids: [
    ...shelters.map(([x, z], i): [string, Quad, number] => [
      'shelter-' + i,
      plot(map(x, z), yaw, 3.866, 2.35),
      2.118,
    ]),
    ...lamps.map(([x, z], i): [string, Quad, number] => ['light-' + i, post(map(x, z), 0.121), 5.171]),
  ],
  walls: beds.map((line, i): [string, Vec2[], number, number] => [
    'bed-' + i,
    line.map(([x, z]) => map(x, z)),
    1.078,
    0.921,
  ]),
  trees: [
    [...map(13.317, 4.936), 7.202, 4.761, 'Betula'],
    [...map(16.281, 4.511), 6.745, 4.373, 'Betula'],
    [...map(53.517, 16.289), 7.813, 5.827, 'Acer'],
  ],
} satisfies PlacePlan
