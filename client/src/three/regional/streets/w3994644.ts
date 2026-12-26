import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Kimberley Road, east side, 2 to 90. The west side is with Aylestone Road in w3994643.
// places/kimberleyRoad.ts draws the kerbs, the parked cars, the poles and the lamps.
//
// Measured: eaves, ridges, depths, rear wings, box lofts, side passages and most of
// the tall bays, from the Environment Agency 1 m height survey flown on 11 December 2019.
// Seen: 22 to 28 in https://www.geograph.org.uk/photo/6447175 (19 April 2020),
// 28 to 34 in https://www.geograph.org.uk/photo/6535208 (13 July 2020) and 34 to 40 in
// https://www.geograph.org.uk/photo/4839844 (25 February 2016). They show weathered gault
// with red courses and a red cogged cornice, round doors in pairs, stone bays, some of
// them painted white, roof lights and tall stacks at the ends of each pair.
// Agents' pictures without a date, online on 25 December 2026, show 40 to 44 in
// https://www.rightmove.co.uk/properties/171101261, 48 and 50 in .../148171121, 70 to 78 in
// .../171002717 and .../174155708, and 86 to 90 in .../88299462. The windows of the bays have
// gently curved heads north of Aylestone Road and square ones south of it. There each bay has
// one broad sash over it, and red bricks run up both sides of the pipe between two pairs.
// regional/kimberleyDoors.ts draws the red rings and stone hoods of those doors.
// The De Freville Conservation Area Appraisal of May 2020 describes the rest
// (https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf).
// Estimates: the low bays of the homes which no picture shows, above all 52, 58 and 66,
// where the survey is unclear, and which of 56 to 68 and 80 to 86 have painted stone. Doors stand on the side of the rear wing, as wherever
// they are seen. Door colours of the homes in no picture, gardens and the low
// kitchens under 3 m are typical of the road.
type Piece = NonNullable<HomeChange['add']>[number]
/** Rear wing: left, right, front and back, then its low and high side. It slopes down from the party wall. */
const wing = (at: Piece['at'], eaves: number, ridge?: number, roof: 'shed' | 'gable' = 'shed'): Piece => ({
  at,
  wing: ridge ? [eaves, ridge, roof] : eaves,
})
// The brick of the walls, which also stands below the sill of each bay. South of Aylestone Road it is a
// little yellower.
const brick = 'gault:#ac9d7e',
  south = 'gault:#b3a27a'
/** Bare stone, a warm buff in the dated photographs. */
const stone = { paint: '#d9c597', base: brick, apron: 'render:#d9c597' } as const
const white = { paint: '#f0eee6', base: brick, apron: 'render:#f0eee6' } as const
/** Cream paint of 74. */
const pale = { paint: '#e6dcc4' } as const
/** Window heads, sills and the ring of the door under white paint. */
const heads: HomeChange = { lintel: 'render:#f0eee6', sill: '#f0eee6' }
/** Low bay with battlements and the pair of sashes above it, centred at `at`. */
const low = (at: number): HomeChange => ({
  bay: { at, lights: 1, pier: 0.26, camber: true, ...stone },
  upperWindows: [
    [0.2, 0.72, 1],
    [at, 1.75, 2],
  ],
})
/** The same with its stone painted, up to the window heads and the arch of the door. */
const painted = (at: number): HomeChange => ({
  ...low(at),
  ...heads,
  bay: { at, lights: 1, pier: 0.26, camber: true, ...white },
})
/** Tall bay under a slated turret without a spike. */
const tower = (at: number): HomeChange => ({
  bay: { at, storeys: 2, top: 'turret', rise: 1.6, lights: 1, pier: 0.22, camber: true, ...stone },
  upperWindows: [[0.2, 0.75, 1]],
})
const paintedTower = (at: number): HomeChange => ({
  ...tower(at),
  ...heads,
  bay: { at, storeys: 2, top: 'turret', rise: 1.6, lights: 1, pier: 0.22, camber: true, ...white },
})
/**
 * South of Aylestone Road: one broad sash over the low bay. The bricks at the pipe stand on the side
 * away from the front door.
 */
const single = (at: number, bricks: 'left' | 'right', coat: { paint: `#${string}` } = stone): HomeChange => ({
  ...(coat === stone ? low(at) : painted(at)),
  bay: { at, lights: 1, pier: 0.26, ...coat, base: south },
  quoinsAt: bricks,
  upperWindows: [
    [0.2, 0.8, 1],
    [at, 1.15, 1],
  ],
})

const build: HomeChange = {
  edge: 4,
  rear: false,
  pots: 4,
  // Greyer than the usual gault, with a plain dark ridge and red courses round the stacks.
  wall: brick,
  stackWall: 'gault:#b8a987',
  stackBand: 'brick:#94604c',
  crest: '#5b5955',
  lintel: 'render:#d9c597',
  sill: '#d9c597',
  // Courses at the spring of the door arches, the upper sills and the upper window heads.
  bandAt: [2.15, 3.7, 5.3],
}

export default {
  footway: 2.3,
  tarmac: true,
  homes: [
    // 2 to 8 at the Hamilton Road end. 2 and 8 have turrets. The loft of 6 runs on over its rear wing.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 5.9,
      ridge: 8.4,
      depth: 7.8,
      footway: 7.1,
      homes: [
        ['w36000143', 'R', { ...tower(0.75), add: [wing([2, 5.8, 7.8, 14.9], 5.4, 7.1)] }],
        ['w36000144', 'L', { ...low(0.75), loft: ['box'], add: [wing([0, 3.9, 7.8, 15], 5.3, 7.1)] }],
        ['w36000141', 'R', { ...low(0.75), loft: ['box'], add: [wing([2, 5.8, 7.8, 15.5], 6.8, 7.6)] }],
        ['w36000142', 'L', { ...tower(0.75), loft: ['box'], add: [wing([0, 3.8, 7.8, 15.5], 5.3, 7.6)] }],
      ],
    },
    // 10 and 12, the one pair with a veranda between square bays. Behind 12 a court parts the wing in two.
    {
      type: 'verandaVilla',
      ...build,
      bandAt: [3.6, 5.2],
      eaves: 5.9,
      ridge: 8.5,
      depth: 7.8,
      footway: 7.1,
      homes: [
        [
          'w36000139',
          'R',
          {
            loft: ['box'],
            add: [
              wing([2, 5.8, 7.8, 11], 4.9, 8.2),
              wing([2, 5.8, 11, 15], 4.9, 7.4),
              wing([2, 5.8, 15, 16], 2.6, 3.2),
            ],
          },
        ],
        [
          'w36000140',
          'L',
          {
            add: [
              wing([0, 3.8, 7.8, 9.8], 5.5, 7.9),
              wing([0, 3.6, 11.4, 14.8], 2.2, 7.3),
              wing([1.2, 3.8, 9.8, 11.4], 2.4),
            ],
          },
        ],
      ],
    },
    // 14 and 16.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 5.9,
      ridge: 8.6,
      depth: 7.8,
      footway: 7.1,
      homes: [
        ['w36000138', 'R', { ...low(0.75), loft: ['box'], add: [wing([2, 5.8, 7.8, 15.5], 4.5, 6.5)] }],
        ['w36000137', 'L', { ...low(0.75), loft: ['box'], add: [wing([0, 3.8, 7.8, 15.3], 4.6, 6.5)] }],
      ],
    },
    // 18 and 20, both with turrets.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 6,
      ridge: 8.6,
      depth: 7.8,
      footway: 7,
      homes: [
        [
          'w36000136',
          'R',
          {
            ...tower(0.65),
            main: [0.45, 5.7],
            side: false,
            stackIn: 0.77,
            loft: ['box'],
            add: [wing([1.6, 5.4, 7.8, 14.6], 4.9, 7), wing([1.6, 5.4, 14.6, 15.3], 2.6, 3.2)],
          },
        ],
        [
          'w36000135',
          'L',
          { ...tower(0.7), add: [wing([0, 3.8, 7.8, 14.9], 4.7, 7), wing([0, 3.8, 14.9, 15.7], 2.6, 3.2)] },
        ],
      ],
    },
    // 22 and 24, with roof lights in front. The green vent pipe stands between 24 and 26.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 6.1,
      ridge: 8.7,
      depth: 7.8,
      footway: 6.8,
      homes: [
        [
          'w36000134',
          'R',
          {
            paint: '#4c6585',
            roofLights: [0.35, 0.7],
            ...low(0.65),
            main: [0.45, 5.7],
            side: false,
            stackIn: 0.77,
            loft: ['box', 'light'],
            add: [wing([1.6, 5.4, 7.8, 14.8], 5.3, 7)],
          },
        ],
        [
          'w36000133',
          'L',
          {
            paint: '#4d6b52',
            garden: 'privet',
            roofLights: [0.3, 0.7],
            ...low(0.7),
            loft: ['light'],
            add: [wing([0, 3.8, 7.8, 15], 4.8, 6.8), wing([0, 3.8, 15, 15.8], 2.6, 3.2)],
          },
        ],
      ],
    },
    // 26 and 28. The stone of 26 is painted white and that of 28 is bare.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 6,
      ridge: 8.7,
      depth: 7.8,
      footway: 6.8,
      homes: [
        [
          'w36000132',
          'R',
          {
            ...painted(0.65),
            main: [0.45, 5.7],
            side: false,
            stackIn: 0.77,
            loft: ['box'],
            add: [wing([1.6, 5.4, 7.8, 14.2], 5.9, 7.9), wing([1.6, 5.4, 14.2, 15.5], 2.6, 3.2)],
          },
        ],
        [
          'w36000131',
          'L',
          {
            ...low(0.71),
            loft: ['box'],
            add: [wing([0, 3.8, 7.8, 15], 5, 7.8), wing([0, 3.8, 15, 16], 2.6, 3.2)],
          },
        ],
      ],
    },
    // 30 and 32. The stone of 30 is painted, with white window heads.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 6,
      ridge: 8.5,
      depth: 7.8,
      footway: 6.8,
      homes: [
        [
          'w36000130',
          'R',
          {
            ...painted(0.65),
            main: [0.45, 5.7],
            side: false,
            stackIn: 0.77,
            add: [wing([1.6, 5.4, 7.8, 13.3], 5.1, 7.3), wing([1.6, 5.4, 13.3, 14.9], 2.6, 3.2)],
          },
        ],
        [
          'w36000129',
          'L',
          {
            ...low(0.7),
            loft: ['box', 'light'],
            add: [wing([0, 3.8, 7.8, 13.5], 4.9, 7.3), wing([0, 3.8, 13.5, 15.1], 2.6, 3.2)],
          },
        ],
      ],
    },
    // 34 to 40. 36 has a turret in bare stone between the white bays of 34 and 38.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 6,
      ridge: 8.6,
      depth: 7.8,
      footway: 6.8,
      homes: [
        [
          'w36000127',
          'R',
          {
            ...painted(0.58),
            main: [0.8, 5.4],
            side: false,
            stackIn: 1.12,
            loft: ['light'],
            add: [wing([1.6, 5.4, 7.8, 13.5], 5.4, 7.2), wing([1.6, 5.4, 13.5, 15], 2.6, 3.2)],
          },
        ],
        [
          'w36000125',
          'L',
          { ...tower(0.71), add: [wing([0, 3.8, 7.8, 13.3], 5.1, 7.2), wing([0, 3.8, 13.3, 14.6], 2.6, 3.2)] },
        ],
        [
          'w36000126',
          'R',
          {
            ...painted(0.7),
            add: [wing([1.1, 4.9, 7.8, 13.6], 5.2, 7.2), wing([1.1, 4.9, 13.6, 15.3], 2.6, 3.2)],
          },
        ],
        [
          'w36000128',
          'L',
          {
            ...paintedTower(0.72),
            paint: '#9c2723',
            loft: ['box'],
            add: [wing([0, 3.7, 7.8, 14], 4.5, 7.2), wing([0, 3.7, 14, 15.5], 2.6, 3.2)],
          },
        ],
      ],
    },
    // 42 to 50. The ends have turrets, and the narrow wings behind stand higher than usual.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 5.8,
      ridge: 8.4,
      depth: 7.8,
      footway: 6.95,
      homes: [
        [
          'w36000124',
          'L',
          {
            ...paintedTower(0.69),
            paint: '#25272a',
            garden: 'rail',
            gardenWall: 'gault:#b7a37a',
            roofLights: [0.85],
            loft: ['light'],
            add: [wing([0.4, 3.2, 7.8, 13.8], 5.3, 5.8, 'gable'), wing([0, 2.9, 13.8, 15], 2.6, 3.2)],
          },
        ],
        [
          'w36000123',
          'R',
          {
            ...painted(0.68),
            loft: ['box'],
            add: [wing([1.6, 4.6, 7.8, 14.4], 5.7, 8), wing([1.6, 4.6, 14.4, 15.5], 2.6, 3.2)],
          },
        ],
        [
          'w36000121',
          'L',
          { ...low(0.73), add: [wing([0, 3, 7.8, 14], 5, 8), wing([0, 3, 14, 15.5], 2.6, 3.2)] },
        ],
        [
          'w36000120',
          'R',
          {
            // Bay and door in dark blue. The window heads above are bare stone.
            ...low(0.71),
            bay: { at: 0.71, lights: 1, pier: 0.26, camber: true, paint: '#33487c', base: brick },
            paint: '#27345a',
            loft: ['box'],
            add: [wing([2.6, 5, 7.8, 14.4], 5.3, 8.3), wing([2.6, 5, 14.4, 15.4], 2.6, 3.2)],
          },
        ],
        [
          'w36000122',
          'L',
          {
            ...tower(0.69),
            paint: '#6480c4',
            loft: ['box'],
            add: [wing([0, 2.4, 7.8, 14.1], 5.7, 8.3), wing([0, 2.4, 14.1, 15.4], 2.6, 3.2)],
          },
        ],
      ],
    },
    // 52 and 54, wider plots with a low part or an open passage beside each house.
    {
      type: 'battlementVilla',
      ...build,
      eaves: 6.1,
      ridge: 8.7,
      depth: 7.8,
      footway: 7,
      homes: [
        [
          'w36000119',
          'R',
          {
            ...low(0.62),
            main: [1.4, 7.8],
            side: false,
            stackIn: 1.72,
            loft: ['box'],
            add: [
              wing([3.6, 7.5, 7.8, 15.2], 5.5, 7.8),
              wing([3.6, 7.5, 15.2, 17.5], 3, 3.6),
              wing([0, 1.4, 1.2, 6.2], 4.1),
            ],
          },
        ],
        [
          'w36000118',
          'L',
          {
            ...low(0.63),
            main: [0, 6.2],
            side: false,
            stackIn: 1.62,
            add: [wing([0, 3.9, 7.8, 15.3], 5, 7.7), wing([0, 3.9, 15.3, 17], 2.6, 3.2)],
          },
        ],
      ],
    },
    // 56 to 90, one level terrace of eighteen. The rear wings step down towards the south.
    {
      type: 'battlementVilla',
      ...build,
      wall: south,
      quoins: 'brick:#94604c',
      levels: [7.98, 10.43],
      depth: 7.6,
      footway: 6.15,
      homes: [
        [
          'w36292910',
          'R',
          {
            ...single(0.6, 'left'),
            main: [1, 6.1],
            side: false,
            stackIn: 1.32,
            loft: ['box'],
            add: [
              wing([2.4, 6.1, 7.6, 12.3], 5, 6.5),
              wing([2.4, 6.1, 12.3, 17], 2.5, 3.3),

              wing([-0.6, 1, 5.6, 10], 3.1),
            ],
          },
        ],
        [
          'w36292911',
          'L',
          {
            ...single(0.71, 'right', white),
            loft: ['box'],
            add: [wing([0, 3.7, 7.6, 12.4], 4.4, 6.5), wing([0, 3.7, 12.4, 15.1], 2.5, 3.3)],
          },
        ],
        [
          'w36292912',
          'R',
          {
            ...single(0.7, 'left'),
            add: [wing([1, 4.9, 7.6, 12.1], 5, 6.2), wing([1, 4.9, 12.1, 13.9], 2.5, 3.3)],
          },
        ],
        [
          'w36292913',
          'L',
          {
            ...single(0.7, 'right'),
            loft: ['box'],
            add: [wing([0, 3.9, 7.6, 12.5], 4.5, 6.3), wing([0, 3.9, 12.5, 14.4], 2.5, 3.3)],
          },
        ],
        [
          'w36292914',
          'R',
          {
            ...single(0.7, 'left', white),
            loft: ['box'],
            add: [wing([0.9, 4.9, 7.6, 12.4], 4.8, 6.1), wing([0.9, 4.9, 12.4, 12.9], 2.5, 3.3)],
          },
        ],
        [
          'w36292915',
          'L',
          {
            ...single(0.72, 'right'),
            paint: '#7d2f2b',
            add: [wing([0, 3.9, 7.6, 12.3], 5, 6.5), wing([0, 3.9, 12.3, 14.6], 2.5, 3.3)],
          },
        ],
        [
          'w36292916',
          'R',
          {
            ...single(0.72, 'left'),
            add: [wing([1, 5.1, 7.6, 12.9], 5.3, 6.6), wing([1, 5.1, 12.9, 14.1], 2.5, 3.3)],
          },
        ],
        [
          'w36292917',
          'L',
          {
            ...single(0.7, 'right', white),
            paint: '#8e2b2b',
            add: [wing([0, 4.1, 7.6, 12.3], 5.2, 7), wing([0, 4.1, 12.3, 13.8], 2.5, 3.3)],
          },
        ],
        [
          'w36292923',
          'R',
          {
            ...single(0.7, 'left'),
            paint: '#6272b8',
            gardenWall: 'brick:#8d5846',
            piers: 'cap',
            loft: ['box'],
            add: [wing([1.4, 4.9, 7.6, 11.4], 5.3, 7), wing([1.4, 4.9, 11.4, 14.6], 2.5, 3.3)],
          },
        ],
        [
          'w36292918',
          'L',
          {
            ...single(0.7, 'right', pale),
            paint: '#27324a',
            piers: 'cap',
            paving: 'tiles',
            add: [wing([0, 3.5, 7.6, 11], 4.5, 7), wing([0, 3.5, 11, 14.5], 2.5, 3.3)],
          },
        ],
        [
          'w36292924',
          'R',
          {
            ...single(0.7, 'left', white),
            paint: '#8b7f76',
            garden: 'rail',
            gardenWall: 'gault:#b7a37a',
            loft: ['box'],
            add: [wing([1.4, 4.9, 7.6, 10.5], 4.6, 5), wing([1.4, 4.9, 10.5, 14], 2.5, 3.3)],
          },
        ],
        [
          'w36292919',
          'L',
          {
            ...single(0.68, 'right', white),
            paint: '#8d8f94',
            garden: 'rail',
            gardenWall: 'gault:#b7a37a',
            loft: ['box'],
            add: [wing([0, 3.5, 7.6, 10.5], 4.6, 5), wing([0, 3.5, 10.5, 14], 2.5, 3.3)],
          },
        ],
        [
          'w36292925',
          'R',
          {
            ...single(0.69, 'left'),
            loft: ['box'],
            add: [wing([1.4, 4.7, 7.6, 10.8], 4.7, 5), wing([1.4, 4.7, 10.8, 14], 2.5, 3.3)],
          },
        ],
        [
          'w36292920',
          'L',
          {
            ...single(0.68, 'right'),
            add: [wing([0, 3.3, 7.6, 10.3], 4.7, 5), wing([0, 3.3, 10.3, 13.4], 2.5, 3.3)],
          },
        ],
        [
          'w36292926',
          'R',
          {
            ...single(0.68, 'left', white),
            loft: ['box'],
            add: [wing([1.3, 4.4, 7.6, 11], 4.7, 5), wing([1.3, 4.4, 11, 14.3], 2.5, 3.3)],
          },
        ],
        [
          'w36292921',
          'L',
          {
            ...single(0.69, 'right'),
            add: [wing([0, 3.1, 7.6, 11], 4.7, 5), wing([0, 3.1, 11, 14.4], 2.5, 3.3)],
          },
        ],
        [
          'w36292922',
          'R',
          {
            footway: 6.6,
            ...single(0.69, 'left'),
            // White window frames from corner to corner in place of the stone.
            bay: {
              at: 0.69,
              lights: 3,
              top: 'flat',
              pier: undefined,
              moulded: false,
              paint: '#f0eee6',
              base: south,
            },
            paint: '#34687f',
            doorStyle: 'stained',
            add: [wing([1.1, 4, 7.6, 10.7], 4.7, 5), wing([1.1, 4, 10.7, 14.5], 2.5, 3.3)],
          },
        ],
        [
          'w36292927',
          'L',
          {
            footway: 7.5,
            ...single(0.68, 'right'),
            paint: '#e9e7df',
            loft: ['box'],
            add: [wing([0, 3.8, 7.6, 9.8], 4.8, 5), wing([0, 2.9, 9.8, 13.6], 2.5, 3.3)],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
