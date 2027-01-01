import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The guide shows a timber picnic table facing the garden. Its
// position is estimated from its overlap with the south-east corner.
// Existing trees in goughWay stand to either side of the lawn.
export const south = ruler([
  [-1274.5, 655.9],
  [-1263.8, 657.4],
])
export const picnic = south.at(11.28, 6.32)
export const yaw = south.yaw(0) - 0.047

export default {
  bounds: [-1278, 644, -1255, 667],
  homes: ['w117302485'],
  solids: [['table', boxAt(picnic, yaw, 1.67, 1.46), 0.78]],
} satisfies PlacePlan
