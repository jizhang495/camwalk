import type { Outrigger } from '../homeTerraceTypes'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Sedgwick Street between Wetenhall Road and Cromwell Road: 95 to 133 on the west
// side and 92 to 150 on the east side. Left is the lower number on the west side and
// the higher one on the east side.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019: eaves,
// ridges, box lofts, chimneys and the rooms behind each house. The survey shows the
// north end about 3 m further east than the outlines and the homes from 107 to 113
// and 130 to 142 half a metre wider. The outlines are kept, because the mapped road
// goes with them. Where a gap between two of them is a roof in the survey, or much
// narrower, the home beside it runs on (107, 108, 130 and 142).
// Seen in https://www.geograph.org.uk/photo/6247704 (26 August 2019), from Cromwell
// Road to the south: 115 to 133 closely, 99 to 113 and 132 to 144 at an angle, the
// painted end wall of 128 with its chimney, front walls, hedges, bins, lamps, poles.
// Which bay belongs to which home follows from the downpipes, which stand under every
// second chimney, and from the focal length of the camera.
// Estimated: 95, 97 and 146 to 150 after their neighbours, all fronts from 92 to 128,
// door colours except the red one of 133, and all windows at the rear. Doors without
// a photograph stand on the side of the rooms behind, away from the chimney.

/** Board fences round the gardens, which meet those of the next street half way. Their lines are estimates. */
const plot = (deep: number): HomeChange['yard'] => ({ deep, kind: 'fence', gate: 'none' })

const sooty = 'gault:#8d7f63',
  brown = 'gault:#998a6b',
  stock = 'gault:#a5946f',
  warm = 'gault:#b09e74',
  pale = 'gault:#c9ba90'
const white = 'render:#eceae2',
  bare = 'render:#c3a269',
  red = 'brick:#93594a'
const slates = '#5e5f62',
  black = '#1f2022'

/** One sash over another, away from the door. */
const one = (at = 0.68, low = 0.95, up = 0.84): HomeChange => ({
  lower: [[at, low, 1]],
  upperWindows: [[at, up, 1]],
})
/** Two sashes upstairs over one or a pair. */
const two = (low = 1.05, lights = 1, at = 0.67): HomeChange => ({
  lower: [[at, low, lights]],
  upperWindows: [
    [0.25, 0.76, 1],
    [0.73, 0.8, 1],
  ],
})
/** The front under one coat, with its heads and sills. */
const coat = (colour: `#${string}`, finish: 'painted' | 'render' = 'painted'): HomeChange => ({
  coat: `${finish}:${colour}`,
  lintel: `render:${colour}`,
})
/** Rooms behind the side of the front door, half of a gable shared with the next home. */
const half = (side: 'left' | 'right', two: number, one = 0, about: Outrigger = {}): Outrigger => ({
  side,
  two,
  one,
  roof: 'shed',
  eaves: 4.7,
  ridge: 5.6,
  low: 2.4,
  ...about,
})

const row = {
  type: 'lintelRow',
  heads: [2.38, 4.9],
  tall: [1.6, 1.5],
  lintel: white,
  sill: '#e4e1d6',
  trim: '#3a3a38',
  gutter: '#26282a',
  crest: slates,
  garden: 'none',
  divider: 'wall',
  screen: true,
  overhang: 0.14,
  stackRows: 1,
  pots: 4,
  stackWall: 'gault:#7d7058',
} satisfies HomeChange & { type: 'lintelRow' }
/** Two tall sashes with stone heads, red courses at their heads and sills and a cogged one at the gutter. */
const bayed = {
  ...row,
  heads: [2.5, 4.92],
  tall: [1.62, 1.52],
  lower: [],
  upperWindows: [
    [0.25, 0.74, 1],
    [0.75, 0.74, 1],
  ],
  band: red,
  bandAt: [3.3, 4.97],
  // The top course shows below the gutter.
  trim: '#75493c',
  bandHigh: 0.075,
  bandOn: 'front',
  dentil: 'gault:#a08c66',
  cogged: 'eaves',
} satisfies HomeChange & { type: 'lintelRow' }
const redBay = {
  shape: 'canted',
  storeys: 1,
  wide: 2.7,
  out: 0.65,
  top: 'hip',
  lights: 1,
  pier: 0.3,
  brick: red,
  base: red,
  paint: '#e9e6dc',
} satisfies HomeChange['bay']
const whiteBay = { ...redBay, brick: 'painted:#efece4', base: 'painted:#efece4' } satisfies HomeChange['bay']
const west = { edge: 0 },
  east = { edge: 2 }

export default {
  footway: 1.5,
  tarmac: true,
  homes: [
    // 95 and 97 on the corner of Wetenhall Road
    {
      ...bayed,
      ...west,
      depth: 8,
      eaves: 5.55,
      ridge: 7.7,
      wall: warm,
      porch: 'lean',
      hood: 'slate:#66686c',
      bay: { ...whiteBay, wide: 2.6, out: 0.6, top: 'flat' },
      bandAt: [4.15],
      homes: [
        [
          'w133504435',
          'R',
          {
            screen: false,
            paint: '#36503f',
            outrigger: half('right', 2.5, 4.5, { ridge: 6.4, low: 2.5, wide: 2.9 }),
          },
        ],
        [
          'w430553453',
          'L',
          {
            wall: stock,
            paint: '#e2e0d7',
            outrigger: [
              half('left', 2.4, 1.2, { ridge: 6.4, wide: 2.9 }),
              { side: 'right', one: 3.2, low: 2.5, wide: 1.8 },
            ],
          },
        ],
      ],
    },
    // 99 and 101
    {
      ...bayed,
      ...west,
      depth: 7.85,
      eaves: 5.5,
      ridge: 7.6,
      wall: pale,
      porch: 'lean',
      hood: 'slate:#66686c',
      bay: { ...whiteBay, wide: 2.6, out: 0.55, top: 'flat' },
      bandAt: [3.28, 4.15],
      garden: 'none',
      homes: [
        [
          'w133504439',
          'R',
          {
            paint: '#5b2f33',
            loft: ['box'],
            outrigger: half('right', 2.8, 4.5, { ridge: 6.5, low: 2.7, wide: 2.9 }),
          },
        ],
        [
          'w430553167',
          'L',
          { paint: '#2c3d4f', outrigger: half('left', 2.8, 3, { ridge: 6.5, low: 2.7, wide: 2.9 }) },
        ],
      ],
    },
    // 103 and 105
    {
      ...bayed,
      ...west,
      depth: 8.15,
      eaves: 5.6,
      ridge: 8.05,
      wall: warm,
      porch: 'lean',
      hood: 'slate:#66686c',
      bay: { ...whiteBay, wide: 2.7, out: 0.55, top: 'flat' },
      bandAt: [],
      garden: 'none',
      homes: [
        [
          'w133504442',
          'R',
          { paint: black, outrigger: half('right', 2.9, 2.7, { ridge: 6.9, low: 2.7, wide: 3 }) },
        ],
        [
          'w430553172',
          'L',
          {
            wall: pale,
            paint: '#3f5a68',
            loft: ['box'],
            outrigger: half('left', 2.9, 2.7, { ridge: 6.9, low: 2.7, wide: 3 }),
          },
        ],
      ],
    },
    // 107 to 113. One long slate roof covers the white bays and the doors. The low walls
    // and hedges before them stand in places/sedgwickNorth.ts, as those of 95 and 97 do.
    {
      ...bayed,
      ...west,
      depth: 7.45,
      eaves: 5.65,
      ridge: 8,
      wall: pale,
      sides: brown,
      heads: [2.5, 5],
      porch: 'lean',
      hood: 'slate:#66686c',
      bay: { ...whiteBay, wide: 2.7, out: 0.6, top: 'flat' },
      bandAt: [4.2],
      homes: [
        [
          'w133504449',
          'R',
          {
            stretch: [1.2, 0],
            paint: '#6e2f2f',
            loft: ['box'],
            outrigger: half('right', 5.6, 1.7, { eaves: 5, ridge: 6.8, wide: 2.9 }),
          },
        ],
        [
          'w430813330',
          'L',
          {
            paint: '#e4e2da',
            outrigger: half('left', 5.6, 1.6, { eaves: 5, ridge: 6.8, wide: 2.7 }),
          },
        ],
        [
          'w430813336',
          'R',
          {
            paint: '#2d3b33',
            outrigger: half('right', 5.6, 1.5, { eaves: 5, ridge: 6.7, wide: 2.8 }),
          },
        ],
        [
          'w430813351',
          'L',
          { paint: '#27384c', outrigger: half('left', 5.6, 1.2, { eaves: 5, ridge: 6.7, wide: 2.8 }) },
        ],
      ],
    },
    // 115 to 133, ten homes under one roof. The bays stand in pairs below the chimneys.
    {
      ...bayed,
      ...west,
      depth: 7.6,
      yard: plot(19),
      eaves: 5.45,
      ridge: 7.7,
      wall: pale,
      sides: sooty,
      crest: '#80564a',
      bay: redBay,
      garden: 'wall',
      footway: 4.95,
      homes: [
        [
          'w133504444',
          'R',
          {
            bay: whiteBay,
            garden: 'hedge',
            divider: 'hedge',
            paint: '#30353a',
            outrigger: half('right', 6, 0, { ridge: 5.4, eaves: 4.9, wide: 2.4 }),
          },
        ],
        [
          'w430813359',
          'L',
          {
            garden: 'hedge',
            divider: 'hedge',
            paint: '#e9e8e3',
            loft: ['box'],
            outrigger: half('left', 2.7, 2),
          },
        ],
        [
          'w430813361',
          'R',
          { garden: 'open', divider: 'hedge', paint: '#3a4a3f', outrigger: half('right', 2.6, 1.2) },
        ],
        [
          'w430813365',
          'L',
          { gardenWall: 'painted:#e6e4dc', lintel: bare, paint: '#4a3a31', outrigger: half('left', 2.5, 1.5) },
        ],
        [
          'w430813368',
          'R',
          {
            gardenWall: 'painted:#e6e4dc',
            bay: whiteBay,
            paint: '#7f3530',
            outrigger: half('right', 2.8, 1.2),
          },
        ],
        [
          'w430813373',
          'L',
          { gardenWall: 'gault:#a2926f', bins: true, paint: '#26384d', outrigger: half('left', 2.7, 1.2) },
        ],
        [
          'w430813380',
          'R',
          {
            gardenWall: 'gault:#8d7f63',
            bins: true,
            lintel: bare,
            paint: '#3a2c26',
            outrigger: half('right', 3, 1.9),
          },
        ],
        [
          'w430813386',
          'L',
          {
            gardenWall: 'brick:#80594a',
            bins: true,
            paint: '#e9e8e3',
            outrigger: half('left', 2.4, 2.6, { low: 2.8 }),
          },
        ],
        [
          'w430813391',
          'R',
          {
            gardenWall: 'gault:#8d7f63',
            paint: '#e9e8e3',
            loft: ['box'],
            outrigger: half('right', 2.6, 2.5, { low: 2.8 }),
          },
        ],
        [
          'w430813400',
          'L',
          {
            gardenWall: 'gault:#8d7f63',
            stackHigh: 0.55,
            stackLong: 1.5,
            pots: 1,
            screen: false,
            paint: '#a92f38',
            outrigger: half('left', 2.3, 1.3),
          },
        ],
      ],
    },
    // 150 to 144, wider homes with three narrow sashes upstairs
    {
      ...bayed,
      ...east,
      depth: 6.55,
      yard: plot(17.8),
      eaves: 5.4,
      ridge: 7.5,
      wall: stock,
      bay: { ...redBay, wide: 3 },
      upperWindows: [
        [0.18, 0.72, 1],
        [0.5, 0.72, 1],
        [0.82, 0.72, 1],
      ],
      garden: 'wall',
      footway: 4.95,
      homes: [
        [
          'w430813455',
          'R',
          { stackIn: 3.6, screen: false, paint: '#2f4a3f', outrigger: { side: 'both', one: 4.2, low: 2.7 } },
        ],
        [
          'w430813451',
          'L',
          {
            wall: brown,
            paint: '#e4e2da',
            outrigger: { side: 'left', wide: 5.3, two: 3.5, one: 1.4, roof: 'lean', eaves: 4.7, ridge: 5.4 },
          },
        ],
        [
          'w430813447',
          'R',
          { paint: '#26384d', outrigger: half('right', 3.5, 1.2, { eaves: 5, ridge: 5.7, wide: 2.8 }) },
        ],
        [
          'w133491513',
          'L',
          {
            wall: brown,
            paint: '#6b2c2a',
            outrigger: half('left', 3, 3.5, { eaves: 4.5, ridge: 5.6, wide: 3.2 }),
          },
        ],
      ],
    },
    // 142 to 132, narrower, with the same red bays
    {
      ...bayed,
      ...east,
      depth: 7.25,
      eaves: 5.3,
      ridge: 7.4,
      heads: [2.45, 4.8],
      bandAt: [3.18, 4.85],
      wall: stock,
      bay: { ...redBay, wide: 2.35, out: 0.6 },
      garden: 'wall',
      footway: 4.85,
      homes: [
        [
          'w430813442',
          'R',
          { stretch: [1.1, 0], paint: '#3a3f3c', outrigger: half('right', 2.6, 4, { low: 2.6 }) },
        ],
        [
          'w430813438',
          'L',
          { paint: '#dedcd2', loft: ['box'], outrigger: half('left', 2.6, 4.5, { low: 2.6 }) },
        ],
        ['w430813428', 'R', { wall: warm, paint: '#5b2c33', loft: ['box'], outrigger: half('right', 2.7, 0) }],
        ['w430813418', 'L', { wall: warm, paint: '#4b6a7a', outrigger: half('left', 2.7, 0) }],
        ['w430813405', 'R', { wall: brown, paint: black, outrigger: half('right', 2.4, 0) }],
        ['w430813394', 'L', { wall: brown, paint: '#e4e2da', outrigger: half('left', 3.4, 1) }],
      ],
    },
    // 130 has lower eaves and a room of its own behind.
    {
      ...row,
      ...east,
      depth: 7.2,
      yard: plot(18.4),
      eaves: 4.95,
      ridge: 7.3,
      wall: brown,
      ...two(1.05),
      heads: [2.3, 4.6],
      garden: 'hedge',
      footway: 4.9,
      homes: [
        [
          'w133491492',
          'R',
          {
            stretch: [0, 0.5],
            paint: '#3c4f63',
            outrigger: { side: 'right', wide: 3.2, two: 4.2, roof: 'gable', eaves: 5, ridge: 6.3 },
          },
        ],
      ],
    },
    // 128 to 122. The end wall of 128 is painted.
    {
      ...row,
      ...east,
      depth: 8.05,
      eaves: 5.45,
      ridge: 7.75,
      wall: stock,
      ...two(1.1),
      homes: [
        [
          'w430813383',
          'L',
          {
            sides: 'render:#d9d6cf',
            paint: '#2b4a68',
            outrigger: half('left', 2.5, 2.8, { low: 2.7, wide: 2.8 }),
          },
        ],
        ['w430813376', 'R', { wall: warm, paint: '#74332c', outrigger: half('right', 2.3, 0) }],
        ['w430813370', 'L', { ...coat('#ece7da'), paint: '#33453c', outrigger: half('left', 2.3, 2) }],
        ['w133491500', 'R', { paint: '#dedbd0', outrigger: half('right', 3.2, 0) }],
      ],
    },
    // 120 stands by itself. It was a marine store and a general store.
    {
      ...row,
      ...east,
      depth: 8.65,
      eaves: 5.2,
      ridge: 7.6,
      wall: brown,
      lower: [
        [0.16, 1.05, 1],
        [0.84, 1.05, 1],
      ],
      upperWindows: [
        [0.16, 0.86, 1],
        [0.84, 0.86, 1],
      ],
      heads: [2.36, 4.72],
      stack: 'none',
      homes: [
        [
          'w133491524',
          'C',
          {
            paint: '#3a4a3f',
            outrigger: [
              { side: 'right', wide: 3.7, two: 2.6, one: 0, roof: 'gable', eaves: 5.2, ridge: 6.6 },
              { side: 'left', wide: 2.2, two: 1.4, one: 1.2, roof: 'lean', eaves: 4.4, ridge: 5.1 },
            ],
          },
        ],
      ],
    },
    // 116 and 114 are lower than the rest of their row.
    {
      ...row,
      ...east,
      depth: 7.35,
      eaves: 5,
      ridge: 7.05,
      heads: [2.32, 4.62],
      tall: [1.55, 1.4],
      wall: brown,
      ...one(),
      homes: [
        [
          'w430813357',
          'L',
          {
            ...coat('#efece2'),
            paint: '#59707c',
            stack: 'none',
            outrigger: { side: 'both', one: 2.6, low: 3 },
          },
        ],
        [
          'w430813353',
          'R',
          {
            stack: 'none',
            paint: '#dfddd3',
            outrigger: [
              half('right', 4, 0, { eaves: 4.6, ridge: 5.3, wide: 2.1 }),
              { side: 'left', one: 2.2, low: 3, wide: 1.6 },
            ],
          },
        ],
      ],
    },
    // 112 to 92. The roof runs on over the gap which the map shows between 108 and 100.
    {
      ...row,
      ...east,
      depth: 7.4,
      eaves: 5.5,
      ridge: 7.7,
      wall: stock,
      ...one(),
      homes: [
        ['w430813341', 'L', { wall: sooty, paint: '#5c2f2c', outrigger: half('left', 3, 0.9, { ridge: 5.9 }) }],
        ['w430813333', 'R', { paint: '#36503f', outrigger: half('right', 2.8, 0, { ridge: 5.8 }) }],
        [
          'w133491520',
          'L',
          {
            wall: warm,
            stretch: [0, 1.5],
            paint: '#e2e0d7',
            lower: [[0.4, 0.95, 1]],
            upperWindows: [
              [0.4, 0.84, 1],
              [0.88, 0.8, 1],
            ],
            passage: [0.87, 1],
            outrigger: half('left', 2.8, 0, { ridge: 5.8, wide: 2.2 }),
          },
        ],
        [
          'w430813307',
          'L',
          {
            ...two(1.2, 2),
            stretch: [0.7, 0],
            door: 1.65,
            paint: '#25344a',
            outrigger: { side: 'left', wide: 3, two: 6, roof: 'gable', eaves: 5, ridge: 6.2 },
          },
        ],
        [
          'w430813564',
          'R',
          {
            ...two(1.2, 2),
            wall: warm,
            paint: '#6d3b2e',
            outrigger: half('right', 2.7, 1.5, { ridge: 5.8, wide: 2.9 }),
          },
        ],
        [
          'w430813558',
          'L',
          {
            ...two(1.2, 2),
            ...coat('#e6dfce'),
            paint: '#2e4a42',
            outrigger: half('left', 2.7, 1.5, { ridge: 5.8, wide: 2.9 }),
          },
        ],
        [
          'w430813551',
          'R',
          { ...two(1.2, 2), paint: '#e4e2da', outrigger: half('right', 2.8, 1.5, { ridge: 5.8, wide: 3 }) },
        ],
        [
          'w133491517',
          'L',
          {
            ...two(1.2, 2),
            wall: brown,
            paint: '#2b3444',
            outrigger: half('left', 2.8, 4.4, { ridge: 5.8, wide: 2.6 }),
          },
        ],
      ],
    },
    // Garage at the end of the garden of 129 with a gable to Cavendish Place. Its walls, tiles and doors are estimated.
    {
      type: 'garage',
      edge: 2,
      road: 'w3959580',
      eaves: 2.1,
      ridge: 3.6,
      roof: 'gable',
      ridges: 'each',
      wall: 'gault:#a2926f',
      cover: 'plain:#6b5548',
      homes: [['w1266962477', 'C']],
    },
  ],
} satisfies StreetStudy
