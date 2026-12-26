import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Marmora Road from Malta Road to Hobart Road.
//
// North side by the corner of Hobart Road.
//
// Measured: outlines, eaves, ridges, hipped ends, stacks and rear wings come
// from the Environment Agency 1 m height survey flown on 11 December 2019.
//
// Seen in https://www.geograph.org.uk/photo/5927749 of October 2018, looking
// west: four rendered fronts under one brown roof, each with a tall splayed bay
// and a tint of its own, the gault end wall with red corner bricks and the bare
// gable of the older pair beyond, which has a red-tiled hood over bay and door.
//
// Garden edges, door colours and rear windows are estimates.
//
// 2 to 24, 3 to 11A and 17 to 29, further west.
//
// Measured in the same survey: eaves, ridges, the two steps in the roof of 2 to 24, its
// stacks, half hips, the rooms behind, and the hedges and trees of the long front gardens.
//
// Seen in https://www.geograph.org.uk/photo/7549256 of 23 July 2023, looking west from
// Suez Road: 2 to 24 at a flat angle with pale gault brick, brown tiles, white boards at
// the eaves, broad stacks with red pots on every second party wall and hedges in front.
// Three lamps and two poles stand on the south side, cars mostly on the north side, and
// the footways are tarmac.
//
// Estimates: the lower windows and bays of 2 to 24, which are hidden there. They repeat the
// council rows of the same size in Hobart Road (w4196808.ts). No photograph was found of 3
// to 11A and 17 to 29. Their fronts follow the terraces round the corners, and a listing of
// No. 27, which calls it a house of the 1980s with a carport. The side of its door and the
// place of the carport are not known.
const council: HomeChange = {
  cover: 'concrete:#4a3d36',
  bay: { wide: 2.35, at: 0.67 },
  upperWindows: [
    [0.19, 0.98, 2],
    [0.67, 1.16, 2],
  ],
  pipes: 'stack',
  stackBand: 'brick:#a8573f',
}
type Fence = NonNullable<HomeOptions['fences']>[number]
/** Hedge down the right side of the garden of 2 to 24, between two distances from the front. */
const hedge = (from: number, to: number, high: number): Fence => ['hedge', [5.5, -from], [5.5, -to], high]
const boards: HomeOptions['yard'] = { deep: 16, kind: 'fence', high: 1.6, gate: 'none' }
const lane: HomeOptions['yard'] = { deep: 13, kind: 'fence', gate: 'none' }

export default {
  tarmac: true,
  posts: [
    [1, -1, 9, 'lamp'],
    [1, -1, 28.5, 'lamp'],
    [1, -1, 34.5, 'pole'],
    [1, -1, 45, 'lamp'],
    [2, -1, 26, 'pole'],
    [2, -1, 36.8, 'lamp'],
  ],
  parking: [
    [0, 87.5, 1.9, 2],
    [1, 22, 1.9, 1],
    [1, 27.4, 1.88, 6],
    [1, 37, 1.9, 4],
    [2, 13.4, 1.9, 2],
    [2, 22.1, 1.88, 0],
    [2, 31, 1.9, 5],
    [2, 4.6, -1.9, 3],
    [2, 37.5, -1.88, 5],
    [2, 48, -1.9, 1],
  ],
  homes: [
    // 24 to 18, 16 to 10 and 8 to 2 from the left. Three roofs of four, each half a metre
    // higher than the one before, with hips at the outer ends only.
    {
      type: 'councilRow',
      ...council,
      edge: 1,
      levels: [13.8, 16.7],
      depth: 8.4,
      rear: false,
      footway: 5.6,
      drive: 'none',
      yard: boards,
      homes: [
        [
          'w430040766',
          'L',
          { garden: 'hedge', walls: { left: { upper: [[0.14, 0.5, 1]] } }, fences: [hedge(16.6, 1, 1.3)] },
        ],
        ['w430040753', 'R', { garden: 'hedge', divider: 'picket' }],
        ['w430040733', 'L', { garden: 'open', fences: [hedge(16.6, 1, 1.25)] }],
        ['w430040709', 'R', { garden: 'hedge' }],
      ],
    },
    {
      type: 'councilRow',
      ...council,
      edge: 1,
      levels: [14.3, 17.2],
      depth: 8.4,
      rear: false,
      footway: 5.6,
      drive: 'none',
      yard: boards,
      homes: [
        ['w430040680', 'L', { garden: 'open', fences: [hedge(16.4, 9, 1.35), hedge(9, 1, 0.85)] }],
        ['w430040652', 'R', { garden: 'fence' }],
        ['w430040634', 'L', { garden: 'open' }],
        ['w430040613', 'R', { garden: 'hedge' }],
      ],
    },
    {
      type: 'councilRow',
      ...council,
      edge: 1,
      levels: [14.75, 17.65],
      depth: 8.4,
      rear: false,
      footway: 5.6,
      drive: 'none',
      yard: boards,
      homes: [
        ['w430041003', 'L', { garden: 'open', fences: [hedge(16.6, 1, 1.7)] }],
        ['w430040947', 'R', { garden: 'hedge' }],
        ['w430040856', 'L', { garden: 'picket', fences: [hedge(13, 1, 1.5)] }],
        ['w132703975', 'R', { garden: 'hedge', flank: 'hedge', walls: { right: { upper: [[0.86, 0.5, 1]] } } }],
      ],
    },
    // 3 to 11A, straight on the pavement between Malta Road and Cyprus Road. The survey ends
    // the main roof a metre inside the mapped outline.
    {
      type: 'lintelRow',
      edge: 3,
      eaves: 5.8,
      ridge: 7.7,
      depth: 7.7,
      rear: false,
      wall: 'gault:#a4966f',
      yard: lane,
      panes: [1, 1],
      upperWindows: [
        [0.25, 0.74, 1],
        [0.69, 0.82, 1],
      ],
      outrigger: { two: 2.8, wide: 2.4, eaves: 4.6, ridge: 5.6 },
      homes: [
        [
          'w132703973',
          'RLRLRL',
          {
            each: {
              0: { stack: 'none', walls: { left: {} }, paint: '#26384d' },
              1: {
                coat: 'painted:#e6dfc8',
                outrigger: { two: 2.8, one: 2, wide: 2.2, eaves: 4.6, ridge: 5.6 },
              },
              2: { paint: '#7a2f2b' },
              3: { paint: '#e6e4dc', outrigger: { two: 2.8, one: 3, wide: 2, eaves: 4.6, ridge: 5.6 } },
              4: { coat: 'painted:#e9e7df', outrigger: { two: 3, wide: 2.6, eaves: 5, ridge: 6.3 } },
              5: {
                stack: 'none',
                walls: { right: {} },
                paint: '#33453f',
                yard: { deep: 9.4, kind: 'fence', gate: 'none' },
                add: [
                  { at: [0, 2.4, 7.7, 10.7], wing: [4.8, 5.8, 'shed'] },
                  // The garage at the end of the garden opens on Cyprus Road.
                  {
                    at: [0.1, 4.25, 17.4, 21],
                    wing: {
                      eaves: 2.45,
                      wall: 'gault:#a4966f',
                      paint: '#e6e4dc',
                      walls: { front: {}, left: {}, rear: {}, right: { lower: [[0.5, 2.4, 0]] } },
                    },
                  },
                ],
              },
            },
          },
        ],
      ],
    },
    // 17 and 19, a half-hipped pair behind front gardens.
    {
      type: 'postWarSemi',
      edge: 3,
      eaves: 5.6,
      ridge: 7.8,
      depth: 7.9,
      roof: 'half',
      thrift: true,
      stack: 'none',
      wall: 'gault:#b99f77',
      drive: 'none',
      yard: { deep: 14, kind: 'fence', gate: 'none' },
      lower: [[0.66, 1.7, 3]],
      upperWindows: [
        [0.22, 0.9, 1],
        [0.68, 1.5, 2],
      ],
      homes: [
        [
          'w132703976',
          'R',
          {
            garden: 'wall',
            add: [
              { at: [0.1, 2.9, 7.9, 10.2], wing: [4.9, 6, 'gable'] },
              { at: [3.7, 5.7, 7.9, 11.2], wing: [2.4, 3.2, 'lean'] },
            ],
          },
        ],
        ['w430040716', 'L', { garden: 'hedge', add: [{ at: [0, 1.6, 7.9, 11.2], wing: [2.4, 3.2, 'lean'] }] }],
      ],
    },
    // 21 and 23 on the corner of Suez Road, with the stack between them.
    {
      type: 'lintelRow',
      edge: 4,
      eaves: 6,
      ridge: 7.9,
      depth: 7.4,
      wall: 'gault:#b5a47c',
      panes: [1, 1],
      upperWindows: [
        [0.25, 0.76, 1],
        [0.7, 0.86, 1],
      ],
      yard: { deep: 12, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w132815664',
          'LR',
          {
            each: {
              0: { walls: { left: {} }, outrigger: { two: 3.4, wide: 2.4, eaves: 4.9, ridge: 5.9 } },
              1: {
                paint: '#7a2f2b',
                walls: { right: {} },
                outrigger: { two: 3.4, one: 1.6, wide: 2.6, eaves: 5.4, ridge: 6.6 },
              },
            },
          },
        ],
      ],
    },
    // 25 and 27, 2.2 m behind that line, and 29, which comes forward again.
    {
      type: 'infill',
      edge: 3,
      eaves: 5.7,
      ridge: 7.7,
      depth: 8.7,
      wall: 'gault:#c0aa7d',
      frame: '#efeeea',
      thrift: true,
      drive: 'front',
      yard: { deep: 11, kind: 'fence', gate: 'none' },
      homes: [
        ['w132815666', 'R', { garden: 'wall', drive: 'none' }],
        [
          'w430553302',
          'L',
          {
            garden: 'open',
            drive: 'full',
            passage: [0.71, 2.4],
            lower: [],
            loft: ['light'],
            add: [{ at: [0.3, 3.6, 8.7, 11], wing: [2.3, 2.8, 'lean'] }],
          },
        ],
      ],
    },
    {
      type: 'infill',
      edge: 3,
      eaves: 6,
      ridge: 7.7,
      depth: 6.3,
      wall: 'gault:#b99f77',
      frame: '#efeeea',
      thrift: true,
      garden: 'paved',
      drive: 'none',
      yard: { deep: 11, kind: 'fence', gate: 'none' },
      homes: [
        ['w132815657', 'L', { add: [{ at: [0, 3.4, 6.3, 9], wing: [5, 6.2, 'gable'] }], walls: { right: {} } }],
      ],
    },
    {
      type: 'renderedRow',
      edge: 3,
      depth: 8.05,
      // The bays stand in pairs under the main slope. Heads and sills line up with
      // the small window beside them.
      bay: { top: 'roof' },
      heads: [2.35, 4.35],
      tall: [1.5, 1.25],
      pots: 3,
      drive: 'none',
      homes: [
        [
          'w132815656',
          'L',
          {
            garden: 'hedge',
            add: [
              { at: [3, 5, 8.05, 14.6], wing: 3.1 },
              { at: [0.1, 5, 14.6, 19.6], wing: { eaves: 3.5, wall: 'render:#e4dac0' } },
            ],
          },
        ],
        [
          'w430376484',
          'R',
          { wall: 'render:#b0966a', garden: 'fence', add: [{ at: [0.05, 4.9, 8.05, 14], wing: 2.8 }] },
        ],
        [
          'w430376487',
          'L',
          {
            wall: 'render:#e9ddc0',
            garden: 'fence',
            add: [{ at: [3.4, 5.02, 8.05, 11.6], wing: [2.2, 3.5, 'shed'] }],
          },
        ],
        [
          'w430376496',
          'R',
          {
            garden: 'hedge',
            screen: true,
            walls: { right: {} },
            add: [
              { at: [0, 1.9, 8.05, 12.2], wing: [2.2, 3.5, 'shed'] },
              {
                at: [5.08, 7.5, 1.3, 5.3],
                wing: { eaves: 2, ridge: 2.9, roof: 'lean', wall: 'board:#50443a', cover: 'plain:#5b463b' },
              },
            ],
          },
        ],
      ],
    },
    {
      type: 'gaultHood',
      edge: 3,
      eaves: 5.05,
      ridge: 7.75,
      depth: 7.65,
      wall: 'gault:#a08d68',
      sides: 'gault:#b8a475',
      upperWindows: [
        [0.15, 0.85, 1],
        [0.7, 0.9, 1],
      ],
      garden: 'none',
      homes: [
        ['w132815650', 'R', { add: [{ at: [1.7, 5, 7.65, 11.4], wing: [2.5, 4, 'lean'] }] }],
        [
          'w430040819',
          'L',
          { walls: { right: {} }, add: [{ at: [0, 3.3, 7.65, 12], wing: [5.2, 6.1, 'shed'] }] },
        ],
      ],
    },
  ],
} satisfies StreetStudy
