import type { HomeChange, HomeOptions, WingRoof } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Sturton Street, the even side from 14 to 150 and the west side from 111 to
// 117. Plain cottage fronts of the 1870s and 1880s straight off a narrow tarmac
// pavement, each with its own paint, soot and door under long slate roofs.
//
// Measured: eaves, ridges, depths, box lofts and the rooms behind each house
// come from the Environment Agency 1 m height survey flown on 11 December 2019.
// Fronts were matched to house numbers by fitting the camera of a photograph to
// the mapped corners, which also gave the door sides and stacks.
//
// Seen in photographs:
// - 14 and 16 from the yard opposite: brochure of The Courtyard, Sturton Street (May 2025), at
//   https://assets.savills.com/properties/GB0405L193320/b34b931e10acc1eeee026bc42e217322-the-courtyard-sturton-street.pdf
// - 60 from the south: https://www.geograph.org.uk/photo/5810774 (June 2018)
//   and its bare end wall: https://www.geograph.org.uk/photo/5359491 (April 2017)
// - 38 to 42: https://www.geograph.org.uk/photo/6559279 (February 2019)
// - 66 to 98 from the south: https://www.geograph.org.uk/photo/7845167 (July 2023)
// - 82 to 118 from the north: https://www.geograph.org.uk/photo/5219974 (June 2016)
//   and https://www.geograph.org.uk/photo/6688238 (October 2019)
// - the red cornice of 100: https://www.geograph.org.uk/photo/6661189 (November 2020)
// - 126 to 134: https://www.geograph.org.uk/photo/5810768 (June 2018)
//   and https://www.geograph.org.uk/photo/4813588 (June 2015)
// - 136, 138 and 140: https://www.geograph.org.uk/photo/6559291 (February 2019)
// - 111, 113 and 115: https://capturingcambridge.org/sturton-town/sturton-street/
//   (12 September 2021)
// - 4 and 6, at an angle: https://www.geograph.org.uk/photo/5362334 (19 April 2017)
// - pole, lamp, parked cars and pavement: 5219974 and
//   https://www.geograph.org.uk/photo/6035220 (January 2019)
//
// Estimated: 8, 10, 12, 18 to 24, 44 to 56, 115a and 117 have no photograph. They follow
// their neighbours, and their door sides follow the surveyed rear rooms. The
// fronts of 140 to 148 are known only at a sharp angle. All windows at the rear
// and most door colours are estimates. The lamp and the pole are within a few
// metres. The name stones are left blank.

const clean = 'gault:#cdbd92'
const stock = 'gault:#a39678'
const sooty = 'gault:#857a65'
const white = 'render:#e9e6dc'
const buff = 'render:#c9b48a'
const cream = '#efe9da'

/** One sash on each floor, in line. */
const one = (at = 0.66, wide = 0.92): HomeChange => ({
  lower: [[at, wide, 1]],
  upperWindows: [[at, wide - 0.06, 1]],
})
const pair: HomeOptions['upperWindows'] = [
  [0.25, 0.82, 1],
  [0.74, 0.86, 1],
]
/** Flared white heads, wider at the top than the opening. */
const flared: HomeChange = { arch: 'gauged', lintel: white }
/** The same head under the paint of the front. */
const coated = (coat: `#${string}`): HomeChange => ({ coat: `painted:${coat}`, lintel: `render:${coat}` })
const brown = '#4d3227'
/** Close boards in front of a house, open at the path to the door, and down its left side. */
const boards = (wide: number, door: 'left' | 'right'): NonNullable<HomeOptions['fences']> => {
  const path = door === 'left' ? 0.87 : wide - 0.86
  return [
    ['fence', [0.04, -5], [0.04, -0.3], 1.1, brown],
    ['fence', [0.04, -5], [path - 0.52, -5], 1.1, brown],
    ['fence', [path + 0.52, -5], [wide - 0.02, -5], 1.1, brown],
  ]
}
/** Plank door of a covered way to the yard, with its lintel. */
const way = (
  at: number,
  colour: `#${string}`,
  head: HomeOptions['lintel'] & string
): HomeOptions['patches'] => [
  [at, 0.86, 0.06, 2.08, `plank:${colour}`],
  [at, 1.12, 2.12, 2.4, head],
]

/** Rooms behind a house whose party walls run askew: left, right, front and back in metres. */
const room = (
  left: number,
  right: number,
  front: number,
  back: number,
  eaves: number,
  ridge: number,
  roof: WingRoof = 'lean'
): NonNullable<HomeOptions['add']>[number] => ({ at: [left, right, front, back], wing: [eaves, ridge, roof] })

/** The same across the whole house within its outline. The rest is a yard. */
const slices = (
  ...parts: [deep: number, wing: [eaves: number, ridge: number, roof: WingRoof]][]
): HomeOptions['rear'] => [...parts, [20, false]]

/** Common to all the rows on the pavement. */
const row: HomeChange & { type: 'lintelRow' } = {
  type: 'lintelRow',
  edge: 3,
  rear: false,
  stackRows: 1,
  pots: 4,
  stackWall: 'gault:#73684f',
  pipe: '#2f3132',
  trim: '#5f5a52',
  garden: 'none',
  ...flared,
}

export default {
  tarmac: true,
  homes: [
    // East side, from The Petersfield on the corner of Hooper Street to the college hall. 6 has the
    // colours of the photograph of 2017 and 4 shares its stack.
    {
      type: 'roundDoorRow',
      ...flared,
      edge: 2,
      eaves: 5.8,
      ridge: 7.4,
      depth: 8.7,
      heads: [2.34, 5.25],
      tall: [1.5, 1.6],
      garden: 'none',
      rear: false,
      panes: [2, 1],
      stackRows: 2,
      pots: 4,
      stackWall: 'gault:#73684f',
      trim: '#26282a',
      upperWindows: [
        [0.27, 0.84, 1],
        [0.74, 0.84, 1],
      ],
      lower: [[0.68, 0.94, 1]],
      door: 0.72,
      homes: [
        [
          'w134249234',
          'L',
          {
            wall: 'gault:#d6c48a',
            lintel: 'gault:#c3b089',
            sill: '#c3b089',
            stack: 'far',
            paint: '#3b3f3a',
            outrigger: { side: 'left', two: 2.6, one: 2.5 },
          },
        ],
        [
          'w37800821',
          'R',
          {
            wall: 'gault:#93835f',
            sill: '#40597f',
            stack: 'none',
            paint: '#c9ced1',
            patches: [[0.32, 1.14, 2.34, 2.58, 'render:#4f7fb8']],
            outrigger: { side: 'left', two: 2.6, one: 2.5 },
          },
        ],
      ],
    },
    // 8 stands back from the others, so that the brown end of 10 shows. No photograph has their fronts.
    {
      type: 'plainRow',
      edge: 2,
      eaves: 5.9,
      ridge: 7.7,
      depth: 8.6,
      heads: [2.4, 5.2],
      garden: 'none',
      rear: false,
      wall: stock,
      stackRows: 1,
      pots: 4,
      stackWall: 'gault:#73684f',
      trim: '#3a3733',
      ...one(0.65),
      homes: [
        ['w134249231', 'R', { ...flared, paint: '#5b3a28', outrigger: { side: 'both', two: 2.2, one: 1.5 } }],
        [
          'w134249233',
          'L',
          {
            sides: 'gault:#8a6a4e',
            walls: { right: {} },
            paint: '#3a3e42',
            outrigger: { side: 'left', two: 3, one: 2.4 },
          },
        ],
        [
          'w134249232',
          'R',
          { wall: clean, stack: 'none', paint: '#7c2528', outrigger: { side: 'left', two: 3, one: 2.4 } },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 2,
      eaves: 5.3,
      ridge: 7.9,
      depth: 7.8,
      heads: [2.4, 4.94],
      rear: false,
      wall: stock,
      stackRows: 1,
      pots: 4,
      stackWall: 'gault:#73684f',
      trim: '#5f5a52',
      garden: 'none',
      ...one(0.65),
      homes: [
        [
          'w827854960',
          'L',
          {
            outrigger: { side: 'left', two: 2, one: 4, eaves: 4.3, ridge: 5.2, roof: 'lean', low: 2.8 },
            paint: '#3d5a4a',
          },
        ],
        [
          'w827854961',
          'R',
          { wall: clean, loft: ['box'], outrigger: { side: 'right', two: 2.5, one: 4 }, paint: '#7a2f2c' },
        ],
        [
          'w827854962',
          'L',
          {
            wall: sooty,
            lintel: 'gault:#a2906d',
            outrigger: { side: 'left', two: 2.5, one: 3 },
            paint: '#2d3f5c',
          },
        ],
        ['w827854963', 'R', { outrigger: { side: 'right', two: 2.4 }, paint: '#d9d5c8' }],
        [
          'w827854964',
          'L',
          {
            lintel: 'gault:#c9b488',
            sill: '#4f7488',
            pipe: '#3f5f78',
            gutter: '#d8d5cb',
            plinth: 'render:#4b5560',
            outrigger: { side: 'left', two: 2.5 },
            paint: '#4b5560',
          },
        ],
        [
          'w37800826',
          'R',
          {
            coat: 'painted:#9fb3e4',
            lintel: 'painted:#9fb3e4',
            walls: { right: {} },
            plinth: 'render:#4a4d52',
            porch: 'arch',
            door: 0.75,
            paint: '#1c2a5a',
            glazing: 'top',
            ...one(0.58, 1),
            loft: ['lights'],
            outrigger: { side: 'both', two: 3.5, eaves: 3.6, ridge: 5.2, roof: 'lean' },
          },
        ],
      ],
    },
    // Half of a roof shared with the houses behind. Its ridge is the rear wall.
    {
      type: 'leanPorch',
      edge: 2,
      eaves: 5.6,
      ridge: 8.1,
      depth: 5.8,
      mono: 'rear',
      wall: 'brick:#bda482',
      cover: 'concrete:#6b645b',
      stack: 'none',
      frame: '#3f3029',
      trim: '#5a3527',
      gutter: '#35302c',
      hood: 'concrete:#3c3a39',
      lower: [[0.68, 1.15, 2]],
      upperWindows: [[0.5, 1.1, 2]],
      paint: '#3f3029',
      garden: 'open',
      drive: 'none',
      bins: false,
      crossing: 4.4,
      footway: 7.2,
      homes: [
        ['w863628311', 'L', { fences: boards(3.62, 'left') }],
        ['w863628310', 'R', { loft: ['light'], fences: boards(3.52, 'right') }],
        ['w863628309', 'L', { fences: boards(3.52, 'left') }],
        ['w863628308', 'R', { loft: ['light'], fences: boards(3.62, 'right') }],
        ['w863628307', 'L', { loft: ['light'], fences: boards(3.62, 'left') }],
        [
          'w863628306',
          'R',
          {
            walls: { right: {} },
            fences: [...boards(3.54, 'right'), ['fence', [3.5, -5], [3.5, -0.3], 1.1, brown]],
          },
        ],
      ],
    },
    {
      type: 'cottage',
      eaves: 5.2,
      ridge: 8,
      depth: 7.4,
      wall: stock,
      trim: '#5f5a52',
      cover: 'slate:#66686c',
      stack: 'far',
      heads: [2.3, 4.8],
      homes: [
        ['w134241456', 'R', { edge: 4, rear: [2.3, 3.1, 'shed'], paint: '#40604f' }],
        ['w134241453', 'L', { edge: 5, rear: [2.2, 2.8, 'shed'], paint: '#7a3a30' }],
      ],
    },
    {
      ...row,
      edge: 4,
      eaves: 5.4,
      ridge: 8,
      depth: 7.5,
      heads: [2.4, 5.02],
      rear: [4.7, 6.2, 'shed'],
      wall: stock,
      upperWindows: pair,
      garden: 'privet',
      homes: [
        ['w134241450', 'R', { paint: '#2f4a66' }],
        ['w134241451', 'L', { paint: '#5a2b2a' }],
      ],
    },
    // Three painted houses behind low railings.
    {
      ...row,
      eaves: 5.8,
      ridge: 8.5,
      depth: 7.4,
      heads: [2.45, 5.3],
      upperWindows: pair,
      garden: 'rail',
      gardenWall: 'brick:#6b5144',
      footway: 4.56,
      homes: [
        [
          'w50639391',
          'R',
          {
            ...coated('#e4ddd0'),
            paint: '#2e2f33',
            loft: ['light'],
            outrigger: [
              { side: 'left', one: 5, low: 3.4 },
              { side: 'right', two: 3.4, one: 3, low: 2.8 },
            ],
          },
        ],
        [
          'w50639392',
          'R',
          {
            ...coated('#eceae4'),
            paint: '#1f5fa8',
            door: 1.95,
            lower: [[0.76, 0.96, 1]],
            patches: way(0.11, '#1f5fa8', 'render:#eceae4'),
            loft: ['box', 'light'],
            outrigger: false,
            add: [room(0.15, 3.1, 7.4, 12.9, 3.6, 5.2)],
          },
        ],
        [
          'w50639389',
          'R',
          {
            ...coated('#e6dccb'),
            sides: 'render:#ded5c3',
            walls: { right: {} },
            cover: 'plain:#7d6f5e',
            doorStyle: 'fan',
            paint: '#3b4450',
            outrigger: [
              { side: 'left', one: 5, low: 2.4 },
              { side: 'right', two: 5.2, eaves: 4.3, ridge: 5.2 },
            ],
          },
        ],
      ],
    },
    {
      ...row,
      eaves: 5.1,
      ridge: 7.1,
      depth: 6.8,
      heads: [2.35, 4.75],
      tall: [1.55, 1.4],
      ...one(),
      homes: [
        [
          'w50639400',
          'R',
          {
            ...coated('#e9e7e1'),
            frame: '#4a4a4c',
            paint: '#3c4148',
            outrigger: false,
            add: [room(-0.3, 3.3, 6.8, 11, 3.9, 6.1, 'shed')],
          },
        ],
        ['w50639383', 'L', { ...coated('#e9e7e1'), paint: cream, outrigger: { side: 'left', one: 4.2 } }],
        [
          'w50639388',
          'R',
          {
            wall: clean,
            glazing: 'top',
            lintel: clean,
            doorHead: white,
            paint: cream,
            outrigger: { side: 'right', one: 4 },
          },
        ],
        [
          'w50639386',
          'L',
          {
            wall: clean,
            sides: 'render:#5f5243',
            walls: { right: {} },
            stack: 'both',
            paint: cream,
            outrigger: false,
            add: [room(0.22, 4.3, 6.8, 11.2, 2.4, 3.2)],
          },
        ],
      ],
    },
    {
      ...row,
      eaves: 5.1,
      ridge: 7.5,
      depth: 7.2,
      heads: [2.35, 4.75],
      tall: [1.55, 1.4],
      cover: 'plain:#75553f',
      crest: '#6d4f3d',
      ...one(),
      homes: [
        ['w50639397', 'R', { wall: clean, paint: '#355a4c', rear: slices([2.9, [5, 5.5, 'shed']]) }],
        [
          'w50639395',
          'L',
          {
            coat: 'painted:#a9b4e2',
            glazing: 'plain',
            paint: '#e9e7e1',
            outrigger: false,
            add: [room(-0.2, 1.75, 7.2, 10.4, 4.5, 5.3, 'shed'), room(1.75, 3.35, 7.2, 10.4, 2.35, 3.2)],
          },
        ],
        [
          'w50639398',
          'R',
          {
            ...coated('#c9b199'),
            frame: '#4a372d',
            paint: '#3a2b26',
            outrigger: false,
            add: [room(-0.42, 2.95, 7.2, 10.8, 2.7, 3.6)],
          },
        ],
        [
          'w50639399',
          'L',
          {
            ...coated('#e6e0d4'),
            paint: '#6d8294',
            outrigger: false,
            add: [room(-0.3, 1.9, 7.2, 10.8, 5.3, 6.2, 'shed'), room(1.9, 3.7, 7.2, 10.8, 4.6, 5.5)],
          },
        ],
      ],
    },
    {
      ...row,
      eaves: 5.4,
      ridge: 8.2,
      ridgeAt: 4,
      depth: 8.4,
      heads: [2.42, 5],
      loft: ['box'],
      ...one(),
      homes: [
        [
          'w50639405',
          'R',
          {
            wall: sooty,
            paint: '#31343a',
            outrigger: false,
            add: [room(0, 2, 8.4, 13.9, 2.5, 3.3), room(2, 3.95, 8.4, 11, 4.7, 5.5, 'shed')],
          },
        ],
        [
          'w50639396',
          'L',
          {
            ...coated('#e9e6dc'),
            pipe: '#3f5f78',
            paint: '#3f5f78',
            outrigger: false,
            add: [room(-0.05, 2.4, 8.4, 10.7, 4.7, 5.7, 'shed'), room(2.4, 4.6, 8.4, 11.3, 2.1, 2.9)],
          },
        ],
        [
          'w134241455',
          'R',
          {
            wall: clean,
            door: 1,
            lower: [[0.57, 0.95, 1]],
            upperWindows: [[0.36, 0.88, 1]],
            plaque: [0.88, 4.75, 0.5, 0.34],
            paint: '#c9c6bb',
            outrigger: { side: 'both', one: 6, low: 2.7 },
          },
        ],
        [
          'w134241459',
          'R',
          {
            wall: sooty,
            porch: 'round',
            keystone: true,
            upperWindows: pair,
            plaque: [0.5, 4.35, 0.62, 0.36],
            paint: '#cfd3cb',
            outrigger: { side: 'both', two: 2, one: 4 },
          },
        ],
      ],
    },
    {
      ...row,
      eaves: 4.9,
      ridge: 7.1,
      depth: 7.3,
      heads: [2.35, 4.56],
      tall: [1.58, 1.42],
      ...one(),
      homes: [
        [
          'w134241452',
          'R',
          {
            coat: 'painted:#a9c4e2',
            paint: '#e9e7e1',
            outrigger: [
              { side: 'left', one: 2 },
              { side: 'right', two: 2.8 },
            ],
          },
        ],
        ['w50639401', 'L', { wall: stock, paint: '#6b2a2a', outrigger: { side: 'left', two: 3 } }],
      ],
    },
    {
      ...row,
      eaves: 5.2,
      ridge: 7.5,
      depth: 7.3,
      heads: [2.38, 4.84],
      tall: [1.58, 1.42],
      ...one(),
      homes: [
        [
          'w134241458',
          'R',
          {
            ...coated('#ecebe5'),
            paint: '#2f4d6b',
            outrigger: false,
            add: [room(1.5, 3.75, 7.3, 9.7, 4.6, 5.5, 'shed')],
          },
        ],
        [
          'w50639402',
          'L',
          { wall: clean, paint: '#3a3d42', outrigger: { side: 'both', two: 2.5, roof: 'shed' } },
        ],
        [
          'w50639404',
          'R',
          {
            wall: sooty,
            loft: ['box'],
            paint: '#dfdcd0',
            outrigger: [
              { side: 'left', one: 2.3 },
              { side: 'right', two: 2.6 },
            ],
          },
        ],
      ],
    },
    // Former shop at the corner of Sleaford Street.
    {
      ...row,
      eaves: 5.1,
      ridge: 7.4,
      depth: 7.5,
      heads: [2.3, 4.75],
      wall: 'render:#ece4d0',
      sides: 'render:#e5d18f',
      porch: 'canopy',
      hood: '#8a3530',
      lower: [
        [0.52, 0.95, 1],
        [0.8, 0.95, 1],
      ],
      upperWindows: pair,
      homes: [
        [
          'w134241454',
          'R',
          { paint: '#8a3530', outrigger: false, add: [room(-0.35, 4.65, 7.5, 10.3, 4.4, 5.7, 'gable')] },
        ],
      ],
    },
    {
      ...row,
      depth: 7.3,
      ...one(),
      homes: [
        [
          'w50926431',
          'R',
          {
            edge: 5,
            eaves: 5.6,
            ridge: 7.7,
            wall: sooty,
            stack: 'none',
            paint: '#ecebe5',
            rear: slices([2.8, [5.2, 6, 'shed']], [3, [2.5, 3.1, 'lean']]),
          },
        ],
        [
          'w50926427',
          'R',
          {
            eaves: 5.6,
            ridge: 8.4,
            wall: clean,
            sides: 'render:#8f8b82',
            upperWindows: pair,
            walls: { left: { gable: [[0.5, 0.5, 1, 6.9, 0.6]] } },
            paint: '#44525e',
            outrigger: { side: 'left', one: 6.5, low: 2.9 },
          },
        ],
      ],
    },
    // One low roof as far as the sheltered flats.
    {
      ...row,
      edge: 5,
      eaves: 5,
      ridge: 6.8,
      depth: 7,
      heads: [2.35, 4.62],
      tall: [1.55, 1.35],
      wall: stock,
      rear: { eaves: 2.5, ridge: 3.2, roof: 'shed' },
      ...one(),
      homes: [
        [
          'w50926436',
          'R',
          {
            walls: { left: {} },
            wall: 'gault:#a8977a',
            paint: '#2f5b94',
            rear: slices([3.4, [4.9, 5.8, 'shed']], [9, [2.3, 2.7, 'lean']]),
          },
        ],
        [
          'w50926435',
          'L',
          {
            wall: 'gault:#a8977a',
            paint: '#2f5b94',
            rear: slices([3.4, [4.7, 5.5, 'shed']], [9, [2.3, 2.7, 'lean']]),
          },
        ],
        ['w50926433', 'R', { paint: '#5a3a28' }],
        [
          'w50926438',
          'L',
          {
            paint: '#ecebe5',
            doorStyle: 'half',
            panes: [5, 2],
            lower: [[0.64, 1.5, 1]],
            upperWindows: [[0.66, 0.9, 1]],
          },
        ],
        ['w50926437', 'R', { paint: '#ecebe5' }],
        ['w50926429', 'L', { wall: clean, paint: '#ecebe5' }],
      ],
    },
    // Three houses with name stones, behind low walls which are in places/sturtonNorth.ts. The doors of
    // the first two are side by side.
    {
      ...row,
      type: 'roundDoorRow',
      eaves: 5.9,
      ridge: 8.3,
      depth: 8.4,
      heads: [2.42, 5.3],
      arch: 'flat',
      keystone: true,
      wall: sooty,
      lower: [[0.7, 0.98, 1]],
      upperWindows: pair,
      plaque: [0.5, 4.5, 0.62, 0.36],
      garden: 'none',
      door: 0.72,
      panes: [2, 1],
      homes: [
        [
          'w50926441',
          'R',
          {
            paint: '#a3302c',
            outrigger: { side: 'both', two: 3.4, eaves: 5.2, ridge: 6.3, roof: 'gable' },
          },
        ],
        [
          'w50926440',
          'L',
          {
            paint: '#22335e',
            outrigger: false,
            add: [room(2.05, 4.45, 8.4, 11.2, 4.9, 5.9, 'shed'), room(2.05, 4.4, 11.2, 13.7, 2.35, 3.1)],
          },
        ],
        ['w50926444', 'L', { paint: '#22335e', outrigger: false, add: [room(0, 2.8, 8.4, 11.4, 2.05, 2.9)] }],
      ],
    },
    // Robin Hood Cottages of 1881 and the brown house next to them.
    {
      ...row,
      eaves: 5.5,
      ridge: 7.7,
      depth: 7.4,
      heads: [2.42, 5.1],
      arch: 'flat',
      ...one(0.68, 0.98),
      homes: [
        [
          'w50926426',
          'L',
          {
            wall: 'gault:#6f6048',
            lintel: buff,
            door: 1.75,
            doorStyle: 'long',
            paint: '#7a9f68',
            lower: [[0.71, 0.98, 1]],
            upperWindows: [
              [0.28, 0.86, 1],
              [0.71, 0.86, 1],
            ],
            patches: way(0.155, '#7a9f68', buff),
            plaque: [0.5, 4.3, 0.62, 0.36],
            stack: 'both',
            loft: ['box'],
            outrigger: { side: 'right', two: 2.5, one: 3 },
          },
        ],
        [
          'w50926425',
          'L',
          {
            ...coated('#ecebe5'),
            panes: [1, 1],
            paint: '#b9c1a8',
            rear: slices([2.2, [4.6, 5.4, 'lean']], [9, [2.6, 2.9, 'lean']]),
          },
        ],
        [
          'w134239810',
          'R',
          {
            ...coated('#ebe5d6'),
            sill: '#8b2a30',
            plinth: 'render:#2e2d2c',
            panes: [1, 1],
            paint: '#a3202c',
            outrigger: { side: 'right', two: 2, eaves: 4, ridge: 4.9 },
          },
        ],
        [
          'w134239809',
          'L',
          {
            wall: sooty,
            frame: '#3d2e28',
            panes: [1, 1],
            paint: '#26211f',
            plaque: [0.93, 4.5, 0.55, 0.4],
            outrigger: { side: 'left', two: 2.5, roof: 'lean' },
          },
        ],
      ],
    },
    {
      ...row,
      eaves: 5.5,
      ridge: 7.7,
      depth: 7.1,
      heads: [2.42, 5.12],
      wall: stock,
      ...one(),
      homes: [
        [
          'w50926453',
          'R',
          {
            upperWindows: pair,
            paint: '#51606b',
            outrigger: false,
            add: [room(1.15, 3.2, 7.1, 11.1, 2.05, 3)],
          },
        ],
        ['w50926466', 'L', { wall: sooty, paint: '#752c2a', outrigger: { side: 'left', one: 3.5, low: 2.6 } }],
        ['w50926463', 'R', { loft: ['light'], paint: '#ddd9cc', outrigger: false }],
        [
          'w50926460',
          'L',
          {
            upperWindows: pair,
            frame: '#4a372d',
            paint: '#27402f',
            outrigger: { side: 'right', one: 3.8, low: 2.8 },
          },
        ],
        [
          'w50926458',
          'R',
          {
            wall: 'gault:#8f7d66',
            paint: '#2b4460',
            outrigger: false,
            add: [room(0.2, 2.4, 7.1, 11.7, 2.9, 3.8)],
          },
        ],
      ],
    },
    {
      ...row,
      eaves: 5.4,
      ridge: 7.15,
      depth: 6.9,
      heads: [2.42, 5.05],
      wall: stock,
      ...one(),
      upperWindows: pair,
      homes: [
        ['w50926456', 'R', { paint: '#3f4b57', outrigger: { side: 'right', two: 2 } }],
        [
          'w50926455',
          'L',
          {
            wall: sooty,
            panes: [6, 2],
            lower: [[0.7, 1.1, 1]],
            upperWindows: [
              [0.25, 0.92, 1],
              [0.72, 0.92, 1],
            ],
            paint: '#e4e1d6',
            outrigger: false,
            add: [room(-0.1, 2.5, 6.9, 10.9, 5.3, 6.4, 'shed'), room(2.5, 4.55, 6.9, 10.9, 4.3, 5.6)],
          },
        ],
      ],
    },
    // West side.
    {
      ...row,
      arch: 'flat',
      homes: [
        [
          'w134271460',
          'R',
          {
            edge: 3,
            eaves: 5.5,
            ridge: 7.8,
            depth: 6.8,
            heads: [2.42, 5.1],
            wall: stock,
            frame: '#1f6a66',
            sill: '#e6e3da',
            door: 0.52,
            paint: '#4a1a20',
            lower: [[0.58, 1.8, 3]],
            upperWindows: [
              [0.3, 0.84, 1],
              [0.69, 0.84, 1],
            ],
            pots: 1,
            rear: [4.4, 5.6, 'lean'],
          },
        ],
        [
          'w134271453',
          'L',
          {
            edge: 1,
            eaves: 5.2,
            ridge: 7,
            depth: 6.6,
            heads: [2.4, 4.82],
            wall: 'gault:#c5b388',
            sill: '#5a4334',
            porch: 'round',
            door: 0.55,
            paint: '#1c2a5a',
            lower: [[0.61, 1.02, 1]],
            upperWindows: [
              [0.31, 0.84, 1],
              [0.69, 0.84, 1],
            ],
            plaque: [0.5, 4.4, 0.7, 0.34],
            pots: 1,
            outrigger: [
              { side: 'left', two: 3.8, eaves: 4.4, ridge: 5.1, roof: 'lean' },
              { side: 'right', one: 3, low: 2.6 },
            ],
          },
        ],
      ],
    },
    // Bays behind hedges and red-brown garden walls.
    {
      type: 'stoneBayRow',
      eaves: 5.7,
      ridge: 8.2,
      depth: 8.6,
      wall: 'gault:#7f7463',
      arch: 'flat',
      lintel: white,
      bay: { top: 'hip' },
      upperWindows: [
        [0.29, 0.84, 1],
        [0.73, 0.88, 1],
      ],
      stackRows: 1,
      pots: 4,
      garden: 'privet',
      gardenWall: 'brick:#8a5a4a',
      homes: [
        [
          'w134271452',
          'L',
          {
            edge: 1,
            eaves: 5.65,
            ridge: 8.1,
            // At the side, behind the gate of the passage.
            door: -0.5,
            doorStyle: 'none',
            porch: 'none',
            bay: { at: 0.57 },
            walls: { left: { door: 0.8 } },
            rear: false,
            outrigger: [
              { side: 'left', two: 3, eaves: 4, ridge: 5, roof: 'shed' },
              { side: 'right', two: 3.6, eaves: 5, ridge: 6, roof: 'shed' },
            ],
          },
        ],
        ['w134271463', 'L', { edge: 1, porch: 'none', paint: '#39434c', rear: [4.4, 5.6, 'shed'] }],
        ['w134271455', 'R', { edge: 3, porch: 'none', paint: '#5c2a28', rear: [4.6, 5.8, 'gable'] }],
      ],
    },
  ],
  posts: [
    [0, -1, 33, 'limit'],
    [0, -1, 41, 'pole'],
  ],
  parking: [
    [0, 16.5, 1.95, 4],
    [0, 22.3, 1.92, 1],
    [0, 28.4, 1.95, 3],
    [0, 34.2, 1.93, 5],
    [0, 40, 1.95, 2],
    [0, 46.1, 1.92, 0],
    [0, 57.5, 1.94, 1],
    [0, 63.2, 1.95, 4],
  ],
} satisfies StreetStudy
