import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cherry Hinton Road, from the east end of The Marque to Rathmore Road.
// Capturing Cambridge, The Great War in St John's Parish (south side),
// identifies Dresden Villa at 34 in the 1913 directory. Cambridge planning
// reports 22/04718/FUL (13 June 2023) and 23/03389/FUL (2024) locate the
// private rear lane, bungalow, Victorian row and shop below roof rooms at 54.
// https://capturingcambridge.org/coleridge/cherry-hinton-road/the-great-war-in-st-johns-parish-cherry-hinton-road-south-side/
// https://democracy.cambridge.gov.uk/documents/s62794/22-04718-FUL%2034%20Cherry%20Hinton%20Road%20Report.pdf
// https://democracy.cambridge.gov.uk/documents/s65075/23-03389-FUL%20-%2054%20and%2054A%20Cherry%20Hinton%20Rd%20-%20COU%20-%20report%20final.pdf
// OSM 774e0cc2a for party lines and returns. Group the ridge and eave
// samples from the EA 2022 lidar composite along continuous terraces. The number of
// doors in each north-side outline follows its paired rear projections.
// Openings, bay shapes, gate positions, finishes and decoration estimated.
// The barber at 54 is fitted in cherryHospices. Keep the rear lane private.

const ashlar: HomeChange = {
  wall: 'gault:#beab84',
  cover: 'slate:#62616a',
  frame: '#efebe5',
  paint: '#23463c',
  stackWall: 'gault:#a99874',
  pots: 5,
  stackHigh: 1.08,
  outrigger: false,
  garden: 'wall',
  gardenWall: 'gault:#b89e73',
  paving: 'flags',
  divider: 'fence',
  heads: [2.68, 5.55],
  tall: [1.67, 1.51],
  panes: [2, 1],
  flatBacks: true,
}
const pair: HomeChange = {
  ...ashlar,
  eaves: 6.4,
  ridge: 8.54,
  depth: 8.84,
  rear: [5.37, 6.78, 'shed'],
}
const north: HomeChange = {
  ...ashlar,
  road: 'w44367572',
  depth: 9.48,
  heads: [2.53, 5.23],
  garden: 'open',
  drive: 'none',
  wall: 'gault:#baa778',
  stackWall: 'gault:#ac986f',
  rear: [5.26, 6.82, 'shed'],
}
export default {
  homes: [
    // South side. The entrances are at the north ends, away from the
    // long thin rear returns. Average the two uneven eaves of the first pair.
    {
      type: 'stoneBayRow',
      ...pair,
      depth: 8.95,
      eaves: 6.36,
      ridge: 8.55,
      porch: 'round',
      homes: [
        ['w172917601', 'R', { edge: 1, paint: '#415863', garden: 'rail' }],
        ['w172917604', 'L', { edge: 3, paint: '#49372e', coat: 'render:#ebdfc8', rear: [5.56, 6.91, 'shed'] }],
      ],
    },
    {
      type: 'redBayRow',
      ...ashlar,
      edge: 1,
      eaves: 6.2,
      ridge: 8.2,
      depth: 9.3,
      rear: [
        [5.06, [5.39, 6.88, 'gable']],
        [4, [2.42, 3.43, 'lean']],
      ],
      bay: { wide: 2.53, at: 0.72 },
      upperWindows: [
        [0.18, 1.02, 1],
        [0.48, 1.02, 1],
        [0.76, 1.02, 1],
      ],
      homes: [['w172917617', 'L', { garden: 'privet', paint: '#424c3c' }]],
    },
    {
      type: 'bandedRow',
      ...ashlar,
      edge: 1,
      eaves: 6.1,
      ridge: 7.7,
      depth: 9.31,
      rear: [4.78, 6.21, 'cross'],
      coat: 'painted:#e4e0d6',
      garden: 'open',
      homes: [['w172917606', 'R', { paint: '#873b32' }]],
    },
    // Each return of the next eight is part of its own outline. Three
    // different roof runs, with the highest eaves by the narrow western end.
    {
      type: 'tallBayRow',
      ...pair,
      edge: 3,
      eaves: 6.75,
      ridge: 8.95,
      depth: 8.65,
      bay: { wide: 2.36, at: 0.7, out: 0.64 },
      homes: [
        ['w172917607', 'L', { paint: '#20373a', garden: 'open' }],
        ['w172917589', 'R', { paint: '#592c27', coat: 'painted:#e5dbcc' }],
      ],
    },
    {
      type: 'redBayRow',
      ...pair,
      edge: 3,
      depth: 9.13,
      wall: 'gault:#c6b995',
      bandAt: [3.14],
      upperWindows: [
        [0.2, 0.95, 1],
        [0.69, 1.23, 1],
      ],
      homes: [
        ['w172917582', 'L', { garden: 'rail', paint: '#50545a' }],
        ['w172917605', 'R', { paint: '#42624e', paving: 'tiles' }],
      ],
    },
    {
      type: 'stoneBayRow',
      ...pair,
      edge: 1,
      keystone: true,
      homes: [
        ['w172917583', 'R', { paint: '#283b47', gardenWall: 'brick:#9b523b' }],
        [
          'w172917613',
          'L',
          {
            paint: '#6b3027',
            garden: 'open',
            rear: [
              [3.95, [5.37, 6.53, 'cross']],
              [3.8, 2.67],
            ],
          },
        ],
        ['w172917591', 'L', { edge: 3, paint: '#313c32', coat: 'render:#e4ddc8', garden: 'rail' }],
        ['w172917593', 'R', { edge: 3, paint: '#403f45', paving: 'tiles', bay: { wide: 2.48 } }],
      ],
    },
    {
      type: 'lintelRow',
      ...pair,
      edge: 3,
      eaves: 6.6,
      ridge: 8.79,
      depth: 8.94,
      loft: ['light'],
      trim: '#292835',
      cover: 'plain:#66574f',
      lower: [[0.65, 1.31, 1]],
      arch: 'segment',
      lintel: 'brick:#91513b',
      homes: [['w172917615', 'L', { paint: '#3d4945', garden: 'open' }]],
    },
    {
      type: 'shopRow',
      ...pair,
      edge: 1,
      eaves: 6.6,
      ridge: 8.79,
      depth: 8.94,
      rear: [
        [3.25, [5.69, 6.43, 'cross']],
        [4.8, 2.97],
      ],
      trim: '#292835',
      cover: 'plain:#66574f',
      shop: { paint: '#232327', fascia: '#232327', door: 'right', stall: 0.37 },
      paint: '#2c4143',
      doorStyle: 'none',
      garden: 'paved',
      paving: 'flags',
      homes: [['w172917610', 'L']],
    },

    // The shallower north-side plots face the separate footway. Keep
    // projections low and leave an opening each side of Rustat Road.
    {
      type: 'redBayRow',
      ...north,
      edge: 13,
      eaves: 6.1,
      ridge: 8.2,
      depth: 9.45,
      at: [5.56, 10.72, 15.81, 20.93],
      bay: { wide: 2.15, out: 0.52 },
      homes: [
        [
          'w172298786',
          'RLRLR',
          {
            each: {
              0: { paint: '#373c3d', gardenWall: 'brick:#92513d', garden: 'wall' },
              1: { paint: '#5d3032', coat: 'painted:#eee7d3' },
              2: { paint: '#3b594d', frame: '#e1ded4' },
              3: { paint: '#484656', loft: ['light'] },
              4: { paint: '#2d4557', garden: 'paved', bay: false, lower: [[0.68, 1.22, 1]] },
            },
          },
        ],
      ],
    },
    {
      type: 'bandedRow',
      ...north,
      edge: 15,
      eaves: 6.2,
      ridge: 8.2,
      depth: 9.47,
      lower: [[0.68, 1.16, 1]],
      arch: 'segment',
      lintel: 'brick:#a16046',
      paving: 'tiles',
      homes: [
        [
          'w172298796',
          'RLRLRL',
          {
            each: {
              0: { paint: '#263d3f', garden: 'paved' },
              1: { paint: '#653f31' },
              2: { paint: '#874437', coat: 'painted:#e0ddd2' },
              3: { paint: '#354850', frame: '#d9d8cd' },
              4: { paint: '#405c42', loft: ['light'] },
              5: { paint: '#2f383b', garden: 'paved', coat: 'render:#e7d9bd' },
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...north,
      edge: 16,
      eaves: 6.2,
      ridge: 8.4,
      depth: 9.38,
      dentil: 'brick:#a66043',
      arch: 'gauged',
      lintel: 'brick:#a66043',
      bandAt: [3.05],
      band: 'brick:#a66043',
      at: [5.05, 10.59, 15.83, 20.94, 25.84, 30.73],
      homes: [
        [
          'w172298788',
          'LRLRLRR',
          {
            each: {
              0: { paint: '#3e4541', garden: 'paved', lower: [[0.68, 1.42, 2]] },
              1: { paint: '#5b342a', lower: [[0.67, 1.38, 2]] },
              2: { paint: '#353939', coat: 'painted:#ebe3d5' },
              3: { paint: '#223c4a', paving: 'tiles' },
              4: { paint: '#772f2b', loft: ['light'] },
              5: { paint: '#444d34', coat: 'render:#ede5d6' },
              // Run flags to the end door on the recessed college side.
              6: { paint: '#4d4341', garden: 'open', paving: 'flags', door: 1.27 },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    // The wider villa at 34 has a narrow inset behind the street front.
    // The permission to render the sides and rear predates the lidar.
    [
      'w172917585',
      'store',
      {
        front: 1,
        roof: 'gable',
        eaves: 6.1,
        ridge: 7.7,
        floors: 2,
        wall: 'gault:#c3b186',
        cover: 'slate:#64626a',
        trim: '#e9e3d6',
        glazing: 'bars',
        lintel: 'render:#ecdfc7',
        stackWall: 'gault:#a99978',
        stacks: [
          [1.42, 4.5, 4],
          [10.6, 4.5, 4],
        ],
        bars: [
          { at: [0, 12.2, 0, 9.2], ridges: 'along' },
          { at: [0, 9.86, 9.1, 18.5], roof: 'hip', eaves: 5.37, ridge: 6.92 },
        ],
        walls: { 1: ['wwnww', 'wwDww'], 0: ['w.wns.', 'w.w.ns'], 4: ['nw.n', 'sww.'], 5: ['www', 'wFd'] },
        clad: { 0: ['p'], 4: ['p'], 5: ['p'] },
        finishes: { p: 'render:#ddd4c2' },
        canopy: 'hood',
        door: '#3e4742',
        paths: [
          [
            [6.1, 0],
            [6.1, -4.58],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
