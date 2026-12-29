import type { Finish, HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coniston Road: a short close of pale rendered pairs under plain gabled roofs, one
// pebbledashed pair under a hip and two detached houses, behind round-headed trees
// in the grass at the kerb. The four houses round its end have models of their own.
//
// Measured in the Environment Agency survey flown on 11 December 2019: eaves,
// ridges, hips and gables, side and rear rooms, the box behind 3 and the garage
// beside 1. Seen in Geograph views by John Sutton: 6745102 (February 2021, from the
// end of the road: 7, 6, 5, 4 and the end of 12), 6745106 (February 2021, from the
// south: 1, 2, 15, 16 and 17) and 1519368 (October 2009).
// Pages: https://www.geograph.org.uk/photo/<number>
//
// No clear view shows the fronts of 3, 8, 10, 11, 13 and 14, which follow the next
// house. Tints, most doors, end and rear windows, front gardens, the length of the
// back gardens and the use of the outbuilding are estimates too.
const cream = 'render:#e6dfc4'
const white = 'render:#eae8df'
const pebbles = 'dash:#b2a28a'
const dark = '#33302d'

const pale = {
  quoins: false,
  cover: 'plain:#5b4b42',
  crest: '#5f4c42',
  roof: 'gable',
  stack: 'far',
  stackWall: 'brick:#8a4c3b',
  stackBand: 'brick:#8a4c3b',
  pots: 5,
  screen: 'some',
  divider: 'hedge',
  gardenWall: 'brick:#8c5a49',
  bins: false,
} satisfies HomeChange
const walls = (finish: Finish): HomeChange => ({
  wall: finish,
  upper: finish,
  sides: finish,
})
// Low glazed bay under a flat slab, with three tall narrow lights above.
const low: HomeChange = {
  bay: { shape: 'canted', storeys: 1, wide: 2.5, out: 0.6, top: 'hood' },
  hood: '#e6e4da',
  glazing: 'plain',
}
type Add = NonNullable<HomeChange['add']>[number]
const behind = (left: number, right: number, from: number, to: number, high = 3): Add => ({
  at: [left, right, from, to],
  wing: [high - 0.6, high + 0.1, 'lean'],
})

// Close-boarded fences behind the houses.
type Fences = NonNullable<HomeChange['fences']>
const boards = '#857a69'
const back = (end: number, right: number, left?: number, from = 9): Fences => {
  const across: Fences[number] = ['fence', [left ?? 0, end], [right, end], 1.8, boards]
  if (left === undefined) return [across]
  return [
    ['fence', [left, from], [left, end], 1.8, boards],
    ['fence', [right, from], [right, end], 1.8, boards],
    across,
  ]
}

export default {
  tarmac: true,
  footway: 2.8,
  // John Sutton, 3 February 2021, https://www.geograph.org.uk/photo/6745102.
  // The walks are darker than the road. Allow for wet surfaces in the photograph.
  walks: [
    [0, 1, 'asphalt:#96948f'],
    [0, -1, 'asphalt:#96948f'],
  ],
  // Grass at the kerb on both sides, open before every drive.
  verges: [
    [0, 1, 62, 70],
    [0, 1, 85, 92],
    [0, 1, 104, 111],
    [0, 1, 122.4, 130.6],
    [0, -1, 62.7, 68.5],
    [0, -1, 87, 93.5],
    [0, -1, 124, 130],
  ],
  posts: [
    // In the near end of the grass opposite the first tree, clear of the way into 8.
    // Estimate from the gable of 6 and the stem across the road in 6745102.
    [0, 1, 130, 'lamp', 0.4],
    [0, 1, 77.2, 'lamp'],
    [0, -1, 98.5, 'pole'],
  ],
  parking: [
    [0, 50.5, -1.9, 0],
    [0, 78.3, -1.9, 4],
    [0, 99.5, 1.9, 1],
    // Silver car pointing south beside the west verge. Occupancy is illustrative.
    [0, 125.6, -1.9, 4, true],
  ],
  homes: [
    // East side, from the north. The higher number stands on the left. 8 and 7.
    {
      ...pale,
      ...walls(pebbles),
      type: 'paleSemi',
      edge: 2,
      eaves: 5.4,
      ridge: 8.15,
      depth: 8.9,
      roof: 'hip',
      trim: dark,
      gutter: dark,
      cover: 'plain:#514a43',
      glazing: 'top',
      porch: 'lean',
      hood: 'plain:#48433c',
      homes: [
        // Flat-roofed rooms on two floors at the side and behind.
        [
          'w171783434',
          'L',
          {
            add: [
              { at: [-2.3, 0, 0.6, 11.4], wing: 5.3 },
              { at: [0, 2, 8.9, 11.4], wing: 5.3 },
              behind(2, 6, 8.9, 11.4, 2.8),
            ],
            fences: back(18, 6.1, -2.4, 11.4),
            // Short stretch of timber visible beside the hedge of 7 in 6745102.
            garden: 'fence',
            dividerHigh: 0.95,
            drive: 'front',
            paving: 'gravel',
          },
        ],
        // Garden room under tiles beside the house, with white frames to the street.
        [
          'w171783426',
          'R',
          {
            // The narrow light beside the brown door and the pair of top vents above it.
            paint: '#654b38',
            sideLight: true,
            upperWindows: [
              [0.22, 1.18, 2, 5.1, 1.42],
              [0.72, 1.05, 2],
            ],
            leaves: '#a4b772',
            dividerHigh: 0.92,
            pipes: 'corner',
            add: [
              {
                at: [5.9, 9.7, 1.6, 9.4],
                wing: {
                  eaves: 2.6,
                  ridge: 4.9,
                  roof: 'hip',
                  trim: dark,
                  wall: 'gault:#b9a67c',
                  walls: { front: { lower: [[0.45, 2.6, 4]] } },
                },
              },
              behind(1.5, 5.6, 8.9, 11.2, 2.8),
            ],
            fences: back(18, 9.9),
            garden: 'hedge',
            drive: 'none',
          },
        ],
      ],
    },
    // 6 and 5, each with two storeys behind its outer end.
    {
      ...pale,
      ...walls(white),
      type: 'tallBaySemi',
      edge: 4,
      eaves: 6,
      ridge: 8.35,
      depth: 8.7,
      trim: dark,
      gutter: dark,
      bay: { wide: 2.7 },
      porch: 'hood',
      porchPaint: '#e3e1d8',
      hood: '#e6e4da',
      upperWindows: [[0.16, 0.98, 2]],
      rear: [5.9, 6.9, 'hip'],
      homes: [
        [
          'w171783430',
          'L',
          {
            // North gable in 6745102. The small square light is nearer the
            // street than the long stair window. Heights estimated from the eaves.
            walls: {
              left: {
                upper: [
                  [0.52, 0.82, 1, 5.62, 1.76],
                  [0.65, 0.5, 1, 5.06, 0.56],
                ],
              },
            },
            fences: back(18, 7.8, -0.4, 12.4),
            garden: 'hedge',
            leaves: '#b8b25d',
            dividerHigh: 0.95,
            drive: 'side',
            paving: 'gravel',
          },
        ],
        ['w171783427', 'R', { fences: back(18, 7.4), garden: 'hedge', drive: 'none' }],
      ],
    },
    // 4 and 3. The box behind 3 takes up its whole rear slope.
    {
      ...pale,
      ...walls('render:#e4dfce'),
      ...low,
      type: 'paleSemi',
      eaves: 5.9,
      ridge: 8.35,
      depth: 8.6,
      upperWindows: [
        [0.17, 0.7, 1],
        [0.66, 2.2, 3],
      ],
      homes: [
        [
          'w171783440',
          'L',
          {
            edge: 2,
            add: [behind(0.2, 7, 8.6, 12.2)],
            fences: back(18, 7.1, -1.1, 12.3),
            garden: 'wall',
            drive: 'none',
          },
        ],
        [
          'w171783435',
          'R',
          {
            edge: 6,
            cover: 'plain:#4c4a4b',
            loft: ['box'],
            side: [5.4, 6.7, 'hip'],
            rear: [5.4, 6.7, 'hip'],
            add: [behind(0.1, 5.3, 8.6, 12.2)],
            fences: back(18, 10.6),
            garden: 'hedge',
            drive: 'side',
            paving: 'gravel',
          },
        ],
      ],
    },
    // 2 and 1. The end of 1 is newer and lower, under redder tiles.
    {
      ...pale,
      ...walls(cream),
      ...low,
      type: 'paleSemi',
      eaves: 6,
      ridge: 8.5,
      depth: 8.1,
      homes: [
        [
          'w171783432',
          'L',
          {
            edge: 4,
            upperWindows: [
              [0.16, 0.8, 2],
              [0.66, 2, 3],
            ],
            rear: [6, 7.1, 'hip'],
            add: [behind(4.2, 7.2, 8.1, 11.6)],
            fences: back(18, 7.3, -1.8, 11.6),
            garden: 'hedge',
            drive: 'side',
            paving: 'gravel',
          },
        ],
        [
          'w171783414',
          'R',
          {
            edge: 2,
            // The two together pave the ground before the garage.
            footway: 6,
            crossing: 5.8,
            stack: 'both',
            upperWindows: [[0.6, 2, 3]],
            add: [
              {
                at: [6.2, 9.2, 0, 5.9],
                wing: {
                  eaves: 5.95,
                  ridge: 7.45,
                  roof: 'gable',
                  cover: 'plain:#7b4b3d',
                  walls: { front: { lower: [[0.5, 1.7, 2]], upper: [[0.5, 1.15, 2]] }, right: {} },
                },
              },
              behind(0.2, 6, 8.1, 11.6),
              // Gault garage with a mossy roof and dark red doors
              {
                at: [12.6, 16.3, -0.4, 8.2],
                wing: {
                  eaves: 2.5,
                  ridge: 3.5,
                  roof: 'cross',
                  wall: 'gault:#b49f6b',
                  cover: 'plain:#5b5a41',
                  trim: '#6b2f2b',
                  garage: true,
                  paint: '#4f2a25',
                  walls: { right: { door: 0.18 }, left: {}, rear: {} },
                },
              },
            ],
            fences: [
              ...back(18, 12),
              ['fence', [7.8, -3.1], [12.6, -3.1], 1.8, '#6f675b'],
              ['fence', [12.6, -3.1], [12.6, -0.4], 1.8, '#6f675b'],
            ],
            garden: 'fence',
            drive: 'none',
          },
        ],
      ],
    },
    // West side, from the north. The lower number stands on the right. 11 and 10.
    {
      ...pale,
      ...walls('render:#dccfb2'),
      type: 'tallBaySemi',
      edge: 0,
      eaves: 6.1,
      ridge: 8,
      depth: 7.6,
      bay: { wide: 2.6 },
      gutter: dark,
      trim: dark,
      porchPaint: '#e4e3de',
      porch: 'hood',
      hood: '#e6e4da',
      homes: [
        [
          'w171783436',
          'L',
          {
            add: [{ at: [0, 4, 7.6, 10.9], wing: [5.8, 7.2, 'hip'] }, behind(4, 6.5, 7.6, 11)],
            fences: back(18, 6.6, -2.4, 11),
            // Low planting between the paved drives in the southward view.
            garden: 'beds',
            dividerHigh: 0.78,
            drive: 'side',
            paving: 'tarmac',
          },
        ],
        [
          'w171783412',
          'R',
          {
            add: [
              { at: [6.9, 8.6, 2, 7.6], wing: [4.7, 5.9, 'lean'] },
              { at: [4.9, 8.6, 7.6, 11], wing: [5.4, 6.7, 'hip'] },
              behind(0.1, 4.9, 7.6, 11),
            ],
            fences: back(18, 9.4),
            garden: 'beds',
            dividerHigh: 0.78,
            drive: 'front',
            paving: 'gravel',
          },
        ],
      ],
    },
    // 13 and 12
    {
      ...pale,
      ...walls(white),
      type: 'paleSemi',
      edge: 0,
      eaves: 6.1,
      ridge: 8.1,
      depth: 7.7,
      pipe: '#2f3132',
      pipes: 'corner',
      gutter: dark,
      bay: { wide: 2.9 },
      upperWindows: [
        [0.18, 0.75, 1],
        [0.68, 1.7, 3],
      ],
      homes: [
        ['w171783437', 'L', { fences: back(18, 6.5, -2.2), garden: 'hedge', drive: 'side', paving: 'block' }],
        [
          'w171783431',
          'R',
          {
            stackWall: 'gault:#a58f66',
            walls: { right: { lower: [[0.62, 0.7, 1]], upper: [[0.62, 0.5, 1, 5.08, 0.55]] } },
            add: [{ at: [2, 6.6, 7.7, 10.8], wing: [5.2, 6.4, 'hip'] }, behind(0.1, 2, 7.7, 10.5)],
            fences: back(18, 9),
            garden: 'beds',
            drive: 'front',
            paving: 'tarmac',
          },
        ],
      ],
    },
    // 15 and 14, with the little gables of Lichfield Road and tiles over bay and door.
    {
      ...pale,
      ...walls(cream),
      type: 'gabletSemi',
      eaves: 5.3,
      ridge: 7.95,
      depth: 8.1,
      cover: 'plain:#6b4d40',
      trim: dark,
      porch: 'lean',
      hood: 'plain:#6b4d40',
      bay: { base: cream, apron: cream, gable: cream },
      upperWindows: [[0.17, 0.75, 1]],
      homes: [
        [
          'w171783423',
          'L',
          {
            edge: 2,
            roof: ['gable', 'hip'],
            loft: ['box'],
            add: [behind(3, 7.2, 8.1, 10.6)],
            fences: back(18, 8.2, -1.1, 10.6),
            garden: 'wall',
            drive: 'none',
          },
        ],
        [
          'w171783420',
          'R',
          {
            edge: 0,
            roof: 'hip',
            side: [4.8, 5.7, 'lean'],
            fences: back(18, 8.6),
            garden: 'wall',
            drive: 'front',
            paving: 'concrete',
          },
        ],
      ],
    },
    // 16, pebbledashed, with a hipped wing and a small gable over its bay
    {
      ...pale,
      ...walls('dash:#c2b28e'),
      type: 'detached',
      edge: [0, 2],
      eaves: 5.3,
      ridge: 7.8,
      roof: 'hip',
      cover: 'plain:#8f5038',
      crest: '#99583f',
      stack: 'none',
      front: [5.3, 6.9, 'gable'],
      bay: false,
      lower: [],
      upperWindows: [[0.17, 0.8, 1]],
      porch: 'lean',
      hood: 'plain:#8f5038',
      homes: [['w171783439', 'L', { fences: back(18, 7.9, -0.9, 10), garden: 'wall', drive: 'none' }]],
    },
    // 17, brick with a gable forward and a flat garage at its south side
    {
      ...pale,
      ...walls('brick:#85604f'),
      type: 'detached',
      edge: [0, 2],
      eaves: 5.4,
      ridge: 7.5,
      roof: 'hip',
      cover: 'concrete:#5c473c',
      stack: 'none',
      front: [5.4, 7, 'gable'],
      door: 6.35,
      porch: 'lean',
      hood: 'concrete:#5c473c',
      upperWindows: [[0.79, 1.8, 3]],
      homes: [
        [
          'w171783410',
          'L',
          {
            add: [{ at: [-2.7, 0, 2.6, 7.8], wing: { eaves: 2.9, garage: true, wall: 'gault:#b7a37a' } }],
            fences: back(18, 11, -2.8, 8.5),
            garden: 'fence',
            drive: 'side',
            paving: 'concrete',
          },
        ],
      ],
    },
    // Outbuilding behind 9a and 10. Its use is unknown.
    {
      type: 'shed',
      homes: [
        [
          'w172664123',
          'C',
          {
            edge: 0,
            eaves: 2.6,
            ridge: 4.1,
            roof: ['gable', 'hip'],
            wall: 'brick:#87604f',
            cover: 'plain:#5b4b42',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
