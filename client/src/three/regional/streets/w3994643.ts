import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Aylestone Road, 1 to 26, and the west side of Kimberley Road, 1 to 71, without the
// corner shop at 57 and 59. The east side is in w3994644, and places/kimberleyRoad.ts
// draws the pavements, cars, poles and lamps of Kimberley Road.
//
// Measured: eaves, ridges, depths, rear wings, box lofts, side passages, the tall bays
// of 1 and 13 to 15, the low flat parts beside 45 and 61, and where cars stood in Aylestone
// Road, from the Environment Agency 1 m height survey flown on 11 December 2019.
// Seen on Kimberley Road:
//   21 to 29 in https://www.geograph.org.uk/photo/6535208 (13 July 2020)
//   45 to 55 in https://www.geograph.org.uk/photo/4839844 (25 February 2016)
//   33 and 35, 49 to 55 and the backs of 17, 33, 35 and 49 to 55 in agents' pictures without
//   a date, online on 25 December 2026: https://www.rightmove.co.uk/properties/87867987,
//   .../143338517, .../149937419 and .../150282704
// 61 to 69 follow the terrace opposite, 72 to 92, in .../171002717, .../174155708 and
// .../88299462: one sash over each bay and flat stone window heads. Its door arches are of
// red brick. The kit has none below stone window heads, so kimberleyDoors.ts draws them.
// Aylestone Road is known only from the De Freville Conservation Area Appraisal of May 2020
// (https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf): low stone
// bays, some of them painted, and recessed doors on the south side, plainer and earlier
// buff houses on the north side, and a late infill at 13.
// Estimates: the bays of all other homes, the shape of those on Aylestone Road and which of
// them are painted, the whole front of 13 and 71, door colours that are not named above,
// gardens, and the lamps. One house of 4 to 26 is painted and two have glazed porches, but
// the appraisal does not say which, so all stand in plain brick. Doors stand on the side of
// the rear wing, as wherever they are seen, except at 25.
type Piece = NonNullable<HomeChange['add']>[number]
/**
 * Rear wing: left, right, front and back, then its low and high side. It slopes down from the party
 * wall, or as a lean-to away from the house.
 */
const wing = (
  at: Piece['at'],
  eaves: number,
  ridge?: number,
  roof: 'shed' | 'gable' | 'lean' = 'shed'
): Piece => ({
  at,
  wing: ridge ? [eaves, ridge, roof] : eaves,
})
const blind = { lower: [], upper: [] }
/** Loft box which runs on over a rear wing. Its sides stand in the slope of that wing. */
const box = (at: Piece['at'], top: number): Piece => ({
  at,
  wing: { eaves: top, wall: 'tile:#53565b', walls: { left: blind, right: blind } },
})
/** Flat garage beside a house, with its door to the street. */
const garage = (at: Piece['at'], top: number): Piece => ({ at, wing: { eaves: top, garage: true } })
/** Greyer than the usual gault. It also stands below the sill of each bay. */
const brick = 'gault:#ac9d7e'
/** Bare stone, a warm buff in both dated photographs. */
const stone = { paint: '#d9c597', base: brick, apron: 'render:#d9c597' } as const
/** Low bay with battlements and the pair of sashes above it, centred at `at`. */
const low = (at: number): HomeChange => ({
  bay: { at, lights: 1, pier: 0.26, camber: true, ...stone },
  upperWindows: [
    [0.2, 0.72, 1],
    [at, 1.75, 2],
  ],
})
/** Stone painted white, up to the window heads and the arch of the door. */
const painted = { paint: '#f0eee6', base: brick, apron: 'render:#f0eee6' } as const
const heads: HomeChange = { lintel: 'render:#f0eee6', sill: '#f0eee6' }
const white = (at: number): HomeChange => ({
  ...low(at),
  ...heads,
  bay: { at, lights: 1, pier: 0.26, camber: true, ...painted },
})
/** Tall bay under a slated turret without a spike. */
const tower = (at: number): HomeChange => ({
  bay: { at, storeys: 2, top: 'turret', rise: 1.6, lights: 1, pier: 0.22, camber: true, ...stone },
  upperWindows: [[0.2, 0.75, 1]],
})
const whiteTower = (at: number): HomeChange => ({
  ...tower(at),
  ...heads,
  bay: { at, storeys: 2, top: 'turret', rise: 1.6, lights: 1, pier: 0.22, camber: true, ...painted },
})
/** Low bay below one broad sash, as south of Aylestone Road. */
const single = (at: number): HomeChange => ({
  ...low(at),
  bay: { at, lights: 1, pier: 0.26, ...stone },
  upperWindows: [
    [0.2, 0.72, 1],
    [at, 1.15, 1],
  ],
})
/** Low bay with a plain parapet, for Aylestone Road. */
const plain = (at: number): HomeChange => ({
  ...low(at),
  bay: { at, lights: 1, pier: 0.26, top: 'parapet', ...stone },
})
const plainWhite = (at: number): HomeChange => ({
  ...low(at),
  bay: { at, lights: 1, pier: 0.26, top: 'parapet', ...painted },
})

const build: HomeChange = {
  rear: false,
  pots: 4,
  // As across the road, with a plain dark ridge and red courses.
  wall: brick,
  stackWall: 'gault:#b8a987',
  stackBand: 'brick:#94604c',
  crest: '#5b5955',
  lintel: 'render:#d9c597',
  sill: '#d9c597',
  bandAt: [2.15, 3.7, 5.3],
}
const kimberley: HomeChange = { ...build, road: 'w3994644', footway: 5.05 }
const terrace: HomeChange = { ...build, edge: 3, porch: 'recess', keystone: false, bandAt: [2.95, 5.3] }
const early: HomeChange = {
  edge: 5,
  rear: false,
  porch: 'none',
  doorStyle: 'long',
  outrigger: false,
  wall: 'gault:#b3a17c',
  stackWall: 'gault:#ab9a76',
  paving: 'tiles',
}

export default {
  footway: 2.3,
  tarmac: true,
  posts: [
    [0, 1, 38.5, 'lamp'],
    [1, -1, 11.5, 'lamp'],
    [1, 1, 50, 'lamp'],
    [2, -1, 24, 'lamp'],
    [2, 1, 62, 'lamp'],
  ],
  // Where the height survey caught them, a little closer to the axis.
  parking: [
    [0, 16.6, 1.95, 2],
    [0, 22.2, 1.95, 5],
    [0, 27.4, 1.95, 0],
    [0, 32.6, 1.95, 3],
    [0, 47.8, 1.95, 1],
    [0, 53.3, 1.95, 4],
    [0, 61.8, 1.95, 6],
    [0, 67.2, 1.95, 2],
    [0, 73.2, 1.95, 0],
    [1, 19.8, -1.95, 3],
    [1, 26, -1.95, 1],
    [1, 37.4, -1.95, 5],
    [1, 56.8, -1.95, 2],
    [1, 65.8, -1.95, 4],
    [1, 71.2, -1.95, 0],
    [1, 79.6, 1.95, 6],
    [1, 83.4, -1.95, 1],
    [2, 51.4, -1.95, 3],
    [2, 57.3, -1.95, 0],
    [2, 70.4, -1.95, 5],
    [2, 75.8, -1.95, 2],
    [2, 86, -1.95, 4],
  ],
  homes: [
    // 1 to 11, one roof. 1 has a tall bay, and its rear wing a gable with a flat extension beside it.
    // The lofts of 3 and 9 run on over their rear wings.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 5.9,
      ridge: 8.5,
      depth: 7.8,
      homes: [
        [
          'w36146964',
          'L',
          {
            flank: 'hedge',
            fences: [['hedge', [8.4, 8], [7.6, 20], 1.7]],
            ...tower(0.55),
            main: [0, 6.4],
            side: false,
            stackIn: 1.36,
            loft: ['box'],
            add: [wing([0.4, 4.2, 7.8, 13.6], 4.9, 6.2, 'gable'), wing([4.2, 7.2, 10, 13], 3)],
          },
        ],
        [
          'w36146965',
          'L',
          {
            ...low(0.72),
            add: [
              wing([0, 3.7, 7.8, 15], 5.4, 7.6),
              wing([0, 3.7, 15, 17], 2.4, 3.2, 'lean'),
              box([0.2, 3.6, 6, 12.3], 7.8),
            ],
          },
        ],
        [
          'w36146968',
          'R',
          {
            ...low(0.69),
            add: [wing([1, 4.73, 7.8, 15], 5.3, 7.6), wing([1, 4.73, 15, 16], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w36146966',
          'L',
          {
            ...low(0.68),
            add: [wing([0, 3.3, 7.8, 16], 5.4, 7.7), wing([0, 3.3, 16, 17.1], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w36146967',
          'R',
          {
            ...low(0.68),
            add: [
              wing([1, 4.53, 7.8, 16], 5.4, 7.7),
              wing([1, 4.53, 16, 17.1], 2.4, 3.2, 'lean'),
              box([1.9, 4.4, 6.2, 15.8], 7.8),
            ],
          },
        ],
        ['w36146969', 'R', { ...low(0.71), loft: ['box'], add: [wing([1.5, 4.7, 7.8, 14], 4.9, 6, 'gable')] }],
      ],
    },
    // 13 and 15, a pair with two turrets.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 6,
      ridge: 8.6,
      depth: 7.8,
      homes: [
        [
          'w36146962',
          'L',
          {
            ...tower(0.57),
            main: [0, 4.7],
            side: false,
            stackIn: 1.33,
            loft: ['box'],
            add: [wing([0, 3.6, 7.8, 15], 5.1, 7.1), wing([0, 3.6, 15, 16], 2.4, 3.2, 'lean')],
          },
        ],
        ['w36146963', 'R', { ...tower(0.74), add: [wing([1.8, 5.61, 7.8, 14.8], 5, 7.1)] }],
      ],
    },
    // 17 and 19.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 6,
      ridge: 8.6,
      depth: 7.8,
      homes: [
        [
          'w36146961',
          'L',
          {
            ...low(0.57),
            main: [0, 4.7],
            side: false,
            stackIn: 1.33,
            loft: ['box'],
            add: [
              wing([0, 3.6, 7.8, 15.8], 5, 7.1),
              wing([0, 3.6, 15.8, 17], 2.4, 3.2, 'lean'),
              box([0.2, 2.2, 7.8, 9.9], 8),
            ],
          },
        ],
        [
          'w36146960',
          'R',
          {
            ...low(0.74),
            add: [wing([1.9, 5.61, 7.8, 15.8], 5, 7.1), wing([1.9, 5.61, 15.8, 16.5], 2.4, 3.2, 'lean')],
          },
        ],
      ],
    },
    // 21 and 23. A bare stone turret with a flat dormer beside it, then a low white bay.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 6,
      ridge: 8.7,
      depth: 7.8,
      setBack: 0.7,
      homes: [
        [
          'w36146959',
          'L',
          {
            ...tower(0.57),
            main: [0, 4.7],
            side: false,
            stackIn: 1.33,
            loft: ['box'],
            dormers: [
              { at: 0.42, wide: 1.8, lights: 2, high: 1.1, up: 1.1, roof: 'flat', wall: 'zinc:#5d6166' },
            ],
            add: [
              wing([0, 3.6, 7.8, 15], 4.9, 7.1),
              wing([0, 3.6, 15, 16.5], 2.4, 3.2, 'lean'),
              box([0.2, 3.3, 7.8, 10.6], 8.2),
            ],
          },
        ],
        [
          'w36146958',
          'R',
          {
            ...white(0.74),
            loft: ['box'],
            add: [
              wing([1.8, 5.61, 7.8, 14.5], 5, 7.1),
              wing([1.8, 5.61, 14.5, 16], 2.4, 3.2, 'lean'),
              box([2.6, 5.4, 7.8, 9.8], 8.2),
            ],
          },
        ],
      ],
    },
    // 25, with passages on both sides and a flat wing over its whole width.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 6,
      ridge: 8.7,
      depth: 7.8,
      homes: [
        [
          'w36146971',
          'R',
          {
            ...white(0.64),
            main: [0.7, 6.2],
            side: false,
            stackIn: 1.02,
            loft: ['box'],
            stretch: [0, 1.1],
            add: [wing([0.7, 6.03, 7.8, 13.3], 5.3)],
          },
        ],
      ],
    },
    // 27.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 5.8,
      ridge: 8.4,
      depth: 7.8,
      homes: [
        ['w36146970', 'R', { ...low(0.74), stretch: [0, 1.3], add: [wing([2, 5.63, 7.8, 14.2], 5.2, 6.4)] }],
      ],
    },
    // 29 to 41, one roof. 29 ends the row with a turret in bare stone.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 5.8,
      ridge: 8.5,
      depth: 7.8,
      homes: [
        [
          'w36130130',
          'L',
          {
            ...tower(0.71),
            loft: ['box'],
            add: [wing([0, 3.8, 7.8, 13.5], 5.3, 6.8), wing([0, 3.8, 13.5, 17], 2.6, 3.3, 'lean')],
          },
        ],
        ['w36130129', 'R', { ...low(0.68), loft: ['box'], add: [wing([0.9, 4.33, 7.8, 13.7], 4.9, 6.9)] }],
        [
          'w36130127',
          'L',
          {
            ...white(0.69),
            paint: '#a9bfae',
            garden: 'privet',
            add: [wing([0, 3.6, 7.8, 13.6], 5.3, 7), wing([0, 3.6, 13.6, 15], 2.4, 3, 'lean')],
          },
        ],
        [
          'w36130125',
          'R',
          {
            ...white(0.69),
            loft: ['box', 'light'],
            paint: '#26324c',
            garden: 'privet',
            roofLights: [0.2, 0.5, 0.8],
            add: [wing([0.9, 4.63, 7.8, 13.4], 5.1, 7), wing([0.9, 4.63, 13.4, 15], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w36130123',
          'L',
          {
            ...low(0.69),
            loft: ['box'],
            add: [
              wing([0, 3.6, 7.8, 14], 5.2, 7.8),
              wing([0, 4.2, 14, 17.5], 2.9),
              box([0.2, 3.2, 7.8, 10.4], 7.8),
            ],
          },
        ],
        [
          'w36130121',
          'R',
          { ...low(0.68), add: [wing([0.9, 4.53, 7.8, 13.6], 5.3, 7.7), wing([0.5, 4.53, 13.6, 17.5], 2.9)] },
        ],
        [
          'w36130119',
          'L',
          {
            ...low(0.69),
            add: [wing([0, 3.3, 7.8, 13.3], 5.2, 7.6), wing([0, 3.3, 13.3, 15], 2.4, 3, 'lean')],
          },
        ],
      ],
    },
    // 43, whose roof was carried up over a deeper loft.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 5.8,
      ridge: 9.3,
      depth: 8.8,
      homes: [
        [
          'w36130115',
          'R',
          {
            ...low(0.72),
            ridgeAt: 5.4,
            rearEaves: 7.2,
            add: [wing([1.5, 5.22, 8.8, 14], 5.3, 8.2), box([2.6, 5, 8.8, 13.2], 8.6)],
          },
        ],
      ],
    },
    // 45, a turret in bare stone below white window heads, with a gabled dormer. A low flat part
    // fills most of the gap to 49.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 6.2,
      ridge: 8.5,
      depth: 7.8,
      homes: [
        [
          'w36130113',
          'L',
          {
            ...tower(0.63),
            main: [0, 5.2],
            side: false,
            stackIn: 1.07,
            loft: ['box'],
            setBack: 0.6,
            pots: 3,
            paving: 'flags',
            bins: false,
            walls: { left: { lower: [], upper: [] } },
            lintel: 'render:#f0eee6',
            dormers: [{ at: 0.32, wide: 1.2, lights: 1, roof: 'gable' }],
            add: [
              wing([0, 3.8, 7.8, 13.8], 5.2, 7.2),
              wing([2.6, 5, 13.8, 16.6], 3.3),
              box([0.2, 3.4, 7.8, 10.8], 8.2),
              wing([-4.2, -1, 0.3, 5.3], 2.4),
            ],
          },
        ],
      ],
    },
    // 49 to 55. They share the roof of the corner shop at 57 and 59, whose white brick laps on to 55.
    {
      type: 'battlementVilla',
      ...kimberley,
      eaves: 5.9,
      ridge: 8.5,
      depth: 7.8,
      homes: [
        [
          'w36130105',
          'L',
          {
            ...whiteTower(0.6),
            main: [0, 5],
            side: false,
            stackIn: 1.27,
            loft: ['box'],
            paint: '#232c46',
            add: [wing([0, 3.7, 7.8, 13.6], 5.4, 7.5), wing([0, 4.6, 13.6, 15], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w36130110',
          'R',
          {
            ...low(0.71),
            loft: ['box', 'light'],
            paint: '#eceae2',
            garden: 'privet',
            roofLights: [0.5],
            add: [wing([1.4, 4.95, 7.8, 13.7], 5.7, 7.5), wing([1.4, 4.95, 13.7, 15], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w36130106',
          'L',
          {
            ...low(0.71),
            loft: ['light'],
            paint: '#8fb3cf',
            roofLights: [0.5],
            add: [wing([0, 3.5, 7.8, 13.8], 5.6, 7.7), wing([0, 3.5, 13.8, 15], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w36130108',
          'R',
          {
            ...white(0.56),
            loft: ['box', 'light'],
            paint: '#a63230',
            roofLights: [0.6],
            stackIn: 1.5,
            patches: [[0.885, 1.5, 0, 5.5, 'painted:#e8e4da']],
            add: [wing([3.2, 6.55, 7.8, 13.3], 6, 7.7), wing([3.2, 6.55, 13.3, 14.6], 2.4, 3.2, 'lean')],
          },
        ],
      ],
    },
    // 61 to 69, south of Aylestone Road, narrower and lower, two metres behind the mapped line. A flat garage stands beside 61.
    {
      type: 'battlementVilla',
      ...kimberley,
      footway: 6.1,
      eaves: 5.7,
      ridge: 8,
      depth: 7.6,
      setBack: 2,
      homes: [
        [
          'w36292903',
          'R',
          {
            ...single(0.79),
            upperWindows: [
              [0.5, 0.72, 1],
              [0.79, 1.15, 1],
            ],
            door: 3.5,
            drive: 'side',
            paving: 'concrete',
            main: [0, 4.5],
            side: false,
            stackIn: 0.3,
            add: [wing([1.4, 4.4, 7.6, 11.9], 5.2, 6.1, 'gable'), garage([5.4, 8, 0.2, 7.4], 2.3)],
          },
        ],
        [
          'w36292904',
          'L',
          {
            ...single(0.76),
            add: [wing([0, 3.5, 7.6, 12], 5.3, 7), wing([0, 3.5, 12, 12.8], 2.4, 3.2, 'lean')],
          },
        ],
        ['w36292905', 'R', { ...single(0.73), loft: ['box'], add: [wing([1.4, 5.35, 7.6, 12], 5, 6.9)] }],
        [
          'w36292906',
          'L',
          {
            ...single(0.72),
            add: [wing([0, 3.4, 7.6, 12.1], 5, 6.9), wing([0, 3.4, 12.1, 13], 2.4, 3.2, 'lean')],
          },
        ],
        ['w36292907', 'R', { ...single(0.75), loft: ['box'], add: [wing([1.7, 5.74, 7.6, 12.3], 5.4, 6.8)] }],
      ],
    },
    // 4 to 10, south side, the east terrace.
    {
      type: 'battlementVilla',
      ...terrace,
      eaves: 6,
      ridge: 8.3,
      depth: 7.5,
      homes: [
        [
          'w578654546',
          'R',
          {
            flank: 'wall',
            fences: [
              ['wall', [0.6, 7.7], [0.95, 20.5], 1.6],
              ['wall', [0.95, 20.5], [1.4, 30.6], 1.6],
            ],
            ...plain(0.61),
            main: [0.7, 5.7],
            side: false,
            stackIn: 1.02,
            add: [wing([1.8, 5.54, 7.5, 15.2], 5.4, 6.95), wing([1.8, 5.54, 15.2, 16.4], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w578654545',
          'L',
          {
            ...plainWhite(0.72),
            loft: ['box'],
            add: [wing([0, 3.6, 7.5, 15.2], 5.4, 6.95), wing([0, 3.6, 15.2, 16.4], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w578654544',
          'R',
          {
            ...plain(0.74),
            add: [wing([1.7, 5.64, 7.5, 14.8], 5.4, 6.95), wing([1.7, 5.64, 14.8, 16], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w578654543',
          'L',
          {
            ...plain(0.73),
            main: [0, 5.95],
            side: false,
            loft: ['box'],
            add: [wing([0, 3.9, 7.5, 15.4], 5.4, 6.95), wing([0, 3.9, 15.4, 16], 2.4, 3.2, 'lean')],
          },
        ],
      ],
    },
    // 12 to 18, the middle terrace, behind an open passage.
    {
      type: 'battlementVilla',
      ...terrace,
      eaves: 6.05,
      ridge: 8.35,
      depth: 7.5,
      homes: [
        [
          'w578654550',
          'R',
          {
            ...plain(0.58),
            main: [0.9, 5.7],
            side: false,
            stackIn: 1.22,
            add: [wing([1.7, 5.54, 7.5, 15.3], 5.4, 6.95), wing([1.7, 5.54, 15.3, 16.6], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w578654549',
          'L',
          {
            ...plain(0.72),
            add: [wing([0, 3.6, 7.5, 14.4], 5.4, 6.95), wing([0, 3.6, 14.4, 16.4], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w578654548',
          'R',
          {
            ...plainWhite(0.74),
            add: [wing([1.7, 5.64, 7.5, 15.2], 5.4, 6.95), wing([1.7, 5.64, 15.2, 16], 2.4, 3.2, 'lean')],
          },
        ],
        ['w578654547', 'L', { ...plain(0.76), loft: ['box'], add: [wing([0, 3.8, 7.5, 15.3], 5.4, 6.95)] }],
      ],
    },
    // 20 to 26, the west terrace, a little steeper.
    {
      type: 'battlementVilla',
      ...terrace,
      eaves: 6,
      ridge: 8.6,
      depth: 7.5,
      homes: [
        [
          'w578654554',
          'R',
          {
            ...plain(0.63),
            main: [0.6, 5.7],
            side: false,
            stackIn: 0.92,
            loft: ['box'],
            add: [wing([2, 5.53, 7.5, 14.3], 5.4, 6.9), wing([2, 5.53, 14.3, 15.4], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w578654553',
          'L',
          {
            ...plainWhite(0.72),
            loft: ['box'],
            add: [wing([0, 3.4, 7.5, 14.2], 5.4, 6.9), wing([0, 3.4, 14.2, 15], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w578654552',
          'R',
          {
            ...plain(0.74),
            add: [wing([1.7, 5.64, 7.5, 13.8], 5.4, 7.3), wing([1.7, 5.64, 13.8, 15], 2.4, 3.2, 'lean')],
          },
        ],
        [
          'w578654551',
          'L',
          {
            flank: 'hedge',
            ...plain(0.76),
            add: [wing([0, 3.8, 7.5, 13.8], 5.4, 7.3), wing([0, 3.8, 13.8, 15.3], 2.4, 3.2, 'lean')],
          },
        ],
      ],
    },
    // 1 to 11, north side, plainer and lower.
    {
      type: 'stoneBayRow',
      ...early,
      eaves: 5.6,
      ridge: 8.1,
      depth: 7.1,
      homes: [
        [
          'w578667896',
          'L',
          {
            flank: 'hedge',
            main: [0, 7.2],
            side: false,
            stackIn: 1.29,
            add: [wing([0, 3.9, 7.1, 10.8], 4.5, 6.2)],
          },
        ],
        ['w578667897', 'R', { add: [wing([1.8, 5.05, 7.1, 10.8], 4.5, 6.2)] }],
        ['w578667898', 'L', { add: [wing([0, 3.2, 7.1, 10.8], 4.5, 6.2)] }],
        ['w578667899', 'R', { add: [wing([1.7, 4.74, 7.1, 10.8], 4.5, 6.2)] }],
        ['w578667900', 'L', { add: [wing([0, 3.6, 7.1, 10.8], 4.5, 6.2)] }],
        [
          'w578667901',
          'R',
          { main: [1.3, 5.8], side: false, stackIn: 1.62, add: [wing([2.2, 5.32, 7.1, 10.8], 4.5, 6.2)] },
        ],
      ],
    },
    // 71, a narrow infill well behind the line of the houses.
    {
      type: 'infill',
      road: 'w3994644',
      footway: 6.1,
      edge: 0,
      eaves: 5.2,
      ridge: 5.9,
      depth: 9,
      setBack: 3.3,
      ridges: 'each',
      cover: 'slate',
      wall: 'gault:#b3a27d',
      homes: [
        [
          'w36292908',
          'L',
          { rear: false, upperWindows: [[0.5, 1.3, 2]], lower: [[0.72, 1, 1]], paving: 'block' },
        ],
      ],
    },
    // 13, one long low house of red brick and clay tiles with a flat part at its west end.
    {
      type: 'infill',
      edge: 5,
      eaves: 5.15,
      ridge: 7,
      depth: 6.9,
      setBack: 1.3,
      wall: 'brick:#8d5b48',
      cover: 'plain:#6b473b',
      garden: 'wall',
      gardenWall: 'brick:#8d5b48',
      homes: [
        [
          'w170216419',
          'C',
          {
            main: [5.4, 17.6],
            side: false,
            rear: false,
            porch: 'hood',
            drive: 'none',
            door: 11,
            lower: [
              [0.39, 1.8, 3],
              [0.51, 1.2, 2],
              [0.75, 1.8, 3],
              [0.9, 1.8, 3],
            ],
            upperWindows: [
              [0.39, 1.5, 3],
              [0.51, 1.2, 2],
              [0.625, 0.9, 1],
              [0.75, 1.5, 3],
              [0.9, 1.5, 3],
            ],
            add: [
              wing([2, 5.4, 0.8, 4.6], 2.7),
              wing([12.6, 17.6, 6.9, 8.9], 4.4, 5.2, 'lean'),
              wing([7, 10.8, 6.9, 8.3], 2.5),
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
