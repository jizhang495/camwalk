import type { StreetStudy } from '../streetStudies'

// St Margaret’s Square, south of Cherry Hinton Road. Two rows of paired
// houses, with a longer garden on the west side and one final pair facing
// across the turning head. See Cambridge's February 2016 account of No. 3
// and the site description of No. 20 in September 2002.
// https://democracy.cambridge.gov.uk/documents/s32648/152087FUL%20-%20Report.pdf
// https://democracy.cambridge.gov.uk/Data/Planning/20020911/Agenda/C020838FP%2020%20St%20Margarets%20Square%2C%20Cambridge.pdf
// Glazed entrance and sidelight, front room and garden in the sale particulars
// https://www.onthemarket.com/details/14965705/ (undated).
//
// Fit a level roof across each semi using the 2022 EA lidar composite.
// Eaves and ridges of w172294605, 571, 638, 688 and 730 (same w172294
// prefix) follow their partners. Door sides, wall tints, bay profiles,
// chimney positions, rear addition heights and boundaries are estimates.
// The outline in the 16 Dec 2026 map already includes most of each wing.

const paired = {
  type: 'paleSemi',
  upper: 'dash:#ddceaf',
  wall: 'brick:#945e49',
  sides: 'brick:#ad8561',
  cover: 'plain:#665146',
  crest: '#7b5540',
  trim: '#f0ebe2',
  gutter: '#3d3a34',
  stack: 'far',
  stackWall: 'brick:#985c46',
  pots: 3,
  doorStyle: 'stained',
  porch: 'hood',
  hood: '#eee9dd',
  screen: false,
  flatBacks: true,
  garden: 'hedge',
  drive: 'side',
  paving: 'gravel',
} as const

export default {
  homes: [
    // Facing west, from the straight run of four pairs down to the bend.
    {
      ...paired,
      edge: 4,
      depth: 7.85,
      eaves: 5.7,
      ridge: 7.8,
      homes: [
        ['w172294605', 'L', { paint: '#294846', rear: [2.65, 3.48, 'lean'] }],
        ['w173465173', 'R', { paint: '#ece8df', porch: 'glazed', paving: 'concrete', rear: 2.8 }],
      ],
    },
    {
      ...paired,
      edge: 4,
      depth: 8.12,
      eaves: 6.1,
      ridge: 8,
      wall: 'render:#e4dcc8',
      upper: 'render:#e4dcc8',
      porch: 'arch',
      homes: [
        ['w172294571', 'L', { paint: '#68372e', garden: 'wall', drive: 'front', rear: 2.7 }],
        [
          'w173465174',
          'R',
          { paint: '#274363', garden: 'privet', bay: { shape: 'square', lights: 4 }, rear: [3, 3.6, 'lean'] },
        ],
      ],
    },
    {
      ...paired,
      edge: 4,
      depth: 8.38,
      eaves: 5.9,
      ridge: 8,
      lower: [],
      upperWindows: [
        [0.21, 1.12, 2],
        [0.67, 1.95, 3],
      ],
      bay: { shape: 'square', wide: 2.85, lights: 4 },
      porch: 'lean',
      hood: 'plain:#785645',
      homes: [
        ['w172294638', 'L', { paint: '#46372c', garden: 'open', drive: 'front', paving: 'block', rear: 2.55 }],
        ['w173465175', 'R', { paint: '#4d5a4d', rear: [2.72, 3.6, 'lean'] }],
      ],
    },
    {
      ...paired,
      edge: 4,
      depth: 8.36,
      eaves: 6,
      ridge: 8,
      homes: [
        ['w172294688', 'L', { paint: '#394753', upper: 'render:#d9d5ba', rear: 2.8 }],
        [
          'w173465176',
          'R',
          { paint: '#663a35', drive: 'front', garden: 'beds', paving: 'gravel', rear: [2.74, 3.56, 'lean'] },
        ],
      ],
    },

    // On the opposite side, the service entrance to the flats lies just
    // north of the first bay. Keep this end open. Some rear corners have
    // square additions under shorter tiles, one reaches back almost 20 m.
    {
      ...paired,
      depth: 8.05,
      eaves: 5.8,
      ridge: 7.95,
      homes: [
        ['w173465181', 'R', { edge: 2, paint: '#38544e', garden: 'open', drive: 'front', rear: 2.6 }],
        [
          'w172294592',
          'L',
          { edge: 0, paint: '#e5e5de', garden: 'wall', paving: 'block', rear: [2.75, 3.38, 'lean'] },
        ],
      ],
    },
    {
      ...paired,
      depth: 8.05,
      eaves: 6,
      ridge: 8,
      wall: 'render:#e8e5d3',
      upper: 'render:#e8e5d3',
      homes: [
        ['w172294576', 'R', { edge: 2, paint: '#3e5163', porch: 'glazed', rear: 2.81 }],
        [
          'w173465180',
          'L',
          { edge: 0, paint: '#54332b', porch: 'arch', garden: 'privet', rear: [2.65, 3.34, 'lean'] },
        ],
      ],
    },
    {
      ...paired,
      depth: 8.22,
      eaves: 6,
      ridge: 8.1,
      homes: [
        [
          'w172294730',
          'R',
          { edge: 2, paint: '#e3decf', garden: 'open', drive: 'front', rear: [5.2, 6.45, 'gable'] },
        ],
        ['w173465179', 'L', { edge: 0, paint: '#28504c', paving: 'concrete', rear: [2.8, 3.3, 'lean'] }],
      ],
    },
    {
      ...paired,
      depth: 8.1,
      eaves: 5.9,
      ridge: 8.1,
      homes: [
        ['w172294563', 'R', { edge: 2, paint: '#552f2b', rear: [2.8, 3.64, 'lean'] }],
        ['w173465178', 'L', { edge: 0, paint: '#2a4147', garden: 'open', drive: 'full', rear: 2.62 }],
      ],
    },

    // Facing the turning head. The shorter depth is that of the eastern
    // house. The matching section on its neighbour continues under a lean-to.
    {
      ...paired,
      depth: 8.36,
      eaves: 6,
      ridge: 8,
      garden: 'open',
      drive: 'front',
      paving: 'block',
      porch: 'recess',
      homes: [
        ['w173465177', 'L', { edge: 1, paint: '#284463' }],
        ['w172294672', 'R', { edge: 3, paint: '#664032', road: 'w32306227', rear: [2.63, 3.61, 'lean'] }],
      ],
    },
  ],
} satisfies StreetStudy
