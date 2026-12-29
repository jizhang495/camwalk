import type { Finish, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Radegund Road from Coleridge Road to the school, 1b to 33 on the north side and
// 2a to 46 on the south. No. 48 and the houses beyond are in w156614680.ts. The
// markings, oak posts and islands are in ../places/radegundRoad.ts.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019:
// eaves, ridges, depths, hips, side and rear parts, loft boxes and garages. The
// roofs lie 2 to 4 m further south there than the mapped outlines. The houses keep
// their mapped places, so the northern front gardens are deeper than the real ones.
//
// Seen in photographs by John Sutton, CC BY-SA 2.0, geograph.org.uk/photo/:
// - 5264660 (27 January 2017): gables, colours and porches of 1 to 7, green garage
//   door of 1a, the wall and piers of 1 and 3, orange rows beyond
// - 5928914 (4 October 2018): 5, 7, 9a and 9 with their roof lights, hedge of 5,
//   bays and end walls of 2 to 6 with the lean-to between 4 and 6
// - 6042070 (2 February 2019) and 5130493 (25 September 2016): the white pairs 17
//   to 31 with brick wings, tall gable windows, hedge and fences
// - 3225737 (30 October 2012): hedge of 1b and the end wall of 2
// - 1417456 (27 July 2009): 33 and the gault end of 46
//
// Estimated: every house front not named above, most doors and their colours, the
// front gardens of the south side, the doors of the white pairs, all rear windows,
// which of 4 and 6 has the lean-to, the places of posts and lamps to about 3 m, and
// the parked cars. The birches stand at crowns of the survey within the mapped verge.
// The tallest are 10 m here and 10 to 12.6 m in the survey.
// Extensions built after December 2019 are missing.
const brick = 'brick:#8f6a59'
const orange = 'brick:#a27059'
const roughcast = 'dash:#a69477'
const gable = 'brick:#ad7150'
// Plain verge of tiles, without boards.
const verge = '#7d5644'
const white = 'render:#ecebe5'
const rowBrick = 'brick:#a86c52'
const brown = '#4a342a'
const pale = 'gault:#a39878'
const blank = { lower: [], upper: [] }
const two: Wing = [5.2, 5.9, 'hip']

/** Brick wing under its own gable, with one tall window over two small ones. */
const wing = (centre: number, ridge: number, low: [number, number] = [0.2, 0.8]) => ({
  at: [centre - 2, centre + 2, -1.2, 0] as [number, number, number, number],
  wing: {
    eaves: 5.4,
    ridge,
    roof: 'gable',
    wall: gable,
    trim: verge,
    walls: {
      front: {
        lower: [
          [low[0], 0.6, 1, 2.15, 0.7],
          [low[1], 0.5, 1, 2.15, 0.7],
        ],
        upper: [[0.52, 0.95, 2, 4.95, 1.95]],
      },
      left: {},
      right: {},
    },
  } satisfies Wing,
})
/** Low lean-to behind the outer end of a white house. */
const back = (left: number, right: number) => ({
  at: [left, right, 5.7, 7.2] as [number, number, number, number],
  wing: [2.4, 3.2] as Wing,
})
/** Porch of brick with its own small gable, beside the wing. */
const hall: Wing = {
  eaves: 2.4,
  ridge: 3.2,
  roof: 'gable',
  wall: 'brick:#a4573f',
  walls: { front: { door: 0.5 }, left: {}, right: {} },
}
/** Oriel under a gable which comes forward over it. */
const oriel = (
  [left, right]: [number, number],
  out: number,
  face: Finish,
  apron: Finish,
  timber?: `#${string}`
) => {
  const mid = (left + right) / 2
  // Five lights, about three quarters of the gable.
  const wide = Math.min(3.3, 0.72 * (right - left))
  return [
    {
      at: [left, right, -out - 0.45, -out] as [number, number, number, number],
      wing: { eaves: 5.3, ridge: 7, roof: 'gable', open: 5.12, wall: face, timber } satisfies Wing,
    },
    {
      at: [mid - wide / 2, mid + wide / 2, -out - 0.45, -out] as [number, number, number, number],
      wing: {
        eaves: 5.12,
        open: 2.75,
        wall: apron,
        walls: { front: { upper: [[0.5, wide - 0.34, 5, 5.02, 1.45]] }, rear: {}, left: {}, right: {} },
      } satisfies Wing,
    },
  ]
}

export default {
  tarmac: true,
  footway: 5,
  verges: [
    [0, -1, 7, 18.3],
    [0, -1, 18.3, 30.3],
    [0, -1, 34.3, 46.8],
    [0, -1, 50.8, 61.5, 9.9, 60.9],
    [0, -1, 73.2, 82, 8.2, 73.9],
    [0, -1, 86.3, 92.5],
    [0, -1, 94, 101.8, 9.4, 100],
    [0, -1, 104.5, 109.5],
    [0, -1, 113.5, 119.5, 9, 114.2],
    [0, -1, 123.8, 136.5, 9.2, 135.8],
    [0, -1, 140.5, 145.5],
    [0, -1, 149.8, 159],
    [0, -1, 159, 168.3, 8.8, 160],
    [0, -1, 169.8, 180.7, 9.9, 178],
    [0, -1, 194.7, 204],
    [0, -1, 207.3, 216.8, 9.8, 214],
    [0, -1, 216.8, 226.3],
    [0, -1, 229.3, 238.1, 7.8, 229.9],
    [0, -1, 238.1, 247, 9.6, 242.5],
    [0, -1, 250, 259.1, 9.2, 251],
    [0, -1, 259.1, 268.3],
    [0, -1, 271.3, 281.1, 10, 277],
    [0, -1, 281.1, 291, 8.6, 290],
    [0, -1, 295.3, 306.9, 8.2, 302],
    [0, -1, 306.9, 318.5, 8.8, 317],
    [0, -1, 318.5, 330.1],
    [0, -1, 330.1, 341.7, 9, 332],
    [0, -1, 341.7, 353.3],
    // School crossing, N Chadwick, 25 June 2021, Geograph 7151808.
    // Only the east verge has a birch here. The 2019 first returns reach
    // 11.96 m over the path at 363.45 m, at most 3.15 m on the west verge.
    // places/plans/radegundRoad.ts gives this birch its narrower crown.
    [0, -1, 353.3, 359.7],
    [0, -1, 363.5, 374.6],
    [0, -1, 386.6, 395.1, 9.4, 390],
    [0, -1, 395.1, 405.4, 7.6, 401],
    [0, -1, 405.4, 415.8, 9.8, 411],
    [0, -1, 415.8, 426.1],
    [0, -1, 426.1, 434.9],
    [0, -1, 446.8, 454.9, 9.9, 450],
    [0, -1, 454.9, 457],
    [0, -1, 460.5, 468.4],
    [0, -1, 476.6, 485.2, 8, 478],
    // Two birches by the corner in the views of 2021 and 2024.
    [0, 1, 7, 16.8, 7.4, 14.5],
    [0, 1, 16.8, 27.4, 8.6, 25.6],
    [0, 1, 27.4, 37.9],
    [0, 1, 37.9, 48.5],
    [0, 1, 52.5, 61, 10, 58],
    [0, 1, 61, 69.5],
    [0, 1, 73.5, 80.8, 9.6, 76],
    [0, 1, 90, 97.3, 9.8, 92],
    [0, 1, 106.3, 115, 9.8, 107],
    [0, 1, 119.5, 121.8],
    [0, 1, 123.3, 131.5, 9.2, 127],
    [0, 1, 139.5, 143.3],
    [0, 1, 148.5, 154.3, 9.6, 149.2],
    [0, 1, 156, 166.5, 9, 161],
    [0, 1, 171, 179],
    [0, 1, 193.4, 202.5],
    [0, 1, 207.8, 216.8, 9.2, 208.4],
    [0, 1, 218.3, 221.8, 8.2, 218.9],
    [0, 1, 226, 232.3, 8.8, 231.6],
    [0, 1, 236.3, 240],
    [0, 1, 241.5, 250.3],
    [0, 1, 254.5, 263.5, 9.9, 256],
    [0, 1, 267.5, 273.3, 10, 272.6],
    [0, 1, 277.5, 279.3],
    [0, 1, 283.5, 290.3],
    [0, 1, 292, 295.3],
    [0, 1, 300.8, 308.8],
    [0, 1, 315.3, 323, 9.8, 322.3],
    [0, 1, 332.3, 340, 7.8, 339.3],
    [0, 1, 348.5, 355.3],
    [0, 1, 364.5, 371, 8, 368],
    [0, 1, 394.8, 403],
    [0, 1, 412.3, 418.8],
    [0, 1, 427.5, 434.8, 7.8, 431],
    [0, 1, 439.3, 450.8, 9.8, 442],
    [0, 1, 450.8, 462.3, 8.6, 451.4],
    [0, 1, 462.3, 473.8],
    [0, 1, 473.8, 485.2],
  ],
  posts: [
    // No pole stands near 45 m in the view of 2017, but wires come from behind it.
    [0, 1, 36, 'pole'],
    [0, 1, 95.5, 'pole'],
    [0, 1, 130, 'pole'],
    [0, 1, 173, 'pole'],
    [0, 1, 213, 'pole'],
    [0, 1, 248.5, 'pole'],
    [0, 1, 287, 'pole'],
    [0, 1, 318, 'pole'],
    [0, 1, 365.3, 'pole'],
    [0, 1, 397, 'pole'],
    [0, 1, 458, 'pole'],
    [0, -1, 21, 'lamp'],
    [0, -1, 54.5, 'lamp'],
    [0, -1, 96, 'lamp'],
    [0, -1, 131, 'lamp'],
    [0, -1, 172, 'lamp'],
    [0, -1, 221, 'lamp'],
    [0, -1, 262, 'lamp'],
    [0, -1, 308, 'lamp'],
    [0, -1, 354.25, 'lamp'],
    [0, -1, 394, 'lamp'],
    [0, -1, 472, 'lamp'],
    [0, 1, 229, 'lamp'],
    [0, 1, 305, 'lamp'],
    [0, 1, 433, 'lamp'],
  ],
  parking: [
    [0, 116.5, -1.95, 4],
    [0, 131.5, -1.95, 1],
    [0, 154.5, -1.95, 2],
    [0, 214.5, -1.95, 6],
    [0, 264, -1.95, 3],
    [0, 318, -1.95, 0],
    [0, 334, -1.95, 5],
    [0, 95.5, 1.95, 5],
    [0, 175, 1.95, 1],
    [0, 271, 1.95, 4],
    [0, 287, 1.95, 2],
    [0, 381, 1.95, 6],
    [0, 398.5, 1.95, 3],
  ],
  homes: [
    // South side.
    {
      type: 'infill',
      edge: 1,
      homes: [
        [
          'w172783945',
          'R',
          {
            eaves: 4.7,
            ridge: 6.3,
            depth: 5.2,
            main: [6.8, 21],
            side: { eaves: 2.5, garage: true },
            wall: 'gault:#c3ab80',
            cover: 'concrete:#5d4a40',
            door: 5.6,
            porch: 'hood',
            lower: [
              [0.08, 1.8, 3],
              [0.38, 1.1, 2],
              [0.56, 1.8, 3],
            ],
            upperWindows: [
              [0.08, 1.8, 3],
              [0.27, 0.9, 1],
              [0.4, 1.1, 2],
              [0.57, 1.8, 3],
            ],
            garden: 'hedge',
            drive: 'front',
          },
        ],
      ],
    },
    {
      type: 'baySemi',
      edge: 1,
      depth: 7.3,
      eaves: 5.2,
      ridge: 8,
      upper: brick,
      sides: orange,
      quoins: false,
      stackWall: brick,
      bay: { top: 'roof', apron: roughcast },
      walls: { left: blank, right: blank },
      homes: [
        [
          'w172783954',
          'R',
          {
            main: [0, 5.6],
            side: false,
            door: 4,
            upperWindows: [[0.465, 0.95, 1]],
            rear: [2.6, 3.6],
            add: [{ at: [5.6, 8, 0.8, 6], wing: 5 }],
            garden: 'wall',
            gardenWall: pale,
            drive: 'front',
          },
        ],
        [
          'w173141563',
          'L',
          { porch: 'lean', rear: [2.6, 3.6], garden: 'open', drive: 'front', paving: 'tarmac' },
        ],
        ['w172783971', 'R', { garden: 'open', drive: 'front' }],
        [
          'w173141562',
          'L',
          {
            roof: ['gable', 'hip'],
            loft: ['box'],
            rear: 3,
            add: [{ at: [0.8, 6, 8.3, 10.8], wing: 2.8 }],
            garden: 'open',
            drive: 'front',
          },
        ],
        [
          'w172783987',
          'R',
          {
            ridge: 7.9,
            rear: false,
            add: [{ at: [4.4, 6.4, 7.3, 9.6], wing: [2.6, 3.2] }],
            garden: 'hedge',
            drive: 'side',
          },
        ],
        [
          'w173141560',
          'L',
          {
            edge: 5,
            ridge: 7.9,
            rear: 3,
            add: [{ at: [-3.4, 0, 1, 8.2], wing: { eaves: 2.9, garage: true } }],
            garden: 'open',
            drive: 'side',
          },
        ],
        [
          'w172783991',
          'R',
          {
            edge: 3,
            door: 1.75,
            rear: [
              [7.6, [2.3, 3.3]],
              [4, 3.1],
            ],
            garden: 'hedge',
            drive: 'none',
          },
        ],
        ['w173141557', 'L', { rear: [2.4, 3.3], garden: 'wall', drive: 'front' }],
      ],
    },
    {
      type: 'wingPair',
      edge: [1, 3],
      depth: 5.9,
      eaves: 5.1,
      ridge: 7.5,
      front: {
        eaves: 5,
        ridge: 6.4,
        roof: 'hip',
        walls: { front: { lower: [[0.5, 1.9, 3]], upper: [[0.5, 1.7, 3]] }, left: {}, right: {} },
      },
      wall: brick,
      upper: brick,
      sides: orange,
      quoins: false,
      stackWall: brick,
      rear: [2.4, 3.2],
      upperWindows: [[0.15, 0.6, 1]],
      homes: [
        ['w172783975', 'L', { garden: 'wall', drive: 'side' }],
        ['w173141555', 'R', { garden: 'wall', drive: 'front' }],
      ],
    },
    {
      type: 'baySemi',
      edge: 1,
      depth: 7.3,
      eaves: 5.2,
      ridge: 7.9,
      upper: brick,
      sides: orange,
      quoins: false,
      stackWall: brick,
      bay: { top: 'roof', apron: roughcast },
      walls: { left: blank, right: blank },
      homes: [
        [
          'w172783947',
          'R',
          {
            rear: [
              [2.2, [2.5, 3.1]],
              [3, false],
            ],
            garden: 'hedge',
            drive: 'none',
          },
        ],
        [
          'w173141554',
          'L',
          {
            rear: [2.4, 3.3],
            add: [{ at: [-3.4, 0, 1, 5.2], wing: { eaves: 2.35, garage: true } }],
            garden: 'hedge',
            drive: 'side',
          },
        ],
      ],
    },
    // The gap at the corner of Golding Road.
    {
      type: 'lowSemi',
      road: 'w4196875',
      homes: [
        [
          'w172660659',
          'L',
          {
            edge: 2,
            eaves: 5.2,
            ridge: 7,
            depth: 6.5,
            wall: 'brick:#9a6a56',
            garden: 'open',
            drive: 'front',
          },
        ],
      ],
    },
    {
      type: 'baySemi',
      edge: 1,
      depth: 7.3,
      eaves: 5.2,
      ridge: 8,
      bay: { top: 'roof' },
      walls: { left: blank, right: blank },
      homes: [
        [
          'w172783949',
          'R',
          {
            rear: 3,
            add: [{ at: [6.5, 9.9, 2, 5], wing: { eaves: 2.4, garage: true } }],
            garden: 'hedge',
            drive: 'side',
          },
        ],
        ['w173141552', 'L', { rear: [2.6, 3.6], garden: 'hedge', drive: 'none' }],
        [
          'w172783983',
          'R',
          {
            rear: false,
            add: [
              { at: [3, 5.9, 7.3, 12], wing: [5.4, 6.1, 'hip'] },
              { at: [0, 3, 7.3, 11.6], wing: 3.3 },
            ],
            garden: 'open',
            drive: 'front',
          },
        ],
        [
          'w173141565',
          'L',
          {
            rear: [
              [4.4, 5.7],
              [2, 2.8],
            ],
            garden: 'open',
            drive: 'front',
          },
        ],
        [
          'w172783969',
          'R',
          {
            rear: 3.2,
            add: [{ at: [0, 5.8, 9, 12.3], wing: 3.2 }],
            garden: 'hedge',
            drive: 'none',
          },
        ],
        [
          'w173141551',
          'L',
          {
            rear: false,
            add: [{ at: [0, 2.8, 7.3, 9], wing: two }],
            garden: 'wall',
            drive: 'side',
          },
        ],
        [
          'w172783996',
          'R',
          {
            eaves: 5.1,
            ridge: 7.7,
            rear: [2.4, 3.4],
            add: [
              { at: [5.7, 8.9, 4.3, 8.5], wing: [5.2, 6.2, 'hip'] },
              { at: [0, 8.9, 8.5, 10], wing: 2.8 },
            ],
            garden: 'open',
            drive: 'front',
          },
        ],
        ['w173141573', 'L', { eaves: 5.1, ridge: 7.7, rear: [2.5, 3.6], garden: 'open', drive: 'front' }],
        [
          'w172783946',
          'R',
          {
            eaves: 5.1,
            ridge: 7.7,
            roof: ['hip', 'gable'],
            loft: ['box'],
            rear: false,
            add: [
              { at: [0, 5.7, 7.3, 12], wing: 3.3 },
              { at: [5.7, 8, 2.2, 11.5], wing: { eaves: 2.5, garage: true } },
            ],
            garden: 'open',
            drive: 'front',
          },
        ],
        [
          'w173141572',
          'L',
          {
            eaves: 5.1,
            ridge: 7.7,
            rear: [2.5, 3.3],
            walls: { left: { upper: [[0.4, 0.9, 1]] } },
            garden: 'hedge',
            drive: 'none',
          },
        ],
      ],
    },

    // North side.
    {
      type: 'detached',
      bay: false,
      porch: 'none',
      homes: [
        [
          'w172783958',
          'L',
          {
            edge: 1,
            ridges: 'across',
            eaves: 5.2,
            ridge: 7,
            depth: 10.6,
            main: [0, 6.8],
            side: false,
            lower: [[0.38, 1.8, 3]],
            upperWindows: [
              [0.12, 0.9, 1],
              [0.38, 1.8, 3],
            ],
            add: [
              { at: [-3.4, 0, 3.3, 10.6], wing: 2.3 },
              { at: [6.8, 12.3, 5.6, 9.9], wing: [5.2, 6.2, 'hip'] },
              { at: [6.8, 12.3, 0, 5.6], wing: { eaves: 2.75, garage: true } },
            ],
            garden: 'hedge',
            drive: 'side',
          },
        ],
        [
          'w172783998',
          'L',
          {
            edge: [5, 1],
            eaves: 5.3,
            ridge: 7.5,
            depth: 6.5,
            roof: ['hip', 'gable'],
            front: [5.3, 7.3, 'hip'],
            lower: [[0.32, 1.6, 3]],
            upperWindows: [
              [0.1, 0.9, 1],
              [0.32, 1.6, 3],
            ],
            add: [{ at: [13.3, 16.2, 0.8, 7], wing: { eaves: 2.6, garage: true, paint: '#2f8f4e' } }],
            garden: 'hedge',
            drive: 'front',
          },
        ],
      ],
    },
    {
      type: 'detached',
      bay: false,
      porch: 'none',
      eaves: 5.3,
      ridge: 7,
      roof: ['hip', 'gable'],
      cover: 'plain:#54433c',
      lower: [],
      upperWindows: [],
      stack: 'middle',
      stackHigh: 0.35,
      pots: 1,
      homes: [
        [
          'w172783992',
          'R',
          {
            edge: [9, 3],
            depth: 4.9,
            wall: 'render:#dcc4b4',
            frame: '#3b302a',
            door: 0.34,
            doorStyle: 'none',
            front: {
              eaves: 5.3,
              ridge: 7,
              roof: 'gable',
              walls: { front: { lower: [[0.5, 2.7, 5]] }, left: {}, right: {} },
            },
            rear: false,
            add: [
              ...oriel([1.3, 6.1], 3.8, 'render:#efece4', 'render:#dcc4b4'),
              { at: [6.1, 8.1, -3.3, 0], wing: hall },
              { at: [0, 3.1, 4.9, 8.6], wing: [5.5, 6.6, 'gable'] },
              { at: [3.1, 7.4, 4.9, 8.6], wing: [5.5, 6.6, 'gable'] },
              { at: [0, 7.4, 8.6, 10.3], wing: 3.2 },
            ],
            garden: 'open',
            gardenWall: 'brick:#a4553c',
            // Its piers and rails are in ../places/radegundFronts.ts.
            fences: [
              ['wall', [-0.2, -15.86], [6.4, -16.06], 0.92, '#a9553f'],
              ['fence', [-0.12, -15.6], [-0.12, -0.9], 0.95],
            ],
            bins: false,
            drive: 'none',
          },
        ],
        [
          'w172783950',
          'R',
          {
            edge: [7, 1],
            depth: 5,
            wall: 'dash:#b9a16f',
            door: -1,
            doorStyle: 'none',
            front: {
              eaves: 5.3,
              ridge: 7,
              roof: 'gable',
              walls: { front: { lower: [[0.5, 2.7, 5]] }, left: {}, right: {} },
            },
            rear: false,
            add: [
              ...oriel([1.9, 7.3], 4.5, 'render:#efece4', 'dash:#c0a878'),
              { at: [7.3, 9.3, -4, -0.3], wing: hall },
              { at: [0, 3.7, 5, 9.3], wing: [5.3, 6.4, 'gable'] },
              { at: [3.7, 7.3, 5, 8.2], wing: 2.9 },
            ],
            bins: false,
            garden: 'open',
            fences: [
              ['hedge', [0.58, -16.2], [7.65, -16.02], 1.2],
              ['fence', [0.58, -16.15], [-0.14, -4.3], 1.3],
            ],
            gardenWall: 'brick:#a4553c',
            drive: 'none',
          },
        ],
        [
          'w172783963',
          'R',
          {
            edge: [5, 1],
            depth: 4.7,
            wall: 'dash:#ccb490',
            door: -1,
            doorStyle: 'none',
            front: {
              eaves: 5.3,
              ridge: 7,
              roof: 'gable',
              walls: { front: { lower: [[0.5, 2.7, 5]] }, left: {}, right: {} },
            },
            rear: [
              [3.8, 5.3],
              [6, 2.6],
            ],
            add: [
              ...oriel([1.5, 7.3], 3.9, 'render:#d9c9a2', 'dash:#ccb490', '#efeee9'),
              { at: [7.3, 9.2, -3.4, -0.3], wing: hall },
            ],
            bins: false,
            garden: 'open',
            fences: [['hedge', [-0.02, -15.5], [0.16, -4.9], 1.6]],
            drive: 'none',
          },
        ],
        [
          'w172783948',
          'L',
          {
            edge: [7, 1],
            depth: 4.7,
            wall: 'dash:#ccb490',
            trim: '#2f2c2a',
            stack: 'door',
            stackHigh: 0.9,
            front: {
              eaves: 5.3,
              ridge: 7,
              roof: 'gable',
              walls: { front: { lower: [[0.5, 2.2, 4]] }, left: {}, right: {} },
            },
            rear: false,
            add: [
              ...oriel([1.6, 5.9], 4.4, 'render:#d9c391', 'dash:#ccb490', '#26282b'),
              { at: [0, 2.9, 4.7, 8.6], wing: [5.3, 6.3, 'gable'] },
              { at: [2.9, 5.9, 4.7, 8.6], wing: [5.3, 6.3, 'gable'] },
            ],
            garden: 'open',
            fences: [['fence', [1.5, -16.27], [6.3, -16.12], 0.95]],
            drive: 'none',
          },
        ],
      ],
    },
    {
      type: 'infill',
      levels: [13.9, 16.35],
      depth: 7.6,
      wall: rowBrick,
      cover: 'concrete:#7e5244',
      crest: '#7e5244',
      gutter: '#3a302a',
      trim: '#4d3f35',
      frame: brown,
      homes: [
        [
          'w172783982',
          'L',
          {
            edge: 5,
            loft: ['lights'],
            rear: false,
            add: [
              { at: [0, 6.2, 7.6, 11.6], wing: [5.2, 7.3, 'hip'] },
              { at: [6.2, 9.6, 7.6, 10.2], wing: 2.4 },
            ],
            garden: 'wall',
            gardenWall: rowBrick,
            drive: 'front',
          },
        ],
        [
          'w173140013',
          'L',
          {
            edge: 3,
            loft: ['light'],
            porch: 'gable',
            rear: false,
            add: [{ at: [3.2, 8.4, 7.6, 10.4], wing: 2.8 }],
            garden: 'open',
            drive: 'front',
          },
        ],
        ['w173140014', 'R', { edge: 3, garden: 'wall', gardenWall: rowBrick, drive: 'front' }],
      ],
    },
    {
      type: 'infill',
      levels: [13.3, 15.7],
      edge: 3,
      depth: 6.2,
      wall: rowBrick,
      cover: 'concrete:#7e5244',
      crest: '#7e5244',
      stack: 'far',
      stackWall: rowBrick,
      homes: [
        [
          'w172784000',
          'L',
          {
            rear: [2.4, 3],
            add: [{ at: [-4.2, 0, 0, 7.6], wing: { eaves: 2.5, ridge: 3.2, roof: 'lean', garage: true } }],
            garden: 'wall',
            gardenWall: rowBrick,
            drive: 'side',
          },
        ],
        ['w173140017', 'R', { rear: [2.6, 3.8], garden: 'hedge', drive: 'none' }],
      ],
    },
    {
      type: 'councilPlain',
      edge: 3,
      depth: 5.7,
      eaves: 5.4,
      ridge: 8.1,
      wall: white,
      cover: 'plain:#624738',
      crest: '#6b4c3c',
      stack: 'door',
      stackWall: gable,
      rear: false,
      garden: 'open',
      divider: 'hedge',
      drive: 'none',
      walls: { left: { upper: [[0.5, 0.8, 2]] }, right: { upper: [[0.5, 0.8, 2]] } },
      homes: [
        [
          'w172783974',
          'R',
          {
            door: 0.8,
            lower: [
              [0.582, 1.2, 2],
              [0.79, 1.2, 2],
            ],
            upperWindows: [
              [0.575, 1.1, 2],
              [0.79, 1.1, 2],
            ],
            add: [wing(8.8, 8), back(1, 7.6)],
          },
        ],
        [
          'w173140015',
          'L',
          {
            door: 0.8,
            lower: [
              [0.222, 1.2, 2],
              [0.42, 1.2, 2],
            ],
            upperWindows: [
              [0.15, 1.1, 2],
              [0.4, 1.1, 2],
            ],
            add: [wing(8.3, 8), back(6.6, 11.6)],
          },
        ],
        [
          'w172783999',
          'R',
          {
            door: 0.75,
            lower: [[0.256, 1, 2]],
            upperWindows: [[0.23, 1, 2]],
            add: [wing(3.5, 8), back(0.8, 4.4)],
          },
        ],
        [
          'w173140018',
          'L',
          {
            pipe: '#5b8f74',
            door: 0.75,
            lower: [[0.255, 1.1, 2]],
            upperWindows: [[0.265, 1, 2]],
            add: [wing(5.9, 8), back(6.6, 9.7)],
          },
        ],
        [
          'w172783943',
          'R',
          {
            ridge: 7.7,
            door: 0.75,
            lower: [[0.254, 1, 2]],
            upperWindows: [[0.24, 1, 2]],
            fences: [['fence', [-0.95, -13.72], [7.7, -13.79], 1.25, '#93a48c']],
            add: [wing(3.5, 7.6), back(0.8, 4.4)],
          },
        ],
        [
          'w173140019',
          'L',
          {
            ridge: 7.7,
            door: 0.75,
            lower: [[0.25, 1, 2]],
            upperWindows: [[0.25, 1, 2]],
            add: [wing(5.7, 7.6), back(6.8, 9.9)],
          },
        ],
        [
          'w172783940',
          'R',
          {
            ridge: 7.7,
            door: 0.75,
            lower: [[0.243, 1, 2]],
            upperWindows: [[0.23, 1, 2]],
            add: [wing(3.1, 7.6), back(0.6, 3.6)],
          },
        ],
        [
          'w173140016',
          'L',
          {
            edge: [7, 1],
            ridge: 7.7,
            main: [0, 9.9],
            front: { eaves: 3, ridge: 4.1, roof: 'hip' },
            door: 0.75,
            lower: [[0.18, 1, 2]],
            upperWindows: [[0.19, 1, 2]],
            fences: [['fence', [1.28, -13.76], [16.56, -13.93], 1.85, '#8c7f68']],
            add: [wing(5.7, 7.6), back(6.4, 9.6)],
          },
        ],
      ],
    },
    {
      type: 'infill',
      homes: [
        [
          'w172783972',
          'C',
          {
            edge: 3,
            eaves: 5.8,
            ridge: 5.8,
            depth: 9,
            cover: 'felt',
            wall: 'brick:#a5604a',
            porch: 'hood',
            hood: '#dcdad2',
            lower: [],
            upperWindows: [
              [0.27, 0.95, 2],
              [0.73, 0.95, 2],
            ],
            add: [{ at: [5.6, 8.8, 3.8, 8.6], wing: { eaves: 5, walls: { left: {} } } }],
            garden: 'open',
            drive: 'front',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
