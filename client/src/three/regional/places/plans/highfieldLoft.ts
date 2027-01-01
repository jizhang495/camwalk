import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, thicketEnds, type Quad, type Yard } from '../../yardPlan'

// Use the long red frontage as a datum. The two drives go to separate
// garages. The walk to the side door of No. 43 turns behind its parked car.
// https://media.onthemarket.com/properties/17149609/1565985278/image-25-1024x1024.jpg
export const yaw = Math.atan2(6.1, 7.3)
export const at = frameAt([573, -2014.9], yaw)
// Two upright evergreens frame the grass, well beyond the garden room.
// The palm stands alongside the garage, between the fence and the path.
export const clipped = [at(7.391, -26.064), at(5.118, -26.026)]
export const fan = at(10.853, -23.817)
export const yard: Yard = {
  paving: [
    {
      ring: [
        at(0.004, 0.012),
        at(9.512, 0.012),
        at(9.64, -7.73),
        at(11.514, -7.73),
        at(11.61, 5.928),
        at(0.004, 5.972),
      ],
      finish: 'herringbone:#c69d76',
    },
    {
      ring: [at(4.477, -9.721), at(11.542, -9.721), at(11.514, -7.73), at(4.477, -7.73)],
      finish: 'aggregate:#ac9379',
    },
    {
      ring: [at(4.795, -15.633), at(6.125, -15.633), at(6.101, -9.741), at(4.798, -9.741)],
      finish: 'flags:#a69b86',
    },
    {
      ring: [
        at(11.899, -10.416),
        at(13.665, -10.445),
        at(13.615, -1.216),
        at(17.575, -1.161),
        at(17.523, 0.096),
        at(19.174, 0.211),
        at(18.952, 5.817),
        at(11.887, 5.904),
      ],
      finish: 'flags:#c2b499',
    },
  ],
  edges: [
    {
      kind: 'palings',
      line: [at(11.752, -9.59), at(11.716, -0.48), at(11.735, 5.893)],
      height: 0.806,
      tint: '#877e71',
      depth: 0.079,
    },
    {
      kind: 'wall',
      line: [at(0.105, 0.071), at(0.154, 5.883), at(3.822, 5.839)],
      height: 0.348,
      tint: 'gault:#cfaf7d',
      depth: 0.272,
      coping: '#bb9565',
    },
    {
      kind: 'privet',
      line: [at(0.508, 5.563), at(2.117, 5.578), at(3.698, 5.455)],
      height: 0.856,
      tint: '#b9be44',
      depth: 0.533,
    },
    {
      kind: 'privet',
      line: [at(18.988, 5.545), at(19.812, 5.593), at(21.748, 5.352)],
      height: 0.972,
      tint: '#516933',
      depth: 0.719,
    },
    { kind: 'board', line: [at(11.766, -16.339), at(11.738, -25.868)], height: 1.631, tint: '#906e54' },
  ],
  shrubs: [
    [...at(9.953, -0.473), 0.918, '#577139'],
    [...at(10.037, -1.331), 0.896, '#698237'],
    [...at(9.958, -2.417), 0.842, '#526632'],
    [...at(11.501, 5.456), 0.663, '#688343'],
    [...at(20.18, 1.493), 1.615, '#63833d'],
    [...at(20.921, 2.812), 1.363, '#5f7236'],
    [...at(19.526, 4.321), 1.571, '#3e632d'],
    [...at(4.812, -17.339), 1.263, '#68953d'],
    [...at(8.092, -10.918), 1.349, '#638439'],
    [...at(8.174, -13.152), 1.203, '#547132'],
    [...at(10.582, -17.926), 2.455, '#6e863b'],
    [...at(10.371, -20.115), 2.377, '#658040'],
    [...at(10.911, -22.161), 2.118, '#657139'],
    [...at(10.343, -25.369), 2.975, '#713943'],
    [...at(9.716, -27.411), 2.777, '#6e4142'],
    [...at(11.213, -27.458), 2.351, '#637b33'],
    [...at(-0.096, -19.075), 2.244, '#6a3741'],
    [...at(-0.072, -20.993), 2.334, '#784044'],
    [...at(0.418, -22.084), 1.788, '#7e9335'],
    [...at(0.293, -22.714), 1.235, '#798d33'],
  ],
  cars: [parked(at(12.924, 3.084), at(12.958, 0.116), 6, 0.907)],
  bins: [
    [...at(14.452, -9.529), yaw, '#3e6534'],
    [...at(15.221, -9.477), yaw, '#32506a'],
  ],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [557, -2045, 596, -2008],
  walls,
  solids: [
    ...solids,
    ...bushes(yard),
    ...thicketEnds(yard),
    ...clipped.map((p, i): [string, Quad, number] => ['yew-' + i, plot(p, yaw, 0.714, 0.744), 2.945]),
    ['palm', plot(fan, yaw, 0.247, 0.247), 4.698],
    ['left-jamb', plot(at(3.936, 0.146), yaw, 0.276, 0.279), 2.272],
    ['right-jamb', plot(at(5.504, 0.146), yaw, 0.276, 0.279), 2.272],
  ],
  // Hybrid cockspur thorns 424724 and 424604, city schedule 2571.
  trees: [
    [582.6311, -2012.5077, 5.021, 4.823, 'Crataegus'],
    [590.9545, -2019.4773, 4.387, 3.527, 'Crataegus'],
    [...at(16.848, -20.125), 6.72, 4.621],
    [...at(13.609, -18.244), 4.731, 4.255],
    [...at(0.87, -28.21), 4.267, 3.869],
    [...at(8.92, -35.78), 8.161, 6.614],
    [...at(10.68, -32.191), 5.149, 4.407],
  ],
} satisfies PlacePlan
