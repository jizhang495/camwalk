import type { HomeChange, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Eden Street in the Kite. West side: 1 to 42, one terrace of about 1835, listed Grade II
// (list entry 1126212). East side: 48 to 63 and 64 to 73. Eden Court between them has a
// model of its own in blocks/w171230692.ts.
//
// Seen in dated photographs on Geograph:
//   3951704 (19 February 2014), 37 to 42: blue and green doors, white arches, garden beds
//   4913478 (31 October 2015), 22 to 30: yellow door, clipped hedge, pots
//   4913481 (31 October 2015), north end: railings
//   1255658 (17 February 2009), 27 to 35: railings, hedges, blue doors, slates and stacks
//   1257479 (17 February 2009), 1 to 13, and 7826227 (16 July 2023), 13 to 20: garden walls
//   6815440 (23 April 2021), 2 to 10: the lean-to in front of 3, railings
//   6815444 (23 April 2021), blue door and name plate of 1, plain gable on Elm Street
//   7305661 (7 October 2022), gable over 21 and 22, 64 to 68 opposite
//   8199633 (23 November 2025), 64 to 73: golden brick, shaped hoods, the white 68
//   6524161 (1 July 2020), 57 to 63 with the gable under creeper
// Heights and rear parts come from the 1 m survey. The 42 equal widths follow from the
// length. No photograph shows 48 to 55, so they are plain. Most door colours, the inner
// party walls on the east side and all rear windows are estimates.
const white = '#f0ede4',
  soot = '#2b2d2e'

/** Two storeys behind the main roof, one storey, a deeper one with a low part, or an open yard. */
const two: Wing = { eaves: 4.75, ridge: 5.05, roof: 'lean' },
  one: Wing = { eaves: 2.35, ridge: 3.3, roof: 'lean' }
const rears: Record<string, NonNullable<HomeChange['rear']>> = {
  2: [
    [3.2, two],
    [9, one],
  ],
  1: one,
  0: false,
}
/** Metres from the axis to the back of the pavement on the west side, as in places/plans/edenStreet.ts. */
const back = (s: number) =>
  s < 92 ? 5.15 - ((s - 4.6) * 1.2) / 87.4 : s < 111.3 ? 3.95 + ((s - 92) * 0.65) / 19.3 : 4.6
type Garden = NonNullable<HomeChange['garden']>
const kinds: Record<string, Garden> = { w: 'wall', r: 'rail', b: 'beds', h: 'hedge', p: 'privet' }
/** One letter for each house: its rear part and its front garden. */
const row = (first: number, from: number, wide: number, behind: string, gardens: string, paints: `#${string}`[]) =>
  Object.fromEntries(
    paints.map((paint, i): [number, HomeChange] => [
      i,
      {
        paint,
        rear: rears[behind[i]],
        garden: kinds[gardens[i]],
        footway: Number((back(from + (i + 0.5) * wide) + 0.2).toFixed(2)),
        pots: [3, 3, 2, 4, 3][(first + i * 3) % 5],
        potColour: (first + i) % 6 === 4 ? '#c9b083' : '#b0563a',
      },
    ])
  )
const south = row(1, 4.6, 3.805, '12202222001222201221112', 'wrrrbbhwwwwwwwwwwhphhhh', [
  '#2a62c0', '#7a2f2b', '#ece9e0', '#33403a', '#8a9aa0', '#26282b', '#e6e2d6', '#5c6b52',
  '#eae6da', '#243b63', '#ddd8c8', '#2f4f86', '#3d7f8c', '#4a4f4a', '#23457c', '#e8e4da',
  '#6b2d33', '#9fb3a6', '#2c2e31', '#e9e5da', '#8fb2c4', '#c9b52c', '#c6c9da',
])
const north = row(24, 92, 3.89, '2222112222222222120'.replace(/20$/, '02'), 'bbbhbbhrrhhrrbbbbrr', [
  '#ebe8de', '#2d3f35', '#e8e5da', '#7b2b2b', '#1f2a44', '#dedacb', '#385a78', '#ece9e0',
  '#2c5fb0', '#1f3a72', '#9cc3d8', '#3a3d3e', '#b9c4b4', '#4a8fd6', '#1f7a3f', '#e9e5da',
  '#5b2430', '#e9e6dc', '#2b3b4a',
])
// The yards of 40 to 42 end at a lean-to on the lane. See places/plans/edenNorth.ts.
for (const i of [16, 17, 18]) north[i] = { ...north[i], yard: { deep: 10.7, gate: 'none' } }
// The narrow lean-to with a door and a window across the front of 3.
south[2] = {
  ...south[2],
  doorStyle: 'none',
  lower: [],
  add: [
    {
      at: [0.05, 3.55, -1.25, 0],
      wing: {
        eaves: 2.25,
        ridge: 2.95,
        roof: 'lean',
        wall: 'gault:#a08e6e',
        paint: '#ece9e0',
        walls: { front: { door: 0.24, lower: [[0.7, 0.8, 1]] } },
      },
    },
  ],
}
// One low gable over 21 and 22 on three brick pilasters.
const pediment: HomeChange = {
  gables: [{ wide: 7.5, top: 6.28, low: 5.08, out: 0.1, shared: true, wall: 'gault:#a08f6c' }],
}
const pilaster = (at: number, wide: number): NonNullable<HomeChange['patches']>[number] => [
  at,
  wide,
  0.1,
  5.02,
  'gault:#a08f6c',
]
south[20] = { ...south[20], ...pediment, patches: [pilaster(0.05, 0.36), pilaster(0.955, 0.34)] }
south[21] = {
  ...south[21],
  gables: [{ ...pediment.gables![0], at: 0 }],
  patches: [pilaster(0.045, 0.34), pilaster(0.95, 0.36)],
}
// 23 and 24 meet at the bend of the street, 0.3 m apart in height.
south[22] = { ...south[22], ridgeAt: 3.3 }
south[0] = { ...south[0], plaque: [0.36, 4.42, 1.05, 0.17, 'EDEN STREET'] }

const stonework = 'render:#ece7da',
  golden = 'gault:#b89a5e'
/** Early doorway: white arch on two blocks, white reveals. */
const early: HomeChange = {
  porch: 'round',
  door: 0.82,
  arch: 'gauged',
  lintel: 'gault:#ab9a78',
  ring: 'gault:#ab9a78',
  imposts: white,
  reveals: white,
  sill: white,
  frame: white,
  gutter: soot,
  panes: [3, 2],
  overhang: 0.14,
  outrigger: false,
}
export default {
  tarmac: true,
  // The narrowest pavement, on the east side. The kerbs are in places/plans/edenStreet.ts.
  footway: 0.6,
  homes: [
    {
      type: 'roundDoorRow',
      ...early,
      edge: 0,
      eaves: 5.08,
      ridge: 6.38,
      depth: 6.6,
      wall: 'gault:#94846a',
      heads: [2.2, 4.72],
      tall: [1.58, 1.46],
      lower: [[0.68, 0.98, 1]],
      upperWindows: [[0.68, 0.98, 1]],
      stack: 'far',
      stackRows: 1,
      stackHigh: 1.05,
      pots: 3,
      drive: 'none',
      yard: { deep: 16, gate: 'left' },
      homes: [
        ['w172031010', 'L'.repeat(23), { each: south }],
        ['w1037979572', 'L'.repeat(19), { each: north }],
      ],
    },
    // 70 to 73: golden brick, wedge lintels and pale hoods with shoulders over the doors.
    {
      type: 'lintelRow',
      edge: 9,
      eaves: 5.95,
      ridge: 8.1,
      depth: 7.3,
      wall: golden,
      porch: 'round',
      door: 0.86,
      ring: stonework,
      imposts: white,
      keystone: '#ece7da',
      arch: 'flared',
      lintel: stonework,
      reveals: white,
      sill: white,
      frame: white,
      panes: [1, 1],
      heads: [2.55, 5.45],
      tall: [1.7, 1.62],
      lower: [[0.7, 1.1, 1]],
      upperWindows: [
        [0.2, 0.78, 1],
        [0.7, 1.05, 1],
      ],
      gutter: soot,
      stackRows: 1,
      pots: 4,
      outrigger: false,
      rear: [5, 5.6, 'lean'],
      garden: 'paved',
      homes: [
        [
          'w171230687',
          'RLLL',
          {
            each: {
              0: { paint: '#7a4a2c' },
              1: { paint: '#8a5a34' },
              2: { paint: '#e9e5da' },
              3: { paint: '#5f97a8', ring: 'render:#d9c391', lintel: 'render:#dcc99a' },
            },
          },
        ],
      ],
    },
    // 64 to 69. The white 68 stands a storey higher, with bare brick quoins.
    {
      type: 'roundDoorRow',
      ...early,
      edge: 12,
      eaves: 5.85,
      ridge: 7.75,
      depth: 7.4,
      wall: 'gault:#8f8066',
      heads: [2.4, 5.4],
      tall: [1.65, 1.6],
      panes: [2, 1],
      lower: [[0.68, 0.98, 1]],
      upperWindows: [
        [0.24, 0.8, 1],
        [0.7, 0.98, 1],
      ],
      stackRows: 1,
      pots: 4,
      rear: [
        [3, { eaves: 4.8, ridge: 5.4, roof: 'lean' }],
        [9, { eaves: 3, ridge: 3.8, roof: 'lean' }],
      ],
      garden: 'paved',
      homes: [
        [
          'w172031008',
          'LRLRRL',
          {
            stretch: [0.2, 0],
            at: [2.48, 7.38, 12.28, 17.2, 21.8],
            each: {
              // The map gives the end of 64 with its front door to Eden Court. See edenEndBay.ts.
              0: { doorStyle: 'none', lower: [[0.367, 0.98, 1]], upperWindows: [[0.407, 0.98, 1]] },
              1: { paint: '#e9e5da' },
              2: { paint: '#6b2d33' },
              3: { paint: '#e6e2d6' },
              4: {
                floors: 3,
                eaves: 8.75,
                ridge: 10.1,
                heads: [2.4, 5.2],
                coat: 'painted:#eeece4',
                quoins: 'gault:#a8946c',
                quoinsAt: 'right',
                sides: 'painted:#eeece4',
                paint: '#33506b',
                stack: 'none',
              },
              5: {
                eaves: 6,
                ridge: 8.6,
                paint: '#7c4a30',
                upperWindows: [
                  [0.18, 0.85, 1],
                  [0.5, 0.85, 1],
                  [0.8, 0.85, 1],
                ],
                lower: [
                  [0.5, 0.9, 1],
                  [0.8, 0.9, 1],
                ],
              },
            },
          },
        ],
      ],
    },
    // 53 to 63 behind small front gardens, with two gables to the street.
    {
      type: 'roundDoorRow',
      ...early,
      edge: [16, 17],
      eaves: 5.2,
      ridge: 7.05,
      depth: 7.3,
      wall: 'gault:#94856a',
      heads: [2.35, 4.8],
      tall: [1.55, 1.45],
      panes: [2, 1],
      lower: [[0.68, 1, 1]],
      upperWindows: [
        [0.25, 0.8, 1],
        [0.7, 0.98, 1],
      ],
      stackRows: 1,
      pots: 4,
      rear: [
        [4, { eaves: 4.6, ridge: 5, roof: 'lean' }],
        [12, { eaves: 2.6, ridge: 3, roof: 'lean' }],
      ],
      garden: 'privet',
      drive: 'none',
      footway: 3.85,
      homes: [
        [
          'w171230697',
          'LRLRLRLRLRL',
          {
            at: [4.55, 9.1, 13.7, 18.2, 22.7, 29.2, 35.7, 40.7, 45.2, 49.6],
            each: {
              0: { paint: '#33403a', garden: 'wall', footway: 4.7 },
              1: { paint: '#e9e5da', garden: 'beds', footway: 4.7 },
              2: { paint: '#23457c', garden: 'hedge', footway: 4.5 },
              3: { paint: '#e6e2d6', garden: 'hedge' },
              4: { paint: '#3f5f4a', garden: 'beds' },
              5: { paint: '#d8dcd6', coat: 'painted:#efede6', garden: 'privet' },
              6: { paint: '#26282b', garden: 'beds' },
              7: { paint: '#6b2d33', gables: [{ wide: 4.4, at: 0.5, top: 7.35 }], garden: 'hedge' },
              8: { paint: '#e9e5da', garden: 'beds' },
              9: { paint: '#4b5c66', garden: 'hedge' },
              10: { paint: '#e6e2d6', garden: 'open' },
            },
          },
        ],
      ],
    },
    // Eden House, 48 and 49. No photograph shows its front.
    {
      type: 'infill',
      edge: 10,
      eaves: 5.6,
      ridge: 7.4,
      depth: 7.8,
      wall: 'gault:#a8966f',
      cover: 'slate:#66686c',
      frame: white,
      sill: white,
      gutter: soot,
      garden: 'paved',
      rear: [4.9, 5.4, 'lean'],
      homes: [
        [
          'w171230699',
          'LRLR',
          {
            at: [5.35, 10.7, 16.05],
            each: {
              0: { floors: 3, eaves: 8.6, ridge: 11.2, paint: '#26282b' },
              1: { floors: 3, eaves: 8.6, ridge: 11.2, paint: '#26282b' },
              2: { floors: 3, eaves: 8.6, ridge: 11.2, paint: '#26282b' },
              3: { paint: '#e6e2d6' },
            },
          },
        ],
      ],
    },
  ],
  // Cars stand on the east side only. Which bays are taken is an estimate. The bay from 48 to 58 m stays empty: the
  // mapped line runs through it, and people who choose the street arrive at its middle.
  parking: [
    [0, 13.8, -0.26, 1],
    [0, 19, -0.14, 4],
    [0, 30.8, 0.26, 0],
    [0, 38.8, 0.24, 5],
    [0, 44.8, 0.22, 2],
    [0, 61.4, 0.14, 3],
    [0, 78, 0.56, 6],
    [0, 87.6, 0.68, 1],
    [0, 98.6, 0.84, 4],
    [0, 109, 0.96, 2],
    [1, 6, 1.36, 5],
  ],
  posts: [
    [0, -1, 37.7, 'lamp'],
    [0, -1, 49.2, 'pole'],
    [1, -1, 14.7, 'pole'],
  ],
} satisfies StreetStudy
