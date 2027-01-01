import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

// D04 B797. Looking from Grantchester FP 1 west along the centre of
// w337007266, the Green Man's customer walk. The public way w1259660901
// runs past the end. The gate leaf stands back against the inner face.
// John Sutton, 25 March and 21 June 2023, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/7440144
// https://www.geograph.org.uk/photo/7519014
export const yaw = Math.atan2(19.8, -56.3)
export const at = frameAt([-1432, 2689.7], yaw)
export const pole = at(25.58, 3.84)
export const lantern = at(21.66, 3.32)
export const hut = at(49.12, 2.44)

// The operator's reverse view shows a lattice entrance, short return,
// wall lights and cream umbrellas. The date and the gate swing are
// uncertain. Leave both mapped approaches clear of the moving parts.
// https://www.thegrantchestergreenman.com/events-and-parties/
export const lattice = [
  [at(2.18, -2.78), at(2.18, -0.91)],
  [at(2.18, 1.67), at(2.18, 3.04)],
  [at(2.18, -0.91), at(3.52, -0.91)],
]
export const paling = [at(2.18, -2.78), at(26.57, -2.92)]
export const returnLine = [at(2.18, 3.04), at(7.08, 3.04)]

// Positions from the staggered rows in the two directions. Spacing,
// tilt and which shades are in use vary with the season.
export const tables = [
  [12.1, -1.94, 0.046, 1.09],
  [12.44, 2.04, -0.063, 1.04],
  [16.56, -1.96, -0.04, 0],
  [18.14, 1.93, 0.094, 1.11],
  [21.08, -1.9, -0.072, 0],
  [21.33, 2.03, 0.018, 1.03],
  [24.16, -1.97, 0.061, 1.09],
  [24.86, 1.84, -0.024, 0],
  [29.15, -1.91, 0.047, 0],
  [30.18, 1.94, -0.13, 0],
].map(([u, v, turn, radius]) => ({ pos: at(u, v), angle: yaw + turn, radius }))

// The 2022 TL4055 surface predates the garden clearance. The old
// thicket at u=5..8 is gone. Keep the taller crown to the north and
// the smaller one over the low fence of allotments w34617423.
export const garden: Yard = {
  edges: [
    { kind: 'palings', line: [returnLine[1], at(31.92, 3.04)], height: 1.79, tint: '#b58c5b' },
    { kind: 'palings', line: [paling[1], at(49.94, -3.02)], height: 1.86, tint: '#625945' },
    {
      kind: 'leaves',
      line: [at(32.07, 3.41), at(44.23, 3.83), at(47.25, 4.09)],
      depth: 1.03,
      height: 2.2,
      tint: '#738344',
      sprays: 2.46,
    },
    {
      kind: 'leaves',
      line: [at(3.04, -3.63), at(11.95, -3.65), at(17.91, -3.72)],
      depth: 1.24,
      height: 1.39,
      tint: '#678040',
      sprays: 3.23,
    },
  ],
  shrubs: [
    [...at(8.36, -3.69), 1.87, '#6d8444'],
    [...at(13.82, -3.74), 2.1, '#66814e'],
    [...at(18.26, -3.56), 1.45, '#798b4c'],
    [...at(23.12, -3.77), 1.81, '#587640'],
    [...at(14.73, 3.98), 2.25, '#779353'],
    [...at(22.49, 4.01), 2.33, '#698448'],
    [...at(29.46, 3.87), 2.5, '#57804a'],
    [...at(35.06, -2.24), 2.66, '#486d38'],
    [...at(39.87, -2.27), 2.12, '#617e45'],
  ],
}

const yard = guards(garden)
type Solid = NonNullable<PlacePlan['solids']>[number]
type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [-1483, 2667, -1431, 2695],
  ways: ['w337007266'],
  homes: ['w108883385'],
  trees: [
    [...at(9.71, 6.46), 6.95, 5.59],
    [...at(12.85, -4.48), 4.57, 4.1],
    [...at(29.71, 4.45), 5.87, 5.61],
    [...at(35.81, -3.41), 4.43, 4.28],
    [...at(42.42, -4.66), 5.33, 4.02],
    // In front of the gabled house beyond FP 1. TL4055 first returns.
    [-1425.13, 2678.11, 8.55, 5.16],
    [-1425.76, 2680.47, 8.97, 4.72],
  ],
  walls: [
    ...yard.walls,
    ...lattice.map((line, i): Wall => ['lattice-' + i, line, 0.093, 1.8]),
    ['pickets', paling, 0.091, 0.86],
    ['return', returnLine, 0.097, 1.79],
  ],
  solids: [
    ...bushes(garden),
    ...tables.map(({ pos, angle }, i): Solid => ['picnic-' + i, plot(pos, angle, 1.7, 1.47), 0.755]),
    ['pole', post(pole, 0.203), 8.09],
    ['lamp', post(lantern, 0.124), 2.75],
    ['hut', plot(hut, yaw, 3.46, 2.8), 3.24],
  ],
} satisfies PlacePlan
