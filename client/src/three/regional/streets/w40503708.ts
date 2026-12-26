import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Hemingford Road south of St Philip's Road, both sides. Narrow, one way, and
// built in short runs of two to six houses between 1879 and 1910, with one
// infill house of the 1990s.
//
// Measured: eaves, ridges, rear wings and boxes on the rear slopes, from the
// Environment Agency 1 m height survey flown on 11 December 2019.
//
// Seen: doors, bays, window heads, paint and front walls, on the photographs of
// 2012 in Allan Brigham's house histories of the road (second edit October 2017).
// https://capturingcambridge.org/wp-content/uploads/2026/02/Hemingford-Road-House-Histories.1.-Odd-numbers.-1-129.pdf
// https://capturingcambridge.org/wp-content/uploads/2026/02/Hemingford-Road-House-Histories.2.-Even-numbers.-Romsey-Mill-112.pdf
// The four at the north end, with lintels, courses and the green and blue doors,
// on an undated photograph uploaded in 2021.
// https://capturingcambridge.org/romsey/hemingford-road/50-hemingford-road/
//
// Estimates: the party lines between the six homes north of Romsey Mill, the
// whole front of the last four houses on the west side, side and rear windows,
// the depth of the front gardens and the parked cars. Door colours are those of
// 2012.
const red = 'brick:#9c5340',
  pale = 'gault:#c2b492',
  brown = 'gault:#a4926d',
  dark = 'gault:#857659',
  stone = 'render:#ebe8df',
  ochre = 'render:#cdb98f',
  cream = '#e8e0c8',
  black = '#26282a',
  blue = '#35557f',
  sky = '#8fa9bb',
  teal = '#2f6a72',
  green = '#2f4a3a',
  crimson = '#8c2b2e',
  oak = '#6b4a33'
/** Fences between the back gardens. */
const plot = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', gate: 'none' })
// The houses with a stone bay in the outline of Fern Cottages.
const bayed: HomeChange = {
  lower: [],
  arch: 'flat',
  lintel: stone,
  bandAt: [],
  glazing: 'top',
  bay: { shape: 'canted', storeys: 1, wide: 2, out: 0.6, top: 'hip', lights: 2, paint: '#e9e6dc' },
}

export default {
  // The mapped fronts leave about a metre of pavement on the east side.
  footway: 0.9,
  tarmac: true,
  // Two poles in the photographs. The pavement of the west side has room for the second only
  // where the low walls end.
  posts: [
    [0, 1, 32.3, 'pole'],
    [0, 1, 111.4, 'pole'],
  ],
  // One side only, between the front doors. The lane beside them is as wide as a car.
  parking: [
    [0, 21.4, -1.25, 1],
    [0, 32.5, -1.25, 4],
    [0, 48.9, -1.6, 6],
    [0, 59.5, -1.6, 0],
    [0, 74.1, -1.95, 3],
    [0, 91.8, -1.95, 2],
    [0, 101.9, -1.95, 5],
    [0, 111, -1.95, 1],
  ],
  homes: [
    // East side, from Mill Road north. Seen from the street, north is on the
    // left. Two houses with bays, Fern Cottages and Hemingford House.
    {
      type: 'redArchRow',
      edge: 2,
      eaves: 5.6,
      ridge: 7.8,
      depth: 6.9,
      wall: pale,
      lintel: red,
      bandAt: [5.32],
      bandHigh: 0.12,
      footway: 4,
      garden: 'wall',
      gardenWall: pale,
      yard: plot(14),
      homes: [
        [
          'w134023661',
          'LRLRLL',
          {
            at: [4.7, 9, 14.2, 18.2, 22],
            each: {
              0: {
                ...bayed,
                eaves: 5.4,
                ridge: 7.4,
                wall: brown,
                paint: black,
                passage: [0.9, 0.88, 'arch'],
                bay: {
                  shape: 'canted',
                  storeys: 1,
                  wide: 1.9,
                  out: 0.6,
                  top: 'hip',
                  lights: 2,
                  paint: '#e9e6dc',
                  at: 0.53,
                },
                outrigger: { two: 4.1, one: 2, side: 'left' },
              },
              1: {
                ...bayed,
                eaves: 5.4,
                ridge: 7.4,
                wall: brown,
                paint: black,
                garden: 'picket',
                outrigger: { two: 4.1, one: 2, side: 'left' },
              },
              2: {
                paint: crimson,
                lower: [[0.45, 0.95, 1]],
                upperWindows: [
                  [0.18, 0.85, 1],
                  [0.62, 0.85, 1],
                ],
                passage: [0.88, 0.95, 'arch'],
                plaque: [0.5, 3.9, 0.9, 0.36, 'FERN COTTAGES 1890'],
                outrigger: { two: 4.1, one: 2, side: 'left', wide: 2.8 },
              },
              3: {
                paint: oak,
                upperWindows: [[0.7, 0.9, 1]],
                outrigger: { two: 4.1, one: 2, side: 'right' },
              },
              4: {
                paint: oak,
                upperWindows: [[0.7, 0.9, 1]],
                outrigger: { two: 4.1, one: 2, side: 'left' },
              },
              5: {
                ...bayed,
                eaves: 5.7,
                ridge: 7.9,
                wall: 'gault:#94876d',
                paint: '#7d8a82',
                bay: {
                  shape: 'canted',
                  storeys: 1,
                  wide: 2,
                  out: 0.6,
                  top: 'parapet',
                  lights: 1,
                  paint: cream,
                },
                stack: 'right',
                stackIn: 0.7,
                garden: 'picket',
                plaque: [0.12, 2.62, 1.15, 0.32, 'HEMINGFORD HOUSE'],
                outrigger: { two: 4.1, one: 2, side: 'right' },
              },
            },
          },
        ],
      ],
    },
    // Pretoria Terrace, 1901 to 1910. The two houses in the north carry one
    // small gable together.
    {
      type: 'stoneBayRow',
      edge: 2,
      eaves: 5.8,
      ridge: 7.5,
      depth: 7.35,
      wall: 'gault:#a08f6c',
      lintel: stone,
      porch: 'none',
      doorLintel: true,
      glazing: 'top',
      bay: { top: 'hip', lights: 2, paint: '#e9e6dc' },
      footway: 4,
      gardenWall: 'brick:#8a5846',
      yard: plot(14),
      homes: [
        [
          'w134023655',
          'R',
          {
            paint: teal,
            loft: ['lights'],
            garden: 'beds',
            outrigger: { two: 5.5, one: 2, side: 'right' },
          },
        ],
        [
          'w430040678',
          'L',
          {
            paint: black,
            gables: [{ shared: true, at: 0, wide: 3, wall: 'gault:#a08f6c' }],
            outrigger: { two: 4.5, side: 'left' },
          },
        ],
        [
          'w430040708',
          'R',
          {
            paint: oak,
            plaque: [0, 6.45, 0.8, 0.42, 'PRETORIA TERRACE 1901'],
            gables: [{ shared: true, at: 0, wide: 3, wall: 'gault:#a08f6c' }],
            outrigger: [
              { side: 'left', one: 4.5 },
              { side: 'right', two: 5, one: 1.5 },
            ],
          },
        ],
      ],
    },
    // A plain gault pair of 1887 to 1891 with a passage between, and an older
    // pair under one coat of cream render with brown casements.
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 5.7,
      ridge: 7.6,
      depth: 7.4,
      wall: 'gault:#aba287',
      lintel: stone,
      footway: 4,
      garden: 'wall',
      gardenWall: pale,
      yard: plot(14),
      homes: [
        [
          'w430040731',
          'L',
          {
            paint: '#5b4436',
            door: 1.5,
            passage: [0.1, 0.8, 'arch'],
            lower: [[0.78, 1, 1]],
            outrigger: [
              { side: 'left', one: 1 },
              { side: 'right', one: 3.5 },
            ],
          },
        ],
        [
          'w430040752',
          'R',
          { lintel: 'render:#ebe8de', paint: green, outrigger: { two: 3.5, one: 2.5, side: 'both' } },
        ],
        ...['w430040765', 'w430040780'].map((id, i): [string, string, object] => [
          id,
          i ? 'R' : 'L',
          {
            coat: 'render:#e8e4d8',
            glazing: 'mixed',
            frame: '#4b382c',
            paint: '#3a2c25',
            lintel: 'render:#e8e4d8',
            lower: [[0.68, 1.3, 2, 2.2, 1.15]],
            upperWindows: [[0.6, 1.2, 2, 4.95, 0.95]],
            outrigger: i
              ? { two: 6.8, side: 'both' }
              : [
                  { side: 'left', one: 2 },
                  { side: 'right', one: 4 },
                ],
          },
        ]),
      ],
    },
    // Three pairs on the pavement, 1879 to 1895.
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 6.2,
      ridge: 8.1,
      depth: 7.1,
      heads: [2.42, 5.35],
      wall: dark,
      lintel: stone,
      garden: 'paved',
      yard: plot(14),
      homes: [
        [
          'w134023666',
          'R',
          {
            coat: 'render:#e6dfcc',
            lintel: 'render:#e6dfcc',
            paint: sky,
            lower: [[0.62, 1.6, 3]],
            wideMiddle: true,
            roofLights: [0.2, 0.5, 0.8],
            loft: ['lights'],
            outrigger: [
              { side: 'left', two: 2, one: 4.5 },
              { side: 'right', two: 4, one: 3.5 },
            ],
          },
        ],
        [
          'w430040804',
          'L',
          {
            wall: 'gault:#7a6752',
            arch: 'segment',
            lintel: 'gault:#7a6752',
            paint: black,
            storePaint: '#dedcd2',
            lower: [
              [0.52, 0.95, 1],
              [0.93, 0.8, 0],
            ],
            loft: ['box'],
            outrigger: [
              { side: 'left', two: 4, one: 3.5 },
              { side: 'right', one: 1 },
            ],
          },
        ],
        [
          'w430040814',
          'R',
          {
            motif: true,
            paint: green,
            storePaint: '#6b2c2c',
            lower: [
              [0.5, 1.5, 2],
              [0.93, 0.8, 0],
            ],
            outrigger: { two: 4, one: 4.5, side: 'both' },
          },
        ],
        [
          'w430040821',
          'L',
          {
            wall: 'gault:#c4ab74',
            motif: true,
            paint: sky,
            lower: [[0.62, 1.5, 2]],
            loft: ['box'],
            outrigger: [
              { side: 'left', two: 4.5, one: 4.5 },
              { side: 'right', two: 1 },
            ],
          },
        ],
        [
          'w430040829',
          'L',
          {
            coat: 'render:#ebe8df',
            arch: 'segment',
            lintel: 'render:#ebe8df',
            paint: crimson,
            loft: ['box'],
            outrigger: { two: 3.7, one: 3, side: 'both' },
          },
        ],
        [
          'w430040839',
          'R',
          {
            wall: 'gault:#977b54',
            arch: 'segment',
            lintel: 'gault:#977b54',
            paint: black,
            outrigger: [
              { side: 'left', two: 1.5, one: 2 },
              { side: 'right', two: 4.2, one: 1 },
            ],
          },
        ],
      ],
    },
    // A lower pair of the same years with a passage on both sides.
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 6.1,
      ridge: 8,
      depth: 7.6,
      heads: [2.42, 5.3],
      wall: 'gault:#8f7f64',
      garden: 'paved',
      stackWall: dark,
      yard: plot(14),
      homes: [
        [
          'w134023659',
          'L',
          {
            arch: 'segment',
            lintel: 'gault:#8f7f64',
            paint: black,
            outrigger: [
              { side: 'left', two: 4.5, eaves: 6 },
              { side: 'right', two: 1, one: 4 },
            ],
          },
        ],
        [
          'w430040867',
          'R',
          {
            coat: 'render:#eceae2',
            lintel: 'render:#eceae2',
            paint: blue,
            lower: [[0.68, 1.6, 1, 2.05, 1]],
            outrigger: [
              { side: 'left', one: 1.5 },
              { side: 'right', two: 4.5, eaves: 6 },
            ],
          },
        ],
      ],
    },
    // Built in 1904: one broad window to each floor, three red courses, and a
    // small cross in every white lintel.
    {
      type: 'bandedRow',
      edge: 2,
      eaves: 5.9,
      ridge: 7.8,
      depth: 7,
      wall: 'gault:#a89a7c',
      band: red,
      bandAt: [0.66, 2.8, 3.28],
      bandHigh: 0.14,
      dentil: red,
      cogged: 'none',
      lintel: stone,
      motif: true,
      upperWindows: [[0.68, 1.35, 2]],
      lower: [[0.68, 1.35, 2]],
      garden: 'paved',
      loft: ['box'],
      yard: plot(14),
      homes: [
        [
          'w134023662',
          'L',
          {
            paint: '#ddd9cc',
            lintel: 'render:#ebe8de',
            outrigger: [
              { side: 'left', two: 5, one: 1 },
              { side: 'right', two: 2 },
            ],
          },
        ],
        [
          'w430040891',
          'R',
          {
            paint: '#6a2428',
            outrigger: [
              { side: 'left', two: 2, one: 2.5 },
              { side: 'right', two: 4.5, one: 1.5 },
            ],
          },
        ],
        [
          'w430040901',
          'L',
          {
            // Repainted since 2012, when door and frames were red.
            paint: '#23566b',
            lintel: 'render:#ebe8de',
            outrigger: [
              { side: 'left', two: 4.7, one: 1 },
              { side: 'right', two: 2, one: 3.5 },
            ],
          },
        ],
        [
          'w430040916',
          'R',
          {
            paint: '#5d7a68',
            lower: [[0.68, 1.6, 3]],
            wideMiddle: true,
            outrigger: [
              { side: 'left', two: 2, one: 2.5 },
              { side: 'right', two: 4.5, one: 1 },
            ],
          },
        ],
      ],
    },
    // Shed behind that row. Nothing stood here in the survey of 2019.
    { type: 'shed', eaves: 1.9, ridge: 2.4, homes: [['w1504751986']] },

    // West side, from Mill Road north. South is on the left. A pair of 1889 to
    // 1891 with ochre stone heads, and its neighbour of 1897.
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 6.2,
      ridge: 8.2,
      depth: 7.7,
      heads: [2.42, 5.35],
      wall: 'gault:#94866a',
      lintel: ochre,
      dentil: 'brick:#7e6250',
      cogged: 'none',
      porch: 'round',
      stack: 'far',
      garden: 'paved',
      homes: [
        [
          'w134025104',
          'R',
          {
            paint: '#efeee8',
            loft: ['light'],
            outrigger: [
              { side: 'left', one: 3.5 },
              { side: 'right', two: 3.5, one: 2.5 },
            ],
          },
        ],
        ['w430040801', 'L', { paint: black, outrigger: { two: 5, one: 2, side: 'left' } }],
        [
          'w430040911',
          'L',
          {
            wall: 'gault:#8f8064',
            lintel: stone,
            ring: stone,
            keystone: true,
            paint: '#2f4f9a',
            stack: 'none',
            lower: [],
            bay: { shape: 'canted', storeys: 1, wide: 2.2, out: 0.5, top: 'hip', lights: 1, paint: '#efeee8' },
            outrigger: [
              { side: 'left', one: 1 },
              { side: 'right', two: 2.5, one: 3 },
            ],
          },
        ],
      ],
    },
    // An infill house over its garage, a bay house of 1891, and four of 1902 to
    // 1904 with battlements over their bays.
    {
      type: 'stoneBayRow',
      edge: 0,
      eaves: 6.2,
      ridge: 8,
      depth: 7.35,
      heads: [2.5, 5.4],
      wall: 'gault:#bcae8c',
      lintel: red,
      arch: 'gauged',
      dentil: red,
      cogged: 'eaves',
      bay: { top: 'battlement', out: 0.48, lights: 1, paint: '#eceae3' },
      // The low walls in front are in places/hemingfordRoad.ts, nearer to the road than the kit allows.
      garden: 'paved',
      yard: plot(13),
      homes: [
        [
          'w134025092',
          'RRRLRL',
          {
            each: {
              0: {
                wall: 'gault:#c6b78f',
                arch: 'flat',
                lintel: 'gault:#c6b78f',
                doorStyle: 'none',
                porch: 'none',
                bay: false,
                lower: [[0.6, 2.3, 0]],
                upperWindows: [[0.6, 1.25, 2, 5.3, 1.15]],
                glazing: 'mixed',
                paint: '#eeeeea',
                stack: 'none',
                outrigger: false,
              },
              1: {
                wall: 'gault:#ab9b78',
                arch: 'flat',
                lintel: stone,
                paint: '#e9e8e2',
                bay: { top: 'hip' },
                outrigger: { two: 4.7, side: 'left' },
              },
              2: { paint: teal, outrigger: { two: 4.7, side: 'right' } },
              3: { paint: '#2c6350', outrigger: { two: 4.7, side: 'left' } },
              4: {
                paint: '#2f4687',
                storePaint: '#2c6350',
                bay: { at: 0.53, wide: 2 },
                lower: [[0.95, 0.75, 0]],
                loft: ['box'],
                outrigger: { two: 4.7, side: 'right' },
              },
              5: {
                paint: '#8f9f86',
                storePaint: '#a3ae93',
                bay: { at: 0.53, wide: 2, paint: '#a98f6e' },
                lower: [[0.95, 0.75, 0]],
                loft: ['box'],
                outrigger: { two: 4.7, side: 'left' },
              },
            },
          },
        ],
      ],
    },
    // Two pairs of 1902 to 1904, with a passage through the middle.
    // The map puts them closer to the road than they stand, so they have no room for
    // the low walls and hedges in front. The same goes for 1 to 5.
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 6.1,
      ridge: 7.9,
      depth: 7.6,
      heads: [2.42, 5.3],
      wall: 'gault:#bba982',
      lintel: stone,
      dentil: 'brick:#8f6a54',
      cogged: 'none',
      lower: [[0.6, 1.5, 2]],
      garden: 'paved',
      yard: plot(13),
      homes: [
        [
          'w134025110',
          'R',
          {
            paint: '#4d8fbf',
            storePaint: '#a9b59a',
            loft: ['box'],
            lower: [
              [0.52, 1.5, 2],
              [0.95, 0.75, 0],
            ],
            outrigger: [
              { side: 'left', one: 4.5 },
              { side: 'right', two: 3.5, one: 2 },
            ],
          },
        ],
        [
          'w430040786',
          'L',
          {
            lintel: ochre,
            paint: '#28305c',
            loft: ['box'],
            lower: [[0.5, 1.5, 2]],
            passage: [0.91, 0.88, 'arch'],
            outrigger: { two: 3.5, one: 1, side: 'left' },
          },
        ],
        [
          'w430040796',
          'R',
          {
            paint: '#3d78ab',
            outrigger: [
              { side: 'left', one: 1.5 },
              { side: 'right', two: 4 },
            ],
          },
        ],
        [
          'w430040809',
          'L',
          {
            paint: '#4a3a36',
            storePaint: '#7a2f2b',
            lower: [
              [0.52, 1.5, 2],
              [0.95, 0.75, 0],
            ],
            outrigger: { two: 4, one: 4.5, side: 'left' },
          },
        ],
      ],
    },
    // Four on the pavement with white arches over their doors, dated 1881.
    {
      type: 'roundDoorRow',
      edge: 0,
      eaves: 5.7,
      ridge: 7.2,
      depth: 6.9,
      wall: 'gault:#7f6c52',
      lintel: 'gault:#7f6c52',
      arch: 'segment',
      ring: 'render:#eeece4',
      panes: [1, 1],
      heads: [2.35, 4.95],
      garden: 'paved',
      upperWindows: [
        [0.22, 0.8, 1],
        [0.76, 0.8, 1],
      ],
      homes: [
        [
          'w134025069',
          'LLLL',
          {
            each: {
              0: {
                paint: black,
                outrigger: { two: 2.6, side: 'right' },
                plaque: [0.5, 3.6, 0.55, 0.32, 'A.D. 1881'],
              },
              1: { paint: '#33231d', outrigger: { two: 2.6, side: 'left', wide: 1.7 } },
              2: { paint: '#8b9a84', upperWindows: [[0.6, 0.85, 1]], outrigger: { two: 2.6, side: 'right' } },
              3: {
                coat: 'render:#d8ccb2',
                lintel: 'render:#d8ccb2',
                paint: '#8f8a80',
                upperWindows: [[0.6, 0.85, 1]],
                outrigger: { two: 2.6, side: 'left', wide: 1.7 },
              },
            },
          },
        ],
      ],
    },
    // Four of 1898 to 1904.
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 6.1,
      ridge: 8,
      depth: 6.6,
      heads: [2.42, 5.3],
      wall: pale,
      lintel: stone,
      motif: true,
      dentil: 'brick:#8f6a54',
      cogged: 'none',
      lower: [[0.66, 1.5, 2]],
      garden: 'paved',
      yard: plot(13),
      homes: [
        [
          'w134025099',
          'RLRR',
          {
            each: {
              0: {
                paint: '#5b6a58',
                loft: ['box'],
                outrigger: { two: 2.6, one: 1.5, side: 'right' },
              },
              1: { paint: '#3e5548', outrigger: { two: 2.6, one: 1.5, side: 'left' } },
              2: {
                wall: dark,
                paint: '#2f5872',
                door: 1.5,
                lower: [[0.72, 1.4, 2]],
                passage: [0.095, 0.85, 'arch'],
                outrigger: { one: 2.5, side: 'left' },
              },
              3: { wall: dark, paint: '#a8293f', outrigger: { two: 2.4, side: 'left' } },
            },
          },
        ],
      ],
    },
    // The corner of St Philip's Road, about 1887 to 1897. No photograph found, so
    // these four follow their neighbours.
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 6.2,
      ridge: 8,
      depth: 7.7,
      heads: [2.42, 5.35],
      wall: 'gault:#a08e6c',
      lintel: stone,
      lower: [[0.66, 1.5, 2]],
      garden: 'paved',
      homes: [
        [
          'w134025080',
          'RLRL',
          {
            each: {
              0: { paint: green },
              1: { paint: black },
              2: {
                paint: '#5a2a2c',
                outrigger: { two: 6.7, side: 'right', roof: 'flat', eaves: 5.5 },
              },
              3: {
                paint: blue,
                loft: ['box'],
                outrigger: { two: 6.7, side: 'left', roof: 'flat', eaves: 5.5 },
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
