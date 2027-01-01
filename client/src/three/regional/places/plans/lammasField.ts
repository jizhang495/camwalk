import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B696. The pairs share a pitched roof over their bedrooms. The
// cross wings enclose separate small gardens beside the two footpaths.
// The railings belong to the private thresholds, never across the walk.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf#page=10
export type Court = { id: string; number: number; east: boolean; fence: Vec2[] }
export const courts: Court[] = [
  {
    id: 'w193302383',
    number: 2,
    east: false,
    fence: [
      [-463.4, 898.51],
      [-463.1, 904],
      [-457.61, 903.8],
    ],
  },
  {
    id: 'w193301856',
    number: 5,
    east: true,
    fence: [
      [-443.3, 897.81],
      [-443, 903.3],
      [-448.29, 903.4],
    ],
  },
  {
    id: 'w193303441',
    number: 6,
    east: true,
    fence: [
      [-443.7, 887.41],
      [-443.5, 892.39],
    ],
  },
  {
    id: 'w193303791',
    number: 7,
    east: false,
    fence: [
      [-441.9, 877.11],
      [-441.7, 881.99],
    ],
  },
  {
    id: 'w193303792',
    number: 8,
    east: false,
    fence: [
      [-441.5, 887.31],
      [-441.2, 892.29],
    ],
  },
  {
    id: 'w193303789',
    number: 9,
    east: false,
    fence: [
      [-441, 897.71],
      [-440.8, 903],
      [-435.31, 902.8],
    ],
  },
  {
    id: 'w193305524',
    number: 13,
    east: true,
    fence: [
      [-420.7, 897.01],
      [-420.4, 902.2],
      [-425.59, 902.4],
    ],
  },
  {
    id: 'w193303790',
    number: 14,
    east: true,
    fence: [
      [-421.2, 886.61],
      [-421, 891.49],
    ],
  },
  {
    id: 'w193303787',
    number: 15,
    east: true,
    fence: [
      [-421.6, 876.31],
      [-421.4, 881.29],
    ],
  },
  {
    id: 'w193306278',
    number: 16,
    east: false,
    fence: [
      [-418.5, 876.21],
      [-418.3, 881.19],
    ],
  },
  {
    id: 'w193306280',
    number: 17,
    east: false,
    fence: [
      [-418.1, 886.51],
      [-417.9, 891.39],
    ],
  },
  {
    id: 'w193301854',
    number: 18,
    east: false,
    fence: [
      [-417.7, 896.91],
      [-417.5, 902.1],
      [-412.21, 901.9],
    ],
  },
  {
    id: 'w193305514',
    number: 23,
    east: true,
    fence: [
      [-397.7, 896.21],
      [-397.4, 901.4],
      [-402.79, 901.6],
    ],
  },
  {
    id: 'w193305513',
    number: 24,
    east: true,
    fence: [
      [-398, 885.81],
      [-397.9, 890.59],
    ],
  },
  {
    id: 'w193302388',
    number: 25,
    east: true,
    fence: [
      [-398.5, 875.51],
      [-398.3, 880.39],
    ],
  },
]

export const at = frameAt([-463, 907.2], Math.atan2(2.3, 71.8))
const bay = Math.hypot(71.8, 2.3) / 10
export const entrances = Array.from({ length: 10 }, (_, i) => bay * i + 1.56)
export const rails = [-0.758, 1.124]
export const projection = 0.598

const walls: PlacePlan['walls'] = courts.map(({ number, fence }) => ['garden-' + number, fence, 0.134, 1.81])
for (const [i, s] of entrances.entries()) {
  walls.push(['porch-end-' + i, [at(s + 0.538, -projection), at(s + rails[1], -projection)], 0.056, 0.927])
  for (const [j, dx] of rails.entries()) {
    const start = s + dx
    walls.push(['porch-' + i + '-' + j, [at(start, -0.043), at(start, -projection)], 0.064, 0.921])
  }
}

// Intermittent low returns on the south edge of the gardens. Leave
// breaks opposite the two passages, as in the 1 m height survey.
export const screens: Vec2[][] = []
for (const [start, end, partitions] of [
  [0.863, 20.138, [7.416, 14.168]],
  [23.443, 42.847, [30.626, 36.721]],
  [46.729, 70.621, [52.761, 59.314, 65.326]],
] as [number, number, number[]][]) {
  screens.push([at(start, 17.124), at(end, 17.124)])
  for (const x of [start, ...partitions, end]) screens.push([at(x, 9.72), at(x, 17.124)])
}
screens.forEach((line, i) => walls.push(['screen-' + i, line, 0.116, 1.326]))

export const beds: Vec2[][] = [
  [
    [-395.088, 899.612],
    [-394.636, 901.465],
    [-393.286, 901.415],
  ],
  [
    [-392.847, 901.168],
    [-391.092, 900.899],
    [-388.734, 899.157],
  ],
]
beds.forEach((line, i) => walls.push(['green-' + i, line, 0.71, i ? 1.222 : 1.754]))

export default {
  bounds: [-467, 869, -386, 926],
  ways: ['w209786206'],
  homes: [...courts.map(({ id }) => id), 'w174752232'],
  walls,
  // EA TL4055 first and last returns. The flowering crown on the green,
  // the line beside the Driftway and the corner tree are on the cover
  // of the particulars for 18 Lammas Field. Stems are estimates.
  trees: [
    [-439.17, 903.54, 11.71, 5.96],
    [-449.42, 879.12, 5.9, 3.78],
    [-462.75, 891.68, 5.75, 3.16],
    [-397.99, 865.82, 14.29, 11.07],
    [-387.75, 874.56, 11.71, 7.47],
    [-388.74, 897.57, 6.24, 7.33, 'Prunus'],
    // Between the high face of the terrace and the lane.
    [-448.88, 927.24, 8.04, 4.547],
    [-428.82, 925.82, 9.04, 5.236],
    [-403.79, 925.54, 13.03, 7.344],
    [-411.118, 918.246, 7.108, 4.469],
    [-390.64, 920.92, 8.19, 5.715],
  ],
} satisfies PlacePlan
