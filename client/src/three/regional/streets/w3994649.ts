import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Humberstone Road, west end: 2 to 16 on the south side and 1 to 15 on the north.
//
// Measured: eaves, ridges, depths, rear rooms, stacks and the peaks over the bays,
// from the Environment Agency 1 m height survey flown on 11 December 2019.
// Seen: 13 and 15 on page 6 of the De Freville Conservation Area Appraisal of
// May 2020 (https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf),
// with the end wall of 11 at its edge. The appraisal also describes the road: buff
// brick with red courses, slate, pierced ridges, some rendered cross gables with
// timbers, turrets over some bays, limes in the kerb. The footways, the cars on
// both sides and the lamp columns follow the road further east in
// https://www.geograph.org.uk/photo/8140145 (2 September 2025) and
// https://www.geograph.org.uk/photo/5484172 (30 July 2017).
// Estimates: brick shades, bays, porches and doors of 1 to 11 and 2 to 16, of
// which no picture was found, and the places of poles, lamps and cars.
type Piece = NonNullable<HomeChange['add']>[number]
type Roof = 'lean' | 'gable' | 'cross' | 'shed' | 'hip'
/** Rear wing: left, right, front and back, then eaves, ridge and roof. `under` spans a roof shared with the next home. */
const wing = (at: Piece['at'], eaves: number, ridge?: number, roof?: Roof, under?: Piece['under']): Piece => ({
  at,
  wing: ridge ? [eaves, ridge, roof] : eaves,
  ...(under && { under }),
})
/** Small rendered gable with timbers over every other bay of the terrace, as measured. */
const gable = (wide: number, top: number): HomeChange => ({
  gables: [{ wide, top, wall: 'render:#e6e0d0', timber: '#3a322c' }],
})

export default {
  footway: 2.8,
  tarmac: true,
  // The lamp before 15 and the one beside 38 to 44 De Freville Avenue are seen.
  posts: [
    [0, 1, 17, 'lamp'],
    [1, -1, 6.4, 'lamp'],
    [0, 1, 66.5, 'pole'],
    [1, 1, 34, 'pole'],
    [1, -1, 62, 'lamp'],
  ],
  // Cars at both kerbs as in the photographs, clear of the two junctions.
  parking: [
    [0, 30.5, 1.94, 2],
    [0, 46.8, -1.95, 5],
    [0, 52.6, 1.94, 0],
    [0, 58.3, 1.95, 4],
    [0, 68.2, -1.94, 1],
    [0, 74.1, -1.94, 3],
    [0, 80.6, 1.94, 6],
    [0, 86.4, 1.94, 1],
    [1, 22.4, -1.95, 2],
    [1, 28.6, 1.94, 5],
    [1, 40.9, 1.95, 3],
    [1, 47.2, -1.94, 0],
    [1, 58.8, 1.94, 4],
    [1, 74.6, -1.95, 6],
  ],
  homes: [
    // 16, the end of the next terrace, on the corner of Belvoir Road. The house is
    // about a metre narrower than its outline.
    {
      type: 'redDressedTerrace',
      edge: 1,
      eaves: 6.7,
      ridge: 8.9,
      depth: 9.4,
      rear: false,
      crested: true,
      homes: [
        [
          'w671819106',
          'R',
          {
            main: [-0.3, 4.6],
            side: false,
            door: 1.65,
            bay: { at: 0.75, wide: 2.2, top: 'flat', walls: 'gault:#bfa97a' },
            upperWindows: [[0.31, 0.75, 1]],
            loft: ['box'],
            add: [wing([0, 4.6, 9.4, 17.4], 2.7, 4.2, 'shed')],
          },
        ],
      ],
    },
    // 14 to 8, a terrace of four in buff brick with red courses. 14 and 10 have a
    // small cross gable over the bay. Lean-to kitchens fall away from the party walls.
    {
      type: 'redDressedTerrace',
      eaves: 6.4,
      ridge: 8.4,
      depth: 9.1,
      rear: false,
      wall: 'gault:#c0ab7d',
      stackWall: 'gault:#b6a174',
      crested: true,
      bay: { top: 'hip' },
      homes: [
        [
          'w671819107',
          'R',
          {
            edge: 1,
            ...gable(2.9, 7.9),
            garden: 'privet',
            lower: [[0.44, 0.7, 1]],
            upperWindows: [
              [0.16, 0.75, 1],
              [0.44, 0.7, 1],
            ],
            add: [wing([0.62, 6.7, 9.1, 20.8], 2.7, 4.5, 'shed')],
          },
        ],
        ['w671819108', 'L', { edge: 3, add: [wing([0, 3, 9.1, 17.3], 2.6, 4.2, 'shed')] }],
        [
          'w671819109',
          'R',
          {
            edge: 3,
            ...gable(2.6, 7.7),
            add: [wing([0.9, 5, 9.1, 16.8], 2.6, 4.3, 'shed')],
          },
        ],
        ['w671819112', 'L', { edge: 3, garden: 'privet', add: [wing([0, 2.2, 9.1, 16.6], 2.6, 3.8, 'shed')] }],
      ],
    },
    // 6 stands alone between the two rows, with its bay and gable near the middle.
    {
      type: 'redDressedTerrace',
      edge: 1,
      eaves: 6.4,
      ridge: 8.4,
      depth: 9.1,
      rear: false,
      wall: 'gault:#b8a478',
      stackWall: 'gault:#ae9a6f',
      crested: true,
      bay: { top: 'hip' },
      screen: true,
      homes: [
        [
          'w671819113',
          'L',
          {
            ...gable(3, 8),
            bay: { at: 0.53, wide: 2.3 },
            lower: [[0.87, 0.65, 1]],
            upperWindows: [
              [0.16, 0.7, 1],
              [0.87, 0.65, 1],
            ],
            add: [wing([0, 3.6, 9.3, 12.6], 3.1)],
          },
        ],
      ],
    },
    // 4 and 2. The last metre of 2 is a low lean-to on the side of De Freville Avenue.
    {
      type: 'redDressedTerrace',
      edge: 3,
      eaves: 6.4,
      ridge: 8.4,
      depth: 8.8,
      rear: false,
      wall: 'gault:#c0ab7d',
      stackWall: 'gault:#b6a174',
      crested: true,
      bay: { top: 'hip' },
      homes: [
        ['w671819114', 'R', { garden: 'privet', add: [wing([1.1, 5.9, 8.8, 16.2], 2.5, 4.5, 'shed')] }],
        [
          'w671819115',
          'L',
          {
            ...gable(2.7, 7.8),
            main: [-0.3, 5.2],
            side: [2.2, 3.5, 'lean'],
            bay: { at: 0.5, wide: 2.3 },
            add: [wing([0, 3, 8.8, 16], 2.5, 3.9, 'shed')],
          },
        ],
      ],
    },

    // 1, detached, with a long kitchen behind.
    {
      type: 'stoneBayVilla',
      edge: 7,
      eaves: 6.2,
      ridge: 8.1,
      rear: 2.7,
      depth: 8.5,
      wall: 'gault:#b5a178',
      stackWall: 'gault:#ab976e',
      screen: true,
      homes: [['w170216438', 'R', { main: [-0.3, 6.08], side: false, garden: 'privet' }]],
    },
    // 1A and 1B. Their bays meet at the party wall and share one slate roof.
    {
      type: 'stoneBayVilla',
      edge: 3,
      eaves: 6.3,
      ridge: 8.7,
      depth: 8,
      rear: false,
      wall: 'gault:#c0ae88',
      stackWall: 'gault:#b5a37c',
      crested: true,
      crest: '#7a5447',
      bay: { top: 'roof' },
      screen: true,
      homes: [
        ['w671819158', 'L', { add: [wing([2.6, 6.8, 8, 11.7], 2.3, 3.9, 'lean')] }],
        [
          'w671819157',
          'R',
          {
            main: [-0.3, 5.8],
            side: 3.5,
            door: 1.8,
            upperWindows: [[0.265, 0.75, 1]],
            add: [wing([0, 3.2, 8, 11.2], 2.5, 3.7, 'lean')],
          },
        ],
      ],
    },
    // 3, 5 and 7. A tall wing with its ridge on the wall between 5 and 7, and a
    // cross gable over the bay of 7.
    {
      type: 'stoneBayVilla',
      edge: 5,
      eaves: 6.3,
      ridge: 8.5,
      depth: 7.9,
      rear: false,
      wall: 'gault:#b8a57a',
      stackWall: 'gault:#ae9b70',
      crested: true,
      homes: [
        ['w671819156', 'L', { add: [wing([0, 3.6, 7.9, 12.8], 5, 5.8, 'gable')], bay: { wide: 2.5 } }],
        [
          'w671819155',
          'R',
          {
            garden: 'privet',
            add: [wing([2.3, 5.9, 7.9, 12], 5.1, 7.9, 'gable', [2.3, 9.5]), wing([2.8, 5.9, 12, 17], 2.6)],
          },
        ],
        [
          'w671819154',
          'L',
          {
            ...gable(3, 8),
            main: [-0.3, 4.9],
            side: false,
            bay: { at: 0.6, wide: 2.4 },
            add: [wing([0, 3.6, 7.9, 12], 5.1, 7.9, 'gable', [-3.6, 3.6]), wing([0, 2.7, 12, 16.7], 2.4)],
          },
        ],
      ],
    },
    // 9 and 11. They really stand 2.7 m behind the drawn front. 11 shows a bare
    // end wall with a tall stack to the passage beside 13.
    {
      type: 'stoneBayVilla',
      setBack: 2.7,
      eaves: 6,
      ridge: 8.6,
      depth: 6.6,
      wall: 'gault:#9f8f69',
      stackWall: 'gault:#978661',
      stackHigh: 1.8,
      screen: true,
      homes: [
        [
          'w671819153',
          'R',
          {
            edge: 7,
            garden: 'privet',
            add: [wing([0, 5.9, 6.6, 8], 5.3, 6.7, 'lean'), wing([0, 4.6, 8, 15], 2.6)],
          },
        ],
        [
          'w671819152',
          'L',
          {
            edge: 5,
            walls: { right: { lower: [], upper: [] } },
            add: [wing([0, 2.4, 6.6, 7.6], 5.6), wing([0, 2, 7.6, 10.8], 2.9)],
          },
        ],
      ],
    },
    // 13 and 15. Brown gault, tall bays with flat tops under the eaves, two round
    // red arches with keystones in the middle, one narrow sash above each door,
    // tall stacks with buff pots at both ends. The bay of 15 is painted white
    // above and below brown brick. Its red panels and the creepers are drawn by
    // places/defrevilleHouses.ts.
    {
      type: 'stoneBayVilla',
      eaves: 6.5,
      ridge: 8.4,
      depth: 7.4,
      rear: false,
      wall: 'gault:#8f7d60',
      stackWall: 'gault:#857659',
      gardenWall: 'gault:#8f7d60',
      stackHigh: 1.8,
      pots: 4,
      crested: true,
      crest: '#a4543c',
      band: 'brick:#8f5442',
      bandAt: [3.1],
      dentil: 'brick:#8f5442',
      lintel: 'brick:#9d5440',
      doorStyle: 'panel',
      screen: true,
      homes: [
        [
          'w671819151',
          'R',
          {
            edge: 3,
            paint: '#a9c3a2',
            bay: { paint: '#cdbb92', base: 'gault:#968568', apron: 'gault:#8f7d60' },
            loft: ['lights'],
            roofLights: [0.3, 0.86],
            add: [wing([2.7, 6, 7.4, 10.3], 5.1, 6.2, 'gable', [2.7, 9.3]), wing([0, 6, 10.3, 14.5], 3)],
          },
        ],
        [
          'w671819149',
          'L',
          {
            edge: 9,
            paint: '#1f5b49',
            bay: { paint: '#ebe9e3', base: 'render:#ebe9e3', apron: 'gault:#8f7d60', moulded: false },
            loft: ['lights'],
            roofLights: [0.13, 0.62],
            add: [wing([0, 3.3, 7.4, 10.3], 5.1, 6.2, 'gable', [-3.3, 3.3]), wing([0, 6.3, 10.3, 14.5], 2.8)],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
