import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Emery Street, both sides of the junction at Emery Road. The 2011
// conservation appraisal, pp. 39–40, describes stone bays, angled brick
// courses, tiled paths and small gault garden walls.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/MILL%20CAA.pdf
// EA 1 m roof ranges. Infer party lines from the repeating rear returns,
// keeping their actual stepped footprints. Door handing, panes, repainting
// and the division of kitchen wings into two heights are estimates.
const emery: HomeChange = {
  panes: [2, 1],
  wall: 'gault:#c8b483',
  cover: 'slate:#61616a',
  dentil: 'gault:#b39b69',
  cogged: 'eaves',
  motif: true,
  outrigger: false,
  flatBacks: true,
  gardenWall: 'gault:#baa377',
  paving: 'tiles',
  scraper: true,
  stackHigh: 1.38,
}
export default {
  homes: [
    // Along the cemetery, the mapped face lies much closer to the kerb.
    // Keep the stone heads here but leave a clear pavement past the doors.
    {
      ...emery,
      type: 'lintelRow',
      edge: 2,
      depth: 7.95,
      eaves: 5.9,
      ridge: 8.4,
      garden: 'none',
      rear: [5.02, 6.26, 'gable'],
      homes: [
        [
          'w134560246',
          'LRLRLRLRLRLRLRLRL',
          {
            at: [5.2, 10.6, 15.7, 20.9, 26.1, 31.3, 36.5, 41.7, 46.9, 52.1, 57.3, 62.6, 67.8, 73.1, 78.5, 83.9],
            each: {
              0: { paint: '#32454d' },
              1: { coat: 'painted:#e8e3cd' },
              3: { paint: '#884943', loft: ['light'] },
              4: { paint: '#38463c' },
              6: { coat: 'render:#e0dbc9' },
              7: { paint: '#415c65' },
              9: { loft: ['lights'] },
              10: { coat: 'painted:#e2e7df' },
              11: { paint: '#593d39' },
              13: { paint: '#2e524b' },
              14: { loft: ['light'] },
              16: { paint: '#37445a' },
            },
          },
        ],
      ],
    },
    {
      ...emery,
      type: 'lintelRow',
      edge: 0,
      garden: 'paved',
      depth: 8,
      eaves: 5.5,
      ridge: 7.7,
      rear: [4.8, 6.2, 'gable'],
      homes: [
        ['w134560243', 'R', { edge: 2, paint: '#374e49' }],
        ['w134560240', 'L', { paint: '#734239', loft: ['light'] }],
        ['w134560241', 'R', { edge: 4, coat: 'painted:#eee8dc' }],
        ['w134560242', 'L', { paint: '#284155' }],
      ],
    },
    // East side, a full forecourt for each house. Keep the low canted
    // stonework below the two separate upstairs sashes. The two corners
    // of Emery Road stay flush to keep its narrower footways open.
    {
      ...emery,
      type: 'stoneBayRow',
      edge: 33,
      eaves: 5.4,
      ridge: 8,
      depth: 8.1,
      rear: [4.75, 6.12, 'gable'],
      garden: 'wall',
      divider: 'wall',
      bay: { roundels: true, wide: 2.42 },
      homes: [
        [
          'w134560249',
          'RLRLRLRLRLRL',
          {
            at: [5.24, 10.5, 15.75, 21, 26.3, 31.5, 36.9, 42.3, 47.6, 53, 58.45],
            each: {
              0: { paint: '#29384a' },
              1: { paint: '#45534f', loft: ['light'] },
              2: { garden: 'privet' },
              4: { coat: 'painted:#e4dbcd' },
              5: { paint: '#693c39' },
              6: { paint: '#475448', garden: 'privet' },
              8: { loft: ['light'] },
              9: { paint: '#3f5155' },
              10: { coat: 'render:#e2d8c0' },
              11: { garden: 'none', bins: false, bay: false, lower: [[0.65, 1.21, 2]] },
            },
          },
        ],
      ],
    },
    {
      ...emery,
      type: 'stoneBayRow',
      edge: 23,
      eaves: 5.6,
      ridge: 8.3,
      depth: 8.4,
      wall: 'gault:#beaa80',
      rear: [4.98, 6.25, 'gable'],
      garden: 'wall',
      divider: 'wall',
      bay: { roundels: true, wide: 2.36 },
      homes: [
        [
          'w134560252',
          'RLRLRLRL',
          {
            each: {
              0: { paint: '#3f5145', garden: 'none', bins: false, bay: false, lower: [[0.65, 1.21, 2]] },
              1: { garden: 'privet' },
              2: { paint: '#394961', loft: ['light'] },
              4: { coat: 'painted:#eae5d6' },
              5: { paint: '#72362c' },
              7: { garden: 'privet' },
            },
          },
        ],
      ],
    },
    {
      ...emery,
      type: 'plainRow',
      edge: 2,
      eaves: 5.45,
      ridge: 7.28,
      garden: 'open',
      wall: 'gault:#bbac84',
      lower: [
        [0.44, 1.14, 1],
        [0.79, 1.14, 1],
      ],
      upperWindows: [
        [0.19, 0.91, 1],
        [0.48, 1.1, 1],
        [0.79, 1.1, 1],
      ],
      homes: [['w1259489911', 'L', { paint: '#494943' }]],
    },
  ],
} satisfies StreetStudy
