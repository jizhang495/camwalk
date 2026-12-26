import type { Vec2 } from '../../../../geo'
import { fittingSolids, row, type Fittings } from '../../graftonFittings'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// Burleigh Place, the concrete lane and yards along the south side of the Grafton Centre.
//
// Seen, on https://www.geograph.org.uk/photo/ : 8298252 concrete slabs with joints and yellow lines, 710659 and
// 6978349 the way under the bridge with bins and vans.
// Estimates: edges of the concrete, places of cars and bins.
export const lane: Vec2[] = [[1023.2, -275.1], [1027.8, -277.1], [1035.5, -277.2], [1106, -211.9]] // prettier-ignore
export const yard: Yard = {
  paving: [
    {
      // Follow the delivery bays to the return of the Grafton Centre.
      // Meet the forecourt flags along the two west edges of graftonEast.
      ring: [
        [1021.6, -278.3], [1020.9, -293.2], [1029, -293.6], [1029, -290.6],
        [1036.8, -290.6], [1037, -283.8], [1038.5, -282.4], [1050.4, -283.1],
        [1051.2, -268], [1057.5, -262.5], [1069.8, -263.2], [1072.8, -260],
        [1096.1, -261.4], [1098.1, -229.5], [1101.1, -229.3], [1112, -219.1],
        [1137.9, -222], [1141, -221.2], [1141, -213.4],
        [1110.9, -212.4], [1106, -210.4], [1098, -206.6], [1030.6, -270.6],
        [1024, -273.2], [1022.4, -273.2],
      ], // prettier-ignore
      finish: 'asphalt:#cbbca6',
    },
  ],
  cars: [
    parked([1058.4, -259.4], [1062, -256], 2, 1.05),
    parked([1078.6, -256.8], [1078.8, -260], 0, 1),
    parked([1082, -256.9], [1082.2, -260], 4, 1.03),
    parked([1094, -250], [1097, -249.8], 1, 1),
    parked([1096, -228.6], [1100, -224.8], 5, 0.98),
    parked([1032, -286.4], [1032.2, -290], 2, 1.15),
  ],
}
export const joints: Vec2[][] = [
  [[1040, -282], [1047.4, -274.6]], [[1051.4, -270.4], [1096.8, -248.6]], [[1075, -260], [1066, -249.4]], [[1085, -260.6], [1074.6, -241]],
  [[1096.6, -256], [1083, -233]], [[1098, -236], [1088.4, -228]], [[1022, -284], [1036.8, -284.6]],
] // prettier-ignore
/** Yellow lines this far from the middle of the lane. Those on the right give way to the two low buildings. */
export const lines: { near: number; spans: [side: number, span: Vec2][] } = {
  near: 2.5,
  spans: [
    [-1, [8, 104]],
    [1, [8, 26.9]],
    [1, [62.6, 104]],
  ],
}
export const fittings: Fittings = {
  lamps: [
    [1050, -266.8, 4.6],
    [1095, -233.4, 4.6],
    [1112.6, -217.6, 4.6],
  ],
  posts: row([1114.4, -217.5], [1136, -218.9], 8),
  skips: [
    [1023.4, -289.6, 1.55, '#3d5a45'],
    [1023.4, -291.4, 1.55, '#4b5054'],
    [1035.6, -286.4, 1.6, '#2f5b7a'],
    [1035.6, -288.2, 1.6, '#3d5a45'],
    [1143.6, -219.6, 0, '#4b5054'],
    [1145.4, -219.7, 0, '#6a3b35'],
  ],
}
const { walls, solids } = guards(yard)

export default {
  bounds: [1019, -297, 1160, -206],
  ways: ['w147495402'],
  walls,
  solids: [
    ...solids,
    ...fittingSolids(fittings),
    // Doors and pilasters of the centre which stand before its outline
    ['doors', [[1062.4, -262.7], [1069.2, -263.1], [1069.2, -262.5], [1062.4, -262.1]], 2.4], // prettier-ignore
  ],
} satisfies PlacePlan
