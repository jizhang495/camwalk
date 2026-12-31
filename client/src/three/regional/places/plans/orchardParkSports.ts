import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// D11 B013. The roof falls from the car park to the paved southern
// walk. Both building halves share this frame at their party wall.
export const buildingYaw = Math.atan2(-6.8, 13)
export const pavilion = frameAt([-153.7, -3399.5], buildingYaw)

// w191274827. Positive z follows the sideline, x runs across the goal.
// Keep both the lane between courts and w1355392697 outside the wire.
export const pitchYaw = Math.atan2(-9.5, 28.4)
export const turf = frameAt([-169.4, -3387.4], pitchYaw)
export const width = 29.95,
  depth = 37.13
export const gate = [turf(8.76, 0), turf(10.42, 0)]
export const fences: Vec2[][] = [
  // Clip the corner by the bend in w1355392697 to keep all 1.64 m clear.
  [turf(8.76, 0), turf(0.714, 0), turf(0, 0.567), turf(0, depth), turf(12.9, depth)],
  [turf(10.42, 0), turf(12.9, 0)],
  [turf(17.05, 0), turf(width, 0), turf(width, depth), turf(17.05, depth)],
]
// Recess both nets, keeping the entry gate separate from the goal.
export const goals = [0, depth].map((z, i) => {
  const net = z + (i ? 0.83 : -0.83)
  return [turf(12.9, z), turf(12.9, net), turf(17.05, net), turf(17.05, z)]
})
export const lights = [
  turf(-0.283, 1.79),
  turf(width + 0.38, 1.36),
  turf(-0.42, 36.22),
  turf(width + 0.41, 36.15),
]
export const benches = [turf(-0.465, 16.07), turf(-0.465, 22.51)]
export const racks = [pavilion(1.41, 10.746), pavilion(7.46, 10.744)]
export const store = pavilion(21.29, -11.63)
export const shelter = pavilion(28.06, -10.22)
export const bin = pavilion(20.43, -0.72)
export const columns = [pavilion(8.17, -8.44), pavilion(26.42, 6.74), pavilion(-1.05, 11.63)]

type Guard = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [-187, -3421, -113, -3337],
  walls: [
    ['pitch-gate', gate, 0.078, 3.52],
    ...fences.map((line, i): [string, Vec2[], number, number] => ['court-' + i, line, 0.079, 3.52]),
    ...goals.map((line, i): [string, Vec2[], number, number] => ['goal-' + i, line, 0.08, 2.09]),
  ],
  solids: [
    ...lights.map((p, i): Guard => ['floodlight-' + i, post(p, 0.165), 9.7]),
    ...benches.map((p, i): Guard => ['bench-' + i, plot(p, pitchYaw, 0.492, 2.714), 0.84]),
    ...racks.map((p, i): Guard => ['cycles-' + i, plot(p, buildingYaw, 2.149, 1.155), 0.78]),
    ...columns.map((p, i): Guard => ['light-' + i, post(p, 0.111), 4.42]),
    ['store', plot(store, buildingYaw, 9.48, 4.17), 3.12],
    ['shelter', plot(shelter, buildingYaw, 3.43, 1.847), 2.24],
    ['bin', plot(bin, buildingYaw, 1.149, 0.82), 1.34],
  ],
  trees: [
    [-138.2, -3408.4, 4.5, 2.6],
    [-142.7, -3411.66, 4.72, 2.48],
    [-148.76, -3415.36, 4.45, 2.55],
  ],
} satisfies PlacePlan
