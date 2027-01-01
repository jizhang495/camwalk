import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The gate opens back against the walls. Leave both service ways clear.
// https://www.geograph.org.uk/photo/6413637
export const lane = frameAt([-1651.5, 2442.6], Math.atan2(6.2, 18.6))
export const angle = Math.atan2(2.8, 0.5)
export const cottage = frameAt([-1657.8, 2443.5], angle)
// Return behind the end of the drive. The mapped service lane runs
// farther south than it does in the photograph.
export const boundary = [
  lane(15.042, 3.57),
  lane(13.533, 2.747),
  lane(1.505, 2.81),
  lane(-2.333, 2.548),
  lane(-3.689, -0.946),
]
export const south = [boundary[1], lane(11.211, 2.54)]
export const north = [
  [-1638.974, 2432.569],
  [-1641.29, 2432.989],
] as [number, number][]
export const fence = [cottage(-0.02, 0.125), cottage(4.721, 1.724), cottage(6.57, 1.148)]
export const porchWall = [fence[2], cottage(7.871, 1.117), cottage(7.972, -2.987)]
export default {
  bounds: [-1660, 2430, -1630, 2448],
  walls: [
    ['wall', boundary, 0.336, 1.763],
    ['south', south, 0.097, 1.45],
    ['north', north, 0.111, 1.453],
    ['front', fence, 0.196, 1.618],
    ['side', porchWall, 0.284, 1.857],
  ],
  solids: [
    ['gable', plot(cottage(3.185, -2.011), angle, 0.698, 4.022), 5.377],
    ['porch', plot(cottage(5.324, -3.019), angle, 3.584, 1.982), 2.648],
  ],
} satisfies PlacePlan
