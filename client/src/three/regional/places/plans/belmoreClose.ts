import type { Vec2 } from '../../../../geo'
import type { GarageRow } from '../../carisbrookeCourts'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// The long row faces the concrete on w89902878. Eighteen bays
// fit the 46.02 m frontage at the spacing of the Carisbrooke rows.
// Door colours are estimates. The 2022 section gives the roof slope.
export const rows: Record<string, GarageRow> = {
  w162923943: [3, 'wwwbwwwwbwwwwwbbww', 2.21, 2.43],
}
export const pole: Vec2 = [-451.26, -2039.62]
export const cycle: Vec2 = [-395.538, -2058.561]

// Single timber rails below the windows of No. 11 and the low
// white rails flanking the four entrances opposite the green.
export const rails: Vec2[][] = [
  [
    [-396.92, -2083.36],
    [-401.66, -2083.36],
  ],
  [
    [-394.92, -2078.4],
    [-401.38, -2078.4],
  ],
  [
    [-417.613, -2035.015],
    [-419.607, -2035.169],
  ],
  [
    [-420.684, -2035.251],
    [-424.457, -2035.539],
  ],
  [
    [-425.813, -2035.641],
    [-427.374, -2035.766],
  ],
  [
    [-428.209, -2035.722],
    [-430.143, -2035.868],
  ],
  [
    [-431.39, -2035.962],
    [-435.104, -2036.242],
  ],
  [
    [-436.401, -2036.34],
    [-438.031, -2036.463],
  ],
]
export const gardens = {
  edges: [
    {
      kind: 'palings',
      line: [
        [-437.132, -2067.486],
        [-433.748, -2065.188],
      ],
      height: 0.29,
      tint: '#e5e3d9',
    },
    {
      kind: 'board',
      line: [
        [-416.79, -2096.55],
        [-420.43, -2090.45],
      ],
      height: 1.79,
      tint: '#52413b',
    },
    {
      kind: 'wall',
      line: [
        [-407.43, -2095.07],
        [-407.94, -2090.72],
      ],
      height: 1.37,
      depth: 0.21,
      tint: 'brick:#b87954',
    },
    {
      kind: 'privet',
      line: [
        [-404, -2094.16],
        [-403.68, -2090.63],
      ],
      height: 1.71,
      depth: 1.08,
      tint: '#4a542c',
    },
    {
      kind: 'privet',
      line: [
        [-444.88, -2051.82],
        [-442.37, -2054.97],
      ],
      height: 1.04,
      depth: 0.94,
      tint: '#495328',
    },
  ],
  bins: [
    [-453.625, -2045.685, 0.93, '#536a38'],
    [-398.905, -2062.456, -Math.PI / 2, '#494343'],
    [-398.918, -2061.806, -Math.PI / 2, '#364873'],
    [-398.93, -2061.156, -Math.PI / 2, '#466134'],
    [-432.485, -2033.407, Math.PI, '#426430'],
    [-433.143, -2033.457, Math.PI, '#334883'],
  ],
  shrubs: [
    [-435.806, -2068.384, 1.89, '#69783d'],
    [-433.78, -2068.602, 1.38, '#8ca649'],
    [-433.463, -2067.014, 1.39, '#b1ad4e'],
    [-377.14, -2094.99, 1.94, '#8f9d39'],
    [-376.12, -2093.12, 1.67, '#616c2d'],
    [-382.36, -2095.61, 1.03, '#465329'],
    [-383.61, -2095.43, 1.12, '#596333'],
    [-396.99, -2084.28, 1.34, '#576c39'],
    [-418.183, -2033.474, 1.32, '#658231'],
    [-421.98, -2033.68, 0.68, '#56742c'],
    [-429.523, -2034.116, 1.57, '#77873b'],
    [-434.28, -2033.78, 1.24, '#4e822e'],
    [-437.33, -2034.655, 1.04, '#426b32'],
    [-400.46, -2059.06, 0.71, '#798245'],
    [-399.69, -2058.74, 0.78, '#55702c'],
    [-401.79, -2059.35, 0.68, '#535134'],
  ],
} satisfies Yard
const fixed = guards(gardens)

export default {
  bounds: [-468, -2109, -375, -2029],
  homes: Object.keys(rows),
  walls: [
    ...fixed.walls,
    ...rails.map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'rail-' + i,
      line,
      0.095,
      i < 2 ? 0.46 : 0.39,
    ]),
  ],
  solids: [
    ...fixed.solids,
    ...bushes(gardens),
    ['pole', plot(pole, 0, 0.19, 0.19), 8.07],
    ['cycle', plot(cycle, -Math.PI / 2, 1.78, 0.49), 1.06],
  ],
  // Council order 02225 lists Sorbus beside Nos. 7, 19, 22–23
  // and 26–27. Positions here follow the distinct EA first returns.
  // The crown outlines overlap, so the trunk count is conservative.
  // https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=17
  trees: [
    [-433.72, -2043.52, 6.89, 4.69, 'Sorbus'],
    [-428.79, -2042.38, 6.66, 4.86, 'Sorbus'],
    [-436.52, -2040.96, 5.17, 3.19, 'Sorbus'],
    [-409.54, -2041.8, 5.26, 3.76, 'Sorbus'],
    [-406.84, -2039.58, 5.92, 3.99, 'Sorbus'],
    [-418.94, -2069.15, 5.72, 4.15, 'Sorbus'],
    [-413.91, -2067.87, 3.89, 2.79, 'Sorbus'],
    [-401.25, -2072.54, 5.94, 4.36, 'Sorbus'],
    // Private garden tree visible beside the first porch.
    [-419.22, -2032.32, 4.13, 2.11, 'Cupressus'],
  ],
} satisfies PlacePlan
