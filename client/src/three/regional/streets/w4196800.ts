import type { HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Malta Road, from Mill Road to Marmora Road.
//
// Measured: outlines, eaves, ridges and the rooms behind come from the
// Environment Agency 1 m height survey flown on 11 December 2019.
//
// Seen, all from Geograph: https://www.geograph.org.uk/photo/6227970 of August
// 2019 with Nos. 43 to 55, https://www.geograph.org.uk/photo/6927553 of October
// 2020 with Nos. 1a to 3b and the north end of the old terrace, and
// https://www.geograph.org.uk/photo/7640156 of March 2023 with the row of 2005
// on the west side. A council report of May 2004 on that row, C/03/1142, names
// its set-back, the parking space before each house and two arched ways through.
//
// Estimates: doors and colours of Nos. 5 to 39 (the photographs show brown
// brick and cream paint in about equal parts, not which house has which), the
// places of the two arched ways, and everything about Nos. 26 to 30.

const brown = 'gault:#988868'
const dark = 'gault:#85785d'
const cream = 'painted:#e6dfc8'
const white = 'painted:#e9e7df'
const plain = 'gault:#b3a076'
// Boards on both sides as far as the path behind the gardens.
const yard: HomeOptions['yard'] = { deep: 13.4, kind: 'fence', gate: 'left' }

// One of the two arched ways through the row of 2005.
const way: HomeOptions = { passage: [0.87, 0.95, 'arch'], lower: [[0.5, 0.8, 1]] }

export default {
  tarmac: true,
  // The pole in the gap between Nos. 3b and 5.
  posts: [[0, -1, 50.4, 'pole']],
  // Cars stand along the old terrace, between its pairs of front doors, and opposite Nos. 1a
  // to 3b. Never on both sides at one place, and none before the parking spaces of 2005.
  parking: [
    [0, 31, 1.94, 4],
    [0, 36.8, 1.94, 0],
    [0, 43, 1.94, 1],
    [0, 60.4, -1.94, 4],
    [0, 68.8, -1.94, 6],
    [0, 77, -1.94, 2],
    [0, 89.9, -1.94, 3],
    [0, 98.3, -1.94, 7],
    [0, 106.8, -1.94, 1],
    [0, 115.2, -1.94, 5],
    [0, 123.6, -1.94, 2],
    [0, 132.1, -1.94, 4],
    [0, 151.4, -1.94, 0],
  ],
  homes: [
    // Nos. 1a to 3b. Five buff houses of the 2000s, a gabled dormer on each.
    {
      type: 'townHouse',
      edge: 2,
      eaves: 6.8,
      ridge: 8.8,
      depth: 6.9,
      wall: 'gault:#c9b284',
      cover: 'slate:#50545a',
      loft: [],
      stack: 'none',
      dormers: [[0.5, 1.05, 2]],
      dormerRoof: 'gable',
      dormerWall: 'zinc:#4b4f54',
      lower: [[0.72, 0.8, 1]],
      upperWindows: [[0.72, 0.8, 1]],
      tall: [1.75, 1.6],
      glazing: 'sash',
      garden: 'beds',
      drive: 'none',
      paving: 'flags',
      yard: { deep: 11.8, kind: 'fence', gate: 'left' },
      homes: [
        ['w653215696', 'R', { walls: { left: {} } }],
        ['w653215698', 'L', { add: [{ at: [0, 3.8, 6.9, 11], wing: [6.6, 8.5, 'gable'] }] }],
        ['w653215679', 'R', { paint: '#3c4750' }],
        ['w653215689', 'L', { add: [{ at: [0, 4.1, 6.9, 11], wing: [6.6, 8.5, 'gable'] }] }],
        [
          'w653215714',
          'R',
          { paint: '#5a2f2c', add: [{ at: [0.2, 4.5, 6.9, 11], wing: [6.6, 8.5, 'gable'] }] },
        ],
      ],
    },
    // Nos. 5 to 17, straight on the pavement. The first of three roofs.
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 5.8,
      ridge: 7.4,
      depth: 7.6,
      wall: brown,
      yard,
      homes: [
        ['w132702992', 'R', { coat: cream, walls: { left: {} }, outrigger: { two: 5, one: 1 } }],
        ['w430040985', 'L', { coat: cream, paint: '#33453f', outrigger: { two: 5, one: 1 } }],
        ['w430041010', 'R', { outrigger: { two: 5, one: 1.5 } }],
        ['w430040621', 'L', { wall: dark, paint: '#7a2f2b', outrigger: { two: 5, one: 1.5 } }],
        ['w430040643', 'R', { coat: white, paint: '#26384d', outrigger: { two: 3.5 } }],
        ['w430040662', 'L', { lintel: plain, arch: 'gauged', outrigger: { two: 3.5 } }],
        ['w430040700', 'R', { coat: cream, glazing: 'plain', outrigger: { two: 3 } }],
      ],
    },
    // Nos. 19 to 33. The second roof stands half a metre higher.
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 5.9,
      ridge: 7.9,
      depth: 7.6,
      wall: brown,
      yard,
      outrigger: { two: 2.8 },
      homes: [
        ['w430040715', 'R', { wall: dark }],
        ['w430040746', 'L', { coat: white, paint: '#2c3b36' }],
        ['w430040760', 'R', { coat: 'painted:#c9cccb', paint: '#e8e6de' }],
        ['w430040775', 'L', { paint: '#26282a' }],
        ['w430040788', 'R', { wall: dark, lintel: plain, arch: 'gauged', outrigger: { two: 2.5, one: 2 } }],
        ['w430040797', 'L', { coat: cream, paint: '#5b3a2c', outrigger: { two: 2.5, one: 2 } }],
        ['w430040811', 'R', { coat: white, loft: ['box'], outrigger: { two: 3, one: 2.5 } }],
        ['w430040818', 'L', { paint: '#3e5266', outrigger: { two: 2.5, side: 'far' } }],
      ],
    },
    // Nos. 35 to 45. Nos. 41 to 45 as photographed. The south end is rendered.
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 5.7,
      ridge: 7.8,
      depth: 7.6,
      wall: brown,
      yard,
      outrigger: { two: 2.5, one: 3 },
      homes: [
        ['w430040826', 'R', { coat: cream, paint: '#33453f' }],
        ['w430040834', 'L', { wall: dark }],
        ['w430040847', 'R', { coat: white, paint: '#7a2f2b' }],
        ['w430040864', 'L', { lintel: plain, arch: 'gauged' }],
        ['w430040875', 'R', { coat: 'painted:#ddd8c6', paint: '#e8e6de' }],
        [
          'w430040887',
          'L',
          {
            porch: 'round',
            ring: plain,
            paint: '#e8e6de',
            sides: 'render:#d8d4be',
            walls: { right: {} },
            stack: 'none',
          },
        ],
      ],
    },
    // Nos. 47 to 55, about 2000. Shrubs stand over a low coped wall round the corner.
    {
      type: 'roundDoorRow',
      edge: 2,
      eaves: 6.6,
      ridge: 8.7,
      depth: 8.8,
      wall: 'gault:#b5a47c',
      lintel: plain,
      ring: 'gault:#c0ae82',
      imposts: '#d6cfbb',
      dentil: 'gault:#b5a47c',
      cogged: 'eaves',
      cover: 'slate:#5a5d62',
      pipe: '#26282a',
      pipes: 'corner',
      panes: [2, 1],
      pots: 2,
      potColour: '#c98d4e',
      stackRows: 1,
      heads: [2.35, 5.3],
      tall: [1.65, 1.6],
      lower: [[0.7, 0.8, 1]],
      upperWindows: [
        [0.26, 0.74, 1],
        [0.72, 0.74, 1],
      ],
      dormers: [[0.5, 0.95, 2]],
      dormerRoof: 'gable',
      dormerWall: 'zinc:#626870',
      garden: 'privet',
      leaves: '#5f7a3c',
      outrigger: false,
      yard: { deep: 11.5, kind: 'fence', gate: 'left' },
      homes: [
        ['w132703010', 'R', { paint: '#5e6b57', stack: 'none', walls: { left: {} } }],
        ['w430040905', 'L', { paint: '#26384d' }],
        ['w430040920', 'R', { paint: '#e8e6de' }],
        ['w430040926', 'L', { paint: '#26282a' }],
        [
          'w430040931',
          'R',
          {
            paint: '#9c2f2a',
            // Its window with a round head is in places/maltaRoad.ts.
            walls: { right: {} },
            // The low wall and its shrubs run on round the corner into Marmora Road. The boards
            // of the garden keep to the back of its pavement, which is not square to the house.
            yard: false,
            fences: [
              ['fence', [4.38, 8.8], [3.85, 16.2], 1.75],
              ['fence', [0, 16.2], [3.85, 16.2], 1.75],
              ['wall', [4.4, -1.15], [5.85, -1.1], 0.42, '#d6cfbb'],
              ['wall', [5.85, -1.1], [4.68, 8.2], 0.42, '#d6cfbb'],
              ['hedge', [5.3, -0.6], [4.85, 4.6], 0.95],
            ],
          },
        ],
      ],
    },
    // Nos. 22 to 6. Seventeen houses of 2005, each behind its parking space.
    {
      type: 'roundDoorRow',
      edge: 0,
      eaves: 6.1,
      ridge: 8.5,
      depth: 10.3,
      wall: 'gault:#bfa878',
      lintel: 'gault:#b39c6b',
      ring: 'gault:#b39c6b',
      cover: 'slate:#5d5f64',
      trim: '#e9e7df',
      gutter: '#26282a',
      panes: [2, 1],
      stack: 'door',
      pots: 3,
      stackRows: 1,
      stackWall: 'gault:#ae9869',
      heads: [2.35, 5.1],
      tall: [1.5, 1.6],
      lower: [[0.7, 1.05, 2]],
      upperWindows: [
        [0.28, 0.78, 1],
        [0.7, 0.78, 1],
      ],
      loft: ['light'],
      garden: 'open',
      drive: 'full',
      paving: 'block',
      outrigger: false,
      homes: [
        [
          'w132702998',
          'RLRLRLRLRLRLRLRLR',
          {
            each: {
              0: { walls: { left: {} } },
              4: way,
              2: { paint: '#26384d' },
              3: { paint: '#7a2f2b' },
              5: { paint: '#33453f' },
              8: { paint: '#26282a' },
              9: { paint: '#33453f' },
              11: way,
              12: { paint: '#7a2f2b' },
              14: { paint: '#26384d' },
              16: { paint: '#e8e6de', walls: { right: {} } },
            },
          },
        ],
      ],
    },
    // No. 26, a deep house on its own, and the pair 28 and 30 by the cycle way.
    {
      type: 'detached',
      edge: 0,
      eaves: 5,
      ridge: 6.8,
      ridges: 'across',
      roof: 'hip',
      depth: 11,
      wall: 'render:#ddd6c2',
      cover: 'concrete:#6b5148',
      garden: 'hedge',
      homes: [['w132703011', 'L']],
    },
    {
      type: 'postWarSemi',
      edge: 0,
      eaves: 5.4,
      ridge: 7.4,
      depth: 9.1,
      // The fronts stand askew to the road, which comes nearest at the corner.
      footway: 5.2,
      wall: 'brick:#97694f',
      homes: [
        ['w430040805', 'R', { garden: 'hedge' }],
        ['w132702988', 'L', { garden: 'wall' }],
      ],
    },
  ],
} satisfies StreetStudy
