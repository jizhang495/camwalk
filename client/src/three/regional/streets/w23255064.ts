import type { HomeChange } from '../homeTypes'
import { courtGarage } from '../orchardCourtStores'
import type { StreetStudy } from '../streetStudies'

// The two arms meet by no. 19. Carry the pale wall and black joinery
// of Geograph 7579630 round the bend. The three short end returns
// have the high roof of the town houses on the adjoining streets.
const common = {
  edge: 3,
  wall: 'gault:#d0b37e',
  cover: 'slate:#535255',
  crest: '#575759',
  gutter: '#262625',
  trim: '#363531',
  pipe: '#393834',
  sill: '#635241',
  frame: '#31312f',
  glazing: 'plain',
  porch: 'hood',
  porchSize: [1.729, 0.792],
  hood: '#b9b1a3',
  porchPaint: '#e2dcd0',
  paint: '#353733',
  doorStyle: 'plank',
  garden: 'open',
  paving: 'block',
  screen: false,
  overhang: 0.12,
} satisfies HomeChange
const end = {
  ...common,
  eaves: 8.182,
  ridge: 11.231,
  floors: 3,
  garden: 'rail',
  door: 1.27,
  lower: [
    [0.385, 1.502, 2],
    [0.768, 1.24, 2],
  ],
  upperWindows: [
    [0.136, 0.74, 1, 4.731, 0.405],
    [0.385, 1.47, 2, 5.036, 2.019],
    [0.768, 1.421, 2],
  ],
  juliet: 'bars',
  bins: false,
} satisfies HomeChange
const pair = {
  ...common,
  eaves: 5.525,
  ridge: 8.571,
  door: 1.067,
  drive: 'front',
  lower: [[0.603, 1.858, 3]],
  upperWindows: [
    [0.215, 1.061, 2],
    [0.682, 1.707, 3],
  ],
  plot: 7.34,
} satisfies HomeChange
const short = {
  ...common,
  edge: 1,
  eaves: 5.479,
  ridge: 8.542,
  door: 0.98,
  plot: 6.971,
  garden: 'beds',
  drive: 'front',
  lower: [[0.677, 1.583, 2]],
  upperWindows: [
    [0.211, 0.775, 1],
    [0.673, 1.54, 2],
  ],
} satisfies HomeChange

export default {
  blocks: [
    // The short eastward return on w205900166 has its own ridge.
    ['w205900156', 'store', courtGarage(3, 2, 4.162, { ridges: 'along', garageDoor: '#575555' })],
    [
      'w205900166',
      'store',
      courtGarage(4, 3, 4.201, {
        bars: [
          { at: [0.015, 13.352, 0, 6.35], ridges: 'along', roof: 'gable', eaves: 2.448, ridge: 4.111 },
          { at: [6.785, 13.334, 0, 9.052], ridges: 'across', roof: 'gable', eaves: 2.439, ridge: 4.208 },
        ],
        garageDoor: '#5c5952',
        walls: { 0: ['.'], 1: ['.'], 2: ['.'], 3: ['.'], 4: ['.'], 5: ['GGG'] },
      }),
    ],
    ['w206134438', 'store', courtGarage(0, 4, 4.224, { wall: 'gault:#d2b98b', garageDoor: '#5b5148' })],
    [
      'w206134440',
      'store',
      courtGarage(2, 1, 4.18, { wall: 'gault:#d2b98b', ridges: 'along', garageDoor: '#5b5148' }),
    ],
  ],
  homes: [
    {
      type: 'flushRow',
      ...end,
      homes: [
        ['w869928395', 'L', { paint: '#31413e' }],
        ['w205900155', 'R', { wall: 'gault:#d9be8b' }],
        [
          'w869928409',
          'R',
          {
            edge: 1,
            paint: '#54362d',
            upper: 'board:#e7e0d5',
            split: 2.46,
            walls: {
              right: {
                lower: [[0.425, 0.81, 1, 2.109, 1.32]],
                upper: [[0.425, 0.762, 1, 4.891, 1.276]],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'flushRow',
      ...common,
      eaves: 4.916,
      ridge: 6.531,
      lower: [
        [0.349, 1.724, 2],
        [0.772, 1.593, 2],
      ],
      upperWindows: [
        [0.176, 1.315, 2],
        [0.481, 1.436, 2],
        [0.792, 1.438, 2],
      ],
      // Keep w205959043 beside no. 3 open beneath w205900168.
      homes: [
        ['w205959035', 'L', { door: 1.078, wall: 'gault:#d9be8b' }],
        [
          'w205959031',
          'R',
          {
            door: 1.648,
            paint: '#454a50',
            lower: [
              [0.407, 1.576, 2],
              [0.805, 2.05, 3],
            ],
            upperWindows: [
              [0.137, 1.28, 2],
              [0.404, 1.663, 2],
              [0.669, 0.851, 1],
              [0.868, 1.526, 2],
            ],
          },
        ],
      ],
    },
    {
      type: 'flushRow',
      ...pair,
      homes: [
        ['w205959037', 'R', { paint: '#536260', garden: 'beds' }],
        ['w869928394', 'L', { paint: '#5e3831', walls: { right: { lower: [], upper: [] } } }],
      ],
    },
    // The two shallower homes step forward either end of this run.
    {
      type: 'flushRow',
      ...pair,
      homes: [
        [
          'w869928392',
          'L',
          {
            walls: { left: { lower: [], upper: [] } },
            eaves: 6.287,
            ridge: 8.758,
            paint: '#545149',
            garden: 'beds',
          },
        ],
        ['w869928391', 'R', { paint: '#374548' }],
        ['w869928390', 'L', { paint: '#493b30', wall: 'gault:#c7a877' }],
        [
          'w869928393',
          'R',
          {
            eaves: 6.26,
            ridge: 8.694,
            door: 1.512,
            paint: '#383d3a',
            garden: 'beds',
            lower: [
              [0.423, 1.547, 2],
              [0.791, 1.764, 3],
            ],
            upperWindows: [
              [0.16, 1.122, 2],
              [0.432, 1.526, 2],
              [0.797, 1.758, 3],
            ],
          },
        ],
      ],
    },
    {
      type: 'flushRow',
      ...short,
      homes: [
        ['w205959036', 'L', { paint: '#453835' }],
        ['w869928404', 'R', { wall: 'gault:#cfae7a' }],
        ['w869928403', 'L', { garden: 'open', paint: '#3a4346' }],
        ['w869928402', 'R', { garden: 'open', paint: '#5b4232' }],
      ],
    },
    {
      type: 'flushRow',
      ...short,
      eaves: 5.612,
      ridge: 8.868,
      plot: 8.422,
      garden: 'hedge',
      upperWindows: [
        [0.18, 0.918, 1],
        [0.637, 1.553, 2, 4.903, 2.042],
      ],
      juliet: 'bars',
      homes: [
        ['w869928401', 'L', { paint: '#425456' }],
        ['w205900153', 'R', { paint: '#593b2d' }],
      ],
    },
    {
      type: 'flushRow',
      ...short,
      homes: [
        ['w869928398', 'R', { wall: 'gault:#d0b07a', garden: 'hedge' }],
        ['w869928399', 'L', { paint: '#36524b' }],
        ['w869928400', 'R', { garden: 'open', paint: '#505353' }],
        ['w205959033', 'L', { paint: '#483932' }],
      ],
    },
  ],
} satisfies StreetStudy
