import type { StreetStudy } from '../streetStudies'

// Bateson Road. OSM 16 Dec 2026 identifies two-storey brick and
// plaster pairs with hipped roofs on the north side. Door sides outside
// the photographed stretch, paving, posts and tones are estimates.
// Studio Undercover, 72 Stretten Avenue, Sep 2024, pp. 5–7, identifies
// off-white render, clay tiles and gabled corners, including the side
// enlargements at 1 and 2 Bateson. The new detached plot on Stretten
// is separate from these four corner homes.
// https://docs.planning.org.uk/20240916/179/SJNMFVDXGWE00/szbhljm0p82rmhq2.pdf#page=5
const chalk = 'render:#e7e4d8'
const red = 'brick:#9d6451'
const buff = 'gault:#c8b187'
const tile = 'plain:#62493b'
const hip = { cover: tile, wall: buff, gutter: '#393836', porch: 'hood', stackWall: 'gault:#b49d78' } as const

// North side looking towards Stretten Avenue. John Sutton, 4 Aug 2020,
// Geograph 6559228, CC BY-SA 2.0. Brick courses are visible on the end
// of w161613793 despite the OSM plaster tag. The plaque is too small to read.
// https://commons.wikimedia.org/wiki/File:Bateson_Road,_The_2000th_House_-_geograph.org.uk_-_6559228.jpg
// All three front slopes in the EA 1 m survey begin about 2 m inside the
// mapped edge. At w161613793 they climb from 4.97 m to 7.81 m in 4 m.
// Apply that pitch to the existing footprint with a small overhang.
const north = {
  cover: 'concrete:#544d47',
  crest: '#62534c',
  trim: '#dedbd4',
  gutter: '#312f2e',
  pipe: '#302c29',
  overhang: 0.21,
  stackWall: 'gault:#b4a786:#918875:0.78',
  stackBand: 'gault:#746758',
  potColour: '#994f37',
  glazing: 'top',
  doorStyle: 'panel',
  porch: 'recess',
  stepColour: '#89847a',
  screen: false,
} as const

export default {
  tarmac: true,
  // Opposite lamp by the far pair. Overhead lines run back towards
  // the loop. The unseen support on the south side is an estimate.
  posts: [
    [1, 1, 17.7, 'lamp'],
    [3, 1, 9.3, 'pole'],
    [1, -1, 26.9, 'lamp'],
  ],
  homes: [
    // The two pairs straddle the corner diagonally. The narrow edges at
    // their inner ends continue the common front. The recessed portions
    // of the western returns have their own roofs. Extend the paving
    // beyond these fixed gates to the curved footway. The apron at
    // w161613787 changes angle and is drawn in strettenApproaches.
    {
      type: 'postWarSemi',
      eaves: 5.8,
      ridge: 7.6,
      depth: 7.25,
      wall: buff,
      cover: tile,
      porch: 'hood',
      rear: [2.65, 3.4, 'lean'],
      plot: 6.8,
      drive: 'front',
      homes: [
        [
          'w1448321145',
          'L',
          { crossing: 3.07, road: 'w4076011', edge: 5, garden: 'hedge', paving: 'gravel', paint: '#3e4d38' },
        ],
        [
          'w161613787',
          'R',
          {
            edge: 9,
            garden: 'wall',
            paving: 'block',
            side: [5.3, 6.5, 'cross'],
            rear: [
              [4.5, [5.4, 6.7, 'gable']],
              [3.6, 2.75],
            ],
            upper: chalk,
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      eaves: 4.85,
      ridge: 7.95,
      depth: 8.25,
      wall: chalk,
      cover: tile,
      porch: 'hood',
      heads: [2.16, 4.55],
      homes: [
        [
          'w1443815467',
          'L',
          {
            crossing: 1.04,
            edge: 4,
            side: [4.85, 6.95, 'cross'],
            plot: 6.1,
            garden: 'wall',
            drive: 'front',
            paving: 'concrete',
            paint: '#49515a',
          },
        ],
        [
          'w161613782',
          'R',
          {
            crossing: 1.73,
            road: 'w4076011',
            edge: 2,
            plot: 5.7,
            garden: 'hedge',
            drive: 'none',
            paint: '#3b4c42',
          },
        ],
      ],
    },

    // The two plainer pairs have a common stack and the entrance at
    // each outer end. The EA crest reaches 7.7–7.8 m between the stacks.
    {
      type: 'councilPlain',
      ...north,
      crossing: 3.83,
      edge: 7,
      eaves: 5.05,
      ridge: 7.78,
      depth: 7.95,
      rear: [2.55, 3.45, 'lean'],
      wall: 'gault:#c7b78e:#b0a78e:0.72',
      stack: 'far',
      stackHigh: 1.03,
      pots: 3,
      heads: [2.19, 4.69],
      lower: [[0.65, 1.55, 2]],
      upperWindows: [
        [0.16, 0.44, 1, 4.69, 1.04],
        [0.66, 1.22, 2],
      ],
      walls: { right: {} },
      homes: [
        [
          'w161613789',
          'LR',
          {
            each: {
              0: { crossing: 3.9, garden: 'picket', paving: 'gravel', paint: '#573c2f' },
              1: { garden: 'hedge', leaves: '#66733e', paving: 'block', paint: '#415247' },
            },
          },
        ],
        [
          'w161613791',
          'LR',
          {
            edge: 5,
            depth: 7.7,
            eaves: 5.14,
            wall: 'gault:#c0af86:#aba48e:0.68',
            cover: 'concrete:#50483f',
            each: {
              0: { garden: 'hedge', leaves: '#655e3d', paving: 'block', paint: '#43392f' },
              1: {
                crossing: 3.88,
                drive: 'side',
                paving: 'concrete',
                paint: '#544035',
                fences: [
                  ['picket', [0.06, -2.88], [3.82, -3.12], 1.04, '#8b4e31'],
                  ['fence', [0.06, -2.85], [0.06, -0.2], 1.18, '#7c462e'],
                ],
              },
            },
          },
        ],
      ],
    },
    // The commemorated pair reverses the arrangement. Both doors
    // face the dividing fence and each projecting bay has a tiled hip.
    {
      type: 'paleSemi',
      ...north,
      edge: 7,
      wall: 'gault:#ccba90:#b2a98f:0.75',
      eaves: 5.02,
      ridge: 7.84,
      depth: 7.9,
      rear: 2.75,
      stack: 'far',
      stackIn: 0.48,
      stackLong: 1.03,
      stackHigh: 0.86,
      pots: 2,
      pipes: 'corner',
      heads: [2.27, 4.67],
      tall: [1.26, 1.21],
      bay: {
        shape: 'square',
        top: 'hip',
        hipRise: 0.49,
        out: 0.84,
        wide: 1.94,
        at: 0.66,
        lights: 2,
        fascia: '#463e39',
      },
      hood: 'plain:#694c3b',
      door: 0.77,
      porchSize: [1.06, 0.54],
      upperWindows: [
        [0.14, 0.45, 1, 4.67, 1.02],
        [0.66, 1.18, 2],
      ],
      // Estimated lengths from the photograph, inset from w1448083695.
      // Short returns flank both paths. The side drive beyond the
      // projecting bay is paved between the two runs in batesonFronts.
      garden: 'open',
      homes: [
        [
          'w161613793',
          'RL',
          {
            each: {
              0: {
                crossing: 3.8,
                drive: 'none',
                paving: 'concrete',
                paint: '#40362d',
                fences: [
                  ['fence', [-2.4, -3.02], [-2.4, -0.22], 1.43, '#704c37'],
                  ['picket', [-2.36, -3.02], [4.12, -2.85], 1.02, '#7d786e'],
                  ['picket', [4.12, -2.81], [4.12, -1.83], 1.02, '#726c61'],
                  ['fence', [5.52, -3.04], [5.52, -0.22], 1.54, '#704733'],
                ],
              },
              1: {
                crossing: 3.9,
                drive: 'none',
                paving: 'concrete',
                paint: '#25272a',
                bay: { lowerGlass: '#435467' },
                walls: { right: { lower: [[0.42, 0.49, 1, 2.26, 1.3]] } },
                patches: [[0.41, 0.75, 3.79, 4.22, 'render:#a9a293']],
                fences: [
                  ['picket', [1.36, -3.05], [5.66, -3.09], 1.02, '#756f65'],
                  ['picket', [8.52, -3.07], [11.74, -3.12], 1.07, '#605b53'],
                  ['picket', [1.36, -3.01], [1.36, -2.02], 1.02, '#726c61'],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'councilPlain',
      crossing: 4.57,
      edge: 2,
      road: 'w4076014',
      wall: 'render:#e2ddcd',
      eaves: 5.6,
      ridge: 7.4,
      depth: 7.5,
      cover: tile,
      rear: [2.55, 3.4, 'hip'],
      porch: 'hood',
      garden: 'hedge',
      homes: [
        [
          'w161613802',
          'LR',
          {
            each: {
              0: { paint: '#394951', drive: 'front', paving: 'concrete' },
              1: { wall: buff, garden: 'picket', paint: '#7b4133' },
            },
          },
        ],
      ],
    },

    // South side, narrow pairs at regular setbacks on the long bend.
    {
      type: 'councilRow',
      crossing: 3.79,
      ...hip,
      edge: 1,
      eaves: 6.1,
      ridge: 7.7,
      depth: 7.5,
      homes: [
        ['w161613813', 'R', { garden: 'open', paving: 'block', wall: chalk }],
        ['w430114126', 'L', { garden: 'hedge', paving: 'concrete', drive: 'front', paint: '#313e51' }],
      ],
    },
    {
      type: 'paleSemi',
      crossing: 3.79,
      edge: 1,
      eaves: 5.75,
      ridge: 7.45,
      depth: 7.5,
      cover: tile,
      homes: [
        ['w161613801', 'R', { garden: 'wall', drive: 'front', paving: 'gravel', paint: '#734035' }],
        ['w430114025', 'L', { garden: 'privet', drive: 'front', paving: 'block', loft: ['light'] }],
      ],
    },
    {
      type: 'councilRow',
      crossing: 3.83,
      ...hip,
      edge: 1,
      eaves: 5.75,
      ridge: 7.45,
      depth: 7.75,
      wall: red,
      homes: [
        ['w161613807', 'R', { garden: 'hedge', drive: 'front', paving: 'block', wall: chalk, porch: 'glazed' }],
        ['w430114034', 'L', { garden: 'wall', drive: 'front', paving: 'concrete', paint: '#3f5444' }],
      ],
    },
    {
      type: 'hoodedRow',
      crossing: 3.78,
      edge: 1,
      eaves: 5.15,
      ridge: 7.7,
      depth: 8.1,
      cover: tile,
      upper: 'dash:#ded6c2',
      drive: 'front',
      homes: [
        ['w161613798', 'R', { garden: 'privet', paving: 'gravel', loft: ['box'] }],
        ['w430114041', 'L', { garden: 'wall', paving: 'block', upper: chalk, paint: '#444946' }],
      ],
    },
    // Easternmost house on this side. Its partner is in e1n12.
    {
      type: 'councilPlain',
      crossing: 3.83,
      edge: 3,
      eaves: 5.5,
      ridge: 7.4,
      depth: 6.2,
      rear: [2.55, 3.35, 'lean'],
      wall: 'render:#e2ddcd',
      porch: 'hood',
      cover: tile,
      homes: [['w161613803', 'R', { garden: 'hedge', drive: 'front', paving: 'gravel' }]],
    },
  ],
} satisfies StreetStudy
