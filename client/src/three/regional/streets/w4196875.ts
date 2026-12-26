import type { HomeChange, HomeOptions, Window } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Golding Road. Seven hipped pairs of the 1930s and the infill 2a stand at the
// upper end, the houses of a council estate of about 1975 around lawns at the
// lower one. The flats with their stair links are models of their own.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December
// 2019: eaves, ridges, hips, lofts, garages and everything behind the houses.
//
// Seen in photographs. Which house is which comes from sight lines and could be
// one pair out.
// https://www.geograph.org.uk/photo/5535619 (13 September 2017): No. 2 with its
//   end wall, garage, pale screen wall and conifers, the bays and the white
//   garden wall of 5 and the pale fence beyond.
// https://www.geograph.org.uk/photo/1417466 (27 July 2009): No. 10 with its white
//   bay, glazed porch and brick walls.
// https://www.geograph.org.uk/photo/5130487 (25 September 2016): the fronts of
//   w172659400 and, at an angle, w172659381.
// https://www.geograph.org.uk/photo/6042063 (2 February 2019): the same houses in
//   Ashbury Close, with the store doors, blue-grey heads and garden walls.
//
// Estimates: 2a, the fronts of 4 to 9 and 11 to 16 where they do not repeat
// those, door colours, the fronts of the other estate houses, all rear garden
// fences and which side of 26 to 32 and 73 to 79 has the front door.
const redBrown = 'brick:#8e6952'
const lighter = 'brick:#a27258'
const paleYellow = 'gault:#d9c595'
const coping = '#a9553f'

type Fences = NonNullable<HomeOptions['fences']>
// Low walls round the front garden of an estate house, with a gap at the path. The
// door stands 2.95 m from the left. `ends` closes the left and the right side.
const cap = '#9b8f7f'
const fore = (wide: number, ends = '', gap = 2.95, out = 2.6): Fences => [
  ['wall', [0.12, -out], [gap - 0.62, -out], 0.76, cap],
  ['wall', [gap + 0.62, -out], [wide - 0.12, -out], 0.76, cap],
  ...((ends.includes('l') ? [['wall', [0.12, 0.13 - out], [0.12, -0.4], 0.76, cap]] : []) as Fences),
  ...((ends.includes('r')
    ? [['wall', [wide - 0.12, 0.13 - out], [wide - 0.12, -0.4], 0.76, cap]]
    : []) as Fences),
]
// Rear garden: a fence on its left and along its end, and one on the right for the
// last home of a row.
const yard = (from: number, to: number, wide: number, last = false): Fences => [
  ['fence', [0.06, from + 0.06], [0.06, to]],
  ['fence', [0.06, to], [wide - 0.06, to]],
  ...((last ? [['fence', [wide - 0.06, from + 0.06], [wide - 0.06, to]]] : []) as Fences),
]
// Read off the straight-on fronts of 2016: a low store door with a small window
// over it, the front door and a wide window. The painter of the greens adds the
// meter cupboards.
const store = (at: number): Window => [at, 0.68, 0, 1.3]
const over = (at: number): Window => [at, 0.68, 1, 2.1, 0.56]
const stair = (at: number): Window => [at, 0.52, 1, 3.45, 0.86]
const estate = {
  type: 'estateRow',
  eaves: 5.1,
  ridge: 7.1,
  wall: 'brick:#a76c53',
  cover: 'concrete:#5b5148',
  crest: '#544a42',
  trim: '#e6e4dc',
  gutter: '#232424',
  sill: '#4d403a',
  lintel: 'brick:#77706c',
  doorLintel: true,
  overhang: 0.16,
  heads: [2.1, 4.78],
  tall: [1.2, 1.15],
  door: 2.95,
  doorStyle: 'tall',
  paint: '#e6e4dc',
  lower: [store(0.085), over(0.085), [0.73, 1.85, 2]],
  upperWindows: [
    [0.44, 0.55, 1],
    [0.73, 1.7, 2],
  ],
  walls: { left: {}, right: {} },
  garden: 'open',
  gardenWall: 'brick:#a0674f',
  plot: 2.6,
  paving: 'flags',
  bins: false,
} satisfies HomeChange & { type: 'estateRow' }

const semi = {
  type: 'baySemi',
  eaves: 5.2,
  wall: redBrown,
  upper: redBrown,
  sides: redBrown,
  quoins: false,
  cover: 'plain:#5a4a3c',
  crest: '#7a5a48',
  stackWall: redBrown,
  stackBand: 'brick:#7a5546',
  gutter: '#3a3632',
  bay: { top: 'roof', wide: 3, out: 0.62, lights: 3, apron: 'dash:#a69477' },
  upperWindows: [[0.15, 0.56, 1]],
  heads: [2.3, 4.85],
  tall: [1.45, 1.3],
} satisfies HomeChange & { type: 'baySemi' }

export default {
  tarmac: true,
  footway: 2.8,
  // Grass at both kerbs, cut by the drives. Trees of the verges are in
  // places/plans/goldingGreen.ts.
  verges: [
    [0, 1, 9, 17],
    [1, 1, 0.4, 25.5],
    [1, 1, 30, 40.8],
    [1, 1, 47.6, 67.6],
    [2, 1, 6.2, 7.4],
    [2, 1, 15, 22.5],
    [2, 1, 29.9, 45.4],
    [0, -1, 9, 12.7],
    [0, -1, 15.9, 17],
    [1, -1, 0.4, 20],
    [1, -1, 24.4, 32.2],
    [1, -1, 39.7, 47.6],
    [1, -1, 55, 62.4],
    [2, -1, 6, 20.5],
    [2, -1, 22, 38.6],
  ],
  // The first lamp and the pole of the view of 2017, read off against the houses,
  // and the two lamps further down on the other side.
  posts: [
    [1, -1, 31.4, 'lamp'],
    [1, -1, 55.8, 'pole'],
    [1, 1, 65.2, 'lamp'],
    [2, 1, 31.4, 'lamp'],
  ],
  // The survey of 2019 has cars at these places or within a car's length of them.
  parking: [
    [1, 34.6, 1.95, 2],
    [1, 51.6, 1.95, 4],
    [2, 18.8, 1.95, 1],
    [2, 17.2, -1.95, 0],
    [2, 25.4, -1.95, 6],
    [2, 31.6, -1.95, 3],
  ],
  homes: [
    // South-east side, 1 to 11.
    {
      ...semi,
      edge: 2,
      depth: 7.7,
      homes: [
        [
          'w173038861',
          'L',
          {
            ridge: 7.9,
            garden: 'hedge',
            drive: 'side',
            add: [{ at: [0.15, 5.95, 7.6, 9.8], wing: [2.2, 3, 'lean'] }],
          },
        ],
        [
          'w172660656',
          'R',
          {
            ridge: 7.9,
            garden: 'fence',
            drive: 'side',
            add: [{ at: [2.6, 5.4, 7.6, 8.7], wing: [2.1, 2.7, 'lean'] }],
          },
        ],
        [
          'w173038858',
          'L',
          {
            ridge: 7.9,
            depth: 7.8,
            walls: {
              rear: {
                lower: [],
                upper: [
                  [0.3, 1.25, 2],
                  [0.75, 0.8, 1],
                ],
              },
            },
            garden: 'wall',
            gardenWall: 'render:#eceae4',
            drive: 'side',
            paving: 'gravel',
            bay: { apron: 'dash:#8f8068' },
            add: [
              {
                at: [0.4, 5.9, 7.8, 9.1],
                wing: { eaves: 2.2, ridge: 2.9, roof: 'lean', walls: { front: {} } },
              },
            ],
          },
        ],
        [
          'w172660672',
          'R',
          {
            ridge: 7.9,
            depth: 7.8,
            roof: 'gable',
            loft: ['box'],
            garden: 'hedge',
            drive: 'side',
            bay: { apron: 'dash:#8f8068' },
            add: [{ at: [0.4, 6.2, 7.8, 10.8], wing: 3 }],
          },
        ],
        ['w173038860', 'L', { ridge: 7.8, sides: lighter, garden: 'fence', drive: 'side' }],
        [
          'w172660683',
          'R',
          {
            ridge: 7.8,
            sides: lighter,
            garden: 'hedge',
            drive: 'front',
            add: [{ at: [5.82, 7.2, 0.6, 8.3], wing: [2.2, 2.7, 'lean'] }],
          },
        ],
      ],
    },
    // North-west side, 2 to 16.
    {
      ...semi,
      edge: 0,
      depth: 8,
      homes: [
        [
          'w172660654',
          'L',
          { ridge: 8, garden: 'fence', drive: 'none', add: [{ at: [3.3, 5.5, 8.1, 10.9], wing: 2.5 }] },
        ],
        [
          'w173038161',
          'R',
          {
            ridge: 8,
            wall: lighter,
            upper: lighter,
            bay: { apron: 'render:#eceae4' },
            gutter: '#e2e0d8',
            garden: 'fence',
            gardenWall: paleYellow,
            drive: 'none',
            walls: {
              right: {
                lower: [[0.72, 0.8, 1]],
                upper: [
                  [0.49, 1.25, 1],
                  [0.66, 0.6, 1, 4.85, 0.75],
                ],
              },
            },
            add: [
              {
                at: [7, 12.9, 1, 5.6],
                wing: {
                  eaves: 2.8,
                  wall: 'brick:#935745',
                  trim: '#9a5a48',
                  walls: { front: { lower: [[0.22, 0.9, 1]], door: 0.42 } },
                },
              },
            ],
            fences: [
              ['fence', [8.75, -3.98], [13.25, -3.98], 1.05],
              ['wall', [13.4, -3.98], [13.4, 0.1], 0.95, coping],
              ['wall', [13.4, 0.1], [13.4, 6], 2.2, coping],
            ],
          },
        ],
        [
          'w172660676',
          'L',
          { ridge: 7.9, depth: 7.8, roof: 'gable', loft: ['box'], rear: 2.7, garden: 'hedge', drive: 'side' },
        ],
        [
          'w173038160',
          'R',
          {
            edge: 2,
            ridge: 7.9,
            depth: 7.8,
            rear: [
              [6, { eaves: 2.6, ridge: 3.5, roof: 'gable' }],
              [9, false],
            ],
            garden: 'fence',
            drive: 'side',
          },
        ],
        ['w172660663', 'L', { ridge: 7.7, depth: 7.8, rear: 2.7, garden: 'hedge', drive: 'side' }],
        [
          'w173038159',
          'R',
          {
            ridge: 7.7,
            depth: 7.8,
            rear: [2.4, 3.2],
            wall: 'brick:#7d5646',
            upper: 'brick:#7d5646',
            sides: 'brick:#7d5646',
            bay: { apron: 'render:#eceae4' },
            gutter: '#e2e0d8',
            porch: 'glazed',
            garden: 'wall',
            gardenWall: 'brick:#7d5646',
            drive: 'side',
            fences: [['wall', [6.45, 0.12], [8.9, 0.12], 2]],
          },
        ],
        [
          'w173038158',
          'L',
          {
            edge: 2,
            ridge: 8,
            side: 5.5,
            rear: 5.5,
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [2.3, 5, 8.3, 9.6], wing: [2.1, 2.8, 'lean'] }],
          },
        ],
        [
          'w172660678',
          'R',
          {
            ridge: 8,
            garden: 'wall',
            drive: 'side',
            add: [{ at: [0.2, 5.2, 8.3, 9.4], wing: [2.1, 2.8, 'lean'] }],
          },
        ],
      ],
    },
    // 2a. The upper floor stands over the south half, the long low range with the
    // garage runs from the road to the back.
    {
      type: 'buffHouse',
      // The path and the drive meet the slanting footway a little further out.
      footway: 5.4,
      edge: [2, 4],
      eaves: 5,
      ridge: 7.2,
      depth: 8.3,
      main: [0.6, 11.3],
      side: [2.6, 3.4, 'lean'],
      front: { eaves: 2.6, ridge: 3.9, roof: 'gable', garage: true },
      rear: [2.6, 3.8, 'gable'],
      door: 6.2,
      lower: [
        [0.12, 1.3, 2],
        [0.3, 1.3, 2],
      ],
      upperWindows: [
        [0.13, 1.2, 2],
        [0.32, 0.65, 1],
        [0.48, 1.2, 2],
      ],
      garden: 'open',
      drive: 'garage',
      paving: 'block',
      homes: [['w172660653', 'L']],
    },
    // 29 to 33, 35 to 41 and 43 to 47, around the lawn east of the flats.
    {
      ...estate,
      road: 'w458722200',
      homes: [
        [
          'w172659381',
          'LLL',
          {
            edge: 3,
            depth: 7.25,
            each: {
              0: {
                bins: true,
                add: [{ at: [0.1, 6.7, 7.3, 9.6], wing: 2.7 }],
                fences: [...fore(6.78, 'l'), ...yard(9.6, 14.5, 6.78)],
              },
              1: {
                add: [{ at: [0, 3.7, 7.3, 9.6], wing: 2.7 }],
                fences: [...fore(6.78, 'l'), ...yard(9.6, 14.5, 6.78)],
                paint: '#5c2226',
                doorStyle: 'fan',
              },
              2: { fences: [...fore(6.78, 'lr'), ...yard(7.3, 14.5, 6.78, true)] },
            },
          },
        ],
        [
          'w172659400',
          'LLLL',
          {
            edge: 2,
            depth: 7.7,
            each: {
              // The end house of 2016 has a stair window and no window over its store.
              0: {
                lower: [store(0.085), [0.73, 1.85, 2]],
                upperWindows: [stair(0.085), [0.44, 0.55, 1], [0.73, 1.7, 2]],
                fences: [...fore(6.7, 'l'), ...yard(7.8, 15, 6.7)],
              },
              1: { bins: true, fences: [...fore(6.7, 'l'), ...yard(7.8, 15, 6.7)] },
              2: {
                add: [{ at: [3.6, 6.6, 7.7, 9], wing: 2.5 }],
                fences: [...fore(6.7, 'l'), ...yard(9, 15, 6.7)],
                paint: '#5c2226',
                doorStyle: 'half',
              },
              3: {
                add: [{ at: [0.8, 3.4, 7.7, 10], wing: 2.6 }],
                // The footpath cuts the corner of this garden.
                fences: [...fore(4.3, 'lr'), ...yard(7.8, 15, 6.7, true)],
              },
            },
          },
        ],
        [
          'w172659401',
          'LLL',
          {
            edge: 1,
            depth: 7.55,
            // The footpath runs along these doors, so nothing stands before them.
            plot: 0.7,
            each: {
              0: { fences: [...yard(7.6, 15, 6.67)] },
              1: {
                add: [{ at: [0.1, 6.67, 7.55, 10.4], wing: [2.5, 3.5, 'lean'] }],
                fences: [...yard(10.4, 15, 6.67)],
              },
              2: {
                bins: true,
                add: [{ at: [0, 6.55, 7.55, 10.4], wing: [2.5, 3.5, 'lean'] }],
                fences: [...yard(10.4, 15, 6.67, true)],
                paint: '#26384d',
                doorStyle: 'half',
              },
            },
          },
        ],
      ],
    },
    // 28 and 26 run on into the flats, 32 and 30 stand apart, 42 joins the next block.
    {
      ...estate,
      road: 'w4196879',
      homes: [
        [
          'w173042224',
          'L',
          {
            edge: 3,
            depth: 6.9,
            lower: [store(0.095), over(0.095), [0.76, 1.6, 2]],
            upperWindows: [
              [0.5, 0.55, 1],
              [0.78, 1.5, 2],
            ],
            fences: fore(5.89),
          },
        ],
        [
          'w173042226',
          'L',
          {
            edge: 3,
            depth: 6.9,
            add: [{ at: [1.2, 6.8, 6.8, 9.6], wing: [2.2, 3, 'lean'] }],
            fences: fore(7.32, 'lr'),
            paint: '#5c2226',
            doorStyle: 'half',
          },
        ],
        [
          'w172660670',
          'L',
          { edge: 0, depth: 6.47, add: [{ at: [5.4, 7.15, 6.6, 9.4], wing: 2.4 }], fences: fore(7.45, 'l') },
        ],
        [
          'w173038163',
          'R',
          {
            edge: 0,
            depth: 6.47,
            door: 2.6,
            lower: [store(0.1), over(0.1), [0.77, 1.5, 2]],
            upperWindows: [
              [0.47, 0.55, 1],
              [0.77, 1.5, 2],
            ],
            rear: [5, 6.2, 'hip'],
            paint: '#26384d',
            doorStyle: 'half',
          },
        ],
        [
          'w173038164',
          'L',
          { edge: 0, depth: 6.8, fences: [...fore(8.16, 'lr'), ...yard(6.9, 12, 8.16, false)] },
        ],
      ],
    },
    // 73 to 79 on the south side of the green.
    {
      ...estate,
      road: 'w4196878',
      edge: 2,
      homes: [
        [
          'w173042212',
          'L',
          {
            ridge: 7,
            depth: 7,
            fences: [
              ['wall', [3.57, -2.6], [6.08, -2.6], 0.76, cap],
              ['fence', [0.6, 6.9], [0.6, 12.5]],
              ['fence', [0.6, 12.5], [6.14, 12.5]],
            ],
          },
        ],
        [
          'w173042220',
          'L',
          {
            ridge: 7,
            depth: 7,
            paint: '#5c2226',
            doorStyle: 'half',
            fences: [...fore(6.84, 'l'), ...yard(6.8, 12.5, 6.84, true)],
          },
        ],
        ['w173042209', 'L', { depth: 7.5, fences: [...fore(6.39, 'l'), ...yard(8.1, 14, 6.39)] }],
        [
          'w173042219',
          'L',
          {
            depth: 7.5,
            paint: '#2b4537',
            doorStyle: 'half',
            fences: [...fore(4.2, 'lr'), ...yard(8.1, 14, 6.64, true)],
          },
        ],
      ],
    },
    // The council's garages on the service road and the old sheds behind Coleridge Road.
    {
      type: 'garage',
      road: 'w4196877',
      eaves: 2.2,
      ridge: 2.2,
      wall: 'brick:#a0604a',
      trim: '#d9d7cf',
      homes: [['w172660673', 'CCCCCC', { edge: 1 }]],
    },
    {
      type: 'garage',
      road: 'w4196877',
      edge: 3,
      eaves: 3,
      ridge: 3,
      depth: 7,
      rear: { eaves: 2.2, walls: { left: {}, right: {}, rear: {} } },
      walls: { left: {}, right: {}, rear: {} },
      wall: 'render:#b9b2a2',
      doorStyle: 'plank',
      homes: [['w172660682', 'R']],
    },
  ],
} satisfies StreetStudy
