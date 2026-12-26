import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coldhams Lane at the Ross Street / Stourbridge Grove junction.
// Allan Brigham's 2018 local history, council building in Ross Street by 1934
// https://capturingcambridge.org/wp-content/uploads/2018/03/Romsey-Recreation-Ground-A-History.-Final-Edit.17.3.2018.Allan-Brigham.pdf#page=5
// https://www.zoopla.co.uk/to-rent/details/64491434/ (216 Coldhams Lane)
// The listing is a street palette reference for pale brick, a flush front and
// a paved drive. No house number inferred. Outlines from the December 2026
// map, main roof heights grouped by run from the regional EA survey. Interpolate
// missing fits from neighbours. Doors, finishes, gardens and backs estimated.

const lane = 'w36884360'
const longRow: HomeChange = {
  road: lane,
  edge: 3,
  thrift: true,
  wall: 'gault:#c3ad80',
  cover: 'plain:#534540',
  crest: '#643e32',
  gutter: '#3d3733',
  glazing: 'top',
  lintel: 'gault:#ad956b',
  stackWall: 'gault:#ab9469',
  stack: 'door',
  pots: 4,
  porch: 'hood',
  doorStyle: 'half',
  garden: 'wall',
  gardenWall: 'gault:#ba9d6f',
  lower: [[0.67, 1.96, 3]],
  upperWindows: [
    [0.24, 1.0, 2],
    [0.69, 1.67, 3],
  ],
}
const pair: HomeChange = {
  road: lane,
  edge: 1,
  wall: 'gault:#bfa77c',
  cover: 'plain:#5e483d',
  garden: 'hedge',
  drive: 'front',
  paving: 'block',
  glazing: 'top',
  stack: 'door',
  porch: 'hood',
  stackWall: 'gault:#ad996e',
  pots: 4,
}
const ross: HomeChange = {
  road: 'w3959597',
  wall: 'gault:#c2ac7e',
  cover: 'plain:#574539',
  crest: '#754e3f',
  stack: 'door',
  pots: 4,
  stackWall: 'gault:#b39c71',
  stackBand: 'brick:#875847',
  doorStyle: 'half',
  porch: 'hood',
  hood: '#524940',
  glazing: 'top',
  garden: 'hedge',
  drive: 'none',
  gutter: '#373737',
  upperWindows: [
    [0.23, 1.05, 2],
    [0.68, 1.57, 3],
  ],
}

export default {
  homes: [
    // NE, two long hipped roofs with a return to the Grove between them.
    {
      type: 'councilPlain',
      ...longRow,
      depth: 8.4,
      eaves: 6.2,
      ridge: 8.15,
      homes: [
        ['w430376264', 'R', { paint: '#244640', garden: 'privet' }],
        ['w430376265', 'L', { paint: '#f3eee0', drive: 'front', paving: 'block' }],
        ['w430376266', 'R', { paint: '#3c5365', glazing: 'plain', garden: 'hedge' }],
        ['w430376267', 'L', { paint: '#853e35', doorStyle: 'panel' }],
        ['w430376270', 'R', { paint: '#354346', garden: 'fence', drive: 'front', paving: 'gravel' }],
        ['w430376273', 'L', { paint: '#dfdac8', porch: 'none', garden: 'privet' }],
        ['w430376274', 'R', { paint: '#395956', drive: 'front', paving: 'concrete' }],
        [
          'w430376279',
          'L',
          {
            paint: '#873f30',
            garden: 'open',
            walls: { right: { lower: [[0.62, 0.85, 1]], upper: [[0.37, 0.83, 1]] } },
          },
        ],
      ],
    },
    {
      type: 'councilPlain',
      ...longRow,
      depth: 9.1,
      eaves: 6.2,
      ridge: 8.1,
      wall: 'gault:#c8b287',
      porch: 'none',
      doorStyle: 'panel',
      cover: 'plain:#57483e',
      homes: [
        [
          'w133269341',
          'R',
          { paint: '#ece5d6', garden: 'open', walls: { left: { upper: [[0.53, 1.05, 2]] } } },
        ],
        ['w430376288', 'L', { paint: '#283b4b', garden: 'hedge' }],
        ['w430376289', 'R', { paint: '#5c4037', drive: 'front', paving: 'gravel' }],
        ['w430376294', 'L', { paint: '#42706a', garden: 'privet' }],
        ['w430376295', 'R', { paint: '#eee8db', porch: 'hood', drive: 'front', paving: 'block' }],
        ['w430376299', 'L', { paint: '#44525a', porch: 'hood', garden: 'hedge' }],
        ['w430376304', 'R', { paint: '#803936', garden: 'wall', drive: 'front', paving: 'flags' }],
        ['w430376307', 'L', { paint: '#354a45', doorStyle: 'half', garden: 'picket' }],
        ['w430376310', 'R', { paint: '#f5efdc', doorStyle: 'half', drive: 'front', paving: 'block' }],
        ['w430376313', 'L', { paint: '#31465a', garden: 'hedge', glazing: 'plain' }],
      ],
    },
    {
      type: 'councilRow',
      road: lane,
      edge: 3,
      depth: 9.1,
      eaves: 6.15,
      ridge: 8.05,
      homes: [['w133269349', 'R', { garden: 'wall', drive: 'front', paint: '#4b625c' }]],
    },

    // SW, a shallower terrace and then widely spaced pairs. The two
    // splayed corner plots on Ross Street keep the same front as the Lane.
    {
      type: 'councilPlain',
      ...pair,
      depth: 7.3,
      eaves: 5.7,
      ridge: 7.6,
      thrift: true,
      cover: 'plain:#61514a',
      doorStyle: 'panel',
      porch: 'none',
      drive: 'none',
      homes: [
        ['w430553284', 'R', { paint: '#e8e3d5', drive: 'front', garden: 'open' }],
        ['w430553283', 'L', { paint: '#364f60', garden: 'wall' }],
        ['w430553282', 'R', { paint: '#804234', drive: 'front', paving: 'gravel' }],
        ['w430553281', 'L', { paint: '#345543', garden: 'privet' }],
        ['w430553280', 'R', { paint: '#ede7da', garden: 'wall', drive: 'front' }],
      ],
    },
    {
      type: 'councilRow',
      ...pair,
      depth: 7.35,
      eaves: 5.85,
      ridge: 7.8,
      homes: [
        ['w430376372', 'R', { paint: '#2e4549', garden: 'open' }],
        ['w133371756', 'L', { paint: '#863e38', drive: 'none' }],
      ],
    },
    {
      type: 'councilRow',
      ...pair,
      depth: 7.5,
      eaves: 5.45,
      ridge: 7.8,
      wall: 'gault:#c0a474',
      homes: [
        ['w430376375', 'R', { paint: '#e8e6dd', garden: 'wall' }],
        ['w133269112', 'L', { paint: '#354864', garden: 'open', paving: 'gravel' }],
      ],
    },
    {
      type: 'councilPlain',
      ...pair,
      depth: 7.35,
      eaves: 5.65,
      ridge: 7.4,
      porch: 'recess',
      homes: [
        ['w430376380', 'R', { paint: '#782e2b', drive: 'none' }],
        ['w133269109', 'L', { paint: '#485953', garden: 'picket' }],
      ],
    },
    {
      type: 'councilPlain',
      ...pair,
      depth: 7.8,
      eaves: 5.9,
      ridge: 7.7,
      wall: 'gault:#c6ad7b',
      homes: [
        ['w430376392', 'R', { paint: '#324452', drive: 'none', garden: 'privet' }],
        ['w133269103', 'L', { paint: '#f2eddc', garden: 'open' }],
      ],
    },
    {
      type: 'quoinedSemi',
      ...pair,
      depth: 8.1,
      eaves: 6.1,
      ridge: 7.8,
      screen: false,
      homes: [
        ['w430376397', 'R', { paint: '#3b5c54', garden: 'wall' }],
        ['w133269107', 'L', { paint: '#772f2b', garden: 'hedge', paving: 'gravel' }],
      ],
    },

    // In the gap between the pairs the houses sit at different angles
    // around a shared forecourt. Retain that access without new boundaries.
    {
      type: 'detached',
      road: lane,
      edge: 1,
      garden: 'none',
      drive: 'none',
      screen: false,
      homes: [
        [
          'w133269104',
          'L',
          { eaves: 6.3, ridge: 8.3, depth: 9.3, paint: '#473a37', wall: 'gault:#c1ab82', porch: 'hood' },
        ],
        [
          'w133269102',
          'R',
          {
            eaves: 4.95,
            ridge: 6.7,
            depth: 13.6,
            paint: '#f2eee6',
            bay: false,
            lower: [[0.68, 1.58, 3]],
            porch: 'none',
            ridges: 'across',
            heads: [2.15, 4.59],
            tall: [1.2, 1.0],
          },
        ],
        [
          'w133269110',
          'L',
          {
            eaves: 4.1,
            ridge: 6.2,
            depth: 5.2,
            floors: 1,
            paint: '#335162',
            wall: 'brick:#9a6b54',
            porch: 'none',
            bay: false,
            lower: [[0.63, 2.25, 3]],
          },
        ],
        [
          'w133269116',
          'L',
          {
            edge: 3,
            eaves: 5.3,
            ridge: 7.9,
            depth: 7.55,
            rear: [2.85, 4.2, 'gable'],
            wall: 'gault:#b59d73',
            paint: '#4b6059',
            porch: 'none',
            bay: false,
            lower: [[0.69, 1.69, 3]],
          },
        ],
      ],
    },
    // Vinery Road return, a considerably larger, roughly 13 x 10 m plan.
    {
      type: 'detached',
      road: lane,
      edge: 1,
      depth: 10.1,
      eaves: 5.95,
      ridge: 8.25,
      garden: 'open',
      screen: false,
      homes: [
        [
          'w133269113',
          'C',
          {
            paint: '#2a4947',
            wall: 'gault:#bdab84',
            bay: false,
            lower: [
              [0.21, 2.05, 3],
              [0.79, 2.05, 3],
            ],
            upperWindows: [
              [0.21, 1.9, 3],
              [0.5, 1.18, 2],
              [0.79, 1.9, 3],
            ],
            walls: {
              left: {
                lower: [
                  [0.22, 1.7, 2],
                  [0.72, 1.32, 2],
                ],
                upper: [
                  [0.24, 1.36, 2],
                  [0.72, 1.36, 2],
                ],
              },
            },
          },
        ],
      ],
    },

    // Ross Street. Short hipped runs either side of the road, with the
    // terrace by the junction divided at the local ~5 m door spacing.
    {
      type: 'councilRow',
      ...ross,
      edge: 0,
      depth: 7.5,
      eaves: 5.75,
      ridge: 7.7,
      homes: [
        ['w134061707', 'R', { paint: '#2d514c', garden: 'privet' }],
        ['w430376384', 'L', { paint: '#763e31', garden: 'wall' }],
      ],
    },
    {
      type: 'councilRow',
      ...ross,
      edge: 0,
      depth: 7.3,
      eaves: 5.65,
      ridge: 7.85,
      homes: [
        ['w134061734', 'R', { paint: '#2d454f', garden: 'wall', drive: 'front' }],
        ['w430376391', 'L', { paint: '#f2eee3', glazing: 'plain' }],
      ],
    },
    {
      type: 'councilPlain',
      ...ross,
      edge: 0,
      depth: 7.45,
      eaves: 5.5,
      ridge: 7.8,
      homes: [
        ['w134061711', 'R', { paint: '#6c372d', garden: 'fence' }],
        ['w430376396', 'L', { paint: '#356354', garden: 'wall', drive: 'front', paving: 'block' }],
      ],
    },
    {
      type: 'councilPlain',
      ...ross,
      edge: 2,
      depth: 7.8,
      eaves: 6,
      ridge: 8,
      doorStyle: 'panel',
      homes: [
        ['w430755336', 'R', { paint: '#83413c', garden: 'picket' }],
        ['w430755335', 'L', { paint: '#29425a', garden: 'privet' }],
      ],
    },
    {
      type: 'councilRow',
      ...ross,
      edge: 2,
      depth: 7.5,
      eaves: 5.8,
      ridge: 7.5,
      homes: [
        ['w430376389', 'R', { paint: '#e6e6dd', drive: 'front', paving: 'flags' }],
        ['w134061719', 'L', { paint: '#245552', garden: 'fence' }],
      ],
    },
    {
      type: 'councilRow',
      ...ross,
      edge: 2,
      depth: 7.5,
      eaves: 5.6,
      ridge: 7.6,
      homes: [
        ['w430376394', 'R', { paint: '#754036', garden: 'wall' }],
        ['w134061696', 'L', { paint: '#394450', garden: 'privet' }],
      ],
    },
    {
      type: 'councilPlain',
      ...ross,
      edge: 2,
      depth: 7.2,
      eaves: 5.7,
      ridge: 7.65,
      thrift: true,
      homes: [
        [
          'w262708161',
          'RLR',
          {
            each: {
              0: { paint: '#f0ede3', garden: 'open' },
              1: { paint: '#2b5054', garden: 'wall' },
              2: { paint: '#773832', drive: 'front', paving: 'block' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
