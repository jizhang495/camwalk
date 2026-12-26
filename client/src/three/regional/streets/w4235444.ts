import type { StreetStudy } from '../streetStudies'

// Angus Close, south of the former depot. Cambridge City Council 11/1295/FUL
// §1.3 describes late 1980s / early 1990s two-storey houses facing both roads.
// https://democracy.cambridge.gov.uk/documents/s20041/111295FUL%20-%20Committee%20Report.pdf
// OSM at b4224293 for the returns and orientations, Environment Agency 1 m
// composite (2022) for the local heights. The small pair shares the mean of
// its two ridge fits. Door colours, material tints, porch and window layouts,
// divisions of the short terrace and the planting are estimates.
const red = 'brick:#a36b52'
const white = '#e9e8e0'
const navy = '#29394c'
export default {
  homes: [
    {
      type: 'leanPorch',
      road: 'w3217814',
      edge: 2,
      depth: 7.96,
      eaves: 5.2,
      ridge: 8.25,
      wall: red,
      trim: white,
      frame: white,
      drive: 'none',
      garden: 'open',
      paving: 'flags',
      homes: [
        ['w134667534', 'R', { paint: '#603735' }],
        ['w134667519', 'L', { paint: navy }],
        [
          'w134667524',
          'RLL',
          {
            depth: 7.38,
            eaves: 6.1,
            ridge: 7.9,
            wall: 'gault:#be9f73',
            heads: [2.44, 5.15],
            each: { 0: { paint: '#35574b' }, 1: { paint: navy, garden: 'beds' }, 2: { paint: '#743c34' } },
          },
        ],
      ],
    },
    {
      type: 'leanPorch',
      edge: 1,
      eaves: 5.9,
      ridge: 8,
      depth: 9.85,
      wall: 'gault:#c5a77d',
      frame: white,
      trim: white,
      heads: [2.38, 5.09],
      lower: [[0.68, 1.85, 3]],
      upperWindows: [
        [0.22, 1.02, 2],
        [0.68, 1.68, 3],
      ],
      garden: 'open',
      drive: 'front',
      paving: 'block',
      homes: [
        [
          'w134667518',
          'R',
          { depth: 8.93, eaves: 6.2, ridge: 8.2, paint: navy, wall: red, garden: 'beds', drive: 'none' },
        ],
        ['w134667535', 'R', { paint: '#6b3735' }],
        ['w134667517', 'L', { paint: '#315549', loft: ['light'], garden: 'paved', drive: 'none' }],
      ],
    },
  ],
} satisfies StreetStudy
