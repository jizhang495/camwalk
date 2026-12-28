import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The court behind Devonshire Road, Ravensworth Gardens. Geograph records
// the neo-Victorian development on the former yard in 1999 and the red-brick
// entrances in 2023. Match the completed corner on Tenison Road (w143731105).
// https://www.geograph.org.uk/photo/2355675
// https://www.geograph.org.uk/photo/7906810 (29 July 2023)
// EA regional height ranges and the mapped walks set the roof steps and
// covered ways. Door sides, colours, railings and court windows are estimates.
// The exits of the narrower passages move slightly to clear the brick piers.
const red = 'brick:#bd7050',
  slate = 'slate:#585c62',
  stone = 'render:#ded3b8'
const houses = {
  thrift: true,
  floors: 3,
  eaves: 7.95,
  ridge: 9.95,
  wall: red,
  sides: red,
  cover: slate,
  lintel: stone,
  glazing: 'bars',
  frame: '#f0eee6',
  sill: '#ded3b8',
  trim: '#efe9dd',
  overhang: 0.17,
  heads: [2.22, 4.83],
  tall: [1.32, 1.27],
  lower: [[0.69, 1.38, 2]],
  upperWindows: [
    [0.24, 0.88, 2],
    [0.7, 1.03, 2],
  ],
  band: stone,
  bandAt: [2.72, 5.25],
  bandHigh: 0.11,
  stack: 'none',
  loft: [],
  drive: 'none',
  gardenWall: red,
  paving: 'block',
  divider: 'rail',
} satisfies HomeChange
const flats = {
  wall: red,
  cover: slate,
  lintel: stone,
  sill: '#ded3b8',
  glazing: 'bars',
  frame: '#f0eee6',
  bands: [
    [3.05, 0.16, stone],
    [6, 0.16, stone],
  ],
  gablePosts: false,
  canopy: 'hood',
  arch: false,
  door: '#3d425b',
  sizes: { W: [1.64, 1.46, 2], w: [1, 1.48, 2] },
} satisfies BlockOptions

export default {
  homes: [
    // The three houses facing the lawn have pairs of small, white gabled
    // dormers, short red stacks and a run of shallow slate canopies.
    // Ibn Musa, 17 December 2015, https://www.geograph.org.uk/photo/6136329
    // Keep the EA crest. The eaves are estimated below the roof rooms.
    // The short link over the path continues this roof (w893732795 below).
    // Carry the paving on both paths over the 28 cm grass strip left
    // behind the mapped footway. The gates and arch stay where they are.
    {
      ...houses,
      type: 'townHouse',
      road: 'w1518058728',
      crossing: 0.77,
      edge: 2,
      depth: 7.74,
      floors: 2,
      eaves: 6.32,
      heads: [2.28, 5.22],
      tall: [1.42, 1.52],
      upperWindows: [
        [0.24, 0.77, 1],
        [0.7, 1.44, 3],
      ],
      glazing: 'top',
      bandAt: [2.9],
      band: 'brick:#9d5940',
      trim: '#deded9',
      cover: 'slate:#4c515c',
      // White faces with dark tiled cheeks, closer together within each pair.
      dormers: [
        { at: 0.28, wide: 1.12, high: 1.05, up: 0.38, lights: 2, roof: 'gable' },
        { at: 0.72, wide: 1.12, high: 1.05, up: 0.38, lights: 2, roof: 'gable' },
      ],
      stack: 'right',
      stackWall: 'brick:#94523e',
      stackHigh: 0.58,
      stackLong: 0.75,
      pots: 1,
      potColour: '#874b36',
      garden: 'rail',
      porch: 'lean',
      porchAt: 0.5,
      porchSize: [5.12, 0.82],
      homes: [
        ['w884948924', 'L', { paint: '#233749' }],
        // Allow an estimated nine courses above the ridge on the unpotted stack.
        ['w884948925', 'R', { paint: '#71363a', stackHigh: 0.675 }],
        // A shallow turn before the arch puts the ridge just off centre.
        ['w134670097', 'L', { edge: [2, 3], ridgeAt: 3.91, paint: '#314d40', garden: 'beds' }],
      ],
    },
    // Opposite pair between the two tall gables. Follow the two floors and
    // roof rooms in OSM, keeping the dormers inside the EA height range.
    {
      ...houses,
      type: 'townHouse',
      road: 'w4235440',
      crossing: 0.77,
      edge: 0,
      depth: 8.65,
      floors: 2,
      eaves: 6.73,
      heads: [2.46, 5.45],
      tall: [1.47, 1.46],
      bandAt: [3.04],
      dormers: [{ at: 0.5, wide: 1.6, lights: 2, roof: 'gable', wall: 'board:#edece4' }],
      ridge: 9.75,
      porch: 'hood',
      garden: 'privet',
      divider: 'hedge',
      homes: [
        ['w134670098', 'R', { paint: '#784239' }],
        ['w884948923', 'L', { paint: '#344b59' }],
      ],
    },
    // The six doors on the short north arm are almost on the kerb line.
    // No projecting bays, driveways or hedges across the narrow walking strip.
    {
      ...houses,
      type: 'townHouse',
      edge: 3,
      depth: 10.1,
      porch: 'none',
      doorHead: stone,
      garden: 'paved',
      footway: 3.38,
      homes: [
        ['w884948926', 'R', { paint: '#353642' }],
        ['w884948927', 'L', { paint: '#82343e' }],
        ['w884948928', 'R', { paint: '#3c534f' }],
        ['w884948929', 'L', { paint: '#34416b' }],
        ['w884948930', 'R', { paint: '#743237' }],
        // The far end of the forecourt meets the turning flags of
        // w4235438, about 30 cm nearer the axis than the rest of the row.
        ['w134670101', 'L', { paint: '#302f3d', footway: 3.08 }],
      ],
    },
  ],
  blocks: [
    // The last roof light sits above the passage from the green (w893732808).
    // Follow the near eave on edge 2. The kit approximates its cap as flat.
    [
      'w893732795',
      'courtFlats',
      {
        ...flats,
        front: 0,
        floors: 2,
        eaves: 6.32,
        ridge: 9.95,
        ridges: 'along',
        bars: [{ edge: 2, deep: 8.05 }],
        cover: 'slate:#4c515c',
        dormers: [2.5, 0.9, 1.28],
        dormerWall: 'board:#eeeeea',
        glazing: 'top',
        arch: true,
        bands: [[2.9, 0.11, 'brick:#9d5940']],
        walls: { 0: ['w', 'T'], 1: ['.'], 2: ['w', '.'], 3: ['.'] },
        sizes: { ...flats.sizes, T: [2.14, 2.32, 0] },
      },
    ],
    // West corner. The wall to the garden is skewed. Pass under the east
    // edge of the building from w893732804 towards w893732803.
    [
      'w134668654',
      'courtFlats',
      {
        ...flats,
        front: 5,
        eaves: 8.1,
        ridge: 10.1,
        ridges: 'along',
        bands: [
          [2.72, 0.11, stone],
          [5.25, 0.11, stone],
        ],
        walls: { 0: ['.'], 1: ['.w'], 2: ['.'], 3: ['.'], 4: ['..', 'T.'], 5: ['wWWw', 'wWDw'] },
        widths: { 4: [1.09, 9.05] },
        sizes: { ...flats.sizes, T: [0.77, 2.33, 0] },
      },
    ],
    // Another link at the south end of the green (w893732806). The
    // short walls on edges 1 and 3 back onto the side of the passage.
    // Keep the windows above it so the sills stay clear of the walk.
    [
      'w134668655',
      'courtFlats',
      {
        ...flats,
        front: 9,
        eaves: 9.3,
        ridge: 12.3,
        ridges: 'along',
        walls: {
          9: ['w.WW.w', 'w.WD.w'],
          0: ['wWw.'],
          1: ['w', '.'],
          3: ['w', '.'],
          4: ['.'],
          5: ['..', '.T'],
          7: ['ww'],
          8: ['w.'],
        },
        widths: { 5: [0.43, 1.37] },
        sizes: { ...flats.sizes, T: [1.02, 2.42, 0] },
        gablets: [[9, 0.48, 4.9, 2.37]],
      },
    ],
    // Taller corner on the turn towards the Carter Bridge link.
    [
      'w134670102',
      'courtFlats',
      {
        ...flats,
        front: 7,
        eaves: 9.5,
        ridge: 12.3,
        ridges: 'along',
        door: '#35534a',
        walls: { 0: ['.Ww', 'wDw'], 3: ['.'], 6: ['.w.'], 7: ['w.WW.w'] },
        gablets: [[7, 0.51, 4.95, 2.35]],
      },
    ],
  ],
} satisfies StreetStudy
