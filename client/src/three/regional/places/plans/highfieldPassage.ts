import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, thicketEnds, type Yard } from '../../yardPlan'

// Nos. 18 and 20. The gravel continues under the first-floor room.
// https://www.rightmove.co.uk/house-prices/details/2554b09d-1943-4d81-9450-9c518353c592
export const yaw = Math.atan2(-11, -13.1)
export const at = frameAt([697.5, -2089.4], yaw)
export const yard: Yard = {
  paving: [
    {
      ring: [at(-2.136, -0.962), at(2.509, -1.178), at(2.526, 6.941), at(-2.187, 6.932)],
      finish: 'aggregate:#ab9472',
    },
    {
      ring: [at(7.563, -1.199), at(16.735, -1.196), at(16.867, 6.999), at(7.722, 6.975)],
      finish: 'brick:#967e60',
    },
    {
      ring: [at(14.187, -1.192), at(16.86, -1.175), at(16.806, -15.916), at(14.161, -15.894)],
      finish: 'aggregate:#bea472',
      y: -0.022,
    },
    {
      ring: [at(8.196, -13.709), at(14.157, -13.712), at(14.163, -15.893), at(8.178, -15.902)],
      finish: 'flags:#b09776',
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [at(7.083, 0.713), at(7.044, 6.417)],
      height: 1.546,
      depth: 0.864,
      tint: '#52662c',
    },
    {
      kind: 'board',
      line: [at(16.981, -0.95), at(17.064, 6.955)],
      height: 0.717,
      depth: 0.074,
      tint: '#9b8050',
    },
    { kind: 'palings', line: [at(-2.202, 6.941), at(-2.369, -0.683)], height: 0.68, tint: '#8c7255' },
    { kind: 'wall', line: [at(2.593, 6.817), at(6.629, 6.845)], height: 0.364, tint: 'brick:#a36238' },
    { kind: 'board', line: [at(7.106, -14.03), at(7.102, -21.728)], height: 1.654, tint: '#836742' },
  ],
  sheds: [
    {
      at: at(15.014, -17.983),
      yaw,
      size: [3.842, 4.142, 2.483, 2.483],
      walls: 'gault:#b6a17f',
      roof: 'matte:#59534a',
      door: '#cfc5a5',
    },
  ],
  shrubs: [
    [...at(4.397, 1.246), 1.612, '#65812f'],
    [...at(6.407, 1.687), 2.784, '#627934'],
    [...at(6.611, 3.024), 2.347, '#45632f'],
    [...at(6.524, 4.222), 1.884, '#68762e'],
    [...at(5.729, 4.633), 1.596, '#779044'],
    [...at(3.455, 3.662), 1.266, '#767638'],
    [...at(7.824, 1.017), 1.174, '#495829'],
    [...at(6.43, -16.824), 1.781, '#718136'],
    [...at(6.531, -18.771), 2.098, '#5c7230'],
    [...at(12.294, -17.635), 1.503, '#728737'],
  ],
  cars: [parked(at(10.135, 2.437), at(10.026, 0.184), 7, 0.928)],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [678, -2098, 709, -2061],
  walls,
  solids: [
    ...solids,
    ...bushes(yard),
    ...thicketEnds(yard),
    // Match the actual masonry at ground level. The upper room itself
    // spans the drive without projecting another solid down to the ground.
    ['pier', plot(at(14.105, -1.269), yaw, 0.305, 0.468), 2.595],
    ['return', plot(at(14.104, -7.967), yaw, 0.304, 0.354), 2.595],
    ['flank', plot(at(16.924, -4.599), yaw, 0.287, 7.101), 2.595],
  ],
  // Hybrid cockspur thorn 424692 on the verge, city schedule 2571.
  trees: [[...at(7.12, 9.119), 3.858, 3.108, 'Crataegus']],
} satisfies PlacePlan
