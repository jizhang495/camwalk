import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post, type Quad } from '../../yardPlan'

// Whitehouse Lane, https://www.geograph.org.uk/photo/7700557, 26 January
// 2024. The first two high returns on the private spur are 3.18 and 3.06 m
// in from w777140727 (EA 1 m last return, TL4060). Face the gate towards
// that junction, with +X across the drive and +Z out towards the lane.
export const yaw = Math.atan2(10.8, 9.7)
export const gate = frameAt([-1481.2, -2270.4], yaw)(0, -3.15)
export const at = frameAt(gate, yaw)
export const stops = [
  { x: -0.675, width: 1.35, height: 0.65 },
  { x: 1.15, width: 1.7, height: 0.61 },
]
export const stopDepth = 0.69
export const stopCentre = 1 - stopDepth / 2
export const wire = [at(2, 0), at(4, -0.16), at(7.9, -0.79)]
// TL4060 has a narrow break in the scrub 11 m north-east along the
// cycleway, then two higher crowns 14.6 and 25.4 m from the junction.
export const scrub: [string, Vec2[], number, number][] = [
  ['west', [at(-6.5, -1.75), at(-3.25, -1.42), at(-2.18, -0.12)], 1.49, 2.72],
  ['east', [at(2.89, -0.37), at(4.32, -1.59), at(7.1, -2.3)], 1.65, 2.69],
  ['copse', [at(6.9, -2.48), at(10.1, -2.16)], 2.05, 3.49],
  ['field', [at(12.12, -2.58), at(15.88, -2.61), at(19.48, -2.78), at(22.7, -2.32)], 2.25, 2.78],
  ['bend', [at(22.55, -2.36), at(25.08, -2.96)], 1.94, 3.37],
]

// Approximate centres and heights of the three clusters visible over
// the roof. The field has no pitch markings in this photograph.
export const lights: [number, number, number][] = [
  [-1519.08, -2294.06, 5.72],
  [-1518.85, -2309.62, 6.42],
  [-1506.68, -2303.96, 6.26],
]

export default {
  bounds: [-1521, -2311, -1466, -2265],
  // The padlocked leaves and concrete stops span only the gravel drive.
  closed: ['w370695829'],
  trees: [
    [-1486.37, -2271.68, 7.3, 4.3],
    [-1481.75, -2275.33, 8.4, 5.9],
    [-1480.6, -2279.74, 4.4, 3.6],
    [-1475.79, -2284.75, 7.7, 4.1],
    [-1468.99, -2293.14, 7.2, 4.5],
  ],
  walls: [['gate', [at(-2.06, 0), at(2.06, 0)], 0.12, 1.46], ['wire', wire, 0.065, 1.43], ...scrub],
  solids: [
    ...stops.map(({ x, width, height }, i): [string, Quad, number] => [
      'stop-' + i,
      plot(at(x, stopCentre), yaw, width, stopDepth),
      height,
    ]),
    ...lights.map(([x, z, h], i): [string, Quad, number] => ['mast-' + i, post([x, z], 0.12), h]),
  ],
} satisfies PlacePlan
