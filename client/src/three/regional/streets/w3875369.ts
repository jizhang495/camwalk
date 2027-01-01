import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D08 B368, Ditton Fields, evens from 102 to 128. Hugh Venables,
// 25 September 2023, looking across the road at the gabled pair.
// https://www.geograph.org.uk/photo/7607471
// Check the roof groups against the EA 1 m last returns on TL4555.
// The four houses furthest from the camera repeat the lower roof at
// each end of 106–112. Their openings and garden boundaries are estimates.
const brick = 'brick:#965f4b'
const common = {
  edge: 0,
  wall: brick,
  cover: 'plain:#65594f',
  crest: '#625548',
  trim: '#dfddd5',
  gutter: '#292826',
  overhang: 0.13,
  sill: '#914939',
  frame: '#eeece6',
  glazing: 'mixed',
  lower: [],
  tall: [1.32, 1],
  heads: [2.36, 4.95],
  porch: 'none',
  doorStyle: 'half',
  sideLight: false,
  screen: false,
  stackWall: 'brick:#78503e',
  stackLong: 1.13,
  stackHigh: 1.45,
  pots: 0,
  garden: 'picket',
  drive: 'none',
  paving: 'concrete',
  crossing: 4.56,
} satisfies HomeChange

// A shallow box below a narrow hood. Red tiles on the sill return
// around the two glazed sides.
const bay = {
  shape: 'square',
  storeys: 1,
  top: 'hood',
  out: 0.32,
  wide: 1.84,
  at: 0.63,
  lights: 2,
  base: brick,
  fascia: '#777571',
} as const

const terrace = {
  ...common,
  roof: 'hip',
  eaves: 5.21,
  ridge: 7.93,
  door: 1.18,
  bay,
  upperWindows: [
    [0.17, 0.91, 2],
    [0.63, 1.63, 2],
  ],
  stack: 'both',
} satisfies HomeChange

// At the end of a four-house row the entrance occupies the lower
// gabled part. Keep its front and stair lights off the party wall.
const end = {
  doorStyle: 'none',
  door: 2.49,
  stack: 'none',
  bay: { ...bay, at: 0.694 },
  upperWindows: [
    [0.69, 1.65, 2],
    [0.91, 0.77, 1],
  ],
  walls: { right: {}, left: {} },
} satisfies HomeChange
const right = {
  ...end,
  main: [0, 4.22],
  side: {
    eaves: 2.64,
    ridge: 6.42,
    roof: 'gable',
    walls: {
      front: { door: 0.23, lower: [[0.73, 1.1, 2]] },
      right: {},
    },
  },
} satisfies HomeChange
const left = {
  ...end,
  main: [3.17, 7.6],
  side: {
    eaves: 2.64,
    ridge: 6.42,
    roof: 'gable',
    walls: {
      front: { door: 0.77, lower: [[0.27, 1.1, 2]] },
      left: {},
    },
  },
} satisfies HomeChange

export default {
  // The two photographed birches stand in the grass between the gates
  // and the carriageway. Keep the access w226599826 clear at the corner.
  footway: 1.76,
  walks: [
    [19, 1, 'asphalt:#998f84'],
    [20, 1, 'asphalt:#998f84'],
    [21, 1, 'asphalt:#998f84'],
    [19, -1, 'asphalt:#948e86'],
    [20, -1, 'asphalt:#948e86'],
  ],
  // Both lamps stand just behind the kerb. Parked cars are
  // illustrative, both on this side to keep a clear lane through.
  posts: [
    [19, -1, 21.34, 'lamp', 0.25, 5.64],
    [20, -1, 17.48, 'lamp', 0.25, 5.64],
  ],
  parking: [
    [20, 12.86, -1.91, 6, true],
    [20, 30.58, -1.91, 2],
  ],
  verges: [
    [19, 1, 19.24, 23.96],
    [20, 1, 0.55, 4.24],
    [20, 1, 6.78, 10.94, 8.58, 9.24],
    [20, 1, 20.6, 25.17, 8.34, 21.72],
    [20, 1, 26.2, 29.19],
    [20, 1, 39.85, 44.6],
    // Leave the full 3 m drive at No. 116 and the path at No. 118 clear.
    [20, 1, 58.43, 61.84],
  ],
  homes: [
    // Nos. 102 and 104 share a single ridge and a stack above the
    // party wall. Both have their entrance on the gable wall.
    {
      type: 'postWarSemi',
      ...common,
      eaves: 5.16,
      ridge: 8.02,
      roof: 'gable',
      pipes: 'corner',
      door: 0.52,
      doorStyle: 'none',
      paint: '#222c2f',
      stack: 'far',
      footway: 6.65,
      bay: { ...bay, at: 0.605, wide: 1.96 },
      upperWindows: [[0.605, 1.92, 3]],
      homes: [
        [
          'w170597126',
          'R',
          {
            bins: false,
            walls: {
              right: { door: 0.15, upper: [[0.49, 0.55, 1, 4.55, 1.22]], lower: [[0.84, 0.46, 1, 2.12, 0.6]] },
            },
          },
        ],
        [
          'w430080015',
          'L',
          {
            bins: false,
            walls: {
              left: { door: 0.85, upper: [[0.51, 0.55, 1, 4.55, 1.22]], lower: [[0.16, 0.46, 1, 2.12, 0.6]] },
            },
          },
        ],
      ],
    },
    // Nos. 106–112. There are three stacks, one on each party wall.
    {
      type: 'postWarSemi',
      ...terrace,
      footway: 7.24,
      homes: [
        ['w170597145', 'R', { ...right, paint: '#273335', bins: true }],
        ['w521102538', 'R', { paint: '#40535c', drive: 'front', paving: 'gravel' }],
        ['w521102537', 'L', { paint: '#563e37', drive: 'front', bins: true }],
        ['w521102536', 'L', { ...left, paint: '#394b43', garden: 'hedge' }],
      ],
    },
    // Nos. 114–120 sit further back. The EA surface here is full
    // height almost to the outer walls, without the low side wings.
    {
      type: 'postWarSemi',
      ...terrace,
      footway: 8.1,
      ridge: 7.88,
      eaves: 5.28,
      wall: 'brick:#925b49',
      homes: [
        ['w170597139', 'R', { stack: 'far', garden: 'fence', paint: '#50382e' }],
        ['w521102535', 'L', { paint: '#323d3d', drive: 'front' }],
        ['w521102534', 'R', { paint: '#ededde', garden: 'hedge' }],
        ['w521102533', 'L', { stack: 'far', paint: '#2c3538', drive: 'front', garden: 'hedge' }],
      ],
    },
    // Nos. 122–128 repeat the first terrace, closer to the road.
    {
      type: 'postWarSemi',
      ...terrace,
      footway: 8.94,
      homes: [
        ['w170597152', 'R', { ...right, paint: '#56342d', garden: 'hedge' }],
        ['w521102532', 'R', { paint: '#e5e4dd', garden: 'open', drive: 'front' }],
        ['w521102530', 'L', { paint: '#424b3e', drive: 'front', paving: 'gravel' }],
        ['w521102527', 'L', { ...left, paint: '#394c5c', garden: 'fence' }],
      ],
    },
  ],
} satisfies StreetStudy
