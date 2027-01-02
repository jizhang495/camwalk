import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// North of Madingley Road. The two largest trees by the cycle path are on
// the road side of it. The existing churchillCollege trees are on the bank.
// Positions from the December 2019 EA survey (TL4055) and the photographs
// in ../churchillRoadside.ts. Crown widths and species are estimates.
export const bank: Vec2[][] = [
  [
    [-1091.4, -857.8],
    [-1083.3, -855.8],
    [-1074.1, -854.9],
    [-1066.6, -853.3],
  ],
  [
    [-1060.7, -850.2],
    [-1053, -849.6],
    [-1041, -847.2],
    [-1034.2, -845],
    [-1026.5, -844.1],
  ],
  [
    [-1024.6, -843.6],
    [-1018, -842.4],
    [-1014.3, -839.3],
    [-1009.8, -839.8],
    [-1004.2, -842.3],
  ],
]

// At the bend the full width of the verge is used by people walking
// abreast. Put the last two columns behind the separate footpath.
export const lamps: [at: Vec2, yaw: number][] = [
  [[-982.9, -815.84], 3.12],
  [[-1023, -818.4], 3.03],
  [[-1066.4, -822.6], 2.9],
  [[-1102, -832.1], 2.9],
]
export const sign: Vec2 = [-1053.8, -832.5]

export default {
  bounds: [-1175, -875, -965, -814],
  trees: [
    // East Court, then the slope below South Court.
    [-966.1, -841.4, 5.8, 4.4, 'Acer'],
    [-973.1, -839.9, 5.6, 5.5, 'Fagus sylvatica Purpurea'],
    [-983.1, -835.5, 8.5, 6.5, 'Cedrus'],
    [-1016, -833.1, 5.5, 4.3],
    [-1029.2, -839, 7.1, 3.6, 'Betula'],
    [-1036.7, -842, 9.5, 7.8, 'Acer'],
    [-1045, -841.7, 6.9, 5.6],
    [-1052.6, -849.3, 9.4, 7],
    [-1058.3, -845.7, 6.7, 5.5],
    [-1066, -849.2, 8.1, 6.7],
    [-1075.9, -852.8, 8.6, 6.2, 'Betula'],
    [-1084.9, -854, 7.4, 6],
    [-1101.7, -856.5, 12, 8, 'Salix'],
    [-1112, -863.1, 9.3, 7.3],
    [-1137.6, -864.5, 8.8, 6.5],
    [-1162.2, -874.1, 7.6, 5],
    // Road verge, outside the 2.9 m track.
    [-1061, -834.5, 17.5, 10.6, 'Alnus'],
    [-1091.1, -841.9, 15.2, 8.8],
    // Garden canopy behind the southern footpath.
    [-963.7, -808.5, 9, 7],
    [-975.5, -806.8, 9.6, 6.3],
    [-989.4, -805.4, 7.2, 5],
    [-995.3, -808.8, 7.8, 5.3],
    [-1009.1, -808.8, 8.1, 6.5],
    [-1021.8, -811.1, 6.8, 6],
    [-1046.9, -813.5, 12.1, 7.5],
    [-1051.3, -815.7, 11, 7.5],
    [-1087.3, -821.9, 8.7, 5.4],
    [-1102, -828.6, 13.4, 8.8],
    [-1109.8, -827.6, 9.5, 6.3],
  ],
  walls: bank.map((line, i): [string, Vec2[], number, number] => ['scrub-' + i, line, 1.8, 1.35]),
  solids: [
    ...solids.posts(
      'lamp',
      lamps.map(([p]) => p),
      0.18,
      9.4
    ),
    ...solids.posts('sign', [sign], 0.1, 3.15),
  ],
} satisfies PlacePlan
