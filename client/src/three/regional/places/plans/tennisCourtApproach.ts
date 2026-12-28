import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The bend of w3993098 between the Hopkins and Link buildings. The older
// DowningStreet rail ends at z=242.51. Leave the mapped entrance w131625104
// and the path w28342801 behind this rail clear. The kerb follows the
// adjusted SouthPaving alignment, not the middle of the survey way.
export const rail: Vec2[] = [
  [258.38, 255.6],
  [259.05, 259.44],
  [263.14, 279.44],
  [263.97, 283.71],
  [265.94, 287.68],
]

// Project the near column foot and head in Sutton's view from Tennis Court
// Terrace onto the west pavement. Only the head of the second is clear.
export const lamps = [
  [255.4, 276.43, 6.48],
  [252.41, 261.3, 5.56],
] as const

export default {
  bounds: [247, 250, 271, 289],
  walls: [['downing-rail', rail, 0.39, 1.7]],
  solids: lamps.map(([x, z, height], i): NonNullable<PlacePlan['solids']>[number] => [
    'lamp-' + i,
    [
      [x - 0.085, z - 0.085],
      [x + 0.085, z - 0.085],
      [x + 0.085, z + 0.085],
      [x - 0.085, z + 0.085],
    ],
    height,
  ]),
  // D038 tree works 23/1431/TTCA, 5 January 2024, identify three limes,
  // including a low branch above the road. Positions and sizes estimated.
  // https://www.plottr.co.uk/application/cambridge/23-1431-ttca
  trees: [
    [260.72, 260.5, 9.55, 8, 'Tilia'],
    [263.29, 267.3, 10.1, 8.3, 'Tilia'],
    [265.56, 274.4, 9.35, 8.2, 'Tilia'],
  ],
} satisfies PlacePlan
