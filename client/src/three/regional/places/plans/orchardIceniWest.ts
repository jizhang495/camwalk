import { plotAt } from '../../orchardIceniRecess'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// The end houses return into the side streets. The seven shorter ones
// have a low rear extension. Their front doors follow the one-way loop.
export const plots = {
  w868757911: plotAt(
    [
      [-95, -3134.8],
      [-91.4, -3144.3],
      [-96.4, -3146.1],
      [-99.9, -3136.5],
    ],
    -1,
    1.342,
    'end',
    'enamel:#4c5355'
  ),
  w868757904: plotAt(
    [
      [-90.1, -3132.9],
      [-87.1, -3141],
      [-92, -3142.8],
      [-95, -3134.8],
    ],
    1,
    1.276,
    'stock',
    'enamel:#813831'
  ),
  w868757905: plotAt(
    [
      [-85.2, -3131.2],
      [-82.2, -3139.2],
      [-87.1, -3141],
      [-90.1, -3132.9],
    ],
    -1,
    1.168,
    'blue',
    'enamel:#533034'
  ),
  w868757906: plotAt(
    [
      [-80.3, -3129.4],
      [-77.2, -3137.4],
      [-82.2, -3139.2],
      [-85.2, -3131.2],
    ],
    1,
    1.141,
    'blue',
    'enamel:#4e5145'
  ),
  w868757907: plotAt(
    [
      [-75.4, -3127.6],
      [-72.3, -3135.6],
      [-77.2, -3137.4],
      [-80.3, -3129.4],
    ],
    1,
    1.134,
    'white',
    'enamel:#394542'
  ),
  w868757908: plotAt(
    [
      [-70.4, -3125.8],
      [-67.4, -3133.8],
      [-72.3, -3135.6],
      [-75.4, -3127.6],
    ],
    -1,
    1.139,
    'blue',
    'enamel:#3c4951'
  ),
  w868757909: plotAt(
    [
      [-65.5, -3124],
      [-62.5, -3132],
      [-67.4, -3133.8],
      [-70.4, -3125.8],
    ],
    1,
    1.148,
    'blue',
    'enamel:#e5dfcf'
  ),
  w868757910: plotAt(
    [
      [-60.6, -3122.2],
      [-57.6, -3130.2],
      [-62.5, -3132],
      [-65.5, -3124],
    ],
    -1,
    1.316,
    'stock',
    'enamel:#e9e4ce'
  ),
  w868757912: plotAt(
    [
      [-55.7, -3120.4],
      [-52.2, -3129.9],
      [-57.1, -3131.7],
      [-60.6, -3122.2],
    ],
    1,
    1.279,
    'end',
    'enamel:#6d7d85'
  ),
}
export const orchardIceniWestRecesses = Object.fromEntries(Object.entries(plots).map(([id, p]) => [id, p.cut]))

export const axis = Math.atan2(-16.1, 44.2)
const site = frameAt([-99.9, -3136.5], axis)
export const beds = [site(4.125, 3.716), site(43.792, 3.913)]
export const lamps = [site(9.838, 2.217), site(40.711, 1.968)]
// Keep a clear route across each parked bay to the corresponding door.
// Above the rear lane, the survey shows a return at the end of each plot.
const clipped = [
  [2.587, 7.845],
  [12.967, 18.34],
  [21.29, 23.468],
  [28.582, 34.058],
  [39.214, 44.277],
]
const plotsAt = [5.306, 10.504, 15.726, 21.053, 26.246, 31.459, 36.677, 41.872]
function arrow(x: number, z: number) {
  const finish = 'marking:#e0d8c7'
  return [
    { ring: [site(x, z), site(x + 0.927, z + 0.374), site(x + 0.927, z - 0.374)], finish, y: -0.001 },
    {
      ring: [
        site(x + 0.927, z - 0.093),
        site(x + 2.807, z - 0.093),
        site(x + 2.807, z + 0.093),
        site(x + 0.927, z + 0.093),
      ],
      finish,
      y: -0.001,
    },
  ]
}
export const garden: Yard = {
  paving: [
    ...arrow(3.318, 6.414),
    ...arrow(26.115, 6.291),
    ...Object.values(plots).map(({ porch }) => ({ ring: porch, finish: 'flags:#af987b', y: -0.004 })),
    {
      ring: [
        site(-1.712, -0.042),
        site(48.127, -0.022),
        site(48.174, 2.63),
        site(34.672, 2.452),
        site(-1.704, 3.259),
      ],
      finish: 'pavement:#a78e7d',
      y: -0.019,
    },
    {
      ring: [
        site(0.024, -20.095),
        site(44.18, -20.054),
        site(44.169, -26.52),
        site(14.007, -22.441),
        site(-0.279, -22.382),
      ],
      finish: 'herringbone:#b59c82',
      y: -0.022,
    },
  ],
  edges: [
    ...clipped.map(([a, b], i) => ({
      kind: 'privet' as const,
      line: [site(a, 0.55), site(b, 0.528)],
      depth: 0.723,
      height: 0.85,
      tint: i % 2 ? '#627334' : '#56632e',
    })),
    {
      kind: 'leaves',
      line: [site(3.774, 10.169), site(15.523, 10.233), site(28.848, 10.193)],
      height: 0.837,
      depth: 1.583,
      sprays: 1.931,
      tint: '#526733',
    },
    {
      kind: 'leaves',
      line: [site(39.324, 10.127), site(44.88, 10.187), site(49.62, 10.267)],
      height: 1.052,
      depth: 1.117,
      sprays: 2.131,
      tint: '#4a5d27',
    },
    {
      kind: 'wall',
      line: [site(0.039, -10.177), site(-0.005, -20.107), site(5.274, -20.12)],
      height: 1.783,
      depth: 0.242,
      tint: 'gault:#be9567',
    },
    ...plotsAt.map((u) => ({
      kind: 'board' as const,
      line: [site(u, -8.577), site(u, -20.102)],
      height: 1.779,
      tint: '#826353',
    })),
    { kind: 'board', line: [site(5.265, -20.115), site(41.95, -20.103)], height: 1.779, tint: '#725544' },
    {
      kind: 'wall',
      line: [site(41.948, -20.107), site(43.087, -20.103), site(45.362, -10.083)],
      height: 1.781,
      depth: 0.228,
      tint: 'gault:#c0a17d',
    },
  ],
  cars: [
    parked(site(14.862, 3.746), site(13.862, 3.746), 6, 1.003),
    parked(site(22.322, 3.576), site(21.322, 3.601), 3, 0.887),
    parked(site(31.281, 3.379), site(32.281, 3.352), 4, 1.03),
    parked(site(40.477, 3.753), site(39.506, 3.735), 2, 0.791),
  ],
  shrubs: [
    [...site(6.544, 0.798), 0.723, '#79843d'],
    [...site(13.76, 0.699), 0.843, '#b1a231'],
    [...site(33.42, 0.736), 0.783, '#946b4b'],
    [...site(40.211, 0.682), 0.681, '#879344'],
    // The tree beds at 18 and 28 also carry low mixed planting.
    [...site(3.193, 3.548), 0.663, '#73803f'],
    [...site(3.824, 4.014), 0.542, '#859353'],
    [...site(4.527, 3.522), 0.629, '#678344'],
    [...site(5.039, 3.989), 0.641, '#90804b'],
    [...site(42.923, 3.917), 0.707, '#a57462'],
    [...site(43.53, 4.195), 0.578, '#7b8b47'],
    [...site(44.057, 3.71), 0.643, '#a57664'],
    [...site(44.664, 4.083), 0.719, '#819552'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, p] of beds.entries()) solids.push(['bed-' + i, plot(p, axis, 2.813, 1.547), 0.132])
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.104), 5.332])

export default {
  homes: Object.keys(plots),
  bounds: [-103, -3158, -49, -3108],
  walls,
  solids,
  trees: [
    [...beds[0], 5.658, 3.483],
    [...beds[1], 5.473, 2.857],
    [...site(40.861, -21.393), 5.38, 3.62],
  ],
} satisfies PlacePlan
