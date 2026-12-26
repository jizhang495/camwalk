import type { Finish, HomeChange, Window } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Lichfield Road east of Cowper Road: the last seven pairs of the builder who drew
// the western part (w3374384.ts), then two short terraces of the council estate.
// The terraces on the arm to the south, with 62 and 64, are in w23911352.ts.
//
// Measured in the Environment Agency survey flown on 11 December 2019: eaves,
// ridges, hips and gables, the roofs of 61 and 65 which run down lower over a side
// room, box dormers and the rooms behind.
// Seen in Geograph views by John Sutton and matched by the place in the row:
// 7144713 (April 2022, 53), 7269719 (August 2022, 53 and 55), 5008705 (June 2016,
// 55 to 63), 5277330 (February 2017, 61 to 67), 6412637 (March 2020, 38 and 40),
// 1412334 and 5854982 (the south side from the corner), 8215463 and 8218733
// (December 2025, 46, 48 and 67). Terraces: 5236617, 7951930, 4853804, 8228012.
// Pages: https://www.geograph.org.uk/photo/<number>
//
// Tarmac footways as wide as those of the rest of the road, with no verge, and the
// lamp at the kerb beside the flats:
// https://www.geograph.org.uk/photo/8100718 (July 2025)
// https://www.geograph.org.uk/photo/7729869 (March 2024)
//
// Estimates: brick and tile tints, the panels of 38 to 46, the ground floor of the
// side rooms at 61 to 65, end and rear windows, most door colours, the gardens of
// 40 to 46, the length of the back gardens and which side the doors of 50 to 54 and
// 117 to 121 are. The black boards in the end gable of 57 are drawn as brick.
const brick = 'brick:#84604f'
const white = 'render:#eceae1'
const cream = 'render:#e2d8bf'
const pebbles = 'dash:#b5a68a'
const black = '#26282a'

const pair = {
  wall: brick,
  upper: brick,
  sides: brick,
  quoins: false,
  cover: 'plain:#5a4a40',
  crest: '#6b5145',
  stack: 'far',
  stackWall: 'brick:#7c5a4b',
  stackBand: 'brick:#7c5a4b',
  pots: 4,
  upperWindows: [[0.17, 0.75, 1]],
  screen: 'some',
  divider: 'fence',
  gardenWall: 'brick:#8a6352',
  bins: false,
} satisfies HomeChange
// Splayed bay with a panel between its windows, and the face of the gable over it.
const panel = (apron: Finish, gable: Finish = apron): HomeChange => ({ bay: { base: brick, apron, gable } })
const flat = (apron: Finish): HomeChange => ({ bay: { base: brick, apron } })
type Add = NonNullable<HomeChange['add']>[number]
// Low room behind the house, leaning on it.
const behind = (left: number, right: number, from: number, deep: number): Add => ({
  at: [left, right, from, from + deep],
  wing: [2.3, 3, 'lean'],
})
// Side room under the hip, which runs on down over it.
const lower = (eaves: number): HomeChange['side'] => ({
  eaves,
  ridge: 5.25,
  roof: 'lean',
  walls: { front: { lower: [[0.52, 0.6, 1]] } },
})
// Two storeys behind the house.
const tall = (left: number, right: number, from: number, to: number, ridge: number): Add => ({
  at: [left, right, from, to],
  wing: [5, ridge, 'hip'],
})

// Close-boarded fences behind the houses, along the gaps between the pairs.
type Fences = NonNullable<HomeChange['fences']>
const boards = '#857a69'
const back = (end: number, right: number, left?: number, from = 8): Fences => {
  const across: Fences[number] = ['fence', [left ?? 0, end], [right, end], 1.8, boards]
  if (left === undefined) return [across]
  return [
    ['fence', [left, from], [left, end], 1.8, boards],
    ['fence', [right, from], [right, end], 1.8, boards],
    across,
  ]
}

// The terraces of the estate, with the openings measured for w23911352.ts.
const store: Window = [0.15, 0.65, 0, 1.36, 1.24]
const stair: Window = [0.13, 0.6, 1, 3.9, 1.1]
const small = (at: number): Window => [at, 0.55, 1, 4.86, 0.62]
const row = {
  type: 'estateRow',
  wall: 'gault:#b3a187',
  cover: 'pantile:#453d3a',
  eaves: 5.4,
  ridge: 6.9,
  door: 3,
  lower: [store, [0.745, 1.5, 2, 2.15, 1.05]],
  upperWindows: [stair, small(0.4), small(0.79)],
  garden: 'open',
  drive: 'none',
} satisfies HomeChange & { type: 'estateRow' }

export default {
  tarmac: true,
  footway: 2.8,
  posts: [
    [0, -1, 7.1, 'limit'],
    [0, -1, 23.8, 'pole'],
    [0, -1, 61.5, 'lamp'],
    [1, -1, 103, 'lamp'],
  ],
  // Cars at the kerb on both sides in every view. Their places are examples.
  parking: [
    [0, 18.5, -2.1, 3],
    [0, 43, -2.1, 0],
    [0, 66.5, -2.1, 5],
    [0, 25.5, 2.1, 1],
    [0, 41.5, 2.1, 4],
    [0, 62.8, 2.1, 2],
    [1, 10.5, -2.1, 6],
    [1, 16.4, -2.1, 0],
    [1, 40.5, 2.1, 1],
    [1, 46.3, 2.1, 5],
  ],
  homes: [
    // North side, from the west. 53 and 55.
    {
      ...pair,
      type: 'gabletSemi',
      edge: 3,
      eaves: 5.3,
      ridge: 8,
      depth: 6.7,
      homes: [
        [
          'w172660695',
          'L',
          {
            ...panel(cream),
            trim: black,
            frame: '#4b372e',
            paint: '#2b3f7a',
            add: [behind(0.3, 6.1, 6.7, 1.5)],
            fences: back(20, 6.4, -1.8),
            garden: 'fence',
            drive: 'side',
            paving: 'concrete',
          },
        ],
        [
          'w173043301',
          'R',
          {
            // Two centimetres in front of the gable next door, where white boards meet black ones.
            bay: { ...panel(white).bay, out: 0.62 },
            rear: [2.3, 3, 'lean'],
            fences: back(20, 7.2),
            garden: 'fence',
            drive: 'none',
          },
        ],
      ],
    },
    // 57 and 59. The hip of 57 is a gable since before June 2016, with a box behind.
    {
      ...pair,
      type: 'gabletSemi',
      eaves: 5.35,
      ridge: 8.15,
      depth: 7.8,
      trim: black,
      homes: [
        [
          'w172660688',
          'L',
          {
            ...panel(white),
            edge: 5,
            roof: ['gable', 'hip'],
            loft: ['box'],
            roofLights: [0.3, 0.62],
            walls: { left: { gable: [[0.5, 0.6, 1]] } },
            paint: '#e9e8e2',
            rear: [4.9, 5.7, 'hip'],
            fences: back(20, 6.8, -1.9, 12.4),
            garden: 'open',
            drive: 'full',
            paving: 'block',
          },
        ],
        [
          'w173043306',
          'R',
          {
            ...panel(white),
            edge: 3,
            paint: '#e9e8e2',
            add: [behind(0.4, 5, 7.8, 1.2)],
            fences: back(20, 7),
            garden: 'wall',
            drive: 'none',
          },
        ],
      ],
    },
    // 61 and 63. Side rooms of 1.7 m stand flush with both fronts. The hip of 61 runs
    // down over its own. 63 had a gable and a box in its place by the end of 2019.
    {
      ...pair,
      type: 'baySemi',
      edge: 3,
      eaves: 5.3,
      ridge: 8.1,
      depth: 7.5,
      homes: [
        [
          'w172660680',
          'L',
          {
            ...flat(pebbles),
            main: [1.7, 7.9],
            door: 2.65,
            upperWindows: [[0.34, 0.75, 1]],
            side: lower(3.9),
            add: [behind(4.2, 7.6, 7.5, 0.9)],
            fences: back(20, 7.8, -1.4),
            garden: 'fence',
            drive: 'front',
            paving: 'tarmac',
          },
        ],
        [
          'w173043289',
          'R',
          {
            ...flat(pebbles),
            sides: 'render:#e8e2d0',
            roof: ['hip', 'gable'],
            loft: ['box'],
            door: 2.55,
            lower: [[0.12, 0.95, 2]],
            upperWindows: [
              [0.12, 0.95, 2],
              [0.335, 0.7, 1],
            ],
            add: [{ at: [1.2, 7.7, 7.5, 11.3], wing: [2.3, 3.2, 'lean'] }],
            fences: back(20, 9.1),
            garden: 'hedge',
            drive: 'front',
            paving: 'gravel',
          },
        ],
      ],
    },
    // 65 and 67, the same with a gable at the end towards the flats.
    {
      ...pair,
      type: 'baySemi',
      edge: 3,
      eaves: 5.3,
      ridge: 8.1,
      depth: 7.9,
      homes: [
        [
          'w172660690',
          'L',
          {
            ...flat(white),
            main: [1.5, 7.9],
            door: 2.5,
            upperWindows: [[0.32, 0.75, 1]],
            side: lower(4),
            add: [{ at: [0.3, 7.6, 7.9, 10.8], wing: [2.4, 3.2, 'lean'] }],
            fences: back(20, 7.8, -1.4, 10.8),
            garden: 'privet',
            drive: 'none',
          },
        ],
        [
          'w173043285',
          'R',
          {
            ...flat(white),
            roof: ['hip', 'gable'],
            porch: 'none',
            paint: '#e9e8e2',
            upperWindows: [[0.16, 1.55, 2]],
            walls: { right: { lower: [[0.3, 1.1, 2]] } },
            add: [
              { at: [3.7, 7.75, 7.9, 12.2], wing: [5.2, 7, 'gable'] },
              { at: [0.2, 3.7, 7.9, 9.4], wing: 2.6 },
            ],
            fences: back(20, 9),
            garden: 'open',
            drive: 'full',
            paving: 'concrete',
          },
        ],
      ],
    },
    // South side, from the west. The higher number stands on the left. 40 and 38.
    {
      ...pair,
      type: 'baySemi',
      edge: 1,
      eaves: 5.3,
      ridge: 7.9,
      depth: 7.6,
      homes: [
        [
          'w173048101',
          'L',
          {
            ...flat(pebbles),
            rear: [2.3, 3.1, 'lean'],
            fences: back(17, 5.8, -2, 10.3),
            garden: 'hedge',
            drive: 'none',
          },
        ],
        [
          'w172664190',
          'R',
          {
            ...flat(white),
            add: [
              tall(3.7, 6, 7.6, 11, 5.8),
              { at: [3.9, 5.9, 11, 13.6], wing: [2.3, 3.1, 'lean'] },
              { at: [0.1, 3.7, 7.6, 10.6], wing: 2.9 },
            ],
            fences: back(17, 7.4),
            garden: 'beds',
            drive: 'front',
            paving: 'tarmac',
          },
        ],
      ],
    },
    // 44 and 42
    {
      ...pair,
      type: 'baySemi',
      edge: 1,
      eaves: 5.25,
      ridge: 7.9,
      depth: 7.7,
      homes: [
        [
          'w173048095',
          'L',
          {
            ...flat(pebbles),
            rear: false,
            add: [tall(0.4, 3.3, 7.7, 10.2, 5.9), { at: [3.3, 6.3, 7.7, 10.1], wing: 2.9 }],
            fences: back(17, 6.4, -1.8, 10.3),
            garden: 'wall',
            drive: 'none',
          },
        ],
        [
          'w172664185',
          'R',
          {
            ...flat(pebbles),
            rear: [2.4, 3.1, 'lean'],
            fences: back(17, 8.3),
            garden: 'wall',
            drive: 'front',
            paving: 'gravel',
          },
        ],
      ],
    },
    // 48 and 46. The front of 48 is rendered white upstairs.
    {
      ...pair,
      type: 'baySemi',
      edge: 1,
      eaves: 5.3,
      ridge: 7.95,
      depth: 7.8,
      homes: [
        [
          'w173048099',
          'L',
          {
            ...flat(pebbles),
            upper: white,
            sides: brick,
            add: [behind(0.3, 2.6, 7.8, 1.6)],
            fences: back(17, 6.3, -1.4),
            garden: 'fence',
            drive: 'none',
          },
        ],
        [
          'w172664140',
          'R',
          {
            ...flat(white),
            add: [behind(3, 5.4, 7.8, 1.5)],
            fences: back(17, 7.2),
            garden: 'open',
            drive: 'front',
            paving: 'concrete',
          },
        ],
      ],
    },
    // 54, 52 and 50 on the green, against the flats 44a to 48b.
    {
      ...row,
      road: 'w23911351',
      edge: 1,
      depth: 7.7,
      homes: [
        ['w430531608', 'L', { paint: '#2f4a7c' }],
        ['w430531603', 'L', { paint: '#e4e3dc' }],
        ['w171774845', 'L', { paint: '#6b2a2c' }],
      ],
    },
    // 117, 119 and 121 along the footpath behind the flats.
    {
      ...row,
      road: 'w23911351',
      edge: 3,
      depth: 7.4,
      homes: [
        ['w172660669', 'L', { paint: '#2f4a7c' }],
        ['w430531386', 'L', { paint: '#7a2f34' }],
        ['w430531402', 'L', { paint: '#35506a' }],
      ],
    },
  ],
} satisfies StreetStudy
