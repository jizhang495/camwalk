import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ross Street from St Philip's Road to the bend: 64 to 100 and 114 to 134 on the
// east side, 113 to 135 and 151 to 165 on the west side. Terraces of about 1890
// to 1910. 102 to 112 and 137 to 147 between them are in w220401881.ts.
//
// The map draws rows without party lines. The number of homes comes from the
// stacks and rear wings on the Environment Agency 1 m height survey flown on
// 11 December 2019, with eaves, ridges and the rooms behind. The outlines on the
// east side take in the front gardens, so the fronts stand 3 to 3.5 m behind them.
// Seen in photographs:
// - 64 to 68: https://www.geograph.org.uk/photo/5624391 (10 December 2017)
// - 96 to 100: https://www.geograph.org.uk/photo/8092207 (18 June 2025)
// - 113 to 119 and 114 to 120: https://www.geograph.org.uk/photo/7667480
//   (December 2023) and https://www.geograph.org.uk/photo/5231450 (December 2016)
// - 151 to 165: https://www.geograph.org.uk/photo/6860712 (7 June 2021) and
//   https://www.geograph.org.uk/photo/6757214 (18 February 2021)
// 72 to 94, 122 to 134, 121 to 135, most door colours and all rear walls are
// estimates. 124 and 126 are infills after the war by their energy records.
const usual = 'gault:#9f8f6d',
  sooty = 'gault:#7f7156',
  pale = 'gault:#c0ae86',
  red = 'brick:#a4553d'
const white = '#ece8dc',
  cream = '#e3d6ae'

const bay = (paint: `#${string}`, trim: `#${string}` = paint) =>
  ({
    wide: 2.15,
    out: 0.6,
    top: 'flat',
    paint,
    base: `render:${paint}`,
    apron: `render:${paint}`,
    fascia: trim,
  }) as const
/** One sash over the door and one over the bay. */
const two: HomeOptions['upperWindows'] = [
  [0.26, 0.86, 1],
  [0.72, 0.95, 1],
]
/** Two narrow sashes, each under its own arch, close together. */
const narrow: HomeOptions['upperWindows'] = [
  [0.52, 0.66, 1],
  [0.78, 0.66, 1],
]

/** Fences between the back gardens. Their length is an estimate. */
const plot = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', gate: 'none' })

const east = {
  edge: 2,
  setBack: 3,
  depth: 10,
  gutter: '#25272a',
  stackRows: 1,
  gardenWall: 'gault:#94845f',
  potColour: '#b0573c',
  yard: plot(15),
} satisfies Partial<HomeRow>
const bays = {
  type: 'stoneBayRow',
  ...east,
  wall: sooty,
  sides: 'gault:#8f8061',
  stackWall: 'gault:#94845f',
  arch: 'flat',
  lintel: `render:${cream}`,
  sill: cream,
  imposts: cream,
  heads: [2.42, 5.02],
  tall: [1.65, 1.6],
  band: red,
  bandAt: [3.36],
  bandHigh: 0.08,
  bandOn: 'front',
  dentil: red,
  cogged: 'eaves',
  door: 0.72,
  upperWindows: two,
  pots: 4,
  garden: 'wall',
} satisfies Partial<HomeRow>
const arches = {
  type: 'redArchRow',
  edge: 0,
  depth: 7,
  rear: false,
  wall: usual,
  sides: 'gault:#a08f69',
  stackWall: 'gault:#94845f',
  heads: [2.45, 5],
  tall: [1.65, 1.6],
  bandAt: [],
  lower: narrow,
  upperWindows: narrow,
  door: 0.7,
  gutter: '#25272a',
  stackRows: 1,
  pots: 4,
  potColour: '#b0573c',
  garden: 'none',
} satisfies Partial<HomeRow>

export default {
  tarmac: true,
  // The kerbs are in places/plans/rossStreet.ts. The west kerb stands 1.5 to 2.8 m from
  // the mapped line, so cars on that side stand closer to it. Which bays are taken is
  // illustrative. Poles and lamps from the photographs of 2016 to 2025, within some 3 m.
  posts: [
    [0, -1, 14, 'lamp'],
    [0, -1, 89.3, 'lamp'],
    [0, -1, 94.8, 'pole'],
    [0, 1, 101, 'lamp'],
    [0, -1, 199.3, 'pole'],
    [1, -1, 9, 'lamp'],
    [5, -1, 2.6, 'pole'],
    [6, 1, 3.4, 'lamp'],
    [7, -1, 21, 'pole'],
    [8, 1, 8.4, 'lamp'],
    [11, -1, 8.6, 'pole'],
  ],
  // No car stands across a front door or a drive, so that every home can be reached.
  parking: [
    [0, 15, 2.35, 1],
    [0, 23.8, 2.35, 4],
    [0, 32.1, 2.35, 0],
    [0, 41, 2.35, 5],
    [0, 51.7, 2.35, 6],
    [0, 61.5, 2.35, 3],
    [0, 71.5, 2.35, 1],
    // Stagger the shorter cars on opposite sides to leave a continuous
    // walking route past Bill Briggs Court and the terrace to its north.
    [0, 80.4, 2.35, 0],
    [0, 88.5, 2.35, 5],
    [0, 104, 2.35, 4],
    [0, 112.7, 2.35, 2],
    [0, 121.5, 2.35, 6],
    [0, 127.2, 2.35, 3],
    [0, 136.8, 2.35, 1],
    [0, 147, 2.35, 5],
    [0, 157, 2.35, 0],
    [0, 167.5, 2.35, 6],
    [0, 177, 2.35, 4],
    [0, 92.1, -1.38, 2],
    [0, 173.95, -1.22, 2],
    [0, 191.8, -1.25, 1],
    [1, 8.8, -2.35, 0],
    [1, 17, -2.35, 5],
    [1, 25, -2.35, 3],
    [1, 4.4, 2.35, 6],
    [1, 13.2, 2.35, 1],
    // Before the council houses, between their drives and paths.
    [2, 6.3, -1.9, 2],
    [3, 3.1, -1.9, 4],
    [7, 2.5, -1.9, 1],
    [7, 17.8, -1.9, 6],
    [8, 5.7, -1.9, 0],
    [10, 8.4, -1.9, 5],
    [6, 3.9, 1.9, 2],
    [7, 12.3, 1.9, 3],
    [7, 25.6, 1.9, 4],
    [11, 2.4, 1.9, 0],
    [11, 17.2, 1.9, 1],
  ],
  homes: [
    // East side, from St Philip's Road. Sooty brick, painted bays with flat tops.
    // The outline steps back behind the shorter rear wing of the corner house.
    {
      ...bays,
      eaves: 5.9,
      ridge: 7.9,
      homes: [
        [
          'w129692324',
          'RLRL',
          {
            edge: 4,
            each: {
              0: {
                paint: '#27333f',
                bay: bay('#e6dfcc'),
                outrigger: { two: 3, one: 2, wide: 3.2, roof: 'shed' },
              },
              1: {
                paint: '#e4dcc4',
                bay: bay('#ddd19f'),
                outrigger: { two: 3, one: 2, wide: 3.2, roof: 'shed' },
              },
              2: {
                paint: '#5b2a28',
                bay: bay('#e5dccb', '#34403a'),
                garden: 'hedge',
                outrigger: { two: 3.5, one: 1.5, wide: 3.2, roof: 'shed' },
              },
              3: {
                paint: '#2f4a3f',
                bay: bay('#e2d8c0', '#2f5a48'),
                // The gable is yellow. Its courses are in places/rossStreet.ts.
                sides: 'gault:#b7a36e',
                walls: { right: {} },
                outrigger: { two: 3.5, one: 1.5, wide: 3.2, roof: 'shed' },
              },
            },
          },
        ],
      ],
    },
    {
      ...bays,
      eaves: 5.6,
      ridge: 8,
      heads: [2.4, 4.82],
      tall: [1.6, 1.5],
      bandAt: [3.24],
      upperWindows: [
        [0.24, 0.78, 1],
        [0.7, 0.9, 1],
      ],
      bay: bay(white),
      homes: [
        [
          'w129692321',
          'RLRL',
          {
            each: {
              0: { paint: '#3a4a40', outrigger: { two: 2.5, one: 1.5, wide: 2.3 } },
              1: {
                paint: '#7a2f2b',
                bay: bay(cream),
                outrigger: { two: 3, one: 1.5, wide: 2.6, roof: 'shed' },
              },
              2: {
                paint: '#24303d',
                garden: 'privet',
                outrigger: { two: 3, one: 1.5, wide: 2.6, roof: 'shed' },
              },
              3: { paint: '#d9d5c8', outrigger: { one: 3, side: 'door' }, stack: 'none' },
            },
          },
        ],
      ],
    },
    // 86 and 84, a plain pair with one window over the other.
    {
      type: 'roundDoorRow',
      ...east,
      eaves: 5.45,
      ridge: 7.6,
      wall: usual,
      sides: 'gault:#a08f69',
      stackWall: 'gault:#94845f',
      lintel: 'gault:#c0ac88',
      ring: 'gault:#c0ac88',
      panes: [2, 1],
      heads: [2.4, 4.8],
      tall: [1.6, 1.5],
      lower: [[0.68, 1.1, 1]],
      upperWindows: [[0.68, 1.05, 1]],
      pots: 4,
      garden: 'wall',
      outrigger: { two: 3, one: 2, wide: 3, roof: 'shed' },
      homes: [
        ['w129692332', 'R', { paint: '#2c3f5c' }],
        ['w430376611', 'L', { paint: '#6a2b28', garden: 'hedge', stack: 'none' }],
      ],
    },
    // 100 to 88. On each floor a pair of sashes with a white moulded pillar under a
    // flat red head, and red courses in line with heads and sills.
    {
      type: 'bandedRow',
      ...east,
      setBack: 3.5,
      depth: 10.5,
      stretch: [0, 0, 0, 0.8],
      eaves: 5.7,
      ridge: 8,
      wall: usual,
      sides: 'gault:#a08f69',
      stackWall: 'gault:#94845f',
      arch: 'gauged',
      lintel: red,
      sill: white,
      heads: [2.42, 5],
      tall: [1.7, 1.55],
      band: red,
      bandAt: [2.44, 3.36, 5.02],
      bandHigh: [0.1, 0.08, 0.1],
      bandOn: 'front',
      dentil: red,
      cogged: 'eaves',
      lower: [[0.66, 1.45, 2]],
      upperWindows: [[0.66, 1.45, 2]],
      door: 0.72,
      pots: 4,
      garden: 'wall',
      outrigger: { two: 3, one: 2, wide: 2.9, roof: 'shed' },
      homes: [
        [
          'w129692326',
          'LRLRLRL',
          {
            each: {
              0: { wall: sooty, paint: '#e4e1d8', walls: { left: {} } },
              1: { wall: 'gault:#cbb98e', paint: '#5f8f92' },
              2: {
                coat: 'render:#e9e2dd',
                lintel: 'render:#e9e2dd',
                bandAt: [],
                porch: 'round',
                ring: 'render:#e9e2dd',
                paint: '#e6e4dc',
              },
              3: { paint: '#2f4a3f', garden: 'privet' },
              4: { wall: sooty, paint: '#6a2b28' },
              5: { paint: '#24303d', loft: ['light'] },
              6: { wall: sooty, paint: '#33475f', garden: 'hedge', stack: 'none', walls: { right: {} } },
            },
          },
        ],
      ],
    },
    // 134 to 114. Flat sooty fronts with white heads and white arched doors. In the
    // photographs the doors of 116 and 114 stand side by side, as those of 120 and
    // 118 do. 116 is in clean cream brick with thin red courses.
    {
      type: 'roundDoorRow',
      ...east,
      setBack: 3.3,
      eaves: 5.4,
      ridge: 7.9,
      wall: sooty,
      sides: 'gault:#9b8a64',
      stackWall: 'gault:#b29d6e',
      stackBand: red,
      arch: 'flat',
      lintel: `render:${white}`,
      ring: `render:${white}`,
      imposts: white,
      sill: white,
      panes: [1, 1],
      heads: [2.4, 4.82],
      tall: [1.6, 1.5],
      dentil: red,
      cogged: 'none',
      lower: [[0.68, 1.35, 2]],
      upperWindows: [
        [0.3, 0.72, 1],
        [0.72, 0.72, 1],
      ],
      door: 0.72,
      pots: 4,
      garden: 'wall',
      // The survey puts the stacks over the paired doors and the wings on the other side.
      stack: 'door',
      outrigger: { side: 'far', two: 3, one: 2, wide: 3.1, roof: 'shed' },
      homes: [
        [
          'w129685988',
          'LRLRLRLRLRL',
          {
            each: {
              0: { paint: '#33475f', walls: { left: {} }, stack: 'none' },
              1: { paint: '#6a2b28', garden: 'privet' },
              2: { paint: '#e4e1d8', wall: usual },
              3: { paint: '#2f4a3f' },
              // The two infills: plain casements and no arches.
              4: {
                wall: 'gault:#a08a66',
                porch: 'canopy',
                lintel: 'gault:#a08a66',
                glazing: 'top',
                lower: [[0.66, 1.9, 3]],
                upperWindows: [
                  [0.24, 0.9, 1],
                  [0.7, 1.6, 2],
                ],
                paint: '#e4e1d8',
                garden: 'open',
                stack: 'none',
                outrigger: { side: 'far', one: 2.5 },
              },
              5: {
                wall: 'gault:#a48f6c',
                porch: 'canopy',
                lintel: 'gault:#a48f6c',
                glazing: 'top',
                lower: [[0.66, 1.9, 3]],
                upperWindows: [
                  [0.24, 0.9, 1],
                  [0.7, 1.6, 2],
                ],
                paint: '#3f5a6c',
                garden: 'open',
                stack: 'none',
                outrigger: { side: 'far', one: 2.5 },
              },
              6: { paint: '#7b8f93', stack: 'none' },
              7: { paint: '#e4e1d8', garden: 'hedge' },
              8: { paint: '#24303d', garden: 'hedge' },
              9: {
                wall: 'gault:#cbb98e',
                lintel: 'gault:#d3c39c',
                ring: 'gault:#b9a67c',
                imposts: '#b9a67c',
                sill: '#d3c39c',
                band: red,
                bandAt: [2.86, 3.7],
                bandHigh: 0.07,
                bandOn: 'front',
                upperWindows: [
                  [0.34, 0.62, 1],
                  [0.72, 0.62, 1],
                ],
                paint: '#7a2f2b',
              },
              10: { paint: '#e6e4dc', walls: { right: {} } },
            },
          },
        ],
      ],
    },
    // West side, straight on the pavement. Narrow sashes side by side under red
    // arches. The southernmost house is painted white.
    {
      ...arches,
      eaves: 5.75,
      ridge: 7.6,
      outrigger: { two: 2.5, one: 2, wide: 2.6, roof: 'shed' },
      homes: [
        [
          'w129701629',
          'RLRL',
          {
            each: {
              0: {
                coat: 'painted:#eeeeea',
                lintel: 'painted:#eeeeea',
                sides: 'painted:#e6e6e1',
                sill: '#e9e9e4',
                paint: '#e6e4dc',
                walls: { left: {} },
                stack: 'none',
              },
              1: { paint: '#2f4a3f' },
              2: { paint: '#24303d' },
              3: { paint: '#6a2b28' },
            },
          },
        ],
        [
          'w129701626',
          'RLRLR',
          {
            each: {
              0: { paint: '#33475f' },
              1: { paint: '#e4e1d8', wall: 'gault:#b3a27b' },
              2: { paint: '#5b2a28' },
              3: { paint: '#3a4a40', loft: ['light'], stack: 'none' },
              4: { paint: '#24282b', stack: 'none' },
            },
          },
        ],
        // Four homes: the rear gable at the north end is shared with 137.
        [
          'w129701623',
          'LRLR',
          {
            each: {
              0: { paint: '#e4e1d8' },
              1: { paint: '#7a2f2b', wall: 'gault:#ae9d78' },
              2: { paint: '#2f56a0' },
              3: { paint: '#2f4a3f', stack: 'none' },
            },
          },
        ],
      ],
    },
    // 151 to 165, pale above and duller below, as 137 to 147. Pairs of sashes with a
    // white pillar, two doors under one white head, five pots on each stack.
    {
      type: 'bandedRow',
      edge: 0,
      depth: 7.2,
      rear: false,
      eaves: 5.85,
      ridge: 7.6,
      wall: 'gault:#b5a47a',
      upper: 'gault:#cdb67a',
      sides: 'gault:#b09f76',
      split: 2.86,
      stackWall: 'gault:#94845f',
      arch: 'scalloped',
      lintel: 'render:#f3f1ea',
      sill: '#f3f1ea',
      reveals: '#f3f1ea',
      heads: [2.55, 5],
      tall: [1.75, 1.6],
      band: red,
      bandAt: [2.68, 3.34],
      bandHigh: [0.2, 0.1],
      dentil: red,
      cogged: 'eaves',
      trim: '#3a3a38',
      gutter: '#26282a',
      stackRows: 1,
      pots: 5,
      potColour: '#b0573c',
      lower: [[0.7, 1.35, 2]],
      upperWindows: [[0.7, 1.35, 2]],
      door: 0.7,
      garden: 'wall',
      gardenWall: 'brick:#7f4f40',
      outrigger: { two: 4, one: 1.5, wide: 2.8, roof: 'shed', eaves: 5.2, ridge: 6.6 },
      yard: plot(14),
      homes: [
        [
          'w129701624',
          'RLRLRLRL',
          {
            // Room for the path beside 151, see regional/openings.ts.
            stretch: [-0.2, 0],
            each: {
              0: { paint: '#e6e4dc', walls: { left: {} }, bins: true },
              1: { paint: '#a3283a', bins: true },
              2: { paint: '#2f56a0' },
              3: { paint: '#e6e4dc', bins: true },
              4: { paint: '#e6e4dc' },
              5: { paint: '#2f56a0' },
              6: { paint: '#2f4a3f', garden: 'privet' },
              7: { paint: '#6a2b28', garden: 'hedge', walls: { right: {} } },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
