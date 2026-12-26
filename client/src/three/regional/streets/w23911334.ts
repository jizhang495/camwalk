import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Rustat Road, east side from the Scout Hut path to the crossing. The
// mid-century pairs are described at §1.3 of 04/1286/REM (23 Feb 2005).
// https://democracy.cambridge.gov.uk/Data/Planning/20050223/Agenda/Item%204.2%20-%20Development%20Site%20Rustat%20Avenue%20Cambridge%20Cambridgeshire.pdf
// Compare the render above soft red brick, hips and tile colours further
// south, East Area Committee 06/0277/FUL (22 June 2006).
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20060622/Agenda/Item%2010.6%20-%2025%20Rustat%20Road.pdf
// OSM at 774e0cc2a shows plain 7.4 m deep plans and wide side gaps.
// The EA 2022 composite gives low ridges at 7.2 to 7.5 m where available.
// Interpolate within each pair and between measured roofs. Finishes,
// stacks, entrances, drive layouts and individual openings are estimates.
const pair = {
  edge: 2,
  roof: 'hip',
  wall: 'brick:#a46d56',
  upper: 'dash:#ddcfb4',
  split: 2.83,
  sides: 'brick:#ae795e',
  cover: 'plain:#705246',
  trim: '#e5e1d4',
  gutter: '#3d3a36',
  stack: 'far',
  stackWall: 'brick:#95674f',
  pots: 4,
  door: 1.19,
  doorStyle: 'half',
  glazing: 'top',
  lower: [[0.65, 2.28, 3]],
  upperWindows: [
    [0.22, 1.08, 2],
    [0.68, 2.03, 3],
  ],
  garden: 'wall',
  gardenWall: 'brick:#955e4b',
  drive: 'front',
  paving: 'block',
  divider: 'hedge',
  flatBacks: true,
  screen: true,
} satisfies HomeChange

export default {
  homes: [
    // The first garden stops short of the Scout Hut path and bridge turn.
    {
      ...pair,
      type: 'postWarSemi',
      eaves: 5.6,
      ridge: 7.3,
      depth: 7.46,
      homes: [
        [
          'w172513946',
          'L',
          {
            paint: '#384a41',
            garden: 'beds',
            drive: 'none',
            paving: 'flags',
            screen: false,
            walls: { left: { upper: [[0.66, 0.86, 1]] } },
          },
        ],
        ['w172513956', 'R', { paint: '#653931', garden: 'hedge', paving: 'gravel' }],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      eaves: 5.6,
      ridge: 7.2,
      depth: 7.4,
      porch: 'hood',
      upper: 'render:#e2ddc9',
      homes: [
        ['w172513944', 'L', { paint: '#28465d', garden: 'privet', paving: 'concrete' }],
        ['w172513950', 'R', { paint: '#495c51', doorStyle: 'panel', gardenWall: 'gault:#b4a17b' }],
      ],
    },
    // Two pairs opposite the side turning. The southern one stands
    // further back, under its own lower pitched roof.
    {
      ...pair,
      type: 'postWarSemi',
      eaves: 5.65,
      ridge: 7.31,
      depth: 7.45,
      homes: [
        ['w172513959', 'L', { paint: '#383e40', garden: 'open', porch: 'glazed', drive: 'side' }],
        ['w172513952', 'R', { paint: '#7d433b', upper: 'dash:#d3c5af', paving: 'flags', drive: 'none' }],
      ],
    },
    {
      ...pair,
      type: 'lowSemi',
      eaves: 5.64,
      ridge: 7.28,
      depth: 7.44,
      wall: 'brick:#9f674d',
      upper: 'dash:#d6c6ac',
      lower: [[0.65, 2.42, 4]],
      homes: [
        ['w172513954', 'L', { paint: '#63503e', garden: 'hedge', drive: 'side', paving: 'concrete' }],
        ['w172513958', 'R', { paint: '#43495a', garden: 'beds', paving: 'gravel', frame: '#d9d6ce' }],
      ],
    },
    // South of the OSM way split at w1103585414.
    {
      ...pair,
      type: 'postWarSemi',
      road: 'w1103585414',
      eaves: 5.72,
      ridge: 7.4,
      depth: 7.38,
      homes: [
        ['w172513957', 'L', { paint: '#3b5149', porch: 'lean', paving: 'gravel' }],
        [
          'w172513955',
          'R',
          { paint: '#353b4a', upper: 'render:#e7e4d8', garden: 'privet', drive: 'none', paving: 'flags' },
        ],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      road: 'w1103585414',
      eaves: 5.8,
      ridge: 7.5,
      depth: 7.36,
      cover: 'plain:#674b41',
      upper: 'dash:#ded5c3',
      homes: [
        ['w172513963', 'L', { paint: '#67392f', drive: 'side', garden: 'hedge', paving: 'concrete' }],
        ['w172513953', 'R', { paint: '#353e44', doorStyle: 'panel', porch: 'hood', garden: 'open' }],
      ],
    },
    {
      ...pair,
      type: 'lowSemi',
      road: 'w1103585414',
      eaves: 5.82,
      ridge: 7.46,
      depth: 7.47,
      cover: 'plain:#6b4e41',
      lower: [[0.64, 2.46, 4]],
      homes: [
        ['w172513965', 'L', { paint: '#345347', doorStyle: 'stained', gardenWall: 'gault:#bba980' }],
        ['w172513948', 'R', { paint: '#e5e1d7', garden: 'beds', porch: 'glazed', paving: 'gravel' }],
      ],
    },
    // The line steps towards the road at the end of the long terrace opposite.
    {
      ...pair,
      type: 'postWarSemi',
      road: 'w1103585414',
      eaves: 5.9,
      ridge: 7.4,
      depth: 7.39,
      upper: 'render:#e3decf',
      porch: 'hood',
      homes: [
        ['w172513962', 'L', { paint: '#445462', drive: 'none', garden: 'privet', paving: 'flags' }],
        ['w172513945', 'R', { paint: '#6f3f35', garden: 'open', paving: 'concrete', drive: 'side' }],
      ],
    },
  ],
  // The smaller block above the path has a shared entrance to the west.
  // The footpath passes the south gable within 2 m, so no side stair here.
  blocks: [
    [
      'w172513960',
      'councilFlats',
      {
        front: 2,
        floors: 2,
        eaves: 5.4,
        ridge: 6.9,
        roof: 'hip',
        wall: 'brick:#a16d52',
        upper: 'render:#e4dcc7',
        cover: 'concrete:#655044',
        door: '#354b4a',
        walls: { 0: ['WwwW'], 1: ['.s.'], 2: ['WgW', 'WDW'], 3: ['nsw', 'n.W'] },
        sizes: { W: [2.15, 1.35, 3], D: [1.34, 2.15, 1] },
        paths: [
          [
            [5.2, -0.25],
            [5.2, -0.9],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
