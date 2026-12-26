import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Homes on the east side of Thoday Street north of the Empress, 76 to 190, with
// two terraces of Ross Street, 102 to 112 and 137 to 147. The file is named after
// the path between 152 and 154. The street itself is in w3959590.ts.
// Left and right are as seen from the street, so the numbers of Thoday Street
// fall from left to right.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019:
// eaves, ridges, chimneys, box lofts and the rooms behind each house. The survey
// lies up to 3.5 m east of the outlines at the north end.
// Seen in photographs:
//   https://www.geograph.org.uk/photo/5688452 (22 February 2018), 76 to 90 at an
//   angle: 76 and 78 painted, plain fronts to 80, one red course from 82 on, a
//   narrow sash over each door and a wider one beside it
//   https://capturingcambridge.org/romsey/thoday-street/38-thoday-street/
//   (3 September 2021), the yellow edge of 76
//   https://www.geograph.org.uk/photo/5231450 (20 December 2016) and
//   https://www.geograph.org.uk/photo/7667480 (11 December 2023), 106 to 112
//   Ross Street
//   https://www.geograph.org.uk/photo/6757214 (18 February 2021), Ross Street
//   from the south, the yellow rows with red courses on the west side
// Estimated: the fronts of 92 to 166 by the terraces south of St Philip's Road
// (https://www.geograph.org.uk/photo/6499520, 5 June 2020), every front of 168 to
// 190 by the council pairs of Ross Street
// (https://www.geograph.org.uk/photo/6246897), and all colours of doors, front
// gardens and windows at the rear. Doors stand on the side of the rear rooms,
// opposite the chimneys, as in every house of the street with a photograph.

const sooty = 'gault:#85775b',
  dark = 'gault:#93825f',
  stock = 'gault:#a28f68',
  clean = 'gault:#c2ac76'
const white = 'render:#eceae2',
  yellow = 'gault:#b3966a',
  red = 'brick:#a0563f',
  sandstone = 'render:#bda985',
  brick = 'brick:#94604c',
  buff = 'gault:#a99a78'

const row = {
  road: 'w3959590',
  depth: 8,
  rear: false,
  roof: 'gable',
  sides: 'gault:#8f8061',
  heads: [2.42, 4.95],
  tall: [1.62, 1.5],
  trim: '#3a3a38',
  gutter: '#26282a',
  crest: '#5e5f62',
  overhang: 0.14,
  sill: '#e4e1d6',
  stackRows: 1,
  pots: 6,
  stackWall: 'gault:#7d7058',
} satisfies HomeChange
/** Narrow sash over the door and a wider one beside it, one window below. */
const plain: HomeChange = {
  lower: [[0.68, 1, 1]],
  upperWindows: [
    [0.2, 0.68, 1],
    [0.68, 0.95, 1],
  ],
}
/** Three narrow sashes below, a pair and a single one above. */
const three: HomeChange = {
  lower: [[0.67, 1.6, 3]],
  upperWindows: [
    [0.2, 0.68, 1],
    [0.68, 1.35, 2],
  ],
}
/** Council pair with a low bay beside the party wall and a small window over the door. */
const semi = {
  road: 'w3959590',
  type: 'councilPlain',
  eaves: 5.5,
  ridge: 7.9,
  cover: 'plain:#5e4a40',
  crest: '#5a443a',
  trim: '#efede6',
  glazing: 'plain',
  hood: 'plain:#7a4a39',
  bay: { shape: 'square', storeys: 1, wide: 2.1, out: 0.6, top: 'hip', lights: 3, at: 0.68 },
  lower: [],
  upperWindows: [
    [0.17, 0.6, 1],
    [0.68, 1.3, 2],
  ],
  pots: 4,
} satisfies HomeChange & { type: 'councilPlain' }
/** Board fences round the gardens. How far they run back is an estimate. */
const plot = (deep: number): HomeChange['yard'] => ({ deep, kind: 'fence', gate: 'none' })
/** One coat over the front with its heads. */
const coat = (colour: `#${string}`, finish: 'painted' | 'render' = 'painted'): HomeChange => ({
  coat: `${finish}:${colour}`,
  lintel: `render:${colour}`,
})

export default {
  homes: [
    // 76 to 80, plain dark fronts, two of them painted. 82 to 96 with one red course
    // over the lower windows. Low roofs fall away behind.
    {
      ...row,
      ...plain,
      type: 'bandedRow',
      edge: 4,
      eaves: 5.6,
      ridge: 7.8,
      wall: dark,
      lintel: yellow,
      arch: 'gauged',
      bandAt: [2.8],
      dentil: 'gault:#7f7156',
      cogged: 'none',
      outrigger: { two: 2.6, one: 1.8, wide: 3, roof: 'lean', eaves: 4.7, ridge: 5.45 },
      yard: plot(18.8),
      homes: [
        [
          'w430813559',
          'R',
          { wall: stock, ...three, lintel: white, arch: 'flat', paint: '#26384d', stretch: [0.52, 0] },
        ],
        ['w430813552', 'L', { edge: 2, paint: '#e6e4dc' }],
        [
          'w430813547',
          'R',
          {
            edge: 5,
            wall: stock,
            lintel: white,
            arch: 'flat',
            paint: '#2f4a3f',
            outrigger: { two: 2.6, one: 5, wide: 2.9, roof: 'lean', eaves: 4.7, ridge: 5.45 },
          },
        ],
        ['w430813543', 'L', { ...three, paint: '#232528' }],
        [
          'w430813538',
          'R',
          {
            paint: '#6a2b33',
            outrigger: { two: 2.6, one: 4.8, wide: 3.1, roof: 'lean', eaves: 4.7, ridge: 5.45 },
          },
        ],
        ['w133626686', 'L', { paint: '#33475f', stretch: [0, 0.34] }],
        [
          'w430813532',
          'R',
          {
            wall: sooty,
            paint: '#d9d6cb',
            stretch: [0.34, 0],
            outrigger: { two: 4.6, one: 0.9, wide: 3, roof: 'lean', eaves: 4.6, ridge: 5.45 },
          },
        ],
        [
          'w430813527',
          'L',
          {
            edge: 2,
            wall: sooty,
            paint: '#2f4a3f',
            outrigger: [{ side: 'left', two: 2.6, one: 5.2, wide: 3, roof: 'lean', eaves: 4.7, ridge: 5.45 }],
          },
        ],
        [
          'w430813522',
          'R',
          {
            wall: 'gault:#75694f',
            lintel: white,
            arch: 'flat',
            bandAt: [],
            paint: '#26282a',
          },
        ],
        [
          'w430813517',
          'L',
          {
            edge: 2,
            ...coat('#b9bbb8'),
            bandAt: [],
            sill: '#8f918e',
            frame: '#e9e3cf',
            paint: '#4a5358',
          },
        ],
        [
          'w133626680',
          'R',
          {
            edge: 2,
            ...coat('#e8c92f'),
            bandAt: [],
            sill: '#b3322b',
            paint: '#e9e6dc',
            lower: [[0.64, 0.95, 1]],
            upperWindows: [[0.6, 0.9, 1]],
          },
        ],
      ],
    },
    // 98 to 128. The rear rooms stand in pairs under one gable.
    {
      ...row,
      ...plain,
      type: 'bandedRow',
      edge: 4,
      eaves: 5.7,
      ridge: 7.7,
      wall: stock,
      lintel: white,
      bandAt: [2.8],
      dentil: red,
      cogged: 'eaves',
      outrigger: { two: 3, one: 1.8, wide: 3.1, roof: 'shed', eaves: 4.9, ridge: 6.15 },
      yard: plot(18),
      homes: [
        ['w430813384', 'R', { ...three, paint: '#33475f', stretch: [-0.2, 0], stack: 'none' }],
        ['w430813377', 'L', { edge: 2, ...three, wall: dark, paint: '#7a2f2b' }],
        ['w430813371', 'R', { edge: 2, wall: clean, paint: '#1f2f45' }],
        ['w430813366', 'L', { edge: 2, paint: '#e2e1db' }],
        ['w430813363', 'R', { wall: dark, lintel: yellow, arch: 'gauged', paint: '#2e4a66' }],
        [
          'w133626687',
          'L',
          {
            ...three,
            stack: 'none',
            paint: '#232528',
            outrigger: { two: 3.4, one: 2, wide: 3.3, roof: 'shed', eaves: 4.9, ridge: 6.15 },
          },
        ],
        ['w430813358', 'R', { stack: 'none', wall: dark, paint: '#4b6b57' }],
        [
          'w430813354',
          'L',
          {
            edge: 3,
            ...three,
            paint: '#37403a',
            outrigger: [
              { side: 'left', two: 3, one: 5.2, wide: 3.1, roof: 'shed', eaves: 4.9, ridge: 6.15 },
              { side: 'right', one: 7.8, wide: 1.4, low: 2.2, lowRoof: 'flat' },
            ],
          },
        ],
        ['w430813343', 'R', { ...three, ...coat('#e9e4d6', 'render'), bandAt: [], paint: '#37506a' }],
        ['w430813334', 'L', { wall: clean, lintel: yellow, arch: 'gauged', paint: '#5b2f2c' }],
        [
          'w430813328',
          'R',
          {
            ...three,
            paint: '#e4e2da',
            // 102 to 108 end before the gardens behind Bill Briggs Court.
            yard: plot(14.5),
            outrigger: { two: 3, one: 4.8, wide: 3.4, roof: 'shed', eaves: 4.9, ridge: 6.15 },
          },
        ],
        ['w430813323', 'L', { edge: 2, wall: dark, paint: '#26384d', yard: plot(14.5) }],
        [
          'w430813319',
          'R',
          {
            paint: '#2f4a3f',
            loft: ['box'],
            yard: plot(14.5),
            outrigger: { two: 5, wide: 2.9, roof: 'shed', eaves: 5, ridge: 6 },
          },
        ],
        [
          'w430813314',
          'L',
          {
            ...three,
            wall: dark,
            paint: '#6f7f86',
            yard: plot(14.5),
            outrigger: { two: 3.6, one: 1.5, wide: 3.5, roof: 'shed', eaves: 4.9, ridge: 6.15 },
          },
        ],
        ['w430813308', 'R', { lintel: yellow, arch: 'gauged', paint: '#232528' }],
        [
          'w133626690',
          'L',
          {
            wall: clean,
            paint: '#8a2f2a',
            stretch: [0, 0.52],
            stack: 'none',
            outrigger: { two: 3.6, one: 1.2, wide: 3.1, roof: 'shed', eaves: 4.9, ridge: 6.15 },
          },
        ],
      ],
    },
    // 130 to 152 behind narrow forecourts, with taller rooms behind under gables of their own
    {
      ...row,
      ...three,
      type: 'bandedRow',
      edge: 4,
      eaves: 5.8,
      ridge: 7.7,
      wall: stock,
      lintel: white,
      bandAt: [2.86, 3.38],
      bandHigh: 0.15,
      dentil: red,
      cogged: 'eaves',
      garden: 'wall',
      outrigger: { two: 4.3, wide: 3.1, roof: 'shed', eaves: 5.45, ridge: 6.9 },
      yard: plot(20),
      homes: [
        ['w430813459', 'R', { stack: 'none', paint: '#26384d' }],
        ['w430813457', 'L', { wall: clean, lintel: yellow, arch: 'gauged', paint: '#232528' }],
        ['w430813452', 'R', { edge: 2, wall: dark, paint: '#e2e1db' }],
        ['w430813448', 'L', { loft: ['box'], paint: '#2f4a3f' }],
        ['w430813444', 'R', { wall: dark, lintel: yellow, arch: 'gauged', paint: '#7a2f2b' }],
        [
          'w133626677',
          'L',
          {
            lower: [
              [0.56, 1.6, 3],
              [0.89, 0.85, 0],
            ],
            upperWindows: [
              [0.18, 0.68, 1],
              [0.6, 1.35, 2],
            ],
            storePaint: '#3b4a42',
            paint: '#3b4a42',
          },
        ],
        ['w430813439', 'R', { ...coat('#ebe6d8'), paint: '#4b6b57' }],
        ['w430813430', 'L', { garden: 'paved', lintel: yellow, arch: 'gauged', paint: '#33475f' }],
        ['w430813420', 'R', { garden: 'paved', wall: dark, paint: '#d9d6cb' }],
        ['w430813408', 'L', { garden: 'paved', paint: '#1f2f45' }],
        ['w430813395', 'R', { garden: 'paved', wall: clean, paint: '#6a2b33' }],
        [
          'w133626683',
          'L',
          {
            garden: 'paved',
            edge: 2,
            wall: dark,
            lintel: yellow,
            arch: 'gauged',
            paint: '#232528',
          },
        ],
      ],
    },
    // 154 to 166 in one outline, from the left 166 to 154
    {
      ...row,
      ...three,
      type: 'bandedRow',
      edge: 15,
      depth: 7.8,
      eaves: 5.8,
      ridge: 7.8,
      wall: stock,
      lintel: white,
      bandAt: [2.86, 3.38],
      bandHigh: 0.15,
      dentil: red,
      cogged: 'eaves',
      garden: 'wall',
      outrigger: { two: 4.2, wide: 3, roof: 'shed', eaves: 5.45, ridge: 6.9 },
      yard: plot(17),
      homes: [
        [
          'w133626689',
          'LRLRLRL',
          {
            each: {
              0: {
                loft: ['box'],
                paint: '#2f4a3f',
                outrigger: { two: 4.2, wide: 2.9, roof: 'gable', eaves: 5, ridge: 6 },
              },
              1: { wall: dark, paint: '#232528' },
              2: { lintel: yellow, arch: 'gauged', paint: '#e2e1db' },
              3: { wall: clean, paint: '#33475f' },
              4: { loft: ['box'], paint: '#7a2f2b' },
              5: { wall: dark, lintel: yellow, arch: 'gauged', paint: '#37506a' },
              6: { loft: ['box'], paint: '#26384d' },
            },
          },
        ],
      ],
    },
    // 168 to 190, six council pairs of the 1930s under hipped roofs
    // 168 and 170
    {
      ...semi,
      edge: 2,
      depth: 7.2,
      wall: brick,
      stackWall: brick,
      homes: [
        [
          'w430376303',
          'L',
          { garden: 'hedge', drive: 'front', paint: '#2f4a3f', add: [{ at: [2.9, 5.8, 7.2, 11], wing: 2.6 }] },
        ],
        [
          'w133626692',
          'R',
          { garden: 'wall', drive: 'front', paint: '#e6e4dc', add: [{ at: [0, 2.8, 7.2, 12], wing: 3 }] },
        ],
      ],
    },
    // 172 and 174
    {
      ...semi,
      edge: 2,
      depth: 7.55,
      wall: buff,
      stackWall: 'gault:#8f8062',
      homes: [
        [
          'w430376309',
          'L',
          { garden: 'wall', drive: 'front', paint: '#6a2b33', add: [{ at: [2.8, 5.6, 7.55, 9.6], wing: 2.8 }] },
        ],
        [
          'w133626678',
          'R',
          { garden: 'fence', drive: 'none', paint: '#33475f', add: [{ at: [0, 3, 7.55, 13], wing: 2.9 }] },
        ],
      ],
    },
    // 176 and 178
    {
      ...semi,
      edge: 2,
      depth: 7.65,
      wall: brick,
      stackWall: brick,
      homes: [
        [
          'w430376315',
          'L',
          { garden: 'open', drive: 'front', paint: '#e6e4dc', add: [{ at: [2.6, 5.6, 7.65, 13], wing: 2.9 }] },
        ],
        [
          'w133626685',
          'R',
          { garden: 'hedge', drive: 'front', paint: '#26282a', add: [{ at: [0, 3.4, 7.65, 11], wing: 2.9 }] },
        ],
      ],
    },
    // 180 and 182
    {
      ...semi,
      edge: 2,
      depth: 8.1,
      wall: buff,
      stackWall: 'gault:#8f8062',
      homes: [
        [
          'w430376321',
          'L',
          { garden: 'open', drive: 'front', paint: '#37506a', add: [{ at: [-1.5, 5.9, 8.1, 11], wing: 5.3 }] },
        ],
        [
          'w133626691',
          'R',
          { garden: 'hedge', drive: 'none', paint: '#7a2f2b', add: [{ at: [0, 2.9, 8.1, 10], wing: 2.9 }] },
        ],
      ],
    },
    // 184 and 186, which the map numbers the other way round
    {
      ...semi,
      edge: 3,
      depth: 7.9,
      wall: brick,
      stackWall: brick,
      homes: [
        [
          'w133626679',
          'L',
          {
            garden: 'wall',
            drive: 'front',
            paint: '#e6e4dc',
            add: [
              { at: [0.3, 5.4, 7.9, 12.2], wing: [5.2, 6.3, 'hip'] },
              { at: [0, 3.5, 12.2, 16], wing: 3 },
            ],
          },
        ],
        [
          'w430376327',
          'R',
          { garden: 'open', drive: 'front', paint: '#2f4a3f', add: [{ at: [0, 2.6, 7.9, 10.4], wing: 3 }] },
        ],
      ],
    },
    // 188 and 190
    {
      ...semi,
      edge: 3,
      depth: 8,
      wall: buff,
      stackWall: 'gault:#8f8062',
      homes: [
        [
          'w430376335',
          'L',
          { garden: 'hedge', drive: 'front', paint: '#33475f', add: [{ at: [3.1, 5.8, 8, 9.6], wing: 2.8 }] },
        ],
        [
          'w133626695',
          'R',
          {
            garden: 'wall',
            drive: 'front',
            paint: '#5b2f2c',
            add: [
              { at: [0, 3.2, 8, 12], wing: 3 },
              { at: [3.2, 6, 8, 11.3], wing: 2.5 },
            ],
          },
        ],
      ],
    },
    // 102 to 112 Ross Street, set back behind small gardens. 112 has red heads and
    // no bay, 110 is faced in grey, 108 and 106 have sandstone bays, 104 a white one.
    {
      road: 'w143755560',
      type: 'stoneBayRow',
      edge: 2,
      setBack: 3,
      depth: 10,
      eaves: 5.7,
      ridge: 8,
      wall: 'gault:#8c7f62',
      sides: 'gault:#8f8061',
      lintel: sandstone,
      porch: 'none',
      heads: [2.55, 4.95],
      tall: [1.7, 1.55],
      band: red,
      bandAt: [3.36, 4.86],
      bandHigh: 0.08,
      bandOn: 'front',
      dentil: 'gault:#d6c79f',
      cogged: 'none',
      trim: '#3a3a38',
      gutter: '#26282a',
      sill: '#eceae2',
      stackRows: 1,
      pots: 6,
      bay: { top: 'battlement', wide: 2.3, out: 0.65, paint: '#b59f7c', base: sandstone },
      upperWindows: [
        [0.22, 0.72, 1],
        [0.68, 0.8, 1],
      ],
      garden: 'rail',
      outrigger: { two: 3.4, wide: 3.4, roof: 'shed', eaves: 4.9, ridge: 6 },
      yard: plot(14),
      homes: [
        [
          'w129692322',
          'RLRLRL',
          {
            each: {
              0: {
                wall: 'gault:#5f553f',
                bay: false,
                lintel: red,
                arch: 'gauged',
                bandAt: [],
                dentil: 'gault:#5f553f',
                lower: [[0.62, 1, 1]],
                upperWindows: [
                  [0.3, 0.72, 1],
                  [0.68, 0.72, 1],
                ],
                garden: 'wall',
                paint: '#2f4a3f',
              },
              1: {
                coat: 'render:#aeb1b0',
                lintel: 'render:#a9b6c4',
                bandAt: [],
                dentil: 'render:#a9b6c4',
                bay: { paint: '#a9b6c4', base: 'render:#a9b6c4' },
                garden: 'wall',
                paint: '#e6e4dc',
              },
              2: { garden: 'fence', paint: '#7fa3a0' },
              3: { paint: '#33303a' },
              4: {
                lintel: white,
                bay: { paint: '#e9ebec', base: 'render:#e9ebec' },
                reveals: '#e9ebec',
                paint: '#e6e4dc',
              },
              5: { garden: 'wall', paint: '#33475f' },
            },
          },
        ],
      ],
    },
    // 137 to 147 Ross Street. One white pair of sashes on each floor, two doors under
    // one white head, red courses between. The last two doors are blue in 2021. The
    // chimneys stand at 3.4, 12 and 20.4 m, so the outline holds five homes and not six.
    {
      road: 'w143755560',
      type: 'bandedRow',
      edge: 0,
      depth: 7.7,
      rear: false,
      eaves: 5.8,
      ridge: 7.5,
      wall: 'gault:#aa9a72',
      upper: 'gault:#cdb67a',
      sides: 'gault:#a08f69',
      split: 2.86,
      lintel: 'render:#f3f1ea',
      sill: '#f3f1ea',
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
      lower: [[0.72, 1.35, 2]],
      upperWindows: [[0.72, 1.35, 2]],
      // The front walls and the kerb are in places/plans/rossStreet.ts.
      yard: { deep: 14, kind: 'fence', gate: 'none' },
      outrigger: { two: 4.5, wide: 3, roof: 'shed', eaves: 5.4, ridge: 6.9 },
      homes: [
        [
          'w129701625',
          'LRLRL',
          {
            at: [3.8, 8, 12.2, 16.4],
            each: {
              0: { paint: '#e6e4dc' },
              1: { paint: '#7a2f2b' },
              2: { paint: '#2f4a3f' },
              3: { paint: '#2f56a0' },
              4: { paint: '#2f56a0', lower: [[0.6, 1.4, 2]], upperWindows: [[0.6, 1.4, 2]] },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
