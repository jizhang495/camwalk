import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Frames of the Barton Road faces of the Red House and Barton House.
// Keep the passage between them clear. Camprop's mews are reached this way.
const red = frameAt([-838.2, 810.9], Math.atan2(0.5, -5.1))
const barton = frameAt([-850.4, 808.4], Math.atan2(1.2, -10.9))
export const pillar: Vec2 = [-850.75, 790.77]
export const seat: Vec2 = [-848.85, 790.89]
export const seatYaw = -0.1
// Western end of w48549550, passing the boarded garden of 2 Grange Road.
export const track: Vec2[] = [
  [-865.9, 786.8],
  [-838.4, 789.35],
]
export const bay = [
  [4.89, 0],
  [5.78, 1.24],
  [7.35, 1.24],
  [8.24, 0],
] as const
export const gardens: Yard = {
  paving: [
    { ring: [red(2.72, 0), red(4.61, 0), red(4.61, 6.27), red(2.72, 6.27)], finish: 'flags:#b5aa99' },
    {
      ring: [barton(8.84, 0), barton(10.66, 0), barton(10.66, 4.93), barton(8.84, 4.93)],
      finish: 'flags:#afa89c',
    },
    {
      ring: [red(9.98, 6.18), barton(-0.13, 4.94), barton(-0.18, -12.38), red(9.97, -12.42)],
      finish: 'aggregate:#c1ab8f',
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [red(0.03, 5.42), red(2.64, 5.42)],
      height: 0.519,
      tint: 'brick:#885748',
    },
    {
      kind: 'wall',
      line: [red(4.67, 5.42), red(9.72, 5.42)],
      height: 0.519,
      tint: 'brick:#885748',
    },
    {
      kind: 'rails',
      line: [barton(0.09, 4.07), barton(8.73, 4.07)],
      height: 1.343,
      tint: 'brick:#835844',
      coping: 'stone:#bea682',
    },
    {
      kind: 'leaves',
      line: [
        [-865.1, 803.97],
        [-863.82, 803.29],
        [-861.01, 803.46],
      ],
      height: 1.34,
      depth: 0.91,
      tint: '#506235',
    },
  ],
  shrubs: [
    [...red(0.8, 4.55), 1.31, '#517638'],
    [...red(1.84, 4.54), 1.04, '#657d47'],
    [...red(5.51, 4.52), 1.23, '#517135'],
    [...red(6.53, 4.61), 1.07, '#667e3d'],
    [...red(7.69, 4.49), 1.36, '#466231'],
    [...red(8.84, 4.47), 1.17, '#597543'],
    [...barton(1.29, 3.29), 1.01, '#4b6633'],
    [...barton(4.91, 3.15), 1.26, '#526a35'],
    [...barton(6.11, 3.21), 1.17, '#527038'],
    // Leaves above the boards at 2 Grange Road, beside the pillar box.
    [-856.94, 784.06, 2.67, '#6a7834'],
    [-853.65, 784.29, 2.42, '#47622e'],
    [-847.06, 785.08, 2.89, '#4d6932'],
    [-841.73, 785.57, 2.55, '#67843e'],
  ],
}
export default {
  bounds: [-867, 781, -836, 825],
  homes: ['w263621295', 'w175227167'],
  // TL4055 first returns around the existing trees in bartonRoad.
  // Estimated stems inside the boarded corner of the garden.
  trees: [
    [-859.37, 779.61, 11.48, 8.6],
    [-853.94, 782.85, 12.57, 7.7],
    [-843.51, 783.59, 11.24, 7.1],
  ],
  walls: guards(gardens).walls,
  solids: [
    ['pillar', post(pillar, 0.57), 1.415],
    ['seat', plot(seat, seatYaw, 1.8, 0.58), 0.9],
    ['red-steps', [red(2.67, 0), red(4.66, 0), red(4.66, 2.63), red(2.67, 2.63)], 1.01],
    ['barton-steps', [barton(8.87, 0), barton(10.65, 0), barton(10.65, 2.63), barton(8.87, 2.63)], 1.01],
    ['barton-bay', [barton(...bay[0]), barton(...bay[1]), barton(...bay[2]), barton(...bay[3])], 10.83],
  ],
} satisfies PlacePlan
