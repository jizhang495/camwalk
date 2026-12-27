import type { Vec2 } from '../../../../geo'
import { westDoorSteps } from '../../aucklandPlan'
import { askew, bushes, type Fittings, fittingSolids, leafEnds, shrubSolids } from '../../graftonFittings'
import type { PlacePlan } from '../../places'
import { guards, merge, parked, type Yard } from '../../yardPlan'

// The road of Bailey Mews with its parking places, the garden of the flats and the gardens of the town houses.
//
// Seen: undated sale pictures of the mews on rightmove.co.uk (for looking only): red block paving with
// yellow lines, gravel parking places, a second slated shelter, clipped shrubs, a tall spruce and a lamp with a globe.
// Measured in the Environment Agency survey of 11 December 2019: the shelter, trees, hedges and garden fences.
// Estimates: kinds of the trees and shrubs, party lines of the gardens and the parked cars.
const red = 'herringbone:#cfa28c',
  gravel = 'aggregate:#b8a685'
const terrace: Yard = askew([1026.6, -487.9], [-0.302, -0.953], [-0.953, 0.302], {
  parties: [0, 5.245, 10.49, 15.735, 20.98, 26.225, 31.47],
  rears: [0, 0, 0, 0, 0, 0],
  foot: 6.6,
  seed: 4,
  deep: 2.4,
})
const court: Yard = {
  paving: [
    { ring: [[1093.4, -541.6], [1084, -538.6], [1076, -534.2], [1070.6, -531.9], [1074.9, -517.6], [1073.6, -515.6], [1040, -505], [1040.6, -492.4], [1036.2, -490.8], [1026.5, -520.9], [1031.2, -522.4], [1034.2, -521.8], [1037.1, -512.2], [1040.5, -513.1], [1063.2, -520.2], [1067.8, -521.7], [1063, -534.2], [1073.2, -539.6], [1082, -543.8], [1091.8, -546.4]], finish: red, y: -0.02 }, // prettier-ignore
    { ring: [[1040, -505.2], [1073.4, -515.8], [1075, -511.4], [1056.4, -507.4], [1062, -498.6], [1055, -496.4], [1053.2, -489.8], [1051, -479.8], [1041.4, -478.4], [1040.8, -492.4]], finish: gravel }, // prettier-ignore
    // Path before the flats
    { ring: [[1036.4, -525.6], [1038.4, -528.8], [1047.2, -531.6], [1056.6, -533.2], [1060.4, -534.8], [1060.8, -533.4], [1057.4, -532.4], [1050.4, -529.4], [1047.4, -529.6], [1039.2, -526.8], [1037, -523.8]], finish: 'flags:#bdb5a6' }, // prettier-ignore
    // Court between the flats at the common and the shelter of 1980s brick
    { ring: [[1052.4, -583.4], [1055.8, -572.4], [1058, -573.4], [1075.3, -578.8], [1078.2, -588.6], [1071.6, -588.6]], finish: gravel }, // prettier-ignore
  ],
  edges: [
    // Shrubs between the shelter and the flats
    {
      kind: 'leaves',
      line: [
        [1041.4, -522.4],
        [1050.4, -525.2],
      ],
      height: 1.5,
      depth: 1.5,
      tint: '#5f7d44',
    },
    {
      kind: 'leaves',
      line: [
        [1054.6, -527.4],
        [1062.4, -529.8],
      ],
      height: 1.2,
      depth: 1.4,
      tint: '#7f9a4c',
    },
    {
      kind: 'leaves',
      line: [
        [1056, -509.2],
        [1062.4, -510],
        [1075, -512.4],
      ],
      height: 1.4,
      depth: 1.3,
      tint: '#587640',
    },
    { kind: 'hedge', line: [[1042.4, -494], [1049.4, -496.6], [1050.6, -501.2]], height: 1.6, depth: 1.1, tint: '#4c6a35' }, // prettier-ignore
    { kind: 'leaves', line: [[1078.6, -533.6], [1085, -537.6], [1089.6, -539.2]], height: 0.9, depth: 0.8, tint: '#68843f' }, // prettier-ignore
    // Behind the pub
    {
      kind: 'board',
      line: [
        [1029.6, -475],
        [1030.4, -479],
        [1040.8, -481.6],
      ],
      height: 1.8,
      tint: '#8a7558',
    },
  ],
  shrubs: [
    [1036.8, -520.6, 0.9, '#4f7038'],
    [1039.8, -522.6, 1, '#6f8a45'],
    [1052.8, -524.6, 0.9, '#7f9061'],
    [1064.6, -527.6, 1.1, '#5d7f45'],
    [1059.8, -526.6, 0.8, '#a35d4f'],
    [1076.4, -523.8, 1.1, '#5d7f45'],
    [1077.2, -528, 0.9, '#6f8a45'],
    [1075.4, -531.4, 0.8, '#7f9061'],
    ...bushes([1055.4, -581.2], [1057.4, -574.8], 4, 0.8),
    ...bushes([1050.8, -599.8], [1056.2, -601.6], 4, 0.9, 2),
    ...bushes([1060, -604.4], [1070, -603], 5, 0.8, 1),
  ],
  cars: [
    parked([1053.4, -501.8], [1052, -506.6], 1, 1),
    parked([1056.6, -502.2], [1055.2, -507], 3, 1.04),
    parked([1059.4, -502.8], [1058, -507.4], 0, 0.97),
    // Between the piers of the shelter
    parked([1045.6, -517.2], [1047.1, -512.4], 2, 1.02),
    parked([1052.2, -519.25], [1053.7, -514.5], 5, 1),
    parked([1038.4, -484.6], [1042, -485.6], 4, 1),
    parked([1062, -580.8], [1064, -574], 2, 0.98),
  ],
}
export const yard = merge(court, terrace)
export const fittings: Fittings = {
  skips: [
    [1052.8, -483, 1.3, '#3d5a45'],
    [1053.3, -485, 1.3, '#4b5054'],
  ],
}
/** Lamps with a globe. */
export const globes: Vec2[] = [[1066.4, -523.8], [1039.4, -513.8], [1078.8, -541.8]] // prettier-ignore
const { walls: lines, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]
const walls = [...lines, ...leafEnds(yard)]

export default {
  bounds: [1009, -606, 1095, -472],
  ways: ['w3986932'],
  unraised: ['w3986932'],
  trees: [
    [1051.4, -527.4, 9, 3.6, 'Picea'],
    [1040.4, -524.4, 7.5, 5],
    [1061.5, -557.5, 5.3, 5],
    [1084.6, -535, 5.7, 3.4, 'Betula'],
    [1076.5, -520, 4.5, 3.6],
    [1062, -580.5 - 3.6, 3.8, 3],
    [1074, -500, 6.1, 3.4],
    [1078, -498, 7.2, 3.6],
  ],
  walls,
  solids: [
    ...solids,
    ...westDoorSteps.map(({ id, points, height }): NonNullable<PlacePlan['solids']>[number] => [
      id,
      points,
      height,
    ]),
    ...fittingSolids(fittings),
    ...globes.map(([x, z], i): NonNullable<PlacePlan['solids']>[number] => [
      'globe-' + i,
      [[x - 0.1, z - 0.1], [x + 0.1, z - 0.1], [x + 0.1, z + 0.1], [x - 0.1, z + 0.1]], // prettier-ignore
      3,
    ]),
  ],
} satisfies PlacePlan
