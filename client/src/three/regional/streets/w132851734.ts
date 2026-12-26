import type { HomeRow, WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Montreal Square, Montreal Road, Brookfields, the west end of Natal Road and the
// east end of the terrace on the south side of Mill Road.
//
// Montreal Square: the Cambridge Housing Society built these pairs in the late 1920s.
//
// Roofs and the low parts behind them are measured on the Environment Agency 1
// m height survey flown on 11 December 2019. The openings follow
// https://www.geograph.org.uk/photo/7620152 of October 2023, when the walls were
// still yellow gault: no bays, two windows close together above each
// ground-floor window, a tall and a small one in the flank, dark eaves and the
// doors at the outer ends. Photographs 5538526 of 2017 and 7938744 and 7938745
// of December 2024 agree. The last two show the pairs being insulated, some
// already in a pale yellow render. The pairs here were in scaffold then, so
// their finish is taken from the others.
//
// 1 and 2 were still brick on 11 December 2024 (photograph 7938744) with 3 to 6 in
// scaffold, so those two stay gault here. Photograph 7620146 of October 2023 and
// 5538524 of September 2017 show the hedges and the small panes of the north side.
//
// Gardens, door colours and rear windows are estimates.
//
// The other streets. Roofs and rear wings are measured in the same survey.
// - Mill Road, 15 homes of one build: https://www.geograph.org.uk/photo/4891939
//   (26 March 2016) shows the two blocks in the middle, 6923008 (2020) the row
//   from the east. The doors of the last three homes are an estimate.
// - Brookfields: https://www.geograph.org.uk/photo/1866635 (1 May 2010), 6923008 and
//   https://www.geograph.org.uk/photo/776689 (25 April 2008). The pair at the west end
//   of the north side had a hip at its east end in 2010 and a gable in the survey.
//   One of the cottages on the south side was painted pale grey then, the next one had
//   a white hood with a pediment. The west home of the second pair on the
//   north side had a white glazed porch. The map leaves too little garden for it, so it
//   is a boarded one here.
// - Montreal Road: https://www.geograph.org.uk/photo/6767036 (1 March 2021) shows 3 to
//   5 and the gable of 1 Natal Road, https://www.geograph.org.uk/photo/5538536
//   (16 September 2017) and 3229202 (17 November 2012) show 6 and 7. The gable of 1A is
//   seen in 776689. No photograph of 1B or its neighbour to the south was found: their
//   fronts are estimates.
// - 8 to 11 Montreal Road: planning report 14/1649/FUL of 2015 gives buff brick,
//   slate, chimneys, timber-clad dormers behind, eaves of 4.8 and ridges of 7.9 m, and 5 m for
//   the end house. They stand 4.7 m east of their outlines in the survey. Doors and
//   windows are estimates.
// - Natal Road: https://www.geograph.org.uk/photo/6755411 (February 2021) shows the pair with
//   the larch extension, which was built after the survey. Its width and depth
//   are estimates. So is the south front of 1 Natal Road.
const flank = {
  right: {
    right: {
      upper: [
        [0.54, 0.88, 2],
        [0.83, 0.5, 1],
      ],
    },
  },
  left: {
    left: {
      upper: [
        [0.46, 0.88, 2],
        [0.17, 0.5, 1],
      ],
    },
  },
} satisfies Record<string, { left?: WallPlan; right?: WallPlan }>

const millRoad = 'w143755556'
const brookfields = 'w4241929'
const montrealRoad = 'w4196816'
const natalRoad = 'w4196821'

/** One build of 15 homes. The rooms behind them stand in pairs beside the doors. */
const millRow = {
  type: 'redBayRow',
  road: millRoad,
  edge: 1,
  trim: '#6b6257',
  wall: 'gault:#b1a68a',
  sides: 'gault:#a49a80',
  gardenWall: 'gault:#a49a80',
  bandAt: [2.86, 4.42],
  bandHigh: [0.24, 0.16],
  upperWindows: [
    [0.26, 0.85, 1],
    [0.72, 0.85, 1],
  ],
  stackWall: 'gault:#aca184',
  potColour: '#a8583f',
} satisfies Omit<HomeRow, 'homes'>

/** Low rooms across the back of a house of this width. */
const garden = (wide: number): NonNullable<HomeRow['add']>[number] => ({ at: [0, wide, 9.6, 13.4], wing: 3.1 })

/** Houses 4, 3 and 2 of the scheme behind Montreal Road. Two timber-clad dormers face the gardens. */
const newBuff = {
  type: 'infill',
  road: 'w596204383',
  edge: 0,
  stretch: [0, 0, 4.7],
  eaves: 4.9,
  ridge: 7.9,
  depth: 9.6,
  cover: 'slate:#5f6166',
  wall: 'gault:#beab87',
  glazing: 'plain',
  porch: 'hood',
  doorStyle: 'half',
  stack: 'far',
  stackWall: 'gault:#beab87',
  pots: 2,
  lower: [[0.68, 1.6, 2]],
  upperWindows: [
    [0.2, 0.9, 1],
    [0.68, 1.4, 2],
  ],
  rearDormers: [
    [0.28, 1.1, 2],
    [0.72, 1.1, 2],
  ],
  dormerWall: 'plank:#a78360',
  // The set-back opens the mapped outline for walkers, since the houses end 4.4 m before its back.
  setBack: 0.01,
  drive: 'full',
  paving: 'block',
  garden: 'open',
} satisfies Omit<HomeRow, 'homes'>

export default {
  // No pavement: the gardens begin behind a strip of grass beside the narrow roadway.
  footway: 0,
  parking: [
    [0, 38, -0.95, 1],
    [9, 12, -0.95, 5],
  ],
  homes: [
    {
      type: 'councilPlain',
      eaves: 5.4,
      ridge: 8,
      cover: 'concrete:#57483f',
      crest: '#4d423b',
      trim: '#3a3836',
      glazing: 'plain',
      lower: [[0.62, 1.15, 2]],
      upperWindows: [
        [0.47, 0.88, 2],
        [0.76, 0.88, 2],
      ],
      stackWall: 'gault:#a59871',
      pots: 3,
      garden: 'open',
      bins: false,
      paving: 'gravel',
      homes: [
        // West side, from the lane.
        ['w430376222', 'L', { edge: 0, depth: 7.1, paint: '#2a2c2e', drive: 'front', walls: flank.left }],
        [
          'w132851725',
          'R',
          {
            edge: 0,
            depth: 7.1,
            paint: '#7c2528',
            walls: flank.right,
            add: [{ at: [1.4, 5, 7.1, 11], wing: 2.4 }],
          },
        ],
        [
          'w430376600',
          'L',
          {
            edge: 0,
            depth: 7.3,
            paint: '#e8e7e1',
            walls: flank.left,
            add: [{ at: [4.2, 5.5, 7.3, 10.3], wing: 2.1 }],
          },
        ],
        [
          'w132851730',
          'R',
          {
            edge: 0,
            depth: 7.3,
            walls: flank.right,
            add: [
              { at: [0.1, 1.4, 7.3, 10.3], wing: 2.1 },
              { at: [3.9, 5.5, 7.3, 9], wing: 2.8 },
            ],
          },
        ],
        // South-west corner.
        ['w132851726', 'R', { edge: 1, depth: 7.8, walls: flank.right }],
        [
          'w430376246',
          'L',
          { edge: 1, depth: 7.8, walls: flank.left, add: [{ at: [0.9, 5.1, 7.8, 11.8], wing: 2.3 }] },
        ],
      ],
    },
    // Montreal Square, north side from the west: 6 and 5, 4 and 3, 2 and 1.
    {
      type: 'councilPlain',
      edge: 3,
      eaves: 5.7,
      ridge: 8.2,
      depth: 7.7,
      cover: 'concrete:#57483f',
      crest: '#6a5a4a',
      trim: '#3a3836',
      glazing: 'bars',
      wall: 'render:#e0d7a9',
      lower: [[0.62, 1.15, 2]],
      upperWindows: [
        [0.47, 0.88, 2],
        [0.76, 0.88, 2],
      ],
      stackWall: 'gault:#a59871',
      pots: 3,
      garden: 'hedge',
      bins: false,
      homes: [
        [
          'w430376541',
          'L',
          { paint: '#e8e7e1', walls: flank.left, drive: 'front', paving: 'gravel', garden: 'open' },
        ],
        ['w132851732', 'R', { paint: '#39556b', walls: flank.right }],
        ['w430376491', 'L', { paint: '#33453a', walls: flank.left }],
        ['w132851735', 'R', { paint: '#e8e7e1', walls: flank.right }],
        ['w430376346', 'L', { wall: 'gault:#c9ba83', paint: '#8799a5', walls: flank.left }],
        ['w132851733', 'R', { wall: 'gault:#c9ba83', paint: '#232527', walls: flank.right }],
      ],
    },

    // Mill Road, south side from the east.
    {
      ...millRow,
      eaves: 6.4,
      ridge: 8.4,
      depth: 8,
      outrigger: { two: 4.2, one: 2 },
      homes: [
        [
          'w132820879',
          'RLRL',
          {
            each: {
              0: { garden: 'privet', paint: '#2c3a4a' },
              1: { paint: '#e4e2da' },
              2: { garden: 'privet', paint: '#26282a', loft: ['light'] },
              3: { paint: '#6b2a28' },
            },
          },
        ],
      ],
    },
    {
      ...millRow,
      eaves: 6.5,
      ridge: 8.4,
      depth: 7.7,
      homes: [
        [
          'w132820872',
          'RLRL',
          {
            outrigger: { two: 3.8, one: 1 },
            each: {
              0: { paint: '#26282a' },
              1: { paint: '#27405a' },
              2: { loft: ['lights'], outrigger: { two: 3.8, one: 3.5 }, paint: '#e4e2da' },
              3: {
                loft: ['lights'],
                outrigger: { two: 3.8, one: 3.5 },
                garden: 'privet',
                gardenWall: 'painted:#dfdcd2',
                bay: { base: 'painted:#e3e0d6' },
                paint: '#e4e2da',
              },
            },
          },
        ],
      ],
    },
    {
      ...millRow,
      eaves: 6.3,
      ridge: 8.2,
      depth: 7.7,
      outrigger: { two: 3.7, one: 2.5 },
      homes: [
        [
          'w132820876',
          'RLRL',
          {
            each: {
              0: { wall: 'gault:#bbb095', paint: '#e4e2da' },
              1: { wall: 'gault:#bbb095', paint: '#2f4a3c' },
              2: { paint: '#26282a' },
              3: { garden: 'privet', paint: '#54303a' },
            },
          },
        ],
      ],
    },
    {
      ...millRow,
      eaves: 6.5,
      ridge: 8.2,
      depth: 8,
      outrigger: { two: 3.5, one: 1 },
      homes: [
        [
          'w132820871',
          'RLR',
          {
            each: {
              0: { paint: '#27405a' },
              1: { garden: 'privet', paint: '#26282a' },
              2: { paint: '#e4e2da' },
            },
          },
        ],
      ],
    },

    // Brookfields, south side: the last two houses of Montreal Terrace, right at the footway.
    // A plank door between the two front doors belongs to the way through to the yards.
    {
      type: 'lintelRow',
      road: brookfields,
      edge: 1,
      eaves: 5.9,
      ridge: 7.8,
      depth: 8,
      wall: 'gault:#9b9176',
      sill: '#e2dccb',
      storePaint: '#2e3a37',
      outrigger: { one: 4, side: 'far' },
      homes: [
        [
          'w132851017',
          'RL',
          {
            each: {
              0: { pots: 5, stackRows: 1, paint: '#55524c' },
              1: {
                stack: 'none',
                door: 1.55,
                lower: [
                  [0.095, 0.68, 0],
                  [0.74, 0.95, 1],
                ],
                paint: '#e8e6de',
              },
            },
          },
        ],
      ],
    },
    // Four cottages behind small hedged gardens.
    {
      type: 'lintelRow',
      road: brookfields,
      edge: 1,
      eaves: 5.7,
      ridge: 7.4,
      depth: 8,
      wall: 'gault:#9b9176',
      sill: '#cfc8b6',
      garden: 'privet',
      divider: 'hedge',
      gardenWall: 'gault:#a49a80',
      homes: [
        [
          'w132851022',
          'RLRL',
          {
            each: {
              0: { outrigger: { two: 2, one: 5.5 }, paint: '#2e463b' },
              1: { outrigger: { two: 2, one: 5.5 }, coat: 'painted:#d9d9d3', paint: '#8d9aa0' },
              2: {
                outrigger: { one: 4 },
                porch: 'gable',
                porchSize: [1.3, 0.55],
                porchFace: 'board:#e9e7df',
                porchPaint: '#e9e7df',
                garden: 'wall',
                paint: '#e8e6de',
              },
              3: { outrigger: { one: 4 }, garden: 'wall', paint: '#26282a' },
            },
          },
        ],
      ],
    },
    // North side: two gault pairs of about 1930 under orange pantiles.
    {
      type: 'quoinedSemi',
      quoins: false,
      road: brookfields,
      edge: 3,
      eaves: 5.9,
      ridge: 8.1,
      wall: 'gault:#aea27f',
      cover: 'pantile:#b0603d',
      crest: '#a4523c',
      gutter: '#2f3132',
      stackWall: 'gault:#a08f68',
      pots: 6,
      porch: 'none',
      lintel: 'brick:#96543c',
      bay: { shape: 'canted', wide: 2.5, out: 0.6, top: 'hip', lights: 3 },
      hood: 'pantile:#a4553a',
      upperWindows: [
        [0.15, 0.5, 1],
        [0.66, 1.6, 3],
      ],
      garden: 'wall',
      gardenWall: 'render:#a39d8e',
      piers: 'cap',
      drive: 'none',
      homes: [
        [
          'w132837257',
          'LR',
          {
            depth: 7.7,
            each: {
              0: { roof: 'hip', paint: '#5d3a2c', add: [{ at: [0, 3, 7.7, 9.6], wing: [2.4, 3, 'lean'] }] },
              1: {
                roof: 'gable',
                paint: '#5d3a2c',
                add: [{ at: [3.4, 5.85, 7.7, 9.6], wing: [4.2, 5.4, 'lean'] }],
              },
            },
          },
        ],
        [
          'w132837256',
          'LL',
          {
            depth: 8.2,
            each: {
              0: {
                // The white glazed porch is too deep for the garden the map leaves.
                porch: 'gable',
                porchSize: [1.5, 0.65],
                porchFoot: 'both',
                porchBase: 'board:#ece9e0',
                porchFace: 'board:#ece9e0',
                paint: '#e8e7e1',
                upperWindows: [
                  [0.15, 0.5, 1],
                  [0.62, 1.2, 2],
                ],
                add: [{ at: [0, 2.5, 8.2, 10.2], wing: [4.2, 5.8, 'lean'] }],
              },
              1: {
                bay: { wide: 2.9, shape: 'square', out: 0.5 },
                porch: 'lean',
                gardenWall: 'brick:#85584a',
                paint: '#e8e7e1',
                add: [{ at: [3.1, 5.55, 8.2, 10.2], wing: [4.2, 5.8, 'lean'] }],
              },
            },
          },
        ],
      ],
    },

    // Montreal Road, east side from the north.
    {
      type: 'infill',
      road: montrealRoad,
      edge: 2,
      roof: 'gable',
      depth: 4.8,
      eaves: 5.6,
      ridge: 6.9,
      main: [0, 10.4],
      side: 2.6,
      wall: 'gault:#ad9b7c',
      cover: 'concrete:#4c4a4a',
      trim: '#26282a',
      gutter: '#26282a',
      frame: '#26282a',
      glazing: 'bars',
      lintel: 'brick:#96543c',
      garden: 'paved',
      drive: 'none',
      paint: '#26282a',
      door: 6.6,
      lower: [
        [0.28, 1.3, 2],
        [0.7, 0.7, 1],
        [0.86, 1.1, 2],
      ],
      upperWindows: [
        [0.28, 1.1, 2],
        [0.53, 0.6, 1],
        [0.82, 1.1, 2],
      ],
      homes: [['w132851024', 'R', { walls: { left: { lower: [], upper: [[0.52, 0.85, 2]] } } }]],
    },
    {
      type: 'infill',
      road: montrealRoad,
      edge: 2,
      eaves: 6,
      ridge: 7.8,
      depth: 6.5,
      wall: 'gault:#b4a585',
      porch: 'hood',
      garden: 'hedge',
      drive: 'none',
      paving: 'flags',
      lower: [
        [0.2, 1.3, 2],
        [0.8, 1.3, 2],
      ],
      upperWindows: [
        [0.2, 1.1, 2],
        [0.5, 0.6, 1],
        [0.8, 1.1, 2],
      ],
      homes: [['w132851013', 'C', { paint: '#34495a' }]],
    },
    // Old house with a low wing running back along the garden of 3.
    {
      type: 'lintelRow',
      road: montrealRoad,
      edge: 4,
      eaves: 6,
      ridge: 8.2,
      depth: 8,
      wall: 'gault:#aca182',
      stack: 'left',
      stackRows: 1,
      pots: 4,
      garden: 'wall',
      gardenWall: 'gault:#a59a76',
      outrigger: false,
      rear: [4.1, 5.2, 'gable'],
      homes: [['w132851020', 'L', { paint: '#3d2f2a' }]],
    },
    // 3 and 4: red bays at both ends, cogged bricks of the wall below the gutter.
    {
      type: 'redBayRow',
      road: montrealRoad,
      edge: 2,
      eaves: 6,
      ridge: 7.7,
      depth: 7.4,
      wall: 'gault:#b2a98a',
      dentil: 'gault:#a89f82',
      lintel: 'brick:#844c3e',
      bandAt: [],
      gutter: '#26282a',
      stackWall: 'gault:#a99d78',
      stackRows: 1,
      potColour: '#a8583f',
      gardenWall: 'gault:#aa9f7c',
      outrigger: { two: 4.3, one: 3 },
      homes: [
        [
          'w132851030',
          'R',
          {
            pots: 3,
            paint: '#7a2f2a',
            garden: 'privet',
            upperWindows: [
              [0.3, 0.72, 1],
              [0.76, 0.72, 1],
            ],
          },
        ],
        [
          'w430376489',
          'L',
          { stack: 'door', pots: 2, paint: '#e8e6de', upperWindows: [[0.55, 1.5, 3]], glazing: 'bars' },
        ],
      ],
    },
    // 5, detached, with a moulded parapet over its stone bay.
    {
      type: 'stoneBayRow',
      road: montrealRoad,
      edge: 2,
      eaves: 6.4,
      ridge: 8.6,
      depth: 7.7,
      wall: 'gault:#c4b78f',
      coat: 'painted:#ded5b4',
      pots: 4,
      stackRows: 1,
      gardenWall: 'gault:#aa9f7c',
      outrigger: { two: 3, one: 3, side: 'left' },
      homes: [['w132851025', 'L', { paint: '#33453a' }]],
    },
    // West side: 6 and 7 under one roof over bays and doors, on gravel and paving.
    {
      type: 'gaultHood',
      road: montrealRoad,
      edge: 0,
      eaves: 5.8,
      ridge: 7.7,
      depth: 7.3,
      wall: 'gault:#cbbf97',
      cover: 'pantile:#bb6440',
      crest: '#a4523c',
      hood: 'pantile:#b85f3c',
      band: 'brick:#96543c',
      bandAt: [3.1],
      bandHigh: 0.42,
      bandOn: 'front',
      lintel: 'gault:#cbbf97',
      sill: '#8a4a38',
      gutter: '#dedcd5',
      bay: { base: 'gault:#c1b58e', top: 'hip', lights: 3, wide: 2.2 },
      upperWindows: [
        [0.17, 0.5, 1],
        [0.38, 0.5, 1],
        [0.74, 1.3, 3],
      ],
      glazing: 'top',
      stackWall: 'gault:#a08f68',
      stackBand: 'brick:#96543c',
      pots: 4,
      potColour: '#a8583f',
      garden: 'open',
      homes: [
        [
          'w132851031',
          'R',
          {
            stack: 'none',
            paint: '#c4cbb8',
            drive: 'full',
            paving: 'block',
            flank: 'fence',
            add: [
              { at: [1.5, 4.9, 7.3, 12], wing: { eaves: 4.9, ridge: 7.5, roof: 'hip' }, under: [1.5, 9.7] },
              { at: [-11.6, -1.1, 1.9, 6.6], wing: { eaves: 2.3, garage: true, trim: '#5a4a3c' } },
            ],
          },
        ],
        [
          'w430376569',
          'L',
          {
            frame: '#6d3527',
            sill: '#5e2e22',
            paint: '#6d3527',
            drive: 'full',
            paving: 'gravel',
            loft: ['lights'],
            add: [{ at: [0, 4.8, 7.3, 12], wing: { eaves: 4.9, ridge: 7.5, roof: 'hip' }, under: [-3.4, 4.8] }],
          },
        ],
      ],
    },
    // 8 to 11, behind the gardens, seen along their drive.
    {
      ...newBuff,
      homes: [
        ['w596205130', 'R', { plot: 7, add: [garden(6)] }],
        ['w596205134', 'L', { plot: 7, paint: '#34495a', add: [garden(6)] }],
      ],
    },
    { ...newBuff, homes: [['w596204380', 'L', { plot: 7, paint: '#3f5a4a', add: [garden(5.9)] }]] },
    {
      ...newBuff,
      type: 'lowBungalow',
      eaves: 2.6,
      ridge: 5,
      depth: 7.8,
      stack: 'none',
      upperWindows: [],
      heads: [2.15, 2.15],
      rearDormers: [],
      loft: ['light'],
      add: [{ at: [0, 5.6, 7.8, 11.7], wing: 2.9 }],
      homes: [['w596204384', 'R', { paint: '#5c3a30' }]],
    },

    // Natal Road, north side. The gable of 1 faces Montreal Road.
    {
      type: 'infill',
      road: natalRoad,
      edge: 3,
      eaves: 5.4,
      ridge: 7,
      depth: 8.7,
      wall: 'brick:#7f5a4e',
      cover: 'concrete:#6a4c3c',
      crest: '#6a4c3c',
      porch: 'hood',
      glazing: 'plain',
      garden: 'hedge',
      drive: 'none',
      paving: 'flags',
      lower: [
        [0.2, 1.9, 3],
        [0.8, 1.9, 3],
      ],
      upperWindows: [
        [0.2, 1.6, 3],
        [0.5, 0.7, 1],
        [0.8, 1.6, 3],
      ],
      homes: [
        [
          'w132851026',
          'C',
          {
            paint: '#e8e7e1',
            // The corner plot lies behind a hedge, with a green board fence towards 5.
            fences: [
              ['hedge', [-6.9, 10.6], [-9.2, 2.6], 1.6],
              ['hedge', [-9.2, 2.6], [-7.1, 0], 1.6],
              ['hedge', [-7.1, 0], [-0.4, 0], 1.4],
              ['fence', [-6.4, 11], [-0.2, 9.4], 1.7, '#66735c'],
            ],
            walls: {
              left: {
                lower: [
                  [0.36, 1.1, 2, 1.5, 0.8],
                  [0.64, 1.1, 2, 1.5, 0.8],
                ],
                upper: [
                  [0.4, 0.6, 1, 5, 1.6],
                  [0.62, 0.6, 1, 5, 1.6],
                ],
              },
            },
            add: [{ at: [10, 12.2, 1, 4.6], wing: [5.2, 6.4, 'cross'] }],
          },
        ],
      ],
    },
    {
      type: 'tallBaySemi',
      quoins: false,
      road: natalRoad,
      edge: 3,
      eaves: 5.6,
      ridge: 7.7,
      depth: 7.9,
      roof: ['gable', 'hip'],
      wall: 'brick:#835d50',
      cover: 'pantile:#a35f45',
      crest: '#9a5a42',
      gutter: '#2f3132',
      stackWall: 'brick:#7d4c40',
      pots: 4,
      porch: 'none',
      door: 3,
      bay: {
        shape: 'square',
        storeys: 2,
        wide: 2.1,
        out: 0.5,
        lights: 3,
        top: 'flat',
        apron: 'render:#e6dfc6',
        at: 0.83,
      },
      lower: [[0.14, 0.75, 1]],
      upperWindows: [
        [0.15, 1.05, 2],
        [0.43, 0.55, 1],
      ],
      drive: 'none',
      homes: [
        [
          'w132851014',
          'LR',
          {
            each: {
              0: {
                garden: 'open',
                fences: [
                  ['fence', [-3, -1.1], [2.2, -1.1], 1.05, '#b98f62'],
                  ['fence', [3.8, -1.1], [6.9, -1.1], 1.05, '#b98f62'],
                ],
                paint: '#e8e7e1',
                add: [
                  {
                    at: [-3.1, 0, -0.5, 6.5],
                    wing: {
                      eaves: 5.6,
                      wall: 'plank:#bd8b57',
                      trim: '#a87846',
                      walls: {
                        front: { lower: [[0.5, 2.4, 2, 2.35, 2.3]], upper: [[0.55, 2.2, 3, 4.45, 1.5]] },
                        left: { lower: [], upper: [] },
                      },
                    },
                  },
                ],
              },
              1: { garden: 'fence', paint: '#e8e7e1' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
