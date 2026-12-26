import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The two quartets at the east end of Coldhams Lane, then the terraces
// either side of The Paddocks. The 2015 Cambridge urban assessment map
// places the latter beside the resource centre and the railway.
// https://democracy.cambridge.gov.uk/documents/s31648/SA%201%20of%209%20-%20Cover%20Intro%20Spreadsheets%20Urban%20Area.pdf#page=75
// December 2026 map for outlines and foot access. EA eaves/ridges rounded
// across each roof, borrowing the heights of w133035266, w430376284
// and w133035263 for gaps. A low bay and hardstanding at 247 Coldhams
// Lane, block paving and a low fence at 23 The Paddocks (2022 refit)
// inform the street palette only. No address assigned to a footprint.
// https://www.zoopla.co.uk/for-sale/details/64139072/
// https://www.onthemarket.com/details/17336615/
// Door counts in unsplit outlines estimated at 5–6 m frontage each.
// Bay positions, colour, materials, boundaries and backs are estimates.

const lane: HomeChange = {
  road: 'w36884360',
  edge: 3,
  glazing: 'top',
  gutter: '#393936',
  wall: 'gault:#c3af80',
  cover: 'plain:#5d4d40',
  stack: 'door',
  stackWall: 'gault:#ae956f',
  pots: 4,
  porch: 'hood',
  garden: 'hedge',
  upperWindows: [
    [0.23, 1.02, 2],
    [0.68, 1.56, 3],
  ],
}

const paddocks: HomeChange = {
  road: 'w3752163',
  thrift: true,
  edge: 0,
  wall: 'brick:#a67a62',
  cover: 'concrete:#655854',
  trim: '#e8e4d9',
  gutter: '#433f3e',
  panels: 'board:#dfdacf',
  porch: 'hood',
  hood: '#504c49',
  glazing: 'plain',
  lower: [[0.65, 2.04, 3]],
  upperWindows: [
    [0.23, 1.08, 2],
    [0.68, 1.78, 3],
  ],
  doorStyle: 'half',
  garden: 'open',
  drive: 'none',
  paving: 'flags',
}
export default {
  homes: [
    {
      type: 'councilPlain',
      ...lane,
      thrift: true,
      eaves: 6.3,
      ridge: 8.15,
      depth: 8.8,
      homes: [
        ['w430376393', 'R', { paint: '#2c5255', drive: 'front', paving: 'block' }],
        ['w430376395', 'L', { paint: '#82473c', garden: 'wall', drive: 'none' }],
        ['w430376398', 'R', { paint: '#ebe5d6', garden: 'privet', drive: 'none' }],
        ['w430376399', 'L', { paint: '#364658', garden: 'open', drive: 'front', paving: 'gravel' }],
      ],
    },
    {
      type: 'councilRow',
      ...lane,
      thrift: true,
      eaves: 6.3,
      ridge: 8.2,
      depth: 8.15,
      wall: 'gault:#cbb58a',
      bay: { wide: 2.2, lights: 3 },
      doorStyle: 'half',
      homes: [
        ['w133033443', 'R', { paint: '#ded5c4', garden: 'wall', drive: 'front', paving: 'concrete' }],
        ['w430376404', 'L', { paint: '#384e46', garden: 'privet', drive: 'none' }],
        ['w430376405', 'R', { paint: '#814538', drive: 'front', paving: 'block' }],
        ['w430376406', 'L', { paint: '#294550', garden: 'fence', drive: 'none' }],
      ],
    },

    // A walk runs past the five entries on the east elevation, in the
    // space between this row and the two shorter runs across the green.
    {
      type: 'steppedRow',
      ...paddocks,
      road: 'w976782121',
      edge: 1,
      depth: 8.7,
      eaves: 6.1,
      ridge: 7.8,
      homes: [
        [
          'w133035257',
          'RLRLL',
          {
            each: {
              0: { paint: '#ece9dc', porch: 'none' },
              1: { paint: '#324a56' },
              2: { paint: '#66463e', panels: 'board:#afa99e' },
              3: { paint: '#405b58' },
              4: { paint: '#e4decd', doorStyle: 'panel' },
            },
          },
        ],
      ],
    },
    // Rear line steps twice as the terraces climb towards the railway.
    {
      type: 'steppedRow',
      ...paddocks,
      depth: 7.7,
      eaves: 5.95,
      ridge: 7.65,
      homes: [
        ['w133035269', 'RL', { each: { 0: { paint: '#284855' }, 1: { paint: '#e6dfcc', porch: 'none' } } }],
      ],
    },
    {
      type: 'steppedRow',
      ...paddocks,
      depth: 8.4,
      eaves: 6,
      ridge: 7.7,
      wall: 'brick:#a77860',
      drive: 'front',
      paving: 'block',
      homes: [
        [
          'w133035266',
          'RL',
          { each: { 0: { paint: '#773d32', garden: 'fence' }, 1: { paint: '#3b5754', glazing: 'top' } } },
        ],
      ],
    },
    {
      type: 'steppedRow',
      ...paddocks,
      depth: 8.3,
      eaves: 6.35,
      ridge: 7.9,
      homes: [
        ['w133035265', 'R', { paint: '#f1ecdd', doorStyle: 'panel', garden: 'beds' }],
        ['w430376284', 'L', { paint: '#31485a', drive: 'front', paving: 'block' }],
      ],
    },
    {
      type: 'lowSemi',
      ...paddocks,
      edge: 2,
      depth: 8.3,
      eaves: 6,
      ridge: 7.7,
      wall: 'gault:#b99c74',
      panels: 'board:#e8e4da',
      garden: 'beds',
      homes: [
        [
          'w133035263',
          'RLL',
          {
            each: { 0: { paint: '#3d5950' }, 1: { paint: '#e8e0d2' }, 2: { paint: '#714640', garden: 'open' } },
          },
        ],
      ],
    },
    {
      type: 'lowSemi',
      ...paddocks,
      edge: 2,
      depth: 7.4,
      eaves: 5.95,
      ridge: 7.6,
      wall: 'gault:#bba27e',
      panels: 'board:#b8b2a4',
      homes: [
        [
          'w133035260',
          'RL',
          { each: { 0: { paint: '#345461' }, 1: { paint: '#efeada', doorStyle: 'panel' } } },
        ],
      ],
    },
    // The southernmost end nearly touches the mapped carriageway.
    {
      type: 'lowSemi',
      ...paddocks,
      edge: 3,
      depth: 9.1,
      eaves: 6,
      ridge: 7.75,
      porch: 'none',
      garden: 'none',
      wall: 'gault:#bca47c',
      panels: 'board:#d8d4c8',
      homes: [
        [
          'w133035268',
          'RLL',
          { each: { 0: { paint: '#285259' }, 1: { paint: '#814237' }, 2: { paint: '#eae3d5' } } },
        ],
      ],
    },
  ],
} satisfies StreetStudy
