import type { Vec2 } from '../../../geo'
import type { HomeChange, HomeOptions, WingRoof } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Sturton Street north of Milford Street: 125 to 193 and 158 to 198, and three
// houses behind the willows at Geldart Street.
//
// Seen straight on, 12 September 2021: fronts, openings, doors, paint and
// chimneys of 133 to 137 and 141 to 177, on the pages of
// https://capturingcambridge.org/sturton-town/sturton-street/163-sturton-street/ and
// its neighbours. 131 and 139 show beside them.
// Seen at an angle:
// - 158 to 172 from the south: https://www.geograph.org.uk/photo/6688244 (10 October 2019)
// - 168 to 180 from the north: https://www.geograph.org.uk/photo/1989325 (31 July 2010)
//   and 180 straight on: https://www.geograph.org.uk/photo/6559295 (17 February 2019)
// - 137 and 139 under their creeper: https://www.geograph.org.uk/photo/6317490 (9 November 2019)
// - the bare end of 169: https://www.geograph.org.uk/photo/6321087 (9 November 2019)
// - 179a when new: https://www.geograph.org.uk/photo/7420010 (6 August 2010)
// - 186 to 192: https://www.geograph.org.uk/photo/5512634 (26 August 2017) and
//   https://www.geograph.org.uk/photo/7826926 (16 July 2023)
// - 185 and 187: https://www.geograph.org.uk/photo/6688251 (10 October 2019) and
//   https://www.geograph.org.uk/photo/7826925 (16 July 2023)
// - 191 and 193: https://www.geograph.org.uk/photo/7826833 (16 July 2023) and
//   https://www.geograph.org.uk/photo/4275651 (7 December 2014)
// - a corner of the houses behind the willows: https://www.geograph.org.uk/photo/5309756 (13 March 2017)
// Measured: outlines on the map, eaves, ridges, chimneys on their party walls and
// the rooms behind in the Environment Agency 1 m height survey flown on 11 December 2019.
// Estimates: sizes of openings to about 0.1 m, colours and everything at the back.
// No photograph shows the fronts of 125 to 129, 181, 183 and of the three houses
// behind the willows. Their look follows the date, the survey and the neighbours.
// The doors of 185 and 187 are hidden in the photographs, so their place is a guess.
const white = 'render:#e9e6dc',
  buff = 'render:#c9b48a',
  cream = 'render:#e2d3ae',
  blue = 'render:#2d5c9a',
  clean = 'gault:#cdbd92',
  worn = 'gault:#a39678',
  sooty = 'gault:#857a65',
  shade = 'gault:#756d5e',
  black = 'render:#33322f'

/** What the cottages of the 1870s and 1880s have in common. */
const cottage: HomeChange = {
  // Lintels wider at the top than at the foot.
  arch: 'gauged',
  lintel: white,
  motif: false,
  panes: [2, 1],
  stackRows: 1,
  pots: 2,
  stackWall: 'gault:#94876b',
  sides: 'gault:#978a6e',
  frame: '#efeee8',
  trim: '#5f5a52',
  garden: 'none',
}
const west: HomeChange = { ...cottage, edge: 1, footway: 4.68 }
const east: HomeChange = { ...cottage, edge: 3, rear: false }
/** One sash on each floor, in line. */
const one = (at: number, lower = 0.96, upper = 0.86): HomeChange => ({
  lower: [[at, lower, 1]],
  upperWindows: [[at, upper, 1]],
})
/** Two sashes over one. */
const two = (at: number, near: number, far: number, wide = 0.84): HomeChange => ({
  lower: [[at, 0.98, 1]],
  upperWindows: [
    [near, wide, 1],
    [far, wide, 1],
  ],
})
/** Rooms behind the main roof: left, right, front and back in metres from the front left corner. */
const room = (
  left: number,
  right: number,
  front: number,
  back: number,
  eaves: number,
  ridge: number,
  roof: WingRoof = 'lean'
): NonNullable<HomeOptions['add']>[number] => ({ at: [left, right, front, back], wing: [eaves, ridge, roof] })
/** Boarded door of a covered way to the yard. */
const boarded = (at: number, wide: number, paint: `#${string}`, top: number): HomeOptions['patches'] => [
  [at, wide, -0.2, top, `plank:${paint}`],
]

/** The five houses from 143 to 149 stand under the highest roof of the row. */
const tall: HomeChange = { eaves: 5.75, ridge: 8.4, ridgeAt: 4, depth: 7.5 }
const mauve: HomeChange = { coat: 'painted:#a78a80', lintel: white, keys: true }
const box = { wide: 0.95, lights: 1, high: 0.95, roof: 'flat', up: 0.62, wall: 'board:#eceae4' } as const
/** Low block of stores in front of a house of Hanley Terrace, half of one where two share it. */
const porch = (from: number, to: number, whole: Vec2, window: number): NonNullable<HomeOptions['add']> => [
  {
    at: [from, to, -2.2, 0],
    under: [whole[0], whole[1]],
    wing: {
      eaves: 2.35,
      ridge: 3.9,
      roof: 'lean',
      cover: 'pantile:#4c423b',
      walls: { front: { lower: [[window, 0.5, 1, 2.05, 0.95]] }, left: {}, right: {} },
    },
  },
]
const left = (alone = false): HomeChange => ({
  door: 2.2,
  lower: [[0.19, 1.15, 2]],
  upperWindows: [[0.2, 1.15, 2]],
  add: porch(2.85, 4.5, alone ? [2.85, 4.5] : [2.85, 6.55], 0.62),
})
const right = (): HomeChange => ({
  door: 1.85,
  lower: [[0.15, 1.05, 2]],
  upperWindows: [[0.2, 1.15, 2]],
  add: porch(0, 2.05, [-1.65, 2.05], 0.4),
})
/** 192 to 198: a white bay beside the door and a small gabled oriel over it. */
const bayed = {
  wall: 'gault:#a89a7c',
  lintel: white,
  arch: 'flat',
  dentil: 'brick:#8f4e3c',
  frame: '#f2f1ec',
  panes: [1, 1],
  heads: [2.5, 5.12],
  tall: [1.75, 1.6],
  upperWindows: [],
  bay: { shape: 'canted', storeys: 2, wide: 2.6, out: 0.8, top: 'hip', lights: 1, paint: '#eeede8' },
  gardenWall: 'gault:#b5a37c',
  piers: 'cap',
  pots: 3,
  stackRows: 1,
  outrigger: false,
} satisfies HomeChange
const oriel = (at: number): NonNullable<HomeOptions['add']>[number] => ({
  at: [at - 0.62, at + 0.62, -0.5, 0],
  wing: {
    eaves: 4.85,
    ridge: 5.5,
    roof: 'gable',
    open: 2.95,
    wall: 'board:#efeee9',
    trim: '#efeee9',
    walls: { front: { upper: [[0.5, 0.95, 2, 4.72, 1.35]] } },
  },
})
/** 181 to 187. */
const tiled = {
  wall: 'gault:#8f8369',
  arch: 'flat',
  lintel: white,
  panes: [1, 1],
  hood: 'plain:#75503f',
  bay: { top: 'hip', wide: 2.3, paint: '#e9e8e3' },
  heads: [2.42, 4.92],
  upperWindows: [
    [0.22, 0.78, 1],
    [0.7, 0.95, 1],
  ],
  porch: 'recess',
  stackRows: 1,
  pots: 4,
  outrigger: false,
  garden: 'privet',
  gardenWall: 'brick:#7d5548',
} satisfies HomeChange

export default {
  // Its kerbs, yellow lines and cars are in places/sturtonNorth.ts.
  tarmac: true,
  // The lamps on the west side at 137, 149 and 177 and the pole at Geldart Street are in
  // the photographs. The others stand to about 5 m.
  posts: [
    [0, -1, 62.7, 'lamp'],
    [0, -1, 100.7, 'lamp'],
    [2, -1, 6.4, 'lamp'],
    [2, -1, 34, 'pole'],
    [0, 1, 63.3, 'pole'],
    [2, 1, 27.2, 'lamp'],
    [4, -1, 8, 'lamp'],
    [4, -1, 46, 'lamp'],
    [5, 1, 25.6, 'lamp'],
  ],
  homes: [
    // West side. Three houses of about 1905 behind small gardens.
    {
      type: 'stoneBayRow',
      edge: 1,
      eaves: 5.6,
      ridge: 7.7,
      depth: 7.2,
      footway: 4.7,
      wall: worn,
      arch: 'flat',
      lintel: white,
      panes: [2, 1],
      bay: { top: 'hip', wide: 1.95, out: 0.55 },
      heads: [2.42, 5.05],
      upperWindows: [
        [0.22, 0.78, 1],
        [0.68, 0.92, 1],
      ],
      stackRows: 1,
      pots: 4,
      gardenWall: 'gault:#a8987a',
      homes: [
        ['w134235738', 'L', { paint: '#2f4a3c', stack: 'far', outrigger: { side: 'left', two: 3, one: 1.2 } }],
        [
          'w827854986',
          'R',
          { paint: '#5a2f2b', stack: 'none', outrigger: { side: 'right', two: 3, one: 3 }, garden: 'privet' },
        ],
        ['w827854985', 'L', { paint: '#33475c', stack: 'far', outrigger: { side: 'left', two: 3, one: 3 } }],
      ],
    },
    // Two steps down in the roof: 131, 133 and the low cottages beyond the gap.
    {
      type: 'roundDoorRow',
      ...west,
      ridge: 8.5,
      eaves: 5.75,
      depth: 7.8,
      heads: [2.35, 5.05],
      tall: [1.65, 1.5],
      homes: [
        [
          'w134235740',
          'R',
          {
            wall: worn,
            arch: 'flat',
            paint: '#3d4348',
            door: 0.95,
            keystone: true,
            ...two(0.6, 0.24, 0.72),
            stack: 'far',
            outrigger: { side: 'right', one: 4 },
          },
        ],
      ],
    },
    {
      type: 'roundDoorRow',
      ...west,
      arch: 'flat',
      eaves: 5.65,
      ridge: 7.95,
      depth: 7.8,
      heads: [2.5, 5.08],
      tall: [1.72, 1.5],
      homes: [
        [
          'w134235739',
          'L',
          {
            wall: 'gault:#847a67',
            sides: 'gault:#5f584c',
            keystone: true,
            paint: '#9fb394',
            door: 1.03,
            lower: [
              [0.43, 0.98, 1],
              [0.75, 0.98, 1],
            ],
            upperWindows: [
              [0.3, 0.86, 1],
              [0.75, 0.86, 1],
            ],
            stack: 'none',
            outrigger: [
              { side: 'left', two: 3.2, one: 2 },
              { side: 'right', one: 2.5 },
            ],
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      ...west,
      arch: 'flat',
      eaves: 5.3,
      ridge: 7.2,
      depth: 7.2,
      wall: 'gault:#aaa084',
      heads: [2.42, 4.78],
      tall: [1.62, 1.45],
      homes: [
        [
          'w134235741',
          'L',
          {
            doorStyle: 'none',
            sides: 'gault:#8d8168',
            pipe: '#2b3f86',
            lower: [
              [0.18, 0.95, 1],
              [0.57, 0.95, 1],
            ],
            upperWindows: [[0.57, 0.9, 1]],
            stack: 'far',
            outrigger: { side: 'right', two: 2, one: 1 },
          },
        ],
        [
          'w827854988',
          'R',
          {
            paint: '#22306e',
            door: 0.84,
            ...one(0.6, 0.9, 0.86),
            stack: 'none',
            outrigger: [
              { side: 'left', two: 2.5 },
              { side: 'right', one: 2.5 },
            ],
          },
        ],
        [
          'w827854987',
          'L',
          {
            coat: 'painted:#bd8c78',
            lintel: white,
            sides: 'gault:#5f584c',
            paint: '#7fc4b4',
            door: 0.56,
            ...one(0.64, 0.9, 0.86),
            stack: 'none',
            outrigger: { side: 'right', one: 4.5 },
          },
        ],
      ],
    },
    {
      type: 'roundDoorRow',
      ...west,
      arch: 'flat',
      eaves: 5.55,
      ridge: 7.65,
      depth: 7,
      heads: [2.4, 4.98],
      tall: [1.62, 1.45],
      homes: [
        [
          'w134235742',
          'R',
          {
            wall: sooty,
            keystone: true,
            paint: '#22382f',
            door: 0.76,
            ...two(0.6, 0.34, 0.72, 0.8),
            stack: 'far',
            outrigger: { side: 'right', two: 5.5 },
          },
        ],
      ],
    },
    // 143 and 145a are one house with its door on the line between two outlines.
    {
      type: 'lintelRow',
      ...west,
      ...tall,
      heads: [2.42, 5.12],
      tall: [1.65, 1.45],
      homes: [
        [
          'w827855003',
          'R',
          {
            ...mauve,
            paint: '#ab3531',
            door: 0.56,
            lower: [[0.6, 1.02, 1]],
            upperWindows: [[0.55, 0.84, 1]],
            dormers: [{ ...box, at: 0.45 }],
            stack: 'none',
            outrigger: [
              { side: 'left', two: 5 },
              { side: 'right', two: 1.5, one: 1.5 },
            ],
          },
        ],
        [
          'w827855002',
          'L',
          {
            ...mauve,
            doorStyle: 'none',
            lower: [[0.58, 1.02, 1]],
            upperWindows: [[0.54, 0.84, 1]],
            dormers: [{ ...box, at: 0.42 }],
            stack: 'far',
            pots: 3,
            outrigger: [
              { side: 'left', two: 1.5 },
              { side: 'right', two: 1.5, one: 3 },
            ],
          },
        ],
      ],
    },
    {
      type: 'roundDoorRow',
      ...west,
      ...tall,
      wall: worn,
      keystone: true,
      heads: [2.42, 5.12],
      tall: [1.65, 1.45],
      band: 'gault:#8d8066',
      bandAt: [3.04],
      bandHigh: 0.08,
      bandOn: 'front',
      homes: [
        // A covered way with a round head of its own stands left of the front door.
        [
          'w827855001',
          'L',
          {
            lintel: cream,
            sill: '#d8cba9',
            paint: '#6e3c22',
            door: 1.84,
            panes: [1, 1],
            lower: [[0.755, 0.98, 1]],
            upperWindows: [
              [0.47, 0.88, 1],
              [0.82, 0.88, 1],
            ],
            patches: boarded(0.158, 0.84, '#3a2622', 1.94),
            loft: ['light'],
            stack: 'far',
            outrigger: [
              { side: 'left', two: 3 },
              { side: 'right', two: 1.5, one: 1 },
            ],
          },
        ],
        [
          'w827855000',
          'R',
          {
            lintel: blue,
            sill: '#2d5c9a',
            paint: '#2b5b90',
            door: 0.79,
            ...two(0.61, 0.31, 0.75),
            stack: 'none',
            outrigger: [
              { side: 'left', two: 1.5 },
              { side: 'right', two: 2.5, one: 1 },
            ],
          },
        ],
        [
          'w827854999',
          'L',
          {
            paint: '#b0302c',
            doorStyle: 'fan',
            door: 0.78,
            ...two(0.62, 0.18, 0.63),
            stack: 'far',
            pots: 3,
            loft: ['light'],
            outrigger: [
              { side: 'left', two: 3, one: 1 },
              { side: 'right', one: 4.5 },
            ],
          },
        ],
      ],
    },
    // Haylock Cottages of 1869.
    {
      type: 'lintelRow',
      ...west,
      eaves: 5.4,
      ridge: 7.4,
      depth: 7.1,
      rear: false,
      wall: worn,
      heads: [2.4, 4.9],
      tall: [1.62, 1.45],
      homes: [
        [
          'w827854998',
          'R',
          {
            paint: '#5c6b76',
            door: 0.58,
            doorStyle: 'tall',
            ...two(0.61, 0.23, 0.61, 0.8),
            stack: 'none',
            scraper: true,
            outrigger: { side: 'right', two: 2, one: 4.5 },
          },
        ],
        [
          'w827854997',
          'L',
          {
            wall: clean,
            paint: '#a3b08a',
            door: 0.6,
            ...one(0.62),
            stack: 'far',
            pots: 4,
            stackWall: 'gault:#7d725d',
            scraper: true,
            outrigger: { side: 'left', two: 2, one: 1 },
          },
        ],
        [
          'w827854996',
          'R',
          {
            coat: 'painted:#e6e5e3',
            lintel: 'render:#e6e5e3',
            sill: '#e2e1de',
            paint: '#1d1e20',
            door: 0.55,
            ...one(0.62),
            stack: 'none',
            outrigger: { side: 'right', two: 2 },
          },
        ],
        [
          'w827854995',
          'L',
          {
            paint: '#22378a',
            door: 0.53,
            ...one(0.63),
            plaque: [0.004, 4.55, 0.84, 0.27],
            stack: 'far',
            pots: 3,
            scraper: true,
            outrigger: [
              { side: 'left', two: 2 },
              { side: 'right', one: 1.5 },
            ],
          },
        ],
      ],
    },
    {
      type: 'roundDoorRow',
      ...west,
      arch: 'flat',
      keystone: true,
      eaves: 5.45,
      ridge: 7.75,
      depth: 7.5,
      heads: [2.4, 4.92],
      tall: [1.62, 1.42],
      homes: [
        // The covered way is a tall opening above a gate.
        [
          'w827854994',
          'R',
          {
            coat: 'painted:#d5d8da',
            lintel: 'render:#dcdedf',
            sill: '#dcdedf',
            plinth: black,
            paint: '#b63d3c',
            door: 0.58,
            ...one(0.52, 0.94, 0.88),
            patches: [
              [0.904, 0.78, -0.2, 1.72, 'plank:#33457e'],
              [0.904, 0.78, 1.72, 2.46, 'board:#191817'],
            ],
            stack: 'none',
            outrigger: { side: 'right', one: 4 },
          },
        ],
        [
          'w827854993',
          'L',
          {
            wall: clean,
            sill: '#a5c6cc',
            paint: '#a5c6cc',
            door: 0.7,
            ...one(0.65, 0.92, 0.82),
            stack: 'none',
            scraper: true,
            outrigger: { side: 'both', two: 3, one: 2 },
          },
        ],
      ],
    },
    // Red courses and lintels with a small trefoil, as far as Vicarage Terrace.
    {
      type: 'lintelRow',
      ...west,
      eaves: 5.4,
      ridge: 7.8,
      depth: 6.9,
      rear: false,
      wall: 'gault:#a5997a',
      band: 'brick:#a0634a',
      bandAt: [2.98],
      bandHigh: 0.22,
      bandOn: 'front',
      heads: [2.42, 4.92],
      tall: [1.68, 1.5],
      scraper: true,
      homes: [
        [
          'w827854992',
          'R',
          {
            lintel: buff,
            sill: '#c9b896',
            paint: '#25407c',
            door: 0.9,
            ...one(0.64, 1, 0.92),
            stack: 'far',
            stackWall: 'gault:#6f6757',
            outrigger: false,
          },
        ],
        [
          'w827854991',
          'L',
          {
            paint: '#1c1d1f',
            doorStyle: 'long',
            door: 0.84,
            ...one(0.62, 1, 0.92),
            stack: 'far',
            stackWall: 'gault:#a08f6b',
            pots: 4,
            outrigger: { side: 'both', one: 1.4 },
          },
        ],
        [
          'w827854990',
          'R',
          {
            plinth: black,
            paint: '#e6e6e2',
            door: 1,
            ...one(0.67, 1, 0.92),
            stack: 'none',
            outrigger: { side: 'right', one: 1.5 },
          },
        ],
        [
          'w827854989',
          'L',
          {
            plinth: black,
            sides: shade,
            walls: { right: {} },
            paint: '#1c1d1f',
            door: 1.02,
            ...one(0.67, 1, 0.92),
            stack: 'far',
            pots: 1,
            outrigger: { side: 'left', one: 2 },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...west,
      footway: 5.2,
      eaves: 5.5,
      ridge: 7.85,
      depth: 6.7,
      rear: false,
      wall: 'gault:#b3a88a',
      sides: 'gault:#a89b7c',
      lintel: buff,
      sill: '#cdbd9c',
      plinth: sooty,
      band: 'brick:#6b463b',
      bandAt: [2.86, 3.02],
      bandHigh: 0.08,
      bandOn: 'front',
      heads: [2.4, 5.02],
      tall: [1.65, 1.5],
      scraper: true,
      stackWall: 'gault:#a08f6b',
      outrigger: { side: 'both', one: 3.3, low: 2.5 },
      homes: [
        [
          'w134238700',
          'R',
          {
            frame: '#8fa595',
            panes: [3, 2],
            paint: '#8fa595',
            walls: { left: {} },
            door: 0.82,
            ...one(0.65, 1.04, 0.96),
            stack: 'far',
            pots: 1,
          },
        ],
        [
          'w827855006',
          'L',
          {
            paint: '#272f8a',
            doorStyle: 'tall',
            pipe: '#e3e2dc',
            door: 0.84,
            ...one(0.65, 1.02, 0.94),
            stack: 'far',
            pots: 4,
          },
        ],
        [
          'w827855005',
          'R',
          {
            frame: '#8a5a2a',
            sill: '#8a5a2a',
            paint: '#4d1c20',
            door: 0.86,
            ...one(0.64, 1.02, 0.94),
            stack: 'none',
          },
        ],
        [
          'w827855004',
          'L',
          {
            lintel: white,
            sill: '#e4e2da',
            walls: { right: {} },
            paint: '#2a4f4a',
            door: 0.98,
            ...one(0.68, 1.02, 0.94),
            stack: 'far',
          },
        ],
      ],
    },
    // New in 2010. It reaches nearly to the next house, which the map does not show.
    {
      type: 'infill',
      thrift: true,
      homes: [
        [
          'w134377741',
          'L',
          {
            edge: 1,
            stretch: [0, 1.9],
            eaves: 5.7,
            ridge: 7.45,
            depth: 6,
            wall: 'gault:#cbb184',
            cover: 'slate:#5d646d',
            band: 'brick:#965744',
            bandAt: [3.22],
            bandHigh: 0.24,
            arch: 'flat',
            lintel: 'render:#d8c9a4',
            sill: '#d8c9a4',
            trim: '#ddd3ba',
            gutter: '#2f3132',
            glazing: 'sash',
            panes: [2, 1],
            frame: '#f1f0ec',
            heads: [2.4, 5.16],
            tall: [1.5, 1.45],
            door: 3.93,
            porch: 'hood',
            hood: '#d9d0ba',
            paint: '#2d3a34',
            lower: [
              [0.13, 0.9, 1],
              [0.3, 0.9, 1],
              [0.71, 0.9, 1],
              [0.87, 0.9, 1],
            ],
            upperWindows: [
              [0.13, 0.9, 1],
              [0.3, 0.9, 1],
              [0.504, 0.9, 1],
              [0.71, 0.9, 1],
              [0.87, 0.9, 1],
            ],
            stack: 'far',
            stackWall: 'gault:#cbb184',
            loft: ['solar'],
            garden: 'rail',
            footway: 4.95,
            rear: false,
            outrigger: false,
            add: [room(0.3, 5, 6, 8.9, 5.5, 7.1, 'gable'), room(5, 7.6, 6, 8.6, 2.9, 3.7)],
          },
        ],
      ],
    },
    // East side from the flats northwards.
    {
      type: 'lintelRow',
      ...east,
      homes: [
        [
          'w50926475',
          'L',
          {
            edge: 5,
            eaves: 5.75,
            ridge: 8.95,
            depth: 7.4,
            coat: 'painted:#d6c9a4',
            heads: [2.5, 5.2],
            tall: [1.7, 1.55],
            lower: [[0.68, 1.62, 2]],
            upperWindows: [
              [0.3, 0.86, 1],
              [0.72, 0.94, 1],
            ],
            door: 0.78,
            doorStyle: 'half',
            paint: '#23262a',
            loft: ['light'],
            roofLights: [0.66],
            stack: 'door',
            rear: [4, 6.4, 'shed'],
            outrigger: false,
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...east,
      eaves: 5.6,
      ridge: 7.8,
      depth: 7.4,
      heads: [2.42, 5.08],
      tall: [1.68, 1.5],
      homes: [
        // Two round heads side by side, the left one over a covered way.
        [
          'w50926479',
          'L',
          {
            wall: 'gault:#b39c82',
            sides: 'render:#75614f',
            walls: { right: {} },
            lintel: 'render:#dccaa5',
            sill: '#d8c6a2',
            frame: '#6f6a63',
            porch: 'round',
            paint: '#d9743a',
            doorStyle: 'tall',
            door: 1.94,
            patches: boarded(0.158, 0.84, '#d9743a', 1.94),
            lower: [[0.72, 1.12, 1]],
            upperWindows: [
              [0.37, 0.92, 1],
              [0.74, 0.96, 1],
            ],
            loft: ['lights'],
            stack: 'none',
            outrigger: { side: 'both', two: 3, eaves: 4.2, ridge: 5.1, roof: 'lean' },
          },
        ],
        [
          'w50926480',
          'L',
          {
            wall: 'gault:#6f6048',
            frame: '#f0efea',
            paint: '#c9cac7',
            door: 0.58,
            ...two(0.64, 0.32, 0.79, 0.88),
            stack: 'far',
            stackRows: 2,
            pots: 8,
            loft: ['light'],
            outrigger: false,
            add: [room(0, 2.3, 7.4, 13, 5.3, 6.6, 'shed')],
          },
        ],
        [
          'w50926481',
          'R',
          {
            coat: 'painted:#e9e8e4',
            lintel: 'render:#e9e8e4',
            sill: '#e4e3df',
            paint: '#d8d9d6',
            door: 0.6,
            ...two(0.58, 0.19, 0.65, 0.8),
            stack: 'far',
            pots: 4,
            outrigger: false,
            add: [room(0, 4.3, 7.4, 13, 5.2, 6.6, 'shed')],
          },
        ],
        [
          'w50926451',
          'L',
          {
            wall: 'gault:#ab9768',
            paint: '#5c6a5a',
            door: 0.72,
            ...two(0.61, 0.35, 0.8, 0.82),
            stack: 'door',
            pots: 4,
            outrigger: [
              { side: 'left', one: 3, low: 2.8 },
              { side: 'right', one: 5.5, low: 2.2, lowRoof: 'flat' },
            ],
          },
        ],
      ],
    },
    {
      type: 'roundDoorRow',
      ...east,
      eaves: 5.55,
      ridge: 7.65,
      depth: 7.4,
      arch: 'flat',
      heads: [2.42, 5],
      tall: [1.64, 1.48],
      wall: 'gault:#bba878',
      homes: [
        [
          'w50926482',
          'R',
          {
            paint: '#8c3a36',
            door: 0.74,
            ...two(0.6, 0.24, 0.66, 0.86),
            stack: 'far',
            pots: 4,
            outrigger: [
              { side: 'left', two: 2, one: 1.2, eaves: 4.3, ridge: 5.2, roof: 'lean' },
              { side: 'right', two: 3.8 },
            ],
          },
        ],
        [
          'w50926445',
          'R',
          {
            paint: '#d9d5c8',
            door: 0.72,
            ...two(0.62, 0.26, 0.66, 0.86),
            stack: 'none',
            outrigger: { side: 'both', one: 1.2 },
          },
        ],
        [
          'w50926446',
          'R',
          {
            wall: 'gault:#a3916a',
            frame: '#f0efea',
            paint: '#8c3a36',
            door: 0.72,
            ...two(0.6, 0.3, 0.66, 0.9),
            stack: 'door',
            pots: 5,
            outrigger: [
              { side: 'left', one: 6, low: 2.9 },
              { side: 'right', one: 2.2 },
            ],
          },
        ],
      ],
    },
    // The low end of the row runs on into the restaurant at the corner.
    {
      type: 'lintelRow',
      ...east,
      eaves: 5.5,
      ridge: 7.3,
      depth: 7.8,
      heads: [2.42, 4.98],
      tall: [1.64, 1.48],
      homes: [
        [
          'w50926447',
          'L',
          {
            wall: clean,
            paint: '#dfe2e2',
            door: 0.7,
            ...two(0.65, 0.31, 0.68, 0.8),
            stack: 'far',
            pots: 4,
            outrigger: { side: 'left', one: 2.2, low: 2.1 },
          },
        ],
        [
          'w50926448',
          'R',
          {
            wall: clean,
            pipe: '#8f3a34',
            paint: '#8f3632',
            door: 0.9,
            ...two(0.7, 0.32, 0.72, 0.84),
            stack: 'far',
            pots: 5,
            outrigger: [
              { side: 'left', one: 4.5, low: 2 },
              { side: 'right', two: 2.4, eaves: 4.7, ridge: 5.3, roof: 'lean' },
            ],
          },
        ],
        // The upper sashes of the last two reach the gutter and have no stone head.
        [
          'w50926449',
          'R',
          {
            wall: 'gault:#7f745d',
            plinth: shade,
            lintel: 'render:#b5a68b',
            heads: [2.42, 5.24],
            paint: '#8f3632',
            door: 0.84,
            ...two(0.62, 0.34, 0.79, 0.86),
            stack: 'far',
            pots: 2,
            outrigger: { side: 'right', one: 2.4, low: 2.5 },
          },
        ],
        [
          'w50926450',
          'L',
          {
            wall: 'gault:#8f8269',
            plinth: shade,
            lintel: 'render:#b5a68b',
            heads: [2.42, 5.24],
            paint: '#e6e6e2',
            doorStyle: 'half',
            door: 0.62,
            ...two(0.57, 0.17, 0.69, 0.92),
            stack: 'none',
            outrigger: [
              { side: 'left', two: 2.4, eaves: 4.4, ridge: 5.2, roof: 'lean' },
              { side: 'right', one: 4.6, low: 2.2 },
            ],
          },
        ],
      ],
    },
    // Hanley Terrace. Each pair shares a low block with a steep roof in front, and
    // the front doors stand beside it.
    {
      type: 'leanPorch',
      edge: 3,
      eaves: 5.3,
      ridge: 7.9,
      depth: 9.6,
      wall: 'gault:#c2ab7e',
      cover: 'pantile:#4c423b',
      crest: '#463c36',
      porch: 'none',
      stack: 'none',
      doorStyle: 'half',
      heads: [2.16, 4.72],
      garden: 'wall',
      gardenWall: 'gault:#bda274',
      divider: 'hedge',
      drive: 'none',
      paving: 'concrete',
      footway: 4.75,
      homes: [
        ['w827854981', 'L', { ...left(), frame: '#efeee9', garden: 'open', drive: 'front', paint: '#5a3f31' }],
        ['w827854982', 'R', { ...right(), loft: ['light'], paint: '#4d3426' }],
        ['w827854983', 'L', { ...left(), loft: ['light'], paint: '#4d3426' }],
        ['w827854984', 'R', { ...right(), frame: '#efeee9', paint: '#3f4a44' }],
        ['w134235737', 'L', { ...left(true), walls: { right: {} }, paint: '#3d4c8a' }],
      ],
    },
    // Two pairs of the 1890s with white bays through both floors.
    {
      type: 'tallBayRow',
      edge: 5,
      roof: 'hip',
      eaves: 5.6,
      ridge: 8.1,
      depth: 8.6,
      footway: 4.6,
      ...bayed,
      homes: [
        [
          'w134235735',
          'R',
          {
            door: 1.75,
            bay: { at: 0.7, apron: 'gault:#a89a7c' },
            add: [oriel(4.95)],
            stack: 'far',
            paint: '#5a3a2a',
            rear: [5.4, 7.1, 'shed'],
          },
        ],
        [
          'w134235736',
          'R',
          {
            door: 1.95,
            bay: { at: 0.7 },
            add: [oriel(5.15)],
            stack: 'far',
            paint: '#8a4a26',
            rear: [5.4, 7.1, 'shed'],
          },
        ],
      ],
    },
    {
      type: 'tallBayRow',
      edge: 5,
      roof: 'hip',
      eaves: 5.5,
      ridge: 8.05,
      depth: 9,
      footway: 4.75,
      ...bayed,
      bay: { ...bayed.bay, apron: 'gault:#a89a7c' },
      rear: false,
      homes: [
        // The survey shows its north end only through the crowns of trees.
        [
          'w134235734',
          'L',
          {
            door: 4.35,
            bay: { at: 0.645 },
            lower: [[0.15, 1.2, 1]],
            upperWindows: [
              [0.15, 1.1, 1],
              [0.9, 0.8, 1],
            ],
            stack: 'far',
            paint: '#3f5548',
            garden: 'privet',
            add: [oriel(4.35), room(7.9, 11.6, 9, 14.8, 5.4, 7.1, 'shed'), room(2.5, 7.9, 9, 14, 2.5, 3.4)],
          },
        ],
        [
          'w134235732',
          'R',
          {
            door: 1.75,
            bay: { at: 0.6 },
            stack: 'none',
            paint: '#3a3f45',
            add: [oriel(5.95), room(0, 3.5, 9, 14.8, 5.4, 7.1, 'shed')],
          },
        ],
      ],
    },
    // West side again: two pairs with low bays under brown clay tiles.
    {
      type: 'stoneBayRow',
      ...tiled,
      // The ground rises to the doors of 181 and 185, so their steps are low.
      eaves: 5.5,
      ridge: 8.4,
      depth: 8.2,
      bay: { ...tiled.bay, wide: 1.9 },
      homes: [
        [
          'w52530444',
          'R',
          { edge: 3, raise: -0.045, paint: '#4a2c2a', stack: 'far', rear: [5.3, 7.8, 'shed'] },
        ],
        [
          'w52530443',
          'L',
          {
            edge: 1,
            paint: '#35485a',
            stack: 'far',
            rear: false,
            add: [room(0, 2.9, 8.2, 12.5, 5.3, 7.8, 'shed'), room(2.9, 4.6, 8.2, 12.5, 2.4, 3)],
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      ...tiled,
      eaves: 5.4,
      ridge: 7.95,
      depth: 8,
      quoins: 'brick:#935a48',
      door: 2.12,
      homes: [
        [
          'w52530441',
          'R',
          { edge: 3, raise: -0.0495, paint: '#2f4a3c', stack: 'far', rear: [5.2, 6.9, 'shed'] },
        ],
        [
          'w52530442',
          'L',
          {
            edge: 1,
            paint: '#5a2f2b',
            sides: 'gault:#b9a77c',
            walls: { right: {} },
            stack: 'far',
            rear: [5.2, 6.9, 'shed'],
            flank: 'wall',
          },
        ],
      ],
    },
    // About 1990. The first turns its gable to the street.
    {
      type: 'infill',
      edge: 1,
      ridge: 7.6,
      depth: 5.9,
      wall: 'gault:#aa9f88',
      cover: 'slate:#7d7f82',
      crest: '#6f7174',
      band: 'brick:#96634f',
      bandAt: [0.8, 3.3],
      bandHigh: 0.08,
      lintel: 'brick:#96634f',
      trim: '#3a3532',
      gutter: '#2f2d2b',
      frame: '#3d3733',
      sill: '#8a6d5e',
      glazing: 'plain',
      doorStyle: 'plank',
      stack: 'none',
      garden: 'none',
      heads: [2.2, 4.85],
      tall: [1.35, 1.3],
      homes: [
        [
          'w52527599',
          'R',
          {
            ridges: 'each',
            eaves: 5.4,
            ridge: 7.7,
            paint: '#3d2f28',
            lower: [
              [0.5, 0.6, 1],
              [0.78, 0.6, 1],
            ],
            upperWindows: [
              [0.24, 0.6, 1],
              [0.5, 0.6, 1],
              [0.78, 0.6, 1],
            ],
          },
        ],
        [
          'w52527598',
          'L',
          {
            eaves: 5.7,
            ridge: 7.5,
            paint: '#3d2f28',
            lower: [
              [0.42, 0.6, 1],
              [0.72, 0.6, 1],
            ],
            upperWindows: [
              [0.2, 0.6, 1],
              [0.46, 0.6, 1],
              [0.72, 0.6, 1],
            ],
            walls: { right: { upper: [[0.5, 1.1, 2]] } },
          },
        ],
      ],
    },
    // Three storeys behind the willows, with garages to the lane at the back.
    {
      type: 'garageTown',
      edge: 7,
      eaves: 7.3,
      ridge: 8.9,
      depth: 7.2,
      road: 'w52530446',
      wall: 'brick:#93705c',
      cover: 'concrete:#4d4641',
      frame: '#efeee9',
      rear: [4.9, 5.6, 'lean'],
      homes: [
        ['w827854978', 'L'],
        ['w827854979', 'L'],
        ['w827854980', 'L'],
      ],
    },
  ],
} satisfies StreetStudy
