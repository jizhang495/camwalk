import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Yard } from '../../yardPlan'

// Ascham Road is parallel to edge 7 of the 1927 hall. Keep the road,
// its footways, the college drive and w855777543 clear of the fences.
export const yaw = Math.atan2(-20.3, 16.9)
export const at = frameAt([680.4, -1701], yaw)
export const cupboard = at(10.18, 4.12)

export const grounds: Yard = {
  edges: [
    { kind: 'privet', line: [at(2.36, 2.74), at(3.04, 5.47)], height: 0.84, depth: 0.76, tint: '#697645' },
    { kind: 'palings', line: [at(4.58, 8.63), at(11.72, 8.69)], height: 1.85, tint: '#756552' },
    { kind: 'palings', line: [at(13.67, 8.71), at(25.62, 8.79)], height: 1.85, tint: '#6e604e' },
    { kind: 'privet', line: [at(5.09, 9.27), at(11.5, 9.32)], height: 0.94, depth: 0.76, tint: '#49562c' },
    { kind: 'privet', line: [at(14.07, 9.35), at(25.49, 9.42)], height: 0.96, depth: 0.76, tint: '#4e6037' },
  ],
}
const { walls } = guards(grounds)
export default {
  bounds: [654, -1754, 723, -1674],
  homes: ['w166075628', 'w1305770551', 'w166075632', 'w166075626', 'w166075635', 'w166075663'],
  // One broad crown behind the hall in the planning register elevation.
  // TL4560 also picks up the tree by the south-east end of the screen.
  trees: [
    [...at(5.21, -33.97), 11.28, 12.74],
    [...at(23.21, 7.58), 8.37, 6.91],
  ],
  walls,
  solids: [['cupboard', plot(cupboard, yaw, 1.97, 1.15), 1.49]],
} satisfies PlacePlan
