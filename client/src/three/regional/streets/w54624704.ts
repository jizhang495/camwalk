import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Norfolk Street 79 to 87, 91 to 103 and 92 to 116, and Milford Street 1 to 21.
//
// Seen in photographs:
// - 92 to 116 from the west and 79 to 83 straight on, 11 September 2020, on the pages of
//   https://capturingcambridge.org/petersfield/norfolk-street/92-norfolk-street/ and its neighbours
// - 91 to 110 from the east, 20 April 2020: https://www.geograph.org.uk/photo/6448321
// - Milford Street 15 to 21, 24 March 2019: https://www.geograph.org.uk/photo/6096438
// - Milford Street 7 to 11 in the 1970s: https://capturingcambridge.org/petersfield/milford-street/9-milford-street/
// Measured: eaves, ridges, the true lines of the fronts and the rooms behind in the
// Environment Agency 1 m height survey flown on 11 December 2019. The map draws the fronts of
// 91 to 116 Norfolk Street 1.5 m too far into the street and those of 12 to 21 Milford Street
// 1.9 m too far from it.
// Estimates: sizes of openings to about 0.1 m, colours, and everything at the back.
// No photograph shows 85 to 87. Doors of 91 to 95, of 1 to 6 and of 12 to 16 Milford Street
// follow their neighbours, and so do the paints of Milford Street south.
const white = 'render:#e9e6dc',
  yellow = 'gault:#c2ac78',
  sooty = 'gault:#83745a',
  worn = 'gault:#a09068',
  red = 'brick:#a35a40'

const one = (at: number, lower = 0.92, upper = 0.82): HomeChange => ({
  lower: [[at, lower, 1]],
  upperWindows: [[at, upper, 1]],
})
const two = (at: number, near: number, far = at, wide = 0.82): HomeChange => ({
  lower: [[at, 0.92, 1]],
  upperWindows: [
    [near, wide, 1],
    [far, wide, 1],
  ],
})
type Rooms = Exclude<HomeOptions['outrigger'], false | undefined | unknown[]>
const left = (tall: number, low = 0, more: Rooms = {}): Rooms => ({
  side: 'left',
  two: tall,
  one: low,
  ...more,
})
const right = (tall: number, low = 0, more: Rooms = {}): Rooms => ({
  side: 'right',
  two: tall,
  one: low,
  ...more,
})

/** What the terraces on the pavement have in common. */
const terrace: HomeChange = {
  arch: 'flared',
  lintel: white,
  sill: '#e6e3d9',
  frame: '#f0eee7',
  panes: [1, 1],
  stackRows: 1,
  pots: 4,
  potColour: '#c0a070',
  stackWall: 'gault:#9a8866',
  trim: '#2f3132',
  garden: 'paved',
  // The outlines run on behind the main roof, where the survey has lower rooms.
  rear: false,
}
/** Proctor's row of 1872: round doors in painted stone, sashes up to the eaves. */
const north: HomeChange = {
  ...terrace,
  yard: { deep: 15, kind: 'fence', gate: 'none' },
  edge: 3,
  setBack: 1.6,
  depth: 8.2,
  porch: 'round',
  keystone: true,
  ring: white,
  imposts: '#e9e6dc',
  reveals: '#e6e3da',
  heads: [2.42, 4.92],
  tall: [1.55, 1.5],
}
const south: HomeChange = {
  ...terrace,
  yard: { deep: 8, kind: 'fence', gate: 'none' },
  edge: 1,
  setBack: 1.5,
  depth: 7.1,
  eaves: 5.1,
  ridge: 7.1,
  wall: worn,
  reveals: '#e6e3da',
  heads: [2.3, 4.76],
  tall: [1.45, 1.35],
}
const clara: HomeChange = {
  ...terrace,
  yard: { deep: 12, kind: 'fence', gate: 'none' },
  edge: 2,
  road: 'w50928338',
  depth: 7.3,
  eaves: 5.3,
  ridge: 7.5,
  arch: 'flat',
  wall: 'gault:#a1906d',
  porch: 'round',
  keystone: true,
  ring: white,
  heads: [2.42, 4.92],
  tall: [1.6, 1.5],
  ...two(0.68, 0.2, 0.68, 0.76),
}
/** Sheds of two homes meet over their party wall in one gable. */
const wing = { eaves: 5, ridge: 6.7, roof: 'shed' } satisfies Rooms
const gardens: HomeChange = {
  yard: { deep: 14, kind: 'fence', gate: 'none' },
  road: 'w50928338',
  edge: 0,
  stretch: [0, 0, 1.9],
  rear: false,
  frame: '#f0eee7',
  panes: [1, 1],
  stackRows: 1,
  potColour: '#b98f62',
  garden: 'wall',
  divider: 'wall',
}
/** 19 to 21: square bays of white stone with a column at each corner. */
const columns: HomeChange = {
  ...gardens,
  depth: 8.1,
  eaves: 5.1,
  ridge: 7.9,
  wall: 'gault:#a89a78',
  arch: 'segment',
  lintel: white,
  ring: white,
  imposts: '#e9e6dc',
  sill: '#e9e6dc',
  crest: '#8f4c38',
  band: red,
  bandAt: [3.2, 4.5, 4.86],
  bandHigh: [0.2, 0.1, 0.1],
  dentil: 'render:#e4e0d4',
  cogged: 'none',
  heads: [2.45, 4.72],
  tall: [1.65, 1.45],
  pots: 5,
  bay: { shape: 'square', wide: 2.35, out: 0.55, top: 'flat', lights: 2, pier: 0.26, paint: '#e6e1d4' },
  upperWindows: [
    [0.24, 0.8, 1],
    [0.7, 0.92, 1],
  ],
}

export default {
  // The lamp before 81 and the one beside the Old School, and the row of cars along the
  // south side, as in the photographs of 2020. Paints are chosen here.
  posts: [
    [2, 1, 1.2, 'lamp'],
    [3, 1, 38.5, 'lamp'],
  ],
  parking: [
    [3, 29.2, 1.97, 2],
    [3, 34.7, 2.02, 5],
    [3, 40.6, 2.05, 0],
    [3, 46, 2.05, 3],
    [3, 51.7, 2.05, 1],
    [3, 57.3, 2.05, 4],
    [3, 68.2, 2.05, 6],
  ],
  homes: [
    // Norfolk Street, north side from the corner with St Matthew's Street. A shop once, now two flats.
    {
      type: 'lintelRow',
      ...terrace,
      edge: 5,
      setBack: 1.6,
      depth: 8.6,
      eaves: 5.2,
      ridge: 8,
      arch: 'gauged',
      lintel: 'painted:#ebe9e3',
      doorLintel: false,
      heads: [2.4, 4.86],
      tall: [1.55, 1.4],
      homes: [
        [
          'w134377744',
          'R',
          {
            wall: 'painted:#ebe9e3',
            band: 'render:#c4c3be',
            bandAt: [2.62],
            bandHigh: 0.42,
            bandOn: 'front',
            sill: '#bdbbb4',
            plinth: 'render:#3d3d3c',
            paint: '#8b9293',
            doorStyle: 'fan',
            lower: [[0.62, 1.05, 1]],
            upperWindows: [
              [0.25, 0.86, 1],
              [0.68, 0.95, 1],
            ],
            stack: 'none',
            outrigger: right(2.6),
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...north,
      eaves: 5.3,
      ridge: 7.7,
      wall: sooty,
      homes: [
        [
          'w865475148',
          'R',
          {
            ...two(0.7, 0.26),
            lintel: 'render:#8f8f8b',
            ring: 'render:#8f8f8b',
            imposts: '#8f8f8b',
            reveals: '#85857f',
            sill: '#777873',
            paint: '#ecebe6',
            outrigger: [left(0, 2.8), right(3, 1.6)],
          },
        ],
        [
          'w865475149',
          'L',
          {
            wall: yellow,
            arch: 'gauged',
            lintel: yellow,
            reveals: '#8b7d5b',
            sill: '#4d5156',
            frame: '#444a50',
            glazing: 'plain',
            lower: [[0.7, 0.98, 2]],
            upperWindows: [
              [0.24, 0.92, 2],
              [0.7, 0.98, 2],
            ],
            paint: '#4f3528',
            outrigger: [left(2.8, 1), right(0, 3.2)],
          },
        ],
      ],
    },
    // The roof of 98 stands a little higher than the two rows it joins.
    {
      type: 'lintelRow',
      ...north,
      eaves: 5.42,
      ridge: 8.1,
      wall: sooty,
      homes: [
        [
          'w865475150',
          'L',
          { ...two(0.64, 0.2, 0.62, 0.8), paint: '#e6e4dc', outrigger: left(3.3, 1), stack: 'far' },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...north,
      eaves: 5.3,
      ridge: 7.8,
      wall: sooty,
      homes: [
        ['w865475151', 'R', { ...two(0.62, 0.12, 0.62), paint: '#e4e1d8', outrigger: right(0, 2.5) }],
        // The dark arch at the end leads to the court behind.
        [
          'w865475152',
          'L',
          {
            ...one(0.5, 0.84),
            paint: '#e4e1d8',
            passage: [0.87, 0.82, 'arch'],
            quoins: white,
            outrigger: left(2.6, 1.8),
            stack: 'none',
          },
        ],
        // The boarded door under the lettered arch of Proctors Buildings.
        [
          'w865475153',
          'R',
          {
            ...one(0.55),
            paint: '#9fbabd',
            frame: '#a9c0c2',
            doorStyle: 'plank',
            stack: 'left',
            outrigger: false,
          },
        ],
        [
          'w865475154',
          'L',
          {
            ...one(0.64),
            wall: 'gault:#cdb986',
            paint: '#6d6a4a',
            outrigger: [left(2.8, 1.2), right(2.8, 2.6)],
          },
        ],
        [
          'w865475155',
          'R',
          {
            ...one(0.62),
            wall: worn,
            plinth: 'gault:#6e6350',
            paint: '#4d6ea3',
            stack: 'none',
            outrigger: left(0, 3),
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...north,
      eaves: 5,
      ridge: 7.5,
      heads: [2.42, 4.68],
      wall: worn,
      homes: [
        [
          'w865475156',
          'R',
          { ...one(0.64), plinth: 'gault:#6e6350', paint: '#b8283a', stack: 'left', outrigger: left(0, 4.3) },
        ],
        [
          'w865475157',
          'R',
          { ...one(0.64), paint: '#37474a', stack: 'left', outrigger: [left(0, 4.4), right(2.2)] },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...north,
      eaves: 5.2,
      ridge: 8.2,
      heads: [2.42, 4.86],
      wall: worn,
      homes: [
        [
          'w865475158',
          'L',
          { ...one(0.64), paint: '#5b3a2f', stack: 'left', outrigger: [left(2.6, 1.5), right(0, 1)] },
        ],
        [
          'w48204310',
          'R',
          {
            ...one(0.64),
            paint: '#33483c',
            stack: 'both',
            walls: { right: { lower: [], upper: [] } },
            outrigger: right(2.5, 1.5),
          },
        ],
      ],
    },

    // Norfolk Street, south side from Gwydir Street. Lower and plainer, square doors.
    {
      type: 'lintelRow',
      ...south,
      ...one(0.68, 0.9, 0.84),
      homes: [
        ['w134381435', 'R', { paint: '#5a3d2c', outrigger: { side: 'both', one: 5 } }],
        ['w865475147', 'R', { paint: '#e2dfd6', outrigger: { side: 'both', one: 3.2 } }],
        ['w865475146', 'R', { paint: '#3c4d5e', glazing: 'top', outrigger: [left(2.8), right(0, 2.8)] }],
        ['w865475145', 'R', { paint: '#7b2f2f', glazing: 'plain', outrigger: { side: 'both', one: 3 } }],
        ['w865475144', 'L', { paint: '#e2dfd6', stack: 'none', outrigger: { side: 'both', one: 3 } }],
        ['w865475143', 'R', { paint: '#46604f', outrigger: left(0, 2.8) }],
        ['w865475142', 'R', { paint: '#2f3437', outrigger: [left(0, 2), right(0, 6.4)] }],
      ],
    },

    // 87, 85a and 85. No photograph of the fronts, so the openings are a guess by type.
    {
      type: 'lintelRow',
      ...terrace,
      edge: 1,
      depth: 7.6,
      eaves: 5.4,
      ridge: 7.7,
      wall: worn,
      lintel: 'render:#cfc4ab',
      sill: '#cbc1aa',
      heads: [2.4, 4.92],
      homes: [
        ['w134381445', 'R', { ...two(0.66, 0.22), paint: '#2f4356', stack: 'both', outrigger: right(4) }],
        ['w134381446', 'L', { ...two(0.66, 0.22), paint: '#6a2f2a', outrigger: [left(0, 2), right(2, 2)] }],
        // A builder's house and yard once, so it has a wide opening at one end.
        [
          'w134381453',
          'C',
          {
            wall: 'gault:#c4ae80',
            paint: '#4b5a50',
            lower: [
              [0.2, 1, 1],
              [0.82, 2.3, 0],
            ],
            storePaint: '#56635c',
            upperWindows: [
              [0.14, 0.85, 1],
              [0.5, 0.85, 1],
              [0.82, 0.95, 1],
            ],
            outrigger: { side: 'both', two: 2.9, roof: 'lean' },
          },
        ],
      ],
    },
    // The pair west of it. A boarded side door closes the gap to 85.
    {
      type: 'lintelRow',
      ...terrace,
      edge: 1,
      depth: 8.6,
      eaves: 5.3,
      ridge: 7.8,
      arch: 'flat',
      lintel: 'render:#c9b594',
      sill: '#c3b08f',
      heads: [2.4, 4.9],
      tall: [1.6, 1.55],
      homes: [
        [
          'w134381449',
          'R',
          {
            ...one(0.64),
            wall: sooty,
            sill: '#ebe9e2',
            paint: '#66717c',
            doorStyle: 'half',
            stack: 'left',
            outrigger: right(3, 1),
            fences: [['fence', [-1.05, 0.25], [0, 0.25], 2.3, '#66717c']],
          },
        ],
        [
          'w134381450',
          'L',
          { ...one(0.68), wall: 'gault:#c9b492', paint: '#66717c', stack: 'none', outrigger: left(2.6) },
        ],
      ],
    },
    // 79: an attic over two storeys and a cellar.
    {
      type: 'lintelRow',
      ...terrace,
      edge: 1,
      depth: 7.8,
      eaves: 6.6,
      ridge: 10.1,
      wall: 'gault:#c4b087',
      arch: 'segment',
      lintel: 'gault:#c9ab7c',
      sill: '#eceae3',
      porch: 'round',
      keystone: true,
      ring: 'render:#d3c6a8',
      imposts: '#d3c6a8',
      heads: [2.95, 5.6],
      tall: [1.65, 1.5],
      homes: [
        [
          'w134381441',
          'L',
          {
            ...two(0.72, 0.24),
            paint: '#4a3a30',
            cellar: [[0.72, 0.9]],
            dormers: [{ at: 0.42, wide: 1.3, lights: 1, high: 1.25, up: 1.1, roof: 'gable' }],
            walls: { left: { gable: [[0.42, 0.7, 1]] } },
            stack: 'both',
            pots: 3,
            outrigger: left(3.2, 0, { eaves: 5.6, ridge: 6.5 }),
          },
        ],
      ],
    },

    // Milford Street, south side from Sturton Street: Clara Terrace of 1869.
    {
      type: 'lintelRow',
      ...clara,
      homes: [
        ['w50931340', 'L', { paint: '#2f4a3f', stack: 'both', outrigger: false }],
        [
          'w50931341',
          'R',
          { paint: '#5b2c2c', stack: 'none', outrigger: right(3.6, 0, { ...wing, wide: 2.6 }) },
        ],
        ['w50931342', 'L', { paint: '#e4e1d8', outrigger: left(2.8, 0, { ...wing, wide: 2.1 }) }],
        [
          'w50931343',
          'R',
          { paint: '#3a5470', stack: 'none', outrigger: right(3.6, 0, { ...wing, wide: 2.6 }) },
        ],
        ['w50931323', 'L', { paint: '#30383d', outrigger: left(3.3, 0, { ...wing, wide: 2.2 }) }],
        [
          'w50931327',
          'R',
          { paint: '#7a3a2c', stack: 'none', outrigger: right(3.6, 0, { ...wing, wide: 2.7 }) },
        ],
        ['w50931328', 'L', { paint: '#46604f', outrigger: left(1.2, 2, { ...wing, wide: 2.1 }) }],
        ['w50931329', 'R', { paint: '#e4e1d8', stack: 'none', outrigger: right(4, 0, { ...wing, wide: 2.6 }) }],
        ['w50931330', 'L', { paint: '#2e3f55', outrigger: left(2.6, 1.6, { ...wing, wide: 2.2 }) }],
        [
          'w50931331',
          'R',
          { paint: '#6c2a2a', stack: 'none', outrigger: right(3.8, 0, { ...wing, wide: 2.6 }) },
        ],
        [
          'w50931332',
          'L',
          {
            paint: '#3f5a4b',
            stack: 'both',
            walls: { right: { lower: [], upper: [] } },
            outrigger: left(2.8, 0, { ...wing, wide: 2.2 }),
          },
        ],
      ],
    },

    // Milford Street, north side from Beaconsfield House. The first four stand at the footway.
    {
      type: 'lintelRow',
      ...gardens,
      garden: 'paved',
      depth: 8,
      eaves: 5.4,
      ridge: 7.8,
      wall: 'render:#e8e6de',
      upper: 'gault:#c0b189',
      split: 2.75,
      band: white,
      bandAt: [2.75],
      bandHigh: 0.24,
      bandOn: 'front',
      arch: 'flat',
      lintel: white,
      reveals: '#e9e6dc',
      heads: [2.4, 4.98],
      tall: [1.5, 1.55],
      sides: 'brick:#b06a3f',
      ...two(0.68, 0.24, 0.68),
      homes: [
        [
          'w50931326',
          'R',
          {
            paint: '#3d4a44',
            stack: 'left',
            dormers: [{ at: 0.5, wide: 2.3, lights: 2, roof: 'flat', wall: 'board:#45474a' }],
            outrigger: right(0, 2.6),
          },
        ],
        ['w50931325', 'L', { paint: '#6a2f2f', stack: 'none', outrigger: [left(0, 2.8), right(0, 2.8)] }],
        ['w50931339', 'R', { paint: '#2f4356', loft: ['box'], stack: 'left', outrigger: right(0, 2.5) }],
        [
          'w50931338',
          'L',
          {
            paint: '#37474a',
            stack: 'none',
            walls: { right: { lower: [], upper: [] } },
            outrigger: left(0, 2.6),
          },
        ],
      ],
    },
    // Red brick with its gable to the street.
    {
      type: 'lintelRow',
      ...gardens,
      depth: 8.2,
      eaves: 5.6,
      ridge: 8,
      ridges: 'each',
      crest: '#8f4c38',
      arch: 'flat',
      lintel: white,
      quoins: white,
      reveals: '#e9e6dc',
      homes: [
        [
          'w50931337',
          'R',
          {
            ...two(0.68, 0.26, 0.7),
            wall: 'render:#e9e6de',
            upper: red,
            split: 2.8,
            sides: red,
            paint: '#4a2d28',
            stack: 'left',
            potColour: '#8f4634',
            outrigger: right(4.6, 1),
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...gardens,
      depth: 8.4,
      eaves: 5.2,
      ridge: 8,
      wall: 'gault:#aa9c7c',
      arch: 'flat',
      lintel: white,
      porch: 'round',
      keystone: true,
      ring: white,
      imposts: '#e9e6dc',
      reveals: '#e9e6dc',
      heads: [2.42, 4.86],
      tall: [1.6, 1.5],
      gardenWall: 'brick:#7a4f41',
      piers: 'cap',
      ...two(0.7, 0.24, 0.7),
      homes: [
        ['w50931334', 'R', { paint: '#ddd9cd', gardenWall: 'gault:#a8987a', outrigger: left(4.6, 1.4) }],
        ['w50931333', 'R', { paint: '#c9d6c6', rearDormers: [[0.7, 2, 2]], outrigger: [left(0, 4), right(5)] }],
        [
          'w50931324',
          'L',
          { paint: '#b9cfb8', loft: ['box'], garden: 'privet', outrigger: [left(4, 2), right(0, 4)] },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      ...columns,
      homes: [
        [
          'w50931346',
          'R',
          { paint: '#a32b2b', gardenWall: 'brick:#7a4f41', piers: 'cap', stack: 'left', outrigger: right(5) },
        ],
        [
          'w50931345',
          'L',
          { paint: '#33475c', gardenWall: 'brick:#7a4f41', piers: 'cap', outrigger: left(5.2) },
        ],
        [
          'w50931344',
          'R',
          { paint: '#27453a', gardenWall: 'gault:#b09a68', stack: 'left', outrigger: [left(0, 5), right(5.2)] },
        ],
      ],
    },
  ],
} satisfies StreetStudy
