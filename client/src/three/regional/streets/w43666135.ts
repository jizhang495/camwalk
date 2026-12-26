import type { Outrigger } from '../homeTerraceTypes'
import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cavendish Road between Wetenhall Road and Cavendish Place: 111 to 125A on the west side, 72
// to 96 on the east side and 127 to 133 beyond the bend. Also 3 to 11 and 15 Wetenhall Road and
// the sheds of the railway yard. Left is the lower number on the west side and the higher one on
// the east side.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019: eaves, ridges, party
// lines, chimneys, box lofts and the rooms behind each house. The survey shows 84 to 94 as a row
// of 29 m which stands in line with 76 to 82. The map draws it 6 m shorter and a metre nearer to
// the road, so it is lengthened to the north here and set back by 0.65 m.
// Seen in photographs of houses offered for sale: the fronts of 113 to 119 and the backs of 111
// to 119, 3 to 9 Wetenhall Road from the street, from above and from the garden of no. 3 (2025).
// The site plan of the application for 3 Wetenhall Road shows the open path between 84 and 82
// and the passage between 80 and 78.
// Estimated: the fronts of 72 to 96, 111, 121 to 133, 125A and 127A Cavendish Road and of 11 and
// 15 Wetenhall Road after their neighbours, nearly all door colours, and the finishes of the sheds.

const gault = 'gault:#a8977a',
  sooty = 'gault:#988868',
  warm = 'gault:#b3a27f',
  yellow = 'gault:#cdb587',
  buff = 'gault:#c3ae83'
const white = 'render:#e8e4d8',
  red = 'brick:#9c5a43'
const redWall = 'brick:#8d5b4b',
  gaultWall = 'gault:#b5a077',
  boards = '#9a8264',
  coping = '#a39378'

/** Rooms behind the side of the front door, half of a gable shared with the next home. */
const half = (side: 'left' | 'right', two: number, one = 0, about: Outrigger = {}): Outrigger => ({
  side,
  two,
  one,
  wide: 2.4,
  roof: 'shed',
  eaves: 5,
  ridge: 7,
  low: 2.4,
  ...about,
})

// White canted bay under a slate hip, two sashes above, plain white lintels.
const bayed = {
  type: 'lintelRow',
  heads: [2.46, 5.22],
  tall: [1.6, 1.6],
  lower: [],
  upperWindows: [
    [0.2, 0.86, 1],
    [0.69, 0.86, 1],
  ],
  bay: {
    shape: 'canted',
    storeys: 1,
    wide: 2.4,
    out: 0.65,
    top: 'hip',
    lights: 2,
    pier: 0.16,
    base: white,
    brick: white,
    paint: '#eceae2',
  },
  lintel: white,
  sill: '#e4e0d4',
  wall: gault,
  sides: gault,
  stackWall: 'gault:#94845f',
  stackRows: 1,
  pots: 5,
  stackHigh: 1,
  potColour: '#b98f63',
  trim: '#3a3a38',
  gutter: '#26282a',
  overhang: 0.16,
  garden: 'wall',
  divider: 'wall',
  gardenWall: redWall,
  screen: true,
  drive: 'none',
} satisfies HomeChange & { type: 'lintelRow' }

// The same with thin red courses and red bricks beside the doors.
const wetenhall = {
  ...bayed,
  road: 'w3959584',
  edge: 3,
  eaves: 5.9,
  ridge: 8.15,
  depth: 7.4,
  heads: [2.5, 5.36],
  band: red,
  bandAt: [4.15, 5.66],
  bandHigh: [0.09, 0.16],
  bandOn: 'front',
  crest: '#94543f',
  potColour: '#b5553a',
  stackHigh: 1.15,
  pots: 6,
  upperWindows: [
    [0.24, 0.8, 1],
    [0.7, 0.8, 1],
  ],
  patches: [
    [0.045, 0.3, 0.1, 2.5, red],
    [0.345, 0.26, 0.1, 2.5, red],
  ],
} satisfies HomeChange & { type: 'lintelRow' }

const infill = {
  type: 'infill',
  wall: buff,
  cover: 'concrete:#5b4f49',
  frame: '#ecebe4',
  gutter: '#35383a',
  porch: 'hood',
  drive: 'front',
  garden: 'open',
} satisfies HomeOptions & { type: 'infill' }

const shed = {
  type: 'shed',
  wall: 'zinc:#8d9490',
  cover: 'zinc:#9aa09c',
  trim: '#7d837f',
  gutter: '#7d837f',
  paint: '#6f7773',
  doorStyle: 'none',
} satisfies HomeOptions & { type: 'shed' }

export default {
  footway: 1.5,
  tarmac: true,
  // Estimated places. The road has timber poles and no trees.
  posts: [
    [0, -1, 20.6, 'pole'],
    [0, 1, 36.7, 'pole'],
    [0, -1, 62.6, 'lamp'],
  ],
  // Both sides stood full of cars in the survey and in the photograph.
  parking: [
    [0, 14, 1.95, 4],
    [0, 21, 1.95, 1],
    [0, 31.5, 1.95, 6],
    [0, 42.5, 1.95, 2],
    [0, 52, 1.95, 0],
    [0, 28, -1.95, 5],
    [0, 38.5, -1.95, 3],
    [0, 45, -1.95, 1],
    [0, 55, -1.95, 6],
  ],
  homes: [
    // 111 to 119. The first home is broader and three storeys high at the back.
    {
      ...bayed,
      edge: 0,
      eaves: 5.8,
      ridge: 8.1,
      depth: 7.5,
      homes: [
        [
          'w133494112',
          'LRLRL',
          {
            at: [6.8, 11.3, 15.8, 20.3],
            each: {
              0: {
                paint: '#37474f',
                wall: sooty,
                walls: { left: { lower: [], upper: [] } },
                door: 1.3,
                upperWindows: [
                  [0.19, 0.86, 1],
                  [0.72, 0.86, 1],
                ],
                loft: ['box'],
                outrigger: { side: 'left', wide: 5, two: 3.4, one: 1.6, roof: 'flat', eaves: 7.7, wall: warm },
                gardenWall: gaultWall,
              },
              1: { paint: '#26282a', sill: '#3b3b39', outrigger: half('right', 3.4, 1.7) },
              2: { paint: '#2f7a3f', wall: warm, outrigger: half('left', 3.4, 1.7) },
              3: {
                paint: '#2f6b41',
                gardenWall: gaultWall,
                outrigger: half('right', 3.4, 1.7, { wall: 'gault:#b38a62' }),
              },
              4: {
                paint: '#9db4bb',
                wall: yellow,
                gardenWall: gaultWall,
                outrigger: half('left', 3.4, 1.7, { wall: 'render:#dedbd2' }),
              },
            },
          },
        ],
      ],
    },
    // 121 to 125
    {
      ...bayed,
      edge: 0,
      eaves: 6.1,
      ridge: 8.4,
      depth: 7.5,
      heads: [2.5, 5.45],
      homes: [
        [
          'w133494110',
          'RLR',
          {
            at: [4.8, 9.5],
            each: {
              0: { paint: '#5a2c30', loft: ['box'], outrigger: half('right', 3, 1.4) },
              1: { paint: '#2b3a4e', wall: sooty, outrigger: half('left', 3, 1.4), gardenWall: gaultWall },
              2: {
                paint: '#e0ded5',
                wall: warm,
                loft: ['light'],
                outrigger: { side: 'right', wide: 2.7, two: 3.4, eaves: 5.6, ridge: 6.8, roof: 'gable' },
              },
            },
          },
        ],
      ],
    },
    // 94 to 84
    {
      ...bayed,
      edge: 2,
      eaves: 5.8,
      ridge: 8.2,
      depth: 7.4,
      stretch: [3.9, 0],
      // Any further back and the kit takes the mapped front of 96 for a wall before the first window.
      setBack: 0.65,
      homes: [
        [
          'w133496581',
          'RLRLRL',
          {
            each: {
              // The two walls by hand: the outlines of 94 and 96 overlap where the row runs on.
              0: {
                paint: '#3d5a4b',
                outrigger: half('right', 3.6, 3.4),
                garden: 'open',
                fences: [
                  ['wall', [-1, -1.25], [2.9, -1.24], 0.7, '#dcd8cb'],
                  ['wall', [4.1, -1.24], [4.45, -1.24], 0.7, '#dcd8cb'],
                ],
              },
              1: {
                paint: '#1f2a3c',
                wall: warm,
                outrigger: half('left', 3.6, 3.4),
                gardenWall: gaultWall,
              },
              2: { paint: '#7b2f2c', wall: sooty, outrigger: half('right', 3.6, 3.4), loft: ['light'] },
              3: { paint: '#2a2c2e', outrigger: half('left', 3.6, 3.4) },
              4: {
                paint: '#c9c6b8',
                wall: warm,
                outrigger: half('right', 3.6, 3.4),
                gardenWall: gaultWall,
              },
              // Beside the open path to the back gardens.
              5: {
                paint: '#38546b',
                outrigger: half('left', 3.6, 3.4),
                screen: false,
                garden: 'open',
                fences: [
                  ['wall', [1.48, -0.96], [4.35, -0.94], 0.82, '#dcd8cb'],
                  ['wall', [4.33, -0.8], [4.33, -0.05], 0.82, '#dcd8cb'],
                ],
              },
            },
          },
        ],
      ],
    },
    // 82 to 76. An arched passage to the back gardens runs through the second.
    {
      ...bayed,
      edge: 2,
      eaves: 5.6,
      ridge: 7.9,
      depth: 7,
      heads: [2.4, 5.02],
      homes: [
        [
          'w133496586',
          'RLRL',
          {
            each: {
              0: {
                paint: '#2c4438',
                outrigger: half('right', 4, 3.4, { ridge: 6.7, eaves: 4.8 }),
                screen: false,
                garden: 'open',
                fences: [
                  ['wall', [0.14, -1.85], [3.53, -1.8], 0.82, '#dcd8cb'],
                  ['wall', [0.14, -1.7], [0.14, -0.05], 0.82, '#dcd8cb'],
                ],
              },
              1: {
                paint: '#53373f',
                wall: warm,
                bay: { at: 0.53, wide: 2.1 },
                passage: [0.89, 0.92, 'arch'],
                storePaint: '#3c4a44',
                outrigger: half('left', 4, 3.4, { ridge: 6.7, eaves: 4.8 }),
              },
              2: {
                paint: '#dcd9ce',
                wall: sooty,
                gardenWall: gaultWall,
                outrigger: half('right', 4, 3.4, { ridge: 6.7, eaves: 4.8 }),
              },
              3: { paint: '#29496a', outrigger: half('left', 4, 3.4, { ridge: 6.7, eaves: 4.8 }) },
            },
          },
        ],
      ],
    },
    // 74 and 72, the older pair on the corner. The range behind, once a dairy, is 1 Wetenhall Road.
    {
      ...bayed,
      edge: 4,
      eaves: 5.3,
      ridge: 7.7,
      depth: 7,
      heads: [2.36, 4.72],
      tall: [1.5, 1.45],
      wall: sooty,
      sides: sooty,
      bay: false,
      lower: [[0.68, 0.95, 1]],
      homes: [
        [
          'w133496588',
          'RL',
          {
            at: [4.2],
            each: {
              0: {
                paint: '#33413a',
                rear: [
                  [4, [4.9, 6.5, 'gable']],
                  [9, 2.5],
                ],
              },
              1: {
                paint: '#4b2d2a',
                flank: 'wall',
                screen: false,
                gardenWall: gaultWall,
                walls: { right: { lower: [[0.36, 0.95, 1]], upper: [[0.36, 0.9, 1]] } },
                rear: [
                  [
                    4,
                    {
                      eaves: 4.9,
                      ridge: 6.5,
                      roof: 'gable',
                      walls: { right: { lower: [[0.6, 0.9, 1]], upper: [[0.6, 0.85, 1]] } },
                    },
                  ],
                  [
                    9,
                    {
                      eaves: 4.7,
                      ridge: 5.7,
                      roof: 'gable',
                      paint: '#2d3f4c',
                      walls: { right: { door: 0.3, lower: [[0.72, 0.9, 1]], upper: [[0.5, 0.85, 1]] } },
                    },
                  ],
                ],
                fences: [['wall', [4.2, 14.7], [4.2, 26.4], 1.9, coping]],
              },
            },
          },
        ],
      ],
    },
    // 96, a newer end house with one long slope to the back and a converted garage.
    {
      ...infill,
      edge: 2,
      wall: warm,
      eaves: 5.6,
      ridge: 8,
      depth: 10.9,
      ridgeAt: 4,
      rearEaves: 4.2,
      stretch: [0.7, -2.6],
      cover: 'slate:#66686c',
      lintel: white,
      lower: [[0.68, 1.5, 2]],
      upperWindows: [
        [0.25, 0.85, 1],
        [0.7, 1.2, 2],
      ],
      garden: 'wall',
      drive: 'none',
      gardenWall: gaultWall,
      homes: [
        [
          'w133496584',
          'L',
          {
            paint: '#e3e1d8',
            garden: 'open',
            screen: false,
            add: [
              { at: [0, 4.7, 10.9, 14.6], wing: [2.6, 3.7, 'lean'] },
              {
                at: [-1.8, 0, 11.4, 21.5],
                wing: {
                  eaves: 2.5,
                  ridge: 3.3,
                  roof: 'gable',
                  walls: { left: { lower: [[0.4, 1.1, 2]] }, right: { lower: [[0.7, 1.1, 2]] }, front: {} },
                },
              },
            ],
            // A gate beside 94, and boards behind it and across the end of the garden.
            fences: [
              ['wall', [-1.7, 21.5], [-1.7, 28.6], 1.9, coping],
              ['wall', [-1.7, -1.7], [-1.7, 11.35], 0.7, '#dcd8cb'],
              ['wall', [-1.58, -1.82], [0.35, -1.82], 0.7, '#dcd8cb'],
              ['wall', [1.55, -1.82], [4.75, -1.81], 0.7, '#dcd8cb'],
              ['fence', [4.7, 0.6], [5.8, 0.6], 1.8, boards],
              ['fence', [4.7, 13], [5.9, 13], 1.8, boards],
              ['fence', [-1.7, 28.6], [5.9, 28.9], 1.8, boards],
            ],
          },
        ],
      ],
    },
    // 125A, set back behind a space for a car.
    {
      ...infill,
      edge: 0,
      eaves: 5.3,
      ridge: 7.6,
      depth: 8,
      cover: 'concrete:#584a42',
      upperWindows: [
        [0.2, 1.1, 2],
        [0.72, 1.5, 2],
      ],
      lower: [[0.7, 1.8, 3]],
      homes: [
        [
          'w133494113',
          'L',
          {
            door: 2.2,
            paint: '#6d7f86',
            drive: 'full',
            paving: 'tarmac',
            add: [{ at: [0.5, 8.3, 8, 10], wing: [2.3, 3, 'lean'] }],
          },
        ],
      ],
    },
    // 127A on the private drive and 133 beside the path to Leah Manning Close, narrow twins.
    {
      ...infill,
      edge: 3,
      eaves: 5.5,
      ridge: 8,
      depth: 7.8,
      lower: [[0.68, 1.6, 2]],
      upperWindows: [
        [0.22, 0.8, 1],
        [0.68, 1.6, 2],
      ],
      homes: [
        [
          'w133494114',
          'R',
          {
            road: 'w3959581',
            plot: 4.5,
            paint: '#4a5a4e',
            rear: [2.5, 3.8, 'lean'],
            paving: 'gravel',
          },
        ],
        [
          'w133494120',
          'L',
          {
            road: 'w1113762758',
            paint: '#39404a',
            rear: [2.9, 5, 'lean'],
            flank: 'fence',
            fences: [
              ['wall', [5.9, 7.8], [5.9, 21], 1.8, coping],
              ['fence', [0, 21], [5.9, 21], 1.8, boards],
            ],
          },
        ],
      ],
    },
    // 127 to 131, three homes under one hipped roof.
    {
      type: 'councilPlain',
      edge: 7,
      road: 'w1113762758',
      wall: buff,
      sides: buff,
      cover: 'plain:#6a5248',
      crest: '#7a4c3d',
      eaves: 5.6,
      ridge: 7.8,
      depth: 7.3,
      lintel: 'brick:#93594a',
      porch: 'hood',
      stackWall: buff,
      pots: 4,
      gutter: '#35383a',
      screen: true,
      drive: 'front',
      gardenWall: redWall,
      stretch: [0, -2.4],
      rear: false,
      homes: [
        [
          'w133494122',
          'LRL',
          {
            at: [4.7, 9.5],
            each: {
              0: {
                paint: '#28452f',
                garden: 'hedge',
                add: [{ at: [1.9, 4.7, 7.3, 11.2], wing: [2.6, 3.7, 'lean'] }],
              },
              1: { paint: '#e6e4db', garden: 'open', paving: 'block' },
              2: {
                screen: false,
                fences: [['fence', [4.67, 0.06], [8.65, 0.06], 1.8, boards]],
                paint: '#7a2b2b',
                garden: 'wall',
                add: [{ at: [0, 2.5, 7.3, 11.2], wing: [2.6, 3.7, 'lean'] }],
              },
            },
          },
        ],
      ],
    },
    // 3 Wetenhall Road, about 1935.
    {
      type: 'quoinedSemi',
      edge: 3,
      road: 'w3959584',
      homes: [
        [
          'w133497707',
          'L',
          {
            eaves: 5.4,
            ridge: 7.3,
            depth: 7.2,
            wall: 'gault:#d2bf97',
            quoins: 'brick:#8f5a48',
            jambs: 'brick:#8f5a48',
            cover: 'plain:#6b5a4c',
            crest: '#a5583f',
            frame: '#2c2724',
            trim: '#2c2724',
            gutter: '#2c2724',
            sill: '#2c2724',
            glazing: 'plain',
            porch: 'arch',
            ring: 'brick:#8f5a48',
            door: 1.25,
            doorStyle: 'half',
            paint: '#1f1f1f',
            bay: { shape: 'bow', wide: 2.3, out: 0.5, top: 'flat', lights: 5, fascia: '#232323' },
            hood: '#232323',
            upperWindows: [
              [0.2, 0.95, 2],
              [0.67, 1.7, 3],
            ],
            stack: 'middle',
            stackWall: 'gault:#c5b28a',
            pots: 0,
            rear: 2.9,
            garden: 'open',
            railFoot: 0,
            drive: 'none',
            screen: false,
            // Railings with a gap at the door. They turn back beside the open path to the gardens.
            fences: [
              ['rail', [-0.75, -2.19], [0.72, -2.2], 0.92],
              ['rail', [1.78, -2.2], [7.55, -2.24], 0.92],
              ['rail', [7.55, -2.14], [7.55, 0.85], 0.92],
              ['rail', [-0.72, -2.1], [-0.72, 0.7], 0.92],
              ['fence', [6.78, 0.94], [7.6, 0.94], 1.8, '#2b2a29'],
            ],
            add: [
              {
                at: [3.6, 6.6, 8.6, 11.6],
                wing: { eaves: 2.1, ridge: 3.1, roof: 'hip', glazed: true },
              },
            ],
          },
        ],
      ],
    },
    // 5 to 11 Wetenhall Road. No. 11 is taken as the mirror image of no. 9, whose rooms behind it shares.
    {
      ...wetenhall,
      homes: [
        [
          'w430813482',
          'R',
          {
            paint: '#2c4a6e',
            walls: { left: { lower: [], upper: [] } },
            stack: 'far',
            pots: 4,
            garden: 'open',
            screen: false,
            fences: [
              ['wall', [0.14, -2.4], [3.47, -2.45], 0.86, '#a98a74'],
              ['wall', [0.14, -2.25], [0.14, -0.05], 0.7, '#a98a74'],
            ],
            outrigger: half('right', 4.6, 1.8, { eaves: 5.6, ridge: 6.9, wide: 2.6 }),
          },
        ],
        [
          'w430813506',
          'L',
          {
            paint: '#8fa9b5',
            loft: ['box', 'lights'],
            outrigger: half('left', 4.6, 1.8, { eaves: 5.6, ridge: 6.9, wide: 2.6 }),
          },
        ],
        [
          'w430813542',
          'R',
          {
            paint: '#34493f',
            loft: ['box', 'light'],
            stack: 'far',
            outrigger: half('right', 4.6, 1.8, { eaves: 5.6, ridge: 7, wide: 2.6 }),
          },
        ],
        [
          'w133497710',
          'L',
          {
            paint: '#6d3336',
            loft: ['box'],
            stack: 'far',
            walls: { right: { lower: [], upper: [] } },
            outrigger: half('left', 4.6, 1.8, { eaves: 5.6, ridge: 7, wide: 2.6 }),
          },
        ],
      ],
    },
    // 15 Wetenhall Road, narrow and long. The low box beside it is the substation of the site plan.
    {
      ...bayed,
      edge: 5,
      road: 'w3959584',
      eaves: 6,
      ridge: 8.2,
      depth: 5.8,
      bay: false,
      lower: [[0.68, 0.95, 1]],
      screen: false,
      homes: [
        [
          'w133497729',
          'L',
          {
            paint: '#2e3d52',
            stack: 'far',
            rear: [5.6, 6.8, 'gable'],
            add: [
              {
                at: [-3.8, -0.4, 1.6, 5.2],
                wing: {
                  eaves: 2.5,
                  walls: { front: { lower: [[0.5, 2.2, 0]] }, left: {}, right: {}, rear: {} },
                },
              },
            ],
          },
        ],
      ],
    },
    // Railway yard, seen over its fence.
    {
      ...shed,
      edge: 0,
      road: 'w1185838769',
      homes: [
        ['w374933427', 'C', { eaves: 3.2, ridge: 5, walls: { left: { lower: [[0.5, 3.4, 0]] } } }],
        ['w374933426', 'C', { eaves: 3.1, ridge: 4.3, edge: 3 }],
        ['w1337816005', 'C', { eaves: 2.6, ridge: 2.6, wall: 'zinc:#5d6f63', cover: 'zinc:#74807a' }],
        [
          'w1337816006',
          'C',
          { stretch: [0, 0.3], eaves: 2.6, ridge: 2.6, wall: 'zinc:#4d6274', cover: 'zinc:#74807a' },
        ],
        ['w1337816007', 'C', { eaves: 2.6, ridge: 2.6, wall: 'board:#7f8a82', doorStyle: 'plank' }],
        [
          'w1185838766',
          'C',
          {
            stretch: [0.1, 0.1],
            eaves: 2.2,
            ridge: 2.2,
            wall: 'zinc:#4c6350',
            cover: 'zinc:#4c6350',
            doorStyle: 'plank',
            paint: '#46604b',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
