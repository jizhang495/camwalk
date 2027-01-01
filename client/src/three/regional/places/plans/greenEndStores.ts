import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// D10 B225 w135922252. The dark side store is present in both photographs,
// with lower roof returns in the surface model. Set the forecourt back
// from the w49061987 kerb and keep the passenger door side of the car clear.
// https://www.geograph.org.uk/photo/2794956
// https://www.geograph.org.uk/photo/6754202
export const yaw = Math.atan2(6.5, 3.8)
export const face = frameAt([2048.3, -2010.4], yaw)
export const cycle = face(8.14, 0.708)
export const cycleYaw = yaw + Math.PI / 2 + 0.063

export const apron: Yard = {
  paving: [
    {
      ring: [face(-6.183, -0.641), face(-6.063, 7.827), face(10.498, 8.729), face(10.658, -0.033)],
      finish: 'asphalt:#8a7770',
      y: -0.019,
    },
    {
      ring: [face(0.367, 1.789), face(0.341, 3.829), face(2.875, 3.923), face(2.901, 1.848)],
      finish: 'asphalt:#907f73',
      y: -0.013,
    },
  ],
  edges: [
    { kind: 'wall', line: [face(-3.995, -1.643), face(-2.154, -1.643)], height: 2.17, tint: 'brick:#a96041' },
    { kind: 'board', line: [face(-2.154, -1.643), face(-0.921, -1.643)], height: 1.938, tint: '#634733' },
    { kind: 'wall', line: [face(-0.921, -1.643), face(0.02, -1.643)], height: 2.17, tint: 'brick:#a96041' },
    {
      kind: 'leaves',
      line: [face(11.066, -3.902), face(11.018, 7.328)],
      depth: 1.053,
      height: 2.156,
      tint: '#3b532c',
      sprays: 2,
    },
  ],
  cars: [parked(face(-1.167, 4.808), face(0.138, 2.933), 0, 0.858)],
  bins: [[...face(9.9, 0.573), yaw, '#18639a']],
}

const guarded = guards(apron)
export default {
  bounds: [2042, -2026, 2062, -2000],
  trees: [
    [...face(-2.685, -11.954), 10.694, 6.817, 'Picea'],
    [...face(11.856, 5.202), 8.746, 4.57, 'Picea'],
  ],
  walls: guarded.walls,
  solids: [
    ...guarded.solids,
    ['store', plot(face(9.085, -5.621), yaw, 3.153, 11.247), 3.498],
    ['cycle', plot(cycle, cycleYaw, 0.591, 1.752), 1.035],
    ['litter', plot(face(9.715, 7.583), yaw, 0.518, 0.519), 0.928],
  ],
} satisfies PlacePlan
