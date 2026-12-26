import type { StreetStudy } from '../streetStudies'

// Cowper Road. The two long outlines start just north of the narrow
// pair at each end of the alley. The alley runs between these and the
// shops on Cherry Hinton Road. Do not take garden walls across either end.
//
// Design & Access Statement, land rear of 239 Cherry Hinton Road,
// September 2023, pp. 5–6. Yellow brick terraces under slates, with some
// fronts painted. The short runs of gault repeat on the opposite side.
// https://docs.planning.org.uk/20230921/179/S16TJ4DXLUX00/46zfqm6c7nj5jq42.pdf#page=6
// Door rhythm and widths are inferred from the four and five pairs of
// rear rooms (OSM 16 December 2026). The roof heights follow the 2022
// EA lidar composite, except w171781670 which takes the adjoining
// ridge. Trim, end windows, alterations and garden colours are estimates.
const cowper = {
  type: 'plainRow',
  road: 'w3995583',
  wall: 'gault:#baa47d',
  cover: 'slate:#5c6064',
  gutter: '#343435',
  trim: '#e6dfcf',
  sill: '#e7dcc5',
  stackWall: 'gault:#a28a65',
  pots: 6,
  doorStyle: 'panel',
  garden: 'open',
  drive: 'none',
  screen: false,
  outrigger: false,
  flatBacks: true,
} as const

export default {
  homes: [
    // West, reading from the alley towards the north.
    {
      ...cowper,
      edge: 2,
      eaves: 5.3,
      ridge: 7.56,
      depth: 7.62,
      heads: [2.34, 4.7],
      homes: [
        [
          'w171781648',
          'R',
          { paint: '#374e4b', rear: [3.05, 4.06, 'lean'], side: 2.9, coat: 'painted:#eee7d8' },
        ],
        ['w171781685', 'L', { edge: 0, paint: '#542f2a', rear: [4.37, 5.57, 'gable'] }],
      ],
    },
    {
      ...cowper,
      edge: 0,
      eaves: 5.3,
      ridge: 7.8,
      depth: 8.28,
      rear: [4.62, 5.92, 'gable'],
      garden: 'wall',
      gardenWall: 'gault:#a89674',
      lintel: 'render:#ddd7c5',
      homes: [
        [
          'w171781662',
          'RLRLRLRL',
          {
            at: [3.92, 7.98, 12.13, 16.38, 20.4, 24.48, 28.4],
            each: {
              0: { paint: '#334451', garden: 'open', glazing: 'top' },
              1: { paint: '#6c453b', coat: 'painted:#eceadc' },
              2: { paint: '#264445', garden: 'picket', loft: ['light'] },
              3: { paint: '#4c3842', panes: [2, 1] },
              4: { paint: '#3f5147', porch: 'round', garden: 'open' },
              5: { paint: '#34425b', porch: 'round' },
              6: { paint: '#d6d6c7', garden: 'rail', glazing: 'top' },
              7: { paint: '#693c34', coat: 'painted:#dbd5be', loft: ['light'] },
            },
          },
        ],
      ],
    },
    // East. The long shared roof is slightly higher and the main range
    // shallower. Ten narrow fronts, towards the alley from the north.
    {
      ...cowper,
      type: 'lintelRow',
      edge: 22,
      eaves: 5.7,
      ridge: 7.9,
      depth: 7.14,
      wall: 'gault:#ac9a76',
      garden: 'privet',
      rear: [4.95, 6.14, 'gable'],
      upperWindows: [[0.62, 1.15, 1]],
      lower: [[0.69, 1.19, 1]],
      homes: [
        [
          'w171781667',
          'RLRLRLRLRL',
          {
            at: [4.04, 8.1, 12.1, 16.21, 20, 23.82, 27.91, 32.04, 35.88],
            each: {
              0: { paint: '#45565b', garden: 'wall', loft: ['light'] },
              1: { paint: '#763e36', garden: 'wall', panes: [2, 1] },
              2: { paint: '#363e37', coat: 'painted:#e5ded0', garden: 'open' },
              3: { paint: '#415b58', garden: 'picket', glazing: 'top' },
              4: { paint: '#4d3b33', garden: 'wall', loft: ['lights'] },
              5: { paint: '#3c4453', motif: true, garden: 'wall' },
              6: { paint: '#ede7db', panes: [2, 1] },
              7: { paint: '#5c3533', garden: 'open', loft: ['light'] },
              8: { paint: '#223b45', coat: 'painted:#efe9dd', garden: 'picket' },
              9: { paint: '#3f4c52', garden: 'open', glazing: 'top' },
            },
          },
        ],
      ],
    },
    {
      ...cowper,
      edge: 2,
      eaves: 5.3,
      ridge: 7.8,
      depth: 7.82,
      homes: [
        ['w171781670', 'R', { paint: '#60392d', rear: [4.83, 6.2, 'gable'], garden: 'open' }],
        [
          'w171781646',
          'L',
          {
            paint: '#243b49',
            coat: 'painted:#efdcc2',
            rear: [
              [3.6, [4.83, 6.2, 'gable']],
              [5, 2.75],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
