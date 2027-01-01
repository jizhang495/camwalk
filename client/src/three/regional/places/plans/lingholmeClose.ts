import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, type Yard } from '../../yardPlan'

// The paired stair towers are served by a close footway at the first
// block and a wider lawn at the second. Leave the three mapped spurs
// and the long, public path between their entrances unobstructed.
export const cycle: Vec2 = [-471.45, -1893.06],
  cycleYaw = -2.2088
export const bench: Vec2 = [-487.97, -1967.17],
  benchYaw = 2.5232
export const gardens = {
  paving: [
    // Short elbow at No. 5 joins the existing Windsor approach.
    {
      ring: [
        [-457.12, -1960.51],
        [-457.96, -1961.17],
        [-459.2, -1959.6],
        [-458.18, -1959.16],
      ],
      finish: 'asphalt:#a49a8e',
      y: 0.013,
    },
    // The mapped path w885693274 is offset to the left of the stair.
    // Bring the asphalt across the full width of the spur and
    // flare its last few metres towards the door.
    {
      ring: [
        [-467.05, -1897.7],
        [-469.22, -1894.95],
        [-469.87, -1895.56],
        [-471.16, -1897.99],
        [-469.98, -1899.58],
      ],
      finish: 'asphalt:#89847d',
      y: 0.013,
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [
        [-452.92, -1960.66],
        [-457.99, -1964.62],
      ],
      height: 1.65,
      depth: 0.85,
      tint: '#52652f',
    },
    {
      kind: 'wall',
      line: [
        [-533.48, -1924.61],
        [-528.2, -1931.49],
      ],
      height: 0.65,
      depth: 0.22,
      tint: 'brick:#b58367',
      coping: '#ae9d88',
    },
    {
      kind: 'privet',
      line: [
        [-534.12, -1924.87],
        [-528.75, -1931.85],
      ],
      height: 3.2,
      depth: 0.93,
      tint: '#44532a',
    },
    {
      kind: 'hedge',
      line: [
        [-499.53, -1927.42],
        [-501.82, -1924.4],
      ],
      height: 1.08,
      tint: '#788143',
    },
    {
      kind: 'privet',
      line: [
        [-480.23, -1964.53],
        [-481.46, -1965.46],
      ],
      height: 1.53,
      depth: 0.85,
      tint: '#53652d',
    },
    {
      kind: 'privet',
      line: [
        [-483.01, -1966.62],
        [-485.28, -1968.32],
      ],
      height: 1.55,
      depth: 0.81,
      tint: '#55672e',
    },
    {
      kind: 'palings',
      line: [
        [-485.39, -1968.45],
        [-487.71, -1970.1],
      ],
      height: 0.81,
      tint: '#a38868',
    },
    {
      kind: 'palings',
      line: [
        [-489.16, -1971.14],
        [-490.32, -1971.96],
      ],
      height: 0.83,
      tint: '#987d61',
    },
  ],
  // Preserve the apron and three mature trees in lingholmeGreen.
  // The cars follow the two views over this apron. Positions are
  // illustrative and leave the stair and adjacent path open.
  cars: [
    parked([-456.11, -1924.56], [-458.88, -1926.6], 6, 0.88),
    parked([-462.27, -1916.35], [-465.19, -1918.51], 2, 0.9),
  ],
  shrubs: [
    [-453.26, -1959.72, 0.84, '#819444'],
    [-455.76, -1956.62, 1.15, '#495b32'],
    [-453.92, -1960.2, 0.78, '#557336'],
    [-456.65, -1957.24, 0.89, '#788c45'],
    [-453.58, -1959.16, 0.42, '#b4b041'],
    [-457.79, -1958.52, 0.95, '#5a7134'],
    [-457.07, -1958.1, 0.72, '#698a4d'],
    [-463.41, -1904.53, 0.81, '#83673f'],
    [-463.79, -1903.55, 0.71, '#849251'],
    [-474.87, -1888.77, 0.97, '#667a34'],
    [-488.88, -1905.97, 1.33, '#4e6627'],
    [-489.16, -1907.5, 1.15, '#64753d'],
    [-492.86, -1904, 1.06, '#536a36'],
    [-479.29, -1892.83, 1.31, '#49632e'],
    [-480.32, -1893.4, 0.9, '#6f8242'],
    [-502.88, -1902.81, 0.8, '#577135'],
    [-502.28, -1903.46, 0.66, '#788447'],
    [-518.94, -1914.71, 0.81, '#718941'],
    [-518.46, -1915.41, 0.67, '#9c9e55'],
    [-510.65, -1935.5, 0.88, '#5b7834'],
    [-510.96, -1934.68, 0.74, '#a2ad53'],
    [-507.22, -1934.51, 0.92, '#557138'],
    [-507.96, -1935.06, 0.89, '#58703b'],
    [-508.72, -1935.65, 0.8, '#708548'],
    [-505.46, -1932.22, 0.84, '#40562a'],
    [-496.51, -1922.36, 1.1, '#60763b'],
    [-497.23, -1921.54, 1.36, '#769045'],
    [-498.41, -1927.69, 1.06, '#677843'],
    [-486.24, -1966.21, 0.91, '#647844'],
    [-485.39, -1966.81, 0.82, '#426031'],
    [-481.56, -1963.55, 1.13, '#647733'],
    [-491.58, -1969.41, 0.97, '#5e703d'],
    [-492.22, -1968.38, 1.31, '#59632d'],
    [-490.8, -1970.45, 0.8, '#697932'],
    [-486.63, -1967.74, 0.62, '#a1a541'],
  ],
} satisfies Yard
const fixed = guards(gardens)
export default {
  bounds: [-535, -1973, -452, -1888],
  walls: fixed.walls,
  solids: [
    ...fixed.solids,
    ...bushes(gardens),
    ['cycle', plot(cycle, cycleYaw, 1.78, 0.49), 1.06],
    ['seat', plot(bench, benchYaw, 1.69, 0.57), 0.9],
  ],
  // The street tree schedule locates groups by species.
  // Assign species and trunks approximately to EA TL4060 crowns.
  // https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=67
  // The next page covers the side of 37, the plum and the holly.
  trees: [
    [-457.4, -1962.91, 6.42, 4.52, 'Malus'],
    [-486.5, -1936.38, 3.46, 2.71, 'Sorbus'],
    [-480.01, -1954.9, 7.97, 5.64],
    [-481.91, -1958, 6.89, 4.74],
    [-485.47, -1990.85, 7.16, 6.81, 'Malus'],
    [-499.92, -1986.4, 5.96, 5.16, 'Malus'],
    [-492.92, -1985.77, 5.61, 4.91, 'Malus'],
    [-509.06, -1991.68, 8.43, 5.85, 'Betula'],
    [-515.37, -1979.12, 8.49, 6.55, 'Fraxinus'],
  ],
} satisfies PlacePlan
