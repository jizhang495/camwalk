import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Romsey Terrace, Romsey Mews, the east end of Argyle Street and 23 Hope Street.
//
// Eaves, ridges, depths and the rooms behind the terraces are measured on the
// Environment Agency 1 m height survey flown on 11 December 2019. 39 and 41
// Romsey Terrace were built later, so their heights follow the houses beside them.
// Seen in photographs:
// - 3 to 27: https://www.geograph.org.uk/photo/7086332 (February 2022),
//   https://www.geograph.org.uk/photo/7640121 (March 2023) and
//   https://www.geograph.org.uk/photo/6927577 (October 2020)
// - 10 to 24 and the buff row south of 27:
//   https://www.geograph.org.uk/photo/5577978 (October 2017). The windows of the
//   buff row were boarded then. They are drawn repaired.
// - The red houses of Argyle Street and the west gable of the row in the mews:
//   https://www.geograph.org.uk/photo/6958389 (September 2021)
// No photograph was found of 32 to 41 Romsey Terrace, 105 and 107 Argyle Street,
// the pair and the flats beside them, or 23 Hope Street. Their fronts are
// estimates from the roofs and the age of the plan. So are most door sides, which
// follow the rooms behind, the doors of the west side and all front door colours.
const red = 'brick:#a4503c',
  cream = 'painted:#e8e2d0',
  white = 'painted:#ebe9e2',
  buff = 'gault:#c0a572',
  tiles = 'concrete:#4b4540'

/** Rooms behind one half of a house: metres of two storeys, then of one. */
const back = (side: 'left' | 'right', two: number, one: number): HomeOptions['outrigger'] => ({
  side,
  two,
  one,
})

const east = {
  edge: 2,
  depth: 7.5,
  rear: false,
  garden: 'paved',
  wall: 'gault:#a3946b',
  stackWall: 'gault:#8f8260',
  gutter: '#25272a',
  stackRows: 1,
  gardenWall: 'gault:#9c8b64',
  yard: { deep: 8, kind: 'fence' },
} satisfies Partial<HomeRow>
const small = {
  type: 'plainRow',
  ...east,
  lintel: 'gault:#a3946b',
  sill: '#dedacd',
} satisfies Partial<HomeRow>
const west = {
  type: 'bandedRow',
  edge: 0,
  depth: 8.4,
  eaves: 5.9,
  ridge: 7.6,
  rear: false,
  garden: 'paved',
  wall: 'gault:#bba66f',
  stackWall: 'gault:#ab9764',
  band: red,
  bandOn: 'front',
  dentil: red,
  gutter: '#25272a',
  gardenWall: 'brick:#8d6f55',
  // These fronts stand at the mapped kerb, 3 m from the axis.
  footway: 2.5,
  yard: { deep: 8, kind: 'fence' },
  heads: [2.5, 5.15],
  pots: 8,
  potColour: '#b5553c',
} satisfies Partial<HomeRow>
/** Buff houses of the late twentieth century, plain under one pale lintel. */
const modern = {
  type: 'buffHouse',
  wall: buff,
  cover: tiles,
  crest: '#46403b',
  band: undefined,
  bandAt: [],
  lintel: 'render:#d8cba9',
  frame: '#eceae3',
  trim: '#ecebe5',
  gutter: '#26282a',
  porch: 'recess',
  // Runs in to the door over the brick floor.
  stepColour: '#8e4a38',
  doorStyle: 'half',
  lower: [
    [0.42, 0.6, 1],
    [0.76, 1.25, 2],
  ],
  upperWindows: [
    [0.25, 0.85, 1],
    [0.76, 0.85, 1],
  ],
  drive: 'none',
} satisfies Partial<HomeRow>
const argyle = 'w44142063',
  mews = 'w4196795',
  lane = 'w129695133'

export default {
  tarmac: true,
  footway: 1,
  // Seen: the lamp and the pole beside No. 3 and a pole halfway down the east side.
  posts: [
    [2, -1, 5.4, 'lamp'],
    [2, -1, 1.5, 'pole'],
    [3, -1, 27.4, 'pole'],
    [3, -1, 45, 'lamp'],
  ],
  // Cars stand on the west side only. The east side has double yellow lines.
  parking: [
    [2, 3.2, 1.9, 3],
    [2, 9.4, 1.9, 1],
    [3, 11.6, 0.93, 4],
    [3, 22.2, 1, 0],
    [3, 32, 1.05, 5],
    [3, 42, 1.05, 2],
  ],
  homes: [
    // East side from the north. 3 and 5 are a pair in gault with red bands.
    {
      type: 'bandedRow',
      ...east,
      eaves: 5.6,
      ridge: 7.75,
      band: red,
      bandOn: 'front',
      dentil: red,
      potColour: '#b0492f',
      homes: [
        [
          'w129695125',
          'L',
          {
            paint: '#e9e7e0',
            stack: 'left',
            pots: 8,
            roofLights: [0.6],
            walls: { left: {} },
            outrigger: { side: 'left', one: 5.5 },
            // The old garden wall along the pavement to the north.
            fences: [['wall', [-4.8, 0.45], [-0.1, 0.45], 2]],
          },
        ],
        ['w430040912', 'R', { paint: '#23272b', stack: 'right', roofLights: [0.4], outrigger: false }],
      ],
    },
    // 7 and 9 stand under the same roof, painted.
    {
      ...small,
      eaves: 5.6,
      ridge: 7.75,
      heads: [2.4, 4.95],
      potColour: '#c9b184',
      homes: [
        [
          'w430040986',
          'L',
          { coat: 'painted:#e6d0ca', paint: '#5a3335', stack: 'none', outrigger: back('left', 3, 0.5) },
        ],
        [
          'w430041011',
          'L',
          { coat: cream, paint: '#2d3f36', stack: 'right', pots: 8, outrigger: back('left', 4.5, 0.5) },
        ],
      ],
    },
    // 11 to 27, lower. Every second party wall carries a stack.
    {
      ...small,
      eaves: 5.2,
      ridge: 7.2,
      potColour: '#c9b184',
      stack: 'none',
      homes: [
        ['w430040622', 'R', { coat: white, paint: '#2c4258', outrigger: { side: 'right', one: 5.5 } }],
        ['w430040644', 'R', { coat: cream, paint: '#e6e4dc', stack: 'right', outrigger: back('right', 1, 3) }],
        ['w430040664', 'L', { coat: white, paint: '#702f2c', outrigger: back('left', 2, 2) }],
        [
          'w430040701',
          'R',
          { coat: white, paint: '#26292c', stack: 'right', outrigger: back('right', 1.5, 2) },
        ],
        ['w430040717', 'L', { coat: cream, paint: '#3b5a4c', outrigger: back('left', 2, 1) }],
        [
          'w430040747',
          'R',
          { coat: white, paint: '#54606a', stack: 'right', outrigger: { side: 'right', one: 3 } },
        ],
        ['w430040761', 'L', { coat: 'render:#e8e2d2', paint: '#e8e6de', outrigger: back('left', 2, 1.5) }],
        [
          'w430040776',
          'R',
          { coat: white, paint: '#33302e', stack: 'right', outrigger: back('right', 1, 1.5) },
        ],
        [
          'w430040789',
          'L',
          {
            coat: cream,
            paint: '#31475c',
            stack: 'right',
            walls: { right: {} },
            outrigger: back('left', 2, 2),
          },
        ],
      ],
    },
    // West side, seen from the street from the south: 24 to 18, then 16 to 10.
    {
      ...west,
      homes: [
        [
          'w430040767',
          'R',
          {
            paint: '#e9e7df',
            stack: 'left',
            walls: { left: {} },
            outrigger: back('right', 1.5, 1.5),
            // The brown wall towards the parking court.
            fences: [
              ['wall', [-2.4, 1.15], [-0.1, 1.15], 1.8],
              ['wall', [-2.4, 1.15], [-2.4, 9], 1.8],
            ],
          },
        ],
        ['w430040754', 'L', { paint: '#27323c', stack: 'right', outrigger: back('left', 1.5, 2.5) }],
        ['w430040735', 'R', { paint: '#5c2b2a', stack: 'none', outrigger: back('right', 1.5, 1.5) }],
        [
          'w129695138',
          'L',
          { paint: '#2f4b3d', stack: 'right', walls: { right: {} }, outrigger: back('left', 1, 2) },
        ],
      ],
    },
    {
      ...west,
      homes: [
        [
          'w430040683',
          'R',
          { paint: '#e7e5dd', stack: 'left', walls: { left: {} }, outrigger: back('right', 3.5, 2.5) },
        ],
        ['w430040653', 'L', { paint: '#24282c', stack: 'right', yard: false, outrigger: back('left', 3, 8) }],
        ['w430040635', 'R', { paint: '#44566a', stack: 'none', outrigger: back('right', 1, 2) }],
        [
          'w129695141',
          'L',
          { paint: '#6e3a31', stack: 'right', walls: { right: {} }, outrigger: back('left', 1, 2) },
        ],
      ],
    },
    // The buff row south of 27: five homes in two outlines behind clipped hedges.
    {
      ...modern,
      edge: 2,
      eaves: 5.5,
      ridge: 8.1,
      depth: 8.9,
      garden: 'hedge',
      homes: [
        ['w129695129', 'L', { paint: '#3d5166' }],
        [
          'w129695130',
          'LRLR',
          { each: { 1: { paint: '#6a2f2d' }, 2: { paint: '#2f4a3d' }, 3: { paint: '#33373a' } } },
        ],
      ],
    },
    // 38 to 32, with their fronts to the parking court.
    {
      ...modern,
      edge: 0,
      ridge: 7.6,
      depth: 10.5,
      garden: 'open',
      plot: 2,
      homes: [
        ['w430040840', 'L', { paint: '#3c5146' }],
        ['w430040830', 'R', { paint: '#37475a' }],
        ['w430040822', 'L', { paint: '#5f2f2c' }],
        ['w129695126', 'R', { paint: '#2f3336' }],
      ],
    },
    // 37, and the two houses built beside it after 2019.
    {
      ...modern,
      road: lane,
      edge: 1,
      eaves: 5.6,
      ridge: 7.7,
      garden: 'open',
      plot: 2,
      homes: [
        [
          'w129695135',
          'C',
          {
            paint: '#37475a',
            lower: [
              [0.18, 1.25, 2],
              [0.82, 1.25, 2],
            ],
            upperWindows: [
              [0.18, 0.85, 1],
              [0.5, 0.6, 1],
              [0.82, 0.85, 1],
            ],
          },
        ],
      ],
    },
    {
      type: 'infill',
      road: lane,
      plot: 2,
      edge: 1,
      eaves: 5.2,
      ridge: 7.4,
      depth: 7,
      wall: 'gault:#c4b08a',
      cover: 'slate:#5b6066',
      frame: '#3b3f43',
      glazing: 'plain',
      trim: '#45484b',
      porch: 'canopy',
      garden: 'open',
      drive: 'none',
      lower: [[0.7, 1.7, 2]],
      upperWindows: [
        [0.24, 0.85, 1],
        [0.7, 1.2, 2],
      ],
      homes: [
        ['w1279947190', 'R', { paint: '#3b3f43' }],
        ['w1279947189', 'L', { paint: '#51626a' }],
      ],
    },
    // Three hipped bungalows on an L plan, the short wing forward.
    {
      type: 'lowBungalow',
      stepColour: '#8e4a38',
      road: mews,
      edge: 5,
      eaves: 2.6,
      ridge: 3.7,
      roof: 'hip',
      depth: 6.4,
      front: [2.6, 3.7, 'hip'],
      plot: 2,
      door: 1.1,
      lower: [[0.68, 1.5, 2]],
      wall: 'brick:#a58a66',
      cover: 'concrete:#5d4a3d',
      frame: '#eceae2',
      trim: '#ecebe5',
      gutter: '#33302d',
      garden: 'open',
      homes: [
        ['w129695140', 'L', { main: [0, 10.83], paint: '#4a3a30' }],
        ['w129695134', 'L', { main: [0, 9.7], paint: '#2f4a3d' }],
        ['w129695137', 'L', { paint: '#37475a' }],
      ],
    },
    // The stepped row on the path of the mews.
    {
      ...modern,
      road: mews,
      eaves: 5.2,
      ridge: 7.3,
      garden: 'open',
      edge: [5, 9],
      lower: [
        [0.47, 0.6, 1],
        [0.77, 1.25, 2],
      ],
      depth: 9,
      plot: 1.2,
      homes: [
        ['w129695139', 'RLRLRLRL', { at: [4.45, 8.9, 13.27, 17.63, 22, 27.27, 32.53], sides: 'brick:#a9805a' }],
      ],
    },
    // 105 and 107 Argyle Street, low with rooms in the roof.
    {
      type: 'bungalow',
      road: argyle,
      edge: 2,
      eaves: 2.5,
      ridge: 6,
      depth: 10,
      roof: 'gable',
      wall: 'brick:#a9805a',
      cover: 'concrete:#5d4a3d',
      porch: 'recess',
      stepColour: '#8e4a38',
      loft: ['light'],
      lower: [
        [0.33, 1.4, 2],
        [0.77, 1.9, 3],
      ],
      homes: [
        ['w133169135', 'R', { paint: '#3d4d42' }],
        ['w430040617', 'L', { paint: '#46525e' }],
      ],
    },
    // Red houses between the wars, their bays under small tiled roofs.
    {
      type: 'tallBaySemi',
      stepColour: '#8e4a38',
      road: argyle,
      edge: 3,
      eaves: 5.4,
      ridge: 8.2,
      depth: 10.5,
      roof: 'gable',
      wall: 'brick:#96604b',
      quoins: false,
      cover: 'plain:#7b4534',
      stackWall: red,
      bay: { shape: 'canted', storeys: 2, wide: 2.3, out: 0.6, top: 'hip', lights: 3, apron: 'tile:#86422f' },
      garden: 'paved',
      drive: 'none',
      homes: [
        ['w133169136', 'R', { paint: '#e9e7df' }],
        ['w133169128', 'RL', { each: { 0: { paint: '#5a2b29' }, 1: { paint: '#2f4a3d' } } }],
      ],
    },
    // A pair of about 1990 with a steep roof, facing the end of the street.
    {
      type: 'newGabled',
      stepColour: '#8e4a38',
      road: argyle,
      edge: 0,
      eaves: 5.6,
      ridge: 9.3,
      depth: 10.3,
      wall: buff,
      cover: tiles,
      frame: '#eceae3',
      garden: 'open',
      drive: 'none',
      homes: [['w133169134', 'RL', { each: { 0: { paint: '#37475a' }, 1: { paint: '#6a2f2d' } } }]],
    },
    // 23 Hope Street. Its south end is one storey.
    {
      type: 'cottage',
      road: 'w133148770',
      edge: 4,
      plot: 2,
      eaves: 5.6,
      ridge: 7.7,
      wall: 'gault:#ab9a72',
      lintel: 'gault:#c2b084',
      glazing: 'sash',
      homes: [
        [
          'w133146412',
          'C',
          {
            main: [0, 11.6],
            side: 2.5,
            paint: '#2d4152',
            lower: [
              [0.2, 1.1, 2],
              [0.69, 1.1, 2],
            ],
            upperWindows: [
              [0.2, 0.85, 1],
              [0.46, 0.75, 1],
              [0.69, 0.85, 1],
            ],
          },
        ],
      ],
    },
    // Workshop, garage and shed in the yards of Millcroft Court.
    {
      type: 'garage',
      road: 'w4196789',
      homes: [
        [
          'w133142994',
          'C',
          {
            edge: 2,
            eaves: 2.7,
            ridge: 2.7,
            wall: 'brick:#9a7a5c',
            lower: [
              [0.14, 2.4],
              [0.86, 2.4],
            ],
          },
        ],
        [
          'w1062467393',
          'C',
          { edge: 2, eaves: 2.9, ridge: 3.9, roof: 'gable', ridges: 'across', cover: tiles },
        ],
      ],
    },
    {
      type: 'shed',
      road: 'w4196789',
      edge: 1,
      eaves: 2.3,
      ridge: 2.9,
      homes: [['w1074526443', 'C']],
    },
  ],
  // Low flats at the end of Argyle Street.
  blocks: [
    [
      'w133170647',
      'councilFlats',
      {
        front: 1,
        floors: 2,
        eaves: 5.3,
        ridge: 7.8,
        roof: 'gable',
        wall: buff,
        cover: tiles,
        walls: { 1: ['wWnWWnWw', 'wWDWWDWw'], 3: ['wWwWwW', 'wWwWwW'], 0: ['.w.', '...'], 2: ['.w.', '...'] },
        canopy: 'slab',
      },
    ],
  ],
} satisfies StreetStudy
