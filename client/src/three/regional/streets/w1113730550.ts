import type { HomeChange, HomeOptions, HomeRow, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coleridge Road, Romsey Town, east side from the Mill Road end to the crossroads, 5 to
// 107: four slate terraces of about 1925 with painted fronts, and pairs of the same years
// north and south of them. Numbers are for orientation only. The other side and the
// road south of the crossroads are in files of their own.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: eaves,
// ridges, hips, stacks, box lofts, the wings and low rooms behind the houses. The surveyed
// roofs lie about 3 m east of the mapped outlines. Along the road the terraces of the map
// are 1 to 5 m off as well. The houses keep their mapped places with two exceptions, both
// drawn as surveyed: the terrace north of the footpath to Malta Road stands clear of that
// path, and the one south of Hobart Road stands clear of its pavement and has its 13th
// house, which the map leaves out.
//
// Seen in photographs by John Sutton, CC BY-SA 2.0, geograph.org.uk/photo/:
// - 7051906 (23 December 2021) and 3147843 (25 September 2012): 5 and 7 with their tiled
//   lean-to, roof lights and conifers, the wall in front of 9
// - 3821168 (21 January 2014): 9 to 15, the white north gable of the first terrace
// - 4229264 (2 November 2014): colours, bays, lean-to and brick walls of the first terrace,
//   colours of the second
// - 6412034 (12 March 2020) and 4413055 (4 April 2015): both sides of the footpath, walls
//   with piers, hedge, the first three houses of the third terrace
// - 8236585 (19 January 2026) and 5691996 (26 February 2018): the south end of the third
//   terrace, the north end of the fourth
// - 8052241 (20 May 2025), 8084799 (29 June 2025) and 7335544 (8 November 2022): the first
//   five houses south of Hobart Road
// - 7787686 (2 June 2024): 101 to 107 and their hedges
// Keith Edkins, CC BY-SA 2.0, 776701 (25 April 2008): colours of the second terrace.
// https://www.vanguard-online.co.uk/suburban-architecture-in-cambridge/ (February 2019): the
// south end of 107.
//
// Estimated: colours of the eight southern houses of the long terrace and of the middle of
// the other three, most door colours, which gardens have a wall, a hedge or a car, all back
// gardens, the front of 105 to the ground, the places of lamps, poles and cars to a few metres.

type Piece = NonNullable<HomeOptions['add']>[number]
type Fence = NonNullable<HomeOptions['fences']>[number]
/** Room behind or beside the house: left, right, front and back, then the wing. */
const room = (left: number, right: number, front: number, back: number, wing: Wing): Piece => ({
  at: [left, right, front, back],
  wing,
})
/** Boards between the back gardens. The kit ends them where a mapped path crosses. */
const boards = (deep: number) => ({ deep, kind: 'fence', high: 1.6, gate: 'none' }) as const
/** The same around the garden of an end house whose side is not that of its outline: side, party line and depths. */
const around = (side: number, from: number, party: number, back: number): Fence[] => [
  ['fence', [side, from], [side, back], 1.7],
  ['fence', [side, back], [party, back], 1.6],
  ['fence', [party, 7.4], [party, back], 1.6],
]

/**
 * Half of a rear wing of two floors, which two homes with their doors side by side share. `wide` is
 * that of a home with the wing at its right end, 0 for the next one, which has it at its left.
 */
const half = 3.05
const shared = (wide: number, front: number, back: number): Piece => ({
  at: wide ? [wide - half, wide, front, back] : [0, half, front, back],
  wing: [5.2, 6.95, 'gable'],
  under: [wide - half, wide + half],
})

/** The terraces. The same build as w170463190 at the north corner of Hobart Road, in w4196804.ts. */
const terrace: Omit<HomeRow, 'homes'> = {
  type: 'lintelRow',
  eaves: 5.6,
  ridge: 7.85,
  depth: 7.2,
  // Dark grey-brown slates, as in the photographs of 2018 to 2026.
  cover: 'slate:#5b5954',
  crest: '#55534f',
  // Cuts the outline off behind the main roof. The wings follow the survey.
  setBack: 0.01,
  outrigger: false,
  door: 0.92,
  doorStyle: 'half',
  bay: {
    shape: 'canted',
    storeys: 1,
    wide: 2.2,
    out: 0.62,
    top: 'hip',
    lights: 1,
    at: 0.67,
    paint: '#e9e8e3',
  },
  lower: [],
  upperWindows: [
    [0.2, 0.78, 1],
    [0.67, 0.84, 1],
  ],
  heads: [2.25, 5.1],
  tall: [1.4, 1.45],
  sill: '#a9a59b',
  sides: 'gault:#ab9a76',
  garden: 'hedge',
  drive: 'none',
  divider: 'hedge',
  dividerHigh: 1.1,
}

/** Rendered front in its own colour, without heads over the windows. */
const coat = (wall: NonNullable<HomeOptions['wall']>): HomeChange => ({ wall, lintel: wall })

const white = 'render:#e9e7df'
const cream = 'render:#e3dac2'
const roughcast = 'dash:#a08760'
const redWall = 'brick:#8f5444'
const gaultWall = 'gault:#b7a57c'
const orange = 'plain:#a85a39'
const pantiles = 'pantile:#a05a3c'

export default {
  // Wide brown tarmac behind pale kerbs, then a strip of grass before most garden walls.
  footway: 2.5,
  tarmac: true,
  posts: [
    [0, -1, 13, 'lamp'],
    [0, 1, 43.5, 'pole'],
    [0, -1, 53, 'lamp'],
    [0, 1, 71, 'lamp'],
    [0, 1, 98, 'pole'],
    [0, -1, 97, 'lamp'],
  ],
  // The long row of cars on the east side, with a gap at the footpath.
  parking: [
    [0, 50.5, 1.9, 2],
    [0, 56.5, 1.9, 0],
    [0, 77, 1.9, 5],
    [0, 102, 1.9, 1],
    [0, 107.8, 1.9, 4],
    [0, 24, -1.9, 3],
  ],
  homes: [
    // 5 and 7. One tiled lean-to over bays and doors. The south end of 7 was a hip until after 2012
    // and is now a brick gable with a box in the rear slope.
    {
      type: 'quoinedSemi',
      edge: 2,
      eaves: 5.8,
      ridge: 8.4,
      depth: 8.8,
      roof: ['hip', 'gable'],
      wall: 'gault:#bcab80',
      cover: orange,
      crest: '#9d4a34',
      stackWall: 'gault:#b3a276',
      stackBand: 'brick:#a8573f',
      pots: 5,
      porch: 'lean',
      hood: 'plain:#96553c',
      gutter: '#2e2f31',
      trim: '#47525f',
      footway: 6.2,
      yard: boards(17),
      homes: [
        [
          'w132702995',
          'L',
          {
            garden: 'wall',
            gardenWall: redWall,
            drive: 'front',
            paint: '#7f98ab',
            upperWindows: [
              [0.17, 0.62, 1],
              [0.66, 1.25, 2],
            ],
            add: [room(0.3, 3.5, 8.8, 10.8, [2.3, 3.2])],
          },
        ],
        [
          'w430040981',
          'R',
          {
            garden: 'hedge',
            leaves: '#5d6b35',
            flank: 'hedge',
            drive: 'front',
            paint: '#e8e6df',
            loft: ['box', 'lights'],
            roofLights: [0.13, 0.33],
            upperWindows: [
              [0.22, 0.85, 1],
              [0.72, 1.6, 3],
            ],
            add: [room(0.7, 5.75, 8.8, 13.2, 3.5)],
            walls: { right: { lower: [[0.7, 0.6, 1]], upper: [] } },
          },
        ],
      ],
    },
    // 9 and 11. Two tall bays side by side in the middle, arched porches in red brick.
    {
      type: 'tallBaySemi',
      edge: 2,
      eaves: 5.7,
      ridge: 7.55,
      depth: 7.5,
      wall: 'gault:#bba97d',
      quoins: 'brick:#985c4a',
      cover: 'plain:#8f4f38',
      crest: '#8a4634',
      stackWall: 'gault:#b3a276',
      stackBand: 'brick:#a8573f',
      gutter: '#e4e2da',
      ring: 'brick:#985c4a',
      stepColour: '#8e4a38',
      bay: { top: 'roof', wide: 2.75, apron: 'render:#ddd8c8', base: 'render:#dcd7c8' },
      footway: 6.2,
      yard: boards(17),
      homes: [
        [
          'w132703007',
          'L',
          {
            garden: 'wall',
            gardenWall: 'brick:#9a5b47',
            piers: 'cap',
            drive: 'none',
            paint: '#efeee9',
          },
        ],
        [
          'w430040619',
          'R',
          {
            garden: 'open',
            drive: 'full',
            paint: '#4a3328',
            bay: { apron: 'render:#c9b493' },
            add: [room(0.2, 3, 7.5, 10, 2.7)],
          },
        ],
      ],
    },
    // 13 and 15. A white square bay each and four paired casements above.
    {
      type: 'quoinedSemi',
      edge: 2,
      eaves: 5.7,
      ridge: 8.35,
      depth: 7.6,
      wall: 'gault:#bba97d',
      cover: 'plain:#87503a',
      crest: '#8a4634',
      stackWall: 'gault:#a99a74',
      stackBand: 'gault:#978761',
      pots: 6,
      gutter: '#e4e2da',
      porch: 'none',
      upperWindows: [
        [0.2, 0.84, 2],
        [0.66, 0.9, 2],
      ],
      footway: 6.4,
      yard: boards(17),
      homes: [
        [
          'w132702993',
          'L',
          { garden: 'fence', drive: 'front', paint: '#edebe4', add: [room(0.1, 1.8, 7.6, 8.9, [2.2, 2.9])] },
        ],
        [
          'w430040659',
          'R',
          {
            garden: 'hedge',
            leaves: '#4f6135',
            drive: 'none',
            paint: '#7c3027',
            add: [room(3.6, 6.2, 7.6, 10.4, 2.6)],
          },
        ],
      ],
    },

    // First terrace, 17 to 31.
    {
      ...terrace,
      edge: 18,
      yard: boards(29),
      footway: 6.6,
      crossing: 5.5,
      homes: [
        [
          'w170463203',
          'RLRLRLRL',
          {
            each: {
              0: {
                ...coat('render:#d8d3c5'),
                sides: 'render:#e6e3d9',
                stack: 'none',
                glazing: 'mixed',
                garden: 'privet',
                gardenWall: 'render:#b9b2a1',
                flank: 'hedge',
                walls: { left: { lower: [], upper: [] } },
                yard: false,
                fences: around(-2.55, 19, 4.95, 36),
                paint: '#e7e5de',
                // Two flat floors on the north side behind the main roof, then one deep low room.
                add: [
                  room(-2.6, 1.9, 7.21, 11.6, 5.7),
                  shared(4.95, 7.21, 11.6),
                  room(-2.6, 4.85, 11.6, 19, 3.3),
                ],
              },
              1: {
                ...coat('render:#cbbdb6'),
                paint: '#33363b',
                garden: 'wall',
                gardenWall: redWall,
                divider: 'wall',
                bay: { fascia: '#4a5f86' },
                add: [shared(0, 7.21, 11.6)],
              },
              2: {
                ...coat(white),
                garden: 'wall',
                gardenWall: 'brick:#7c4a3e',
                piers: 'cap',
                divider: 'wall',
                drive: 'front',
                paint: '#e9e7e0',
                rearDormers: [[0.62, 2.3, 2]],
                roofLights: [0.6],
                loft: ['light'],
                add: [
                  room(0.1, 1.9, 7.21, 11.7, 3.3),
                  shared(4.95, 7.21, 11.7),
                  room(0.1, 4.85, 11.7, 15.6, 3.1),
                ],
              },
              3: {
                ...coat('render:#e6e5df'),
                garden: 'open',
                drive: 'full',
                gardenWall: redWall,
                divider: 'wall',
                paint: '#2f4558',
                add: [shared(0, 7.21, 11.7)],
              },
              4: {
                ...coat(white),
                garden: 'wall',
                gardenWall: redWall,
                paint: '#6d2f2a',
                add: [shared(4.95, 7.21, 11.7)],
              },
              // Brown roughcast with one slate lean-to over bay and door.
              5: {
                ...coat(roughcast),
                porch: 'lean',
                hood: 'slate:#5b5d62',
                garden: 'picket',
                paint: '#7a3d24',
                add: [shared(0, 7.21, 11.7), room(0.5, 3.8, 11.7, 19, 2.8)],
              },
              6: {
                ...coat('render:#e2d4a4'),
                bay: { paint: '#e9e1c4' },
                garden: 'wall',
                gardenWall: gaultWall,
                paint: '#7b3322',
                add: [shared(4.95, 7.21, 11.7), room(1.3, 4.85, 11.7, 15.6, 2.8)],
              },
              7: {
                ...coat('render:#e5e6e4'),
                sides: 'render:#dfdcd2',
                stack: 'none',
                loft: ['box'],
                garden: 'hedge',
                flank: 'fence',
                paint: '#e6e6e2',
                add: [shared(0, 7.21, 11.7), room(3.05, 4.9, 7.21, 11.7, 3.1), room(0.1, 4.9, 11.7, 18.5, 2.7)],
              },
            },
          },
        ],
      ],
    },

    // Second terrace, 33 to 47. It stands 1.4 m further north than its outline, which reaches over
    // the footpath to Malta Road.
    {
      ...terrace,
      edge: 18,
      stretch: [1.4, 0],
      yard: boards(29),
      footway: 7.6,
      crossing: 5.45,
      homes: [
        [
          'w170463186',
          'RLRLRLRL',
          {
            at: [4.8, 9.6, 14.4, 19.2, 24, 28.8, 33.6],
            each: {
              0: {
                ...coat('render:#e3d9b9'),
                sides: 'render:#e2dfd4',
                walls: { left: { lower: [], upper: [] } },
                flank: 'hedge',
                stack: 'none',
                paint: '#3a4f43',
                add: [shared(4.8, 7.21, 11.4), room(2.4, 4.6, 15.9, 18, 2.2)],
              },
              1: {
                ...coat(white),
                garden: 'wall',
                gardenWall: gaultWall,
                paint: '#e9e7e0',
                add: [shared(0, 7.21, 11.4)],
              },
              2: {
                ...coat('render:#b5b7bd'),
                garden: 'open',
                drive: 'front',
                paint: '#2c3a56',
                add: [shared(4.8, 7.21, 11.4), room(1.75, 4.75, 11.4, 16.4, 2.6)],
              },
              3: {
                ...coat('render:#d6bf8d'),
                garden: 'picket',
                paint: '#6f3a26',
                add: [shared(0, 7.21, 11.4), room(0.05, 3.2, 11.4, 16.4, 2.6)],
              },
              4: {
                ...coat('render:#dcc897'),
                garden: 'wall',
                gardenWall: redWall,
                paint: '#4b2b23',
                add: [shared(4.8, 7.21, 11.4), room(1.1, 4.7, 11.4, 15.3, 2.7)],
              },
              5: {
                ...coat('render:#e2d8ba'),
                paint: '#e6e4dc',
                add: [shared(0, 7.21, 11.4)],
              },
              6: {
                ...coat('render:#d9d5c9'),
                garden: 'wall',
                gardenWall: gaultWall,
                paint: '#5b2a2c',
                add: [shared(4.8, 7.21, 11.4), room(1.9, 4.75, 11.4, 15.6, 2.7)],
              },
              // The big magnolia of the road stands in this garden, behind a salmon wall.
              7: {
                ...coat('render:#e8e6de'),
                main: [0, 4.8],
                side: false,
                // Measured over the whole outline, which reaches 2.6 m beyond the gable.
                bay: { at: 0.435 },
                upperWindows: [
                  [0.13, 0.78, 1],
                  [0.435, 0.84, 1],
                ],
                sides: 'render:#e6e4dc',
                walls: { right: { lower: [], upper: [] } },
                stack: 'none',
                // The outline goes on to the middle of the path, so the garden is laid out by hand.
                garden: 'open',
                gardenWall: 'render:#cc8a64',
                yard: false,
                fences: [
                  ['wall', [1.7, -7.6], [5.3, -7.6], 0.95, '#d8b98f'],
                  ['hedge', [5.35, -7.3], [5.35, -0.7], 1.35],
                  ['fence', [5.35, 0.2], [5.35, 36], 1.7],
                  ['fence', [0, 36], [5.35, 36], 1.6],
                ],
                paint: '#e4e2da',
                add: [shared(0, 7.21, 11.4), room(0.05, 4.4, 11.4, 17.8, 2.6)],
              },
            },
          },
        ],
      ],
    },

    // Third terrace, 49 to 63.
    {
      ...terrace,
      edge: 18,
      yard: boards(27),
      footway: 7.6,
      crossing: 5.45,
      homes: [
        [
          'w170463195',
          'RLRLRLRL',
          {
            at: [4.8, 9.6, 14.4, 19.2, 24, 28.8, 33.6],
            each: {
              0: {
                ...coat('render:#e2dfd3'),
                sides: 'render:#e3e0d5',
                stack: 'none',
                bay: { fascia: '#3f5563' },
                garden: 'wall',
                gardenWall: gaultWall,
                divider: 'hedge',
                dividerHigh: 1.5,
                flank: 'hedge',
                walls: { left: { lower: [], upper: [] } },
                yard: false,
                fences: [['fence', [-3.1, 5.8], [-0.1, 5.8], 1.7], ...around(-3.1, 5.8, 4.8, 34)],
                paint: '#5a2226',
                add: [
                  room(-2.8, 0, 5.9, 11.4, {
                    eaves: 5.7,
                    walls: { front: { upper: [[0.5, 0.7, 1]] }, left: { upper: [[0.6, 0.7, 1]] }, rear: {} },
                  }),
                  room(0, 1.75, 7.21, 11.4, { eaves: 5.7, walls: { rear: {} } }),
                  shared(4.8, 7.21, 11.4),
                  room(-2.8, 3.3, 11.4, 19, 3),
                ],
              },
              1: {
                ...coat('render:#e8e4d6'),
                garden: 'wall',
                gardenWall: gaultWall,
                piers: 'cap',
                paint: '#5a2226',
                add: [shared(0, 7.21, 11.4)],
              },
              2: {
                ...coat('dash:#98815c'),
                garden: 'wall',
                gardenWall: gaultWall,
                drive: 'front',
                paint: '#e5e3db',
                add: [shared(4.8, 7.21, 11.4), room(1.6, 3.8, 11.4, 15.6, 2.9)],
              },
              3: {
                ...coat(cream),
                paint: '#2f4a3b',
                add: [shared(0, 7.21, 11.4)],
              },
              4: {
                ...coat('render:#d99f77'),
                garden: 'picket',
                paint: '#ece9e1',
                add: [shared(4.8, 7.21, 11.4), room(1.1, 4.2, 11.4, 19, 2.7)],
              },
              5: {
                ...coat('render:#dbd0b4'),
                garden: 'open',
                drive: 'full',
                paint: '#44352c',
                add: [shared(0, 7.21, 11.4)],
              },
              6: {
                ...coat('dash:#94805f'),
                garden: 'wall',
                gardenWall: redWall,
                paint: '#e7e5de',
                add: [shared(4.8, 7.21, 11.4)],
              },
              7: {
                ...coat('dash:#8f7d60'),
                main: [0, 4.8],
                side: false,
                bay: { at: 0.536 },
                upperWindows: [
                  [0.16, 0.78, 1],
                  [0.536, 0.84, 1],
                ],
                sides: 'dash:#94846a',
                stack: 'none',
                paint: '#33485c',
                add: [shared(0, 7.21, 11.4), room(0.5, 4, 11.4, 15.6, 3.2)],
              },
            },
          },
        ],
      ],
    },

    // The long terrace south of Hobart Road, 13 homes. Pairs of doors begin after the first house,
    // so the end stack would stand between the first two. It went with their lofts.
    {
      ...terrace,
      edge: 24,
      // The last 0.4 m bring every step of the outline behind the main roof.
      stretch: [0, 4.8, 0, 0.4],
      yard: boards(21),
      footway: 6,
      crossing: 4.83,
      homes: [
        [
          'w170463197',
          'LRLRLRLRLRLRL',
          {
            at: [5.8, 10.6, 15.4, 20.2, 25, 29.8, 34.6, 39.4, 44.2, 49, 53.8, 58.6],
            each: {
              // Rebuilt by 2022: smooth render, dark frames, new slates, the box behind up to the ridge.
              0: {
                ...coat('render:#dcd6c8'),
                main: [1, 5.8],
                side: false,
                sides: 'render:#d9d3c5',
                doorStyle: 'none',
                // The way to the side door runs along the pavement.
                door: 0.4,
                bay: { at: 0.605, paint: '#e4e0d6' },
                upperWindows: [
                  [0.41, 0.86, 1],
                  [0.76, 0.86, 1],
                ],
                frame: '#26282b',
                cover: 'slate:#5c6067',
                stack: 'none',
                loft: ['box', 'lights'],
                roofLights: [0.36, 0.72],
                // The outline reaches a metre into the pavement of Hobart Road.
                garden: 'open',
                gardenWall: redWall,
                drive: 'none',
                yard: false,
                fences: [
                  ['wall', [1.15, -5.85], [2.5, -5.85], 0.95],
                  ['wall', [1.15, -5.75], [1.15, -0.2], 0.95],
                  ...around(1.1, 11.2, 5.8, 28.2),
                ],
                walls: { left: { door: 0.62, upper: [] } },
                paint: '#5b1f22',
                add: [room(1, 4, 7.21, 11.2, 5.2)],
              },
              1: {
                ...coat('render:#e2dccd'),
                bay: { paint: '#e4e0d6' },
                frame: '#26282b',
                cover: 'slate:#5c6067',
                stack: 'none',
                loft: ['lights'],
                roofLights: [0.14, 0.5],
                paint: '#2b2d30',
                add: [shared(4.8, 7.21, 12.2)],
              },
              2: {
                ...coat('render:#e6dfcb'),
                paint: '#e8e6df',
                add: [shared(0, 7.21, 12.2)],
              },
              3: {
                ...coat('render:#e9e8e3'),
                garden: 'open',
                drive: 'full',
                paint: '#eceae4',
                add: [shared(4.8, 7.21, 12.2)],
              },
              // Pale yellow with solar panels, sage green in 2018.
              4: {
                ...coat('render:#e8dba0'),
                bay: { paint: '#eae6d6' },
                loft: ['box', 'solar'],
                paint: '#eceae4',
                add: [shared(0, 7.21, 12.2), room(3.05, 4.75, 7.21, 12, 2.9)],
              },
              5: {
                ...coat('render:#d9cdbd'),
                paint: '#4a4540',
                add: [shared(4.8, 7.21, 12.2), room(0.05, 1.5, 7.21, 12, 2.9)],
              },
              6: {
                ...coat('render:#e2d8bd'),
                paint: '#3b5a4b',
                add: [shared(0, 7.21, 12.2)],
              },
              7: {
                ...coat(white),
                garden: 'wall',
                gardenWall: redWall,
                paint: '#6d2f2a',
                add: [
                  shared(4.8, 7.21, 12.2),
                  room(0.3, 1.75, 7.21, 12.2, 2.9),
                  room(2.3, 4.75, 12.2, 13.8, 2.6),
                ],
              },
              8: {
                ...coat('render:#e6e2d4'),
                garden: 'open',
                drive: 'full',
                paint: '#2c3a56',
                add: [shared(0, 7.21, 12.2), room(0.05, 3.6, 12.2, 14.4, 2.6)],
              },
              9: {
                ...coat(cream),
                garden: 'picket',
                paint: '#e8e6df',
                add: [shared(4.8, 7.21, 12.2)],
              },
              10: {
                ...coat(white),
                garden: 'wall',
                gardenWall: gaultWall,
                paint: '#33363b',
                add: [shared(0, 7.21, 12.2), room(0.1, 2.8, 12.2, 13.7, 2.6)],
              },
              11: {
                ...coat('render:#e4ddc9'),
                paint: '#5f3527',
                add: [shared(4.8, 7.21, 12.2), room(0.1, 1.75, 7.21, 12.2, 3), room(0.5, 4.75, 12.2, 15, 3.1)],
              },
              // Hipped towards 101, which stands less than a metre away.
              12: {
                ...coat(white),
                roof: ['gable', 'hip'],
                sides: 'render:#e0ddd2',
                walls: { right: { lower: [], upper: [] } },
                stack: 'none',
                garden: 'wall',
                gardenWall: redWall,
                paint: '#e6e4dc',
                add: [shared(0, 7.21, 12.2), room(0.05, 2.8, 12.2, 15, 3.1)],
              },
            },
          },
        ],
      ],
    },

    // 101 and 103, white with an orange lean-to over bays and doors.
    {
      type: 'paleSemi',
      edge: 2,
      eaves: 5.6,
      ridge: 8.4,
      depth: 8.8,
      wall: 'render:#e8e5dc',
      cover: orange,
      crest: '#8f4a34',
      stackWall: 'render:#d9cbab',
      stackBand: 'brick:#8d4a3a',
      pots: 5,
      porch: 'lean',
      hood: 'plain:#a4583a',
      gutter: '#3a3533',
      bay: { shape: 'square', lights: 4, wide: 2.4 },
      upperWindows: [
        [0.2, 0.95, 2],
        [0.7, 1.3, 2],
      ],
      footway: 5.8,
      yard: boards(17),
      garden: 'hedge',
      drive: 'none',
      homes: [
        ['w170463198', 'L', { paint: '#7a5138', add: [room(0.3, 2.7, 8.8, 11.8, 2.8)] }],
        ['w430040616', 'R', { paint: '#e9e7e0', flank: 'hedge' }],
      ],
    },
    // 105 and 107. The broad middle comes forward by 2.6 m. The south end of 107 still stands back
    // with the front door in it. That of 105 was built out to the front.
    {
      type: 'tallBaySemi',
      edge: 8,
      eaves: 5.5,
      ridge: 7.6,
      depth: 8.2,
      stretch: [0, 3],
      quoins: false,
      rear: 2.7,
      stackWall: 'gault:#8d7a5e',
      stackBand: 'brick:#7e4636',
      gutter: '#2c2d2f',
      footway: 5.8,
      drive: 'none',
      yard: boards(17),
      homes: [
        [
          'w170463192',
          'LR',
          {
            at: [6.75],
            each: {
              0: {
                wall: 'render:#e6dfcb',
                cover: 'pantile:#7d4a37',
                crest: '#6d4437',
                porch: 'hood',
                bay: { at: 0.6, top: 'roof', apron: 'render:#e4d9b4', base: 'render:#e6dfcb' },
                upperWindows: [
                  [0.17, 0.8, 1],
                  [0.9, 0.7, 1],
                ],
                garden: 'hedge',
                paint: '#e9e7e0',
              },
              1: {
                wall: 'dash:#ab9067',
                cover: pantiles,
                crest: '#7c4636',
                doorStyle: 'none',
                porch: 'none',
                bay: false,
                // Measured over the whole width from the door end.
                lower: [[0.72, 1.7, 3]],
                upperWindows: [[0.72, 1.2, 2]],
                main: [0, 3.95],
                side: false,
                rear: false,
                door: 2.1,
                add: [
                  {
                    at: [3.95, 6.95, 2.6, 8.2],
                    wing: {
                      eaves: 5.5,
                      ridge: 7.2,
                      roof: 'hip',
                      walls: {
                        front: { door: 0.3, lower: [[0.6, 0.4, 1]], upper: [[0.42, 1.15, 2]] },
                        right: { upper: [[0.6, 0.6, 1]] },
                      },
                    },
                  },
                  room(3, 6.95, 8.2, 9.45, 2.7),
                ],
                garden: 'fence',
                paint: '#e2dfd6',
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
