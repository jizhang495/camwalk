import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, type Yard } from '../../yardPlan'

// The two front gardens and the narrow passage by the end wall
// appear in the raised view of No. 24. Bin positions are temporary.
// https://www.hockeys.co.uk/properties/sale/uncategorized/cambridge/warwick-road-cambridge-cb4/
export const gate: Vec2[] = [
  [-554.03, -1960.09],
  [-554.8, -1959.06],
]
export const gardens = {
  paving: [
    {
      ring: [
        [-548.27, -1959.92],
        [-551.42, -1962.26],
        [-554.04, -1960.08],
        [-555.83, -1957.68],
        [-553.06, -1955.63],
        [-550.84, -1958.63],
        [-549.79, -1957.85],
      ],
      finish: 'herringbone:#a2745e',
      y: 0.014,
    },
    {
      ring: [
        [-555.02, -1952.9],
        [-555.91, -1953.59],
        [-557.78, -1951.17],
        [-556.89, -1950.48],
      ],
      finish: 'flags:#aca591',
      y: 0.014,
    },
    {
      ring: [
        [-559.13, -1947.58],
        [-560.04, -1948.28],
        [-561.85, -1945.94],
        [-560.94, -1945.24],
      ],
      finish: 'flags:#ae9885',
      y: 0.014,
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [
        [-551.44, -1962.25],
        [-554.01, -1960.1],
      ],
      depth: 0.65,
      height: 1.57,
      tint: '#4c572d',
    },
    {
      kind: 'privet',
      line: [
        [-554.81, -1959.06],
        [-555.87, -1957.67],
      ],
      depth: 0.66,
      height: 1.48,
      tint: '#586e33',
    },
    {
      kind: 'hedge',
      line: [
        [-555.62, -1957.51],
        [-553.57, -1955.99],
      ],
      depth: 0.69,
      height: 1.44,
      tint: '#67843b',
    },
  ],
  bins: [
    [-555.71, -1952.88, -2.2295, '#39404b'],
    [-556.21, -1952.4, -2.2295, '#455d35'],
    [-556.58, -1951.81, -2.2295, '#304876'],
    [-559.75, -1947.72, -2.2295, '#2a4275'],
    [-560.26, -1947.2, -2.2295, '#445f37'],
    [-560.62, -1946.48, -2.2295, '#42464b'],
  ],
  shrubs: [
    [-555.05, -1955.45, 0.53, '#708544'],
    [-556.64, -1956.86, 0.69, '#616e35'],
    [-557.19, -1957.05, 0.57, '#81a04f'],
    [-559.14, -1954.58, 0.49, '#76965a'],
    [-559.61, -1953.99, 0.52, '#877748'],
    [-560.14, -1953.64, 0.61, '#576632'],
    [-560.39, -1952.91, 0.76, '#734d3d'],
    [-560.21, -1952.17, 0.89, '#597637'],
    [-559.47, -1951.7, 0.62, '#667342'],
    [-558.67, -1951.41, 0.49, '#4e6334'],
    [-557.46, -1951.03, 0.72, '#4d6d32'],
    [-559.4, -1950.7, 0.6, '#729137'],
    [-560.21, -1951.13, 0.63, '#719243'],
    [-563.71, -1948.93, 0.94, '#48582f'],
    [-550.3, -1960.02, 0.85, '#778135'],
    [-550.72, -1959.73, 0.71, '#65683a'],
    [-553.61, -1956.58, 0.91, '#536934'],
    [-554.04, -1957.42, 0.89, '#456430'],
  ],
} satisfies Yard
const fixed = guards(gardens)
export default {
  bounds: [-565, -1963, -547, -1945],
  walls: [...fixed.walls, ['gate', gate, 0.052, 1.12]],
  solids: [...fixed.solids, ...bushes(gardens)],
  // The tree schedule lists cherries outside 26–30 and a hop hornbeam
  // at 24. The EA crowns and the young tree in the raised view guide
  // their positions. The smaller trees inside 26 are estimates.
  // https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=103
  trees: [
    [-543.21, -1973.92, 8.84, 7.1, 'Prunus'],
    [-552.16, -1966.47, 9.37, 7.6, 'Prunus'],
    [-561.51, -1957.25, 2.54, 1.31, 'Ostrya'],
    [-554.63, -1957.55, 5.97, 2.23, 'Thuja'],
    [-551.58, -1960.74, 3.27, 2.24, 'Acer'],
  ],
} satisfies PlacePlan
