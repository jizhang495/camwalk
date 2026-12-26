import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Vinery Way. Thirteen flat-roofed houses of the 1960s on the south-east side, 30 to 6, and five
// post-war homes opposite.
//
// Measured on the Environment Agency 1 m height survey flown on 11 December 2019: the flat roofs at
// 5.45 m, eaves and ridges of 1 to 9, the longer end of 1, the low parts beside 7 and 9, the length
// of the back gardens, hedges between the front gardens, and the kerbs. The road lies beside the
// mapped line: its south-east kerb is 7.4 m from it. See ../places/plans/vineryWay.ts.
//
// Seen:
// 30 and 28 at the front, 30 to 22 at the rear, and all front gardens of 30 to 24 from the air
// (January 2026), https://www.rightmove.co.uk/properties/171409856
// 6 to 30 at a distance, with the brown end wall and garage of 6 and the hedges of 14 to 8
// (20 December 2017), https://www.geograph.org.uk/photo/7818869, and 6 to 12 (29 March 2008),
// https://www.geograph.org.uk/photo/743104
//
// Estimates: everything but size and roof of 1 to 9, of which no photograph was found, the door
// colours of 26 to 6, the other gardens, back fences beyond 28, the lamps, and which places are taken by
// cars. The survey and the photographs show cars on both sides.

const boards = 'board:#ebe9e2'
type Fence = NonNullable<HomeChange['fences']>[number]
/** White boards across the back between two brick piers, long windows above and garden doors below. */
const back = (wide: number, deep: number, shift = 0): NonNullable<HomeChange['add']>[number] => ({
  at: [0.14 + shift, wide - 0.14 + shift, deep - 0.1, deep + 0.35],
  wing: {
    eaves: 5.05,
    roof: 'flat',
    wall: boards,
    trim: '#efeee8',
    walls: {
      rear: {
        lower: [
          [0.27, 0.85, 1, 2.1, 1.95],
          [0.66, 1.9, 2, 2.1, 1.95],
        ],
        upper: [[0.5, 3.1, 4, 4.65, 1.1]],
      },
      left: {},
      right: {},
      front: {},
    },
  },
})
/**
 * Pink brick walls with pale copings: along the pavement up to the path, and beside the next garden.
 * `front` is the distance from the mapped line to the house.
 */
const walls = (front: number, wide = 4): Fence[] => [
  ['wall', [1.5, 9.75 - front], [wide, 9.75 - front], 0.75, '#d8d0bf'],
  ['wall', [0, 9.75 - front], [0, -0.5], 0.7, '#d8d0bf'],
]
/** Board fence between two back gardens, on the left as seen from the street. */
const behind = (deep: number, long: number): Fence => ['fence', [0, deep + 0.3], [0, long], 1.6]
const flat = {
  type: 'steppedRow',
  edge: 2,
  eaves: 5.45,
  ridge: 5.45,
  depth: 11.4,
  wall: 'gault:#99785c',
  sides: 'gault:#85695a',
  cover: 'felt',
  overhang: 0.12,
  trim: '#efeee8',
  gutter: '#efeee8',
  porch: 'none',
  door: 0.8,
  doorStyle: 'panel',
  panelFrom: 9,
  heads: [2.08, 4.62],
  tall: [1.08, 1.08],
  lower: [[0.69, 2.3, 2]],
  upperWindows: [[0.69, 2.3, 2]],
  patches: [
    [0.69, 2.4, 1, 5.05, boards],
    [0.5, 4, 5.07, 5.43, 'board:#f4f3ee'],
  ],
  stack: 'none',
  footway: 9.5,
  garden: 'open',
  gardenWall: 'brick:#c79c8b',
  drive: 'none',
  paving: 'flags',
} satisfies HomeChange & { type: 'steppedRow' }
const long = 25.4
/** `front` is left out where a hedge or fence stands in place of the walls. `shift` follows a slanting house. */
const home = (change: HomeChange = {}, front?: number, shift = 0): HomeChange => ({
  ...change,
  walls: { ...change.walls, rear: {} },
  add: [back(4, 11.4, shift), ...(change.add ?? [])],
  fences: [behind(11.4, long), ...(front ? walls(front) : []), ...(change.fences ?? [])],
})

export default {
  tarmac: true,
  parking: [
    [0, 17, -6.35, 1],
    [0, 26.4, -6.35, 4],
    [0, 36.8, -6.35, 0],
    [0, 49, -6.35, 2],
    [0, 62.4, -6.35, 5],
    [0, 21, 1.9, 3],
    [0, 26.6, 1.9, 0],
    [0, 40.5, 1.9, 6],
    [0, 57.6, 1.9, 1],
    [0, 78.6, 1.9, 4],
    [0, 84.4, 1.9, 2],
  ],
  posts: [
    [0, 1, 30.6, 'lamp'],
    [0, 1, 73.6, 'lamp'],
  ],
  homes: [
    // 30 to 16
    {
      ...flat,
      homes: [
        [
          'w133033450',
          'L',
          home(
            {
              paint: '#a24a1f',
              doorStyle: 'fan',
              walls: { left: {} },
              // Garden house and shed at the side, behind a fence with a slatted gate.
              add: [
                {
                  at: [-4.3, -1.5, 2.2, 5.2],
                  wing: { eaves: 2.1, ridge: 2.6, roof: 'gable', wall: 'plank:#7b5c43' },
                },
                {
                  at: [-3, -0.6, 8.2, 12],
                  wing: { eaves: 1.8, ridge: 2.3, roof: 'gable', wall: 'plank:#8f8371' },
                },
              ],
              fences: [
                ['fence', [-4.5, 1.2], [-1.6, 1.2], 1.5, '#968269'],
                ['fence', [-1.5, 1.2], [-0.05, 1.2], 1.7, '#6f7a86'],
                // Low rails towards Coldham's Lane, and a wall of pierced blocks beside the back garden.
                ['fence', [-4.4, -4.4], [-4.4, 6.2], 1.1],
                ['wall', [-4.4, 6.2], [-4.4, long], 1.8, '#d9d4c7'],
                ['wall', [-4.4, long], [4, long], 1.6, '#cfc8b8'],
              ],
            },
            14.72
          ),
        ],
        [
          'w1127995837',
          'L',
          home(
            {
              paint: '#e4e1d9',
              doorStyle: 'half',
              glazing: 'mixed',
              bins: true,
              add: [{ at: [1.2, 3.8, 11.6, 13.3], wing: { eaves: 2.2, wall: 'plank:#7d6b57' } }],
            },
            14.6
          ),
        ],
        ['w1127995836', 'L', home({ paint: '#4a3128', divider: 'fence', garden: 'fence' })],
        ['w1127995835', 'L', home({ paint: '#e4e1d9' }, 14.44)],
        ['w133033439', 'L', home({ paint: '#31506b', garden: 'hedge', divider: 'hedge', dividerHigh: 1.4 })],
        ['w1127995834', 'L', home({ paint: '#e4e1d9', glazing: 'mixed' }, 14.3)],
        ['w1127995833', 'L', home({ paint: '#7a2a24' }, 14.26)],
        [
          'w1127995832',
          'L',
          home(
            { paint: '#e4e1d9', walls: { right: {} }, fences: [['fence', [3.98, 14.9], [3.98, long], 1.6]] },
            14.22
          ),
        ],
      ],
    },
    // 14 to 6, about 3 m further back
    {
      ...flat,
      homes: [
        [
          'w133033451',
          'L',
          home({ paint: '#2f4a3c', walls: { left: {} }, garden: 'hedge', leaves: '#8a6a48' }),
        ],
        ['w1127995840', 'L', home({ paint: '#e4e1d9', garden: 'hedge' })],
        ['w133033438', 'L', home({ paint: '#3a3d3f', glazing: 'mixed' }, 17.4, -0.22)],
        ['w1127995839', 'L', home({ paint: '#e4e1d9', garden: 'hedge', leaves: '#94a052' })],
        // One flat roof over a white garage door and a dark gateway, and a long store behind them (2008, 2017).
        // The map lacks it.
        [
          'w1127995838',
          'L',
          home(
            {
              paint: '#5b2f2c',
              walls: { right: {} },
              add: [
                {
                  at: [5.1, 7.5, -0.8, 21.6],
                  wing: {
                    eaves: 2.35,
                    wall: 'gault:#85695a',
                    garage: true,
                    paint: '#e8e6df',
                    trim: '#4a453f',
                    walls: { left: {}, right: {}, rear: {} },
                  },
                },
                {
                  at: [7.5, 9.7, -0.7, 21.6],
                  wing: {
                    eaves: 2.35,
                    wall: 'plank:#46423d',
                    trim: '#4a453f',
                    walls: { front: {}, left: {}, right: {}, rear: {} },
                  },
                },
              ],
            },
            17.26
          ),
        ],
      ],
    },
    // 1. The house runs on past the mapped end. No photograph.
    {
      type: 'detached',
      edge: 0,
      stretch: [0, 3.4],
      eaves: 5.2,
      ridge: 6.7,
      depth: 6.2,
      roof: ['hip', 'gable'],
      wall: 'brick:#96705c',
      cover: 'concrete:#5d4a40',
      crest: '#574840',
      bay: false,
      porch: 'hood',
      glazing: 'mixed',
      lower: [
        [0.11, 1.7, 3],
        [0.32, 1.2, 2],
        [0.69, 1.7, 3],
        [0.89, 1.2, 2],
      ],
      upperWindows: [
        [0.11, 1.7, 3],
        [0.32, 1.2, 2],
        [0.5, 0.7, 1],
        [0.69, 1.7, 3],
        [0.89, 1.2, 2],
      ],
      stack: 'left',
      stackIn: 4,
      stackWall: 'brick:#8a6350',
      pots: 2,
      garden: 'hedge',
      drive: 'side',
      paving: 'concrete',
      homes: [['w133033453', 'C', { paint: '#e4e1d9' }]],
    },
    // 3 and 5. No photograph.
    {
      type: 'postWarSemi',
      edge: 0,
      eaves: 5.2,
      ridge: 7,
      depth: 6.7,
      roof: ['hip', 'gable'],
      wall: 'brick:#93634f',
      stack: 'none',
      lower: [[0.62, 2, 3]],
      upperWindows: [
        [0.2, 0.85, 1],
        [0.64, 1.9, 3],
      ],
      homes: [
        ['w133062569', 'R', { paint: '#e4e1d9', garden: 'hedge', drive: 'none' }],
        ['w430376515', 'L', { paint: '#35506b', garden: 'open', drive: 'front', paving: 'concrete' }],
      ],
    },
    // 7 and 9, each with a low flat part at its outer side, drawn as a garage. No photograph.
    {
      type: 'postWarSemi',
      edge: 0,
      eaves: 5.4,
      ridge: 7.1,
      depth: 8.4,
      wall: 'gault:#b79f78',
      cover: 'concrete:#57463c',
      stackWall: 'gault:#a99170',
      garden: 'hedge',
      drive: 'side',
      paving: 'concrete',
      homes: [
        [
          'w133033454',
          'R',
          {
            paint: '#e4e1d9',
            stack: 'door',
            add: [{ at: [-2.4, 0, 1, 9], wing: { eaves: 2.7, garage: true, paint: '#e2dfd6' } }],
          },
        ],
        [
          'w430376627',
          'L',
          {
            paint: '#2f4a3c',
            stack: 'none',
            add: [{ at: [6.24, 8.6, 1, 9], wing: { eaves: 2.7, garage: true, paint: '#5f6a70' } }],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
