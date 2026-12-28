import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// St Philip's Road east of Hemingford Road, both sides, with No. 43 at the corner of Sedgwick
// Street and the sheds behind. Kerbs beside No. 43 are in places/plans/narrowStreets.ts, cars and
// lamps in w4678146.ts and w53195539.ts, its railings in places/plans/philipCorner.ts.
//
// Measured: outlines, eaves, ridges, stacks and the rooms behind come from the Environment Agency
// 1 m height survey flown on 11 December 2019. It has the north side up to 2.5 m further east
// than the map, so each rear room is given to the house it fits.
//
// Seen: Nos. 51A, 53 and 55 and the gable of 57, Nos. 61 to 77, Nos. 76 and 78 and No. 43 in
// pictures named 2 and 4 September 2021 on the pages for 63, 82 and 43 St Philip's Road at
// https://capturingcambridge.org/romsey/st-philips-road/, Nos. 65 to 71 also in
// https://www.geograph.org.uk/photo/6298552 and Nos. 89 and 91 in
// https://www.geograph.org.uk/photo/6298548 (both 17 October 2019).
//
// Estimates: the fronts of Nos. 47, 49, 51, 57, 85, 87 and 80 to 86, the bay of 89, most door
// colours, all rear windows, and the walls, doors and finish of every shed.
//
// The last three houses before the former shop at 49 Vinery
// Road. Rooflines and rear wings come from the Environment Agency 1 m height
// survey. The front follows
// https://www.geograph.org.uk/photo/6298548 (17 October 2019): white bays,
// one pair of sashes above each, no window over the doors, and the middle
// house painted pale yellow. The doors of 93 and 95 stand side by side. That of
// 95A and all of the rear are estimates.
const brown = 'gault:#a29376'

const dark = 'gault:#746651'
const gault = 'gault:#b9a673'
const pale = 'gault:#cbb98c'
const pink = 'gault:#c2a27c'
const red = 'brick:#7f4b3d'
const cream = '#e8e1cf'
const head = 'render:#eceae3'
const stone = 'render:#d2c4a4'
const black = '#26282a'

const pair: HomeOptions['upperWindows'] = [
  [0.24, 0.78, 1],
  [0.72, 0.78, 1],
]
const twin: HomeOptions['lower'] = [[0.68, 1.3, 2]]
type Yard = Exclude<NonNullable<HomeOptions['yard']>, false>
const yard: Yard = { deep: 13, kind: 'fence', gate: 'none' }
/**
 * Cream panels of 61 and 63 from one opening to the next, cut like teeth in every third course on the
 * sides that meet a window. Metres from the door end of a front of the given width.
 */
const teeth = (wide: number, ...spans: [from: number, to: number, last?: boolean][]): HomeOptions['patches'] =>
  spans.flatMap(([from, to, last]) =>
    Array.from({ length: 8 }, (_, i): NonNullable<HomeOptions['patches']>[number] => {
      const bite = i % 2 ? 0.11 : 0.22,
        l = from + bite,
        r = last ? to : to - bite,
        y = 3.7 + i * 0.225
      return [(l + r) / 2 / wide, r - l, y, y + 0.225, 'render:#e8e1cf']
    })
  )
/** White stone bay and heads on a brick front. */
const whiteBay = {
  lintel: head,
  sill: '#eceae3',
  porch: 'none',
  panes: [1, 1],
  gutter: black,
  upperWindows: pair,
  // Wide stone piers between the sashes, as at 51A, 53, 75 and 91
  bay: { paint: '#f0efea', pier: 0.24 },
} satisfies HomeChange

// Nos. 79, 81 and 83 share the same buff brick and red courses. The single upper sash is
// above the door. The paired sashes sit over the bay. Heights estimated from the front
// photograph in Bush & Co's No. 81 listing, undated, viewed 27 December 2026.
// https://www.onthemarket.com/details/17570438/#/photos/1
const pairedFronts = {
  wall: 'gault:#c6af7c:#beaf91:0.65',
  dentil: red,
  band: 'brick:#994533:#9d684c:0.78',
  bandAt: [2.66, 2.91, 3.52, 5.55, 5.79],
  bandHigh: 0.09,
  bandOn: 'front',
  upperWindows: [
    [0.19, 0.84, 1],
    [0.68, 1.84, 2],
  ],
  doorStyle: 'tall',
} satisfies HomeChange

export default {
  tarmac: true,
  // A van stood here in 2019. The place and the car are illustrative.
  parking: [[0, 5.6, -1.88, 1]],
  homes: [
    // The corner of Sedgwick Street. Dark brick with red courses, a white bay under its own slates
    // and iron railings.
    {
      ...whiteBay,
      type: 'stoneBayRow',
      edge: 3,
      eaves: 5.8,
      ridge: 8.1,
      wall: 'gault:#7d6d53',
      motif: true,
      band: 'brick:#9a4f3b',
      bandAt: [3.02, 4.5],
      bandHigh: 0.08,
      bandOn: 'front',
      dentil: 'brick:#9a4f3b',
      cogged: 'eaves',
      bay: { top: 'hip', paint: '#f0efea', base: 'gault:#7d6d53', wide: 2.3 },
      panes: [2, 1],
      garden: 'paved',
      homes: [
        [
          'w430813480',
          'R',
          {
            paint: black,
            stack: 'none',
            walls: { right: {} },
            outrigger: { two: 2.5, one: 2, side: 'right' },
          },
        ],
      ],
    },

    // North side, odd numbers. 47 stands on its own with a room under a ridge that runs back.
    {
      type: 'infill',
      edge: 5,
      eaves: 6.2,
      ridge: 8.6,
      depth: 7.6,
      ridges: 'across',
      wall: 'gault:#bfa77c',
      cover: 'concrete:#5d504b',
      garden: 'open',
      drive: 'full',
      homes: [
        [
          'w134019864',
          'L',
          {
            paint: '#33453f',
            doorStyle: 'half',
            lower: [[0.66, 1.7, 3]],
            upperWindows: [
              [0.27, 1, 2],
              [0.72, 1.2, 2],
            ],
            gableWindows: [[0.5, 0.8, 1]],
            walls: { left: {}, right: { upper: [[0.4, 0.6, 1]] } },
            rear: [
              [2.8, [5.2, 6.2, 'gable']],
              [9, 2.8],
            ],
          },
        ],
      ],
    },
    // 49 to 53. The first three are pink and yellow brick with a stone bay, 53 stands 0.6 m
    // further forward and is nearly black in front.
    {
      ...whiteBay,
      type: 'stoneBayRow',
      edge: 3,
      eaves: 5.9,
      ridge: 8.2,
      depth: 8.2,
      wall: pink,
      lintel: stone,
      sill: '#cdbf9f',
      motif: true,
      dentil: pink,
      cogged: 'eaves',
      bay: { wide: 2.3, pier: 0.3, roundels: true, paint: '#d2c4a4', base: pink },
      stackRows: 1,
      pots: 4,
      potColour: '#cbb68e',
      gardenWall: 'gault:#b69c78',
      yard: { ...yard, deep: 16 },
      homes: [
        [
          'w134020939',
          'LRLL',
          {
            at: [5, 10, 15],
            each: {
              0: {
                setBack: 0.6,
                paint: '#e6e4dc',
                stack: 'none',
                walls: { left: {} },
                outrigger: { two: 3, one: 1.5, side: 'right', wide: 3.4 },
              },
              1: {
                setBack: 0.6,
                paint: '#5e2f2b',
                stack: 'none',
                outrigger: { two: 2.6, one: 2.8, side: 'left', wide: 2.5 },
              },
              2: {
                setBack: 0.6,
                band: 'brick:#a5503f',
                bandAt: [3.75, 4.55],
                bandHigh: 0.22,
                bandOn: 'front',
                paint: '#1f3a38',
                stack: 'both',
                bins: true,
                gardenWall: 'gault:#b69c78',
                outrigger: { two: 5, one: 1, side: 'right', wide: 3.4 },
              },
              3: {
                wall: dark,
                sides: gault,
                lintel: head,
                sill: '#eceae3',
                dentil: dark,
                porch: 'recess',
                stepColour: '#e4e2da',
                paint: '#e6e4dc',
                bay: { top: 'hip', roundels: false, paint: '#f0efea', base: dark },
                stack: 'none',
                gardenWall: 'brick:#7b4a40',
                walls: { right: {} },
                outrigger: { one: 2.4, side: 'left' },
              },
            },
          },
        ],
      ],
    },
    // 55, low and pale, stands back behind a yellow brick wall.
    {
      ...whiteBay,
      type: 'stoneBayRow',
      edge: 5,
      eaves: 5.3,
      ridge: 7.6,
      depth: 7.7,
      wall: pale,
      sides: dark,
      trim: '#eceae3',
      gutter: '#2b2f38',
      bay: { top: 'hip', paint: '#f0efea', base: pale, wide: 2.2 },
      gardenWall: 'gault:#c3ad7c',
      yard,
      homes: [
        [
          'w134020929',
          'L',
          {
            paint: '#3f6f73',
            heads: [2.4, 4.7],
            upperWindows: [
              [0.3, 0.66, 1],
              [0.76, 0.66, 1],
            ],
            stack: 'left',
            stackWall: dark,
            pots: 2,
            walls: { left: {}, right: {} },
            rear: [4, 5.2, 'gable'],
          },
        ],
      ],
    },
    // 57. Only its brown rendered end wall is seen, above the roof of 55.
    {
      type: 'lintelRow',
      edge: 5,
      eaves: 6,
      ridge: 8.1,
      depth: 7.2,
      wall: brown,
      sides: 'render:#a08468',
      lintel: head,
      sill: '#eceae3',
      panes: [1, 1],
      gutter: black,
      upperWindows: pair,
      lower: twin,
      stackRows: 1,
      pots: 3,
      potColour: '#cbb68e',
      yard: { ...yard, deep: 14 },
      homes: [['w134020941', 'L', { paint: '#6b7f74', walls: { left: {} }, rear: 2.5 }]],
    },
    // 61 and 63, one red house front with cream panels between toothed bricks.
    {
      type: 'gaultBay',
      edge: 5,
      eaves: 6.2,
      ridge: 8.5,
      depth: 7.7,
      wall: red,
      sides: red,
      cover: 'plain:#4a3f3a',
      crest: '#4a3f3a',
      trim: '#2f2b29',
      gutter: black,
      frame: '#f0ede4',
      jambs: red,
      dentil: red,
      lintel: 'render:#e8e1cf',
      sill: cream,
      doorLintel: true,
      hood: 'plain:#7c332b',
      bay: { top: 'hip', wide: 2.15, lights: 1, pier: 0.28, base: red, paint: cream, at: 0.68 },
      upperWindows: [
        [0.17, 0.78, 1],
        [0.68, 1.3, 2],
      ],
      heads: [2.5, 5.45],
      tall: [1.65, 1.75],
      doorStyle: 'tall',
      stackWall: red,
      pots: 6,
      potColour: '#9a4632',
      garden: 'rail',
      piers: 'cap',
      gardenWall: red,
      divider: 'wall',
      footway: 4.66,
      homes: [
        [
          'w134020930',
          'R',
          {
            paint: '#26363f',
            patches: teeth(4.4, [1.14, 2.34], [3.64, 4.2, true]),
            stack: 'none',
            railFoot: 0.4,
            walls: { left: {} },
            rear: 2.5,
          },
        ],
        [
          'w134020940',
          'L',
          {
            paint: '#8e1f26',
            patches: teeth(4.78, [1.2, 2.6], [3.9, 4.55, true]),
            stack: 'far',
            footway: 3.8,
            railFoot: 0.55,
            rear: [5.4, 6.8, 'shed'],
          },
        ],
      ],
    },
    // 65. Painted above, and a buff brick front below that comes forward under red tiles.
    {
      type: 'gaultBay',
      edge: 3,
      eaves: 5.8,
      ridge: 8.2,
      depth: 8,
      wall: 'painted:#cdc3ab',
      sides: gault,
      dentil: 'painted:#cdc3ab',
      lintel: head,
      sill: '#b99a6c',
      gutter: black,
      bay: false,
      doorStyle: 'none',
      glazing: 'mixed',
      lower: [],
      upperWindows: [
        [0.3, 0.78, 1],
        [0.76, 0.78, 1],
      ],
      tall: [1.35, 1.35],
      pots: 0,
      stackWall: gault,
      garden: 'wall',
      gardenWall: 'gault:#bb9c74',
      piers: 'cap',
      footway: 4.66,
      homes: [
        [
          'w134020933',
          'L',
          {
            bins: true,
            add: [
              {
                at: [0.08, 4.42, -0.72, 0],
                wing: {
                  eaves: 2.35,
                  ridge: 3.05,
                  roof: 'lean',
                  wall: 'gault:#bf9d72',
                  cover: 'plain:#8a4032',
                  paint: '#8fa08e',
                  walls: { front: { door: 0.26, lower: [[0.72, 1.5, 2]] }, left: {}, right: {} },
                },
              },
              { at: [0.7, 4.5, 8.1, 12.4], wing: { eaves: 5.3, wall: gault } },
            ],
            fences: [['hedge', [2, -0.9], [4.3, -0.9], 1.05]],
          },
        ],
      ],
    },
    // 69 to 73. The dark boarded box in the gap beside 69 belongs to 67, which has no outline.
    {
      type: 'lintelRow',
      edge: 3,
      eaves: 6.05,
      ridge: 8,
      depth: 7.6,
      wall: dark,
      sides: 'gault:#8f8062',
      lintel: head,
      sill: '#eceae3',
      dentil: dark,
      cogged: 'eaves',
      panes: [1, 1],
      gutter: black,
      upperWindows: pair,
      lower: twin,
      stackRows: 1,
      pots: 4,
      garden: 'wall',
      yard,
      homes: [
        [
          'w134020934',
          'LRL',
          {
            each: {
              0: {
                doorStyle: 'fan',
                paint: '#e9e8e2',
                stack: 'right',
                potColour: '#3a3633',
                gardenWall: 'gault:#b3966c',
                garden: 'rail',
                railFoot: 0.55,
                piers: 'cap',
                walls: { left: {} },
                add: [
                  {
                    at: [-2.2, -0.04, 5, 9.5],
                    wing: {
                      eaves: 5.3,
                      wall: 'board:#5a544d',
                      trim: '#2f2c2a',
                      walls: { front: {}, left: {} },
                    },
                  },
                  { at: [0, 2.6, 7.6, 9.7], wing: [3.6, 4.2, 'shed'] },
                ],
                fences: [['fence', [-2.2, 0.3], [-0.02, 0.3], 2, '#3a3531']],
              },
              1: {
                coat: 'painted:#e4dcc0',
                paint: '#a3262b',
                stack: 'none',
                gardenWall: 'brick:#8f4c3c',
                outrigger: { one: 2.1, wide: 3, side: 'right', low: 3.7 },
              },
              2: {
                paint: '#e9e8e2',
                stack: 'right',
                potColour: '#9a4632',
                garden: 'rail',
                railFoot: 0.45,
                gardenWall: 'gault:#b3966c',
                walls: { right: {} },
                outrigger: { one: 2.1, wide: 2.8, side: 'left', low: 3.7 },
              },
            },
          },
        ],
      ],
    },
    // 75 to 91, nine houses under one roof, most with a white bay. 89 is painted white. 91 is
    // broader, with red bricks under the eaves, keystones and a round door.
    {
      ...whiteBay,
      type: 'stoneBayRow',
      edge: 3,
      eaves: 6.1,
      ridge: 7.9,
      depth: 7.6,
      wall: dark,
      sides: gault,
      dentil: dark,
      cogged: 'eaves',
      bay: { paint: '#f0efea', wide: 2.15 },
      stackRows: 1,
      pots: 5,
      potColour: '#a5452f',
      gardenWall: 'brick:#7b4a40',
      yard,
      homes: [
        [
          'w134020935',
          'RLRLRLLRL',
          {
            at: [4.85, 9.7, 14.6, 19.5, 24.5, 29.5, 34.7, 40.6],
            each: {
              0: {
                paint: '#5b3a2c',
                stack: 'none',
                walls: { left: {} },
                outrigger: { two: 3, one: 4 },
              },
              1: { paint: '#e6e4dc', stack: 'far', garden: 'privet', outrigger: { two: 3, one: 4 } },
              // Nos. 79 and 81. Red paths, privet on the left and a shared brick pier.
              // Street View, September 2020, looking north-east. The later listing above shows
              // low ironwork too. Its attachment, wall heights and tile pattern are estimates.
              // https://www.google.com/maps/@?api=1&map_action=pano&pano=l2FBvnIXA8e8Gki7UHOOdA&heading=47&pitch=-18
              2: {
                ...pairedFronts,
                paint: '#a71d25',
                stack: 'none',
                garden: 'privet',
                gardenWall: brown,
                paving: 'tiles',
                outrigger: { two: 3, one: 3 },
              },
              3: {
                ...pairedFronts,
                paint: '#454b58',
                garden: 'rail',
                railFoot: 0.49,
                gardenWall: 'gault:#b3966c',
                paving: 'tiles',
                fences: [
                  ['rail', [0, 0], [0, -0.66], 0.86],
                  ['wall', [0, -0.66], [0, -0.9], 0.96],
                ],
                outrigger: { two: 3, one: 3 },
              },
              4: {
                ...pairedFronts,
                paint: '#648eac',
                stack: 'none',
                garden: 'rail',
                railFoot: 0.49,
                gardenWall: 'gault:#b3966c',
                outrigger: { two: 3.5 },
              },
              5: { paint: '#e6e4dc', stack: 'far', outrigger: { two: 3.5 } },
              6: {
                wall: 'gault:#94845f',
                dentil: 'gault:#94845f',
                paint: '#3e5266',
                garden: 'privet',
                outrigger: { two: 2.5, one: 3, wide: 2.4 },
              },
              7: {
                coat: 'painted:#e8e8e4',
                paint: black,
                doorStyle: 'half',
                stack: 'none',
                upperWindows: [
                  [0.2, 0.95, 1],
                  [0.7, 1.05, 1],
                ],
                garden: 'rail',
                railFoot: 0.45,
                gardenWall: 'brick:#b0543c',
                piers: 'cap',
                outrigger: { two: 3, one: 4, wide: 3.4 },
              },
              8: {
                wall: gault,
                dentil: 'brick:#a5503f',
                arch: 'flared',
                keys: true,
                porch: 'round',
                ring: head,
                keystone: '#f0efea',
                imposts: '#f0efea',
                reveals: '#f0efea',
                paint: black,
                door: 1.1,
                bay: { at: 0.74, wide: 2.4, lights: 2, base: gault },
                upperWindows: [
                  [0.2, 0.86, 1],
                  [0.72, 1.3, 2],
                ],
                plaque: [0.45, 4.75, 0.62, 0.5],
                roofLights: [0.52],
                stackBand: 'brick:#a5503f',
                garden: 'rail',
                railFoot: 0.12,
                gardenWall: gault,
                piers: 'cap',
                walls: { right: {} },
                outrigger: { two: 3, one: 4, wide: 3.6 },
              },
            },
          },
        ],
      ],
    },

    // South side, even numbers. 78 and 76, nearly black brick, two white bays with sunk panels and
    // one white head over both doors.
    {
      ...whiteBay,
      type: 'stoneBayRow',
      edge: 1,
      eaves: 6,
      ridge: 8.2,
      wall: 'gault:#7a6b52',
      dentil: 'gault:#7a6b52',
      cogged: 'eaves',
      cover: 'concrete:#4c4846',
      crest: '#4d4546',
      doorLintel: true,
      bay: { paint: '#f0efea', base: 'gault:#7a6b52', wide: 2.3, moulded: true },
      stackRows: 1,
      pots: 3,
      potColour: '#8f3a2c',
      gardenWall: 'brick:#5f4d43',
      yard: { ...yard, deep: 12 },
      homes: [
        [
          'w430040997',
          'R',
          {
            paint: '#a3262b',
            stack: 'none',
            walls: { left: {} },
            outrigger: [
              { side: 'left', one: 2.4 },
              { side: 'right', two: 3, one: 1 },
            ],
          },
        ],
        [
          'w134022907',
          'L',
          {
            paint: '#2d5f8f',
            stack: 'door',
            walls: { right: {} },
            outrigger: { two: 3.5, one: 1 },
          },
        ],
      ],
    },
    // 86 to 80, no photograph. One line of ridges, broad rooms behind, the one of 84 as high as the
    // house.
    {
      type: 'lintelRow',
      eaves: 5.8,
      ridge: 7.95,
      depth: 7.5,
      wall: brown,
      lintel: head,
      sill: '#eceae3',
      panes: [1, 1],
      gutter: black,
      upperWindows: pair,
      lower: twin,
      garden: 'paved',
      yard: { ...yard, deep: 14 },
      homes: [
        [
          'w1507376477',
          'R',
          {
            edge: 3,
            paint: '#33453f',
            stack: 'none',
            walls: { left: {} },
            rear: [5, 6.1, 'shed'],
          },
        ],
        [
          'w134022926',
          'L',
          {
            edge: 1,
            coat: 'painted:#e6e0cc',
            paint: '#26384d',
            ridgeAt: 3.75,
            rearEaves: 7.65,
            rear: [
              [5, 7.6],
              [9, 3.3],
            ],
            yard: false,
          },
        ],
        [
          'w1507376475',
          'R',
          {
            edge: 5,
            wall: dark,
            paint: '#5e2f2b',
            stack: 'none',
            rear: [
              [4.4, [5, 6.1, 'shed']],
              [9, 3.7],
            ],
            yard: false,
          },
        ],
        [
          'w1507376476',
          'L',
          { edge: 1, wall: gault, paint: '#e6e4dc', walls: { right: {} }, rear: [5, 6.1, 'shed'] },
        ],
      ],
    },

    // 93 to 95A.
    {
      type: 'gaultBay',
      edge: 5,
      eaves: 6.1,
      ridge: 7.8,
      depth: 7.6,
      wall: brown,
      sides: brown,
      stackWall: brown,
      bay: { top: 'parapet', lights: 2, base: 'render:#eceae3', paint: '#eceae3' },
      upperWindows: [[0.7, 1.35, 2]],
      lintel: 'render:#e9e6dc',
      sill: '#e9e6dc',
      garden: 'wall',
      footway: 4.68,
      homes: [
        // Clipped hedge in front of 93 only. The mapped strip is narrower than the
        // hedge, which stands close against the bay.
        [
          'w1504752037',
          'R',
          {
            garden: 'open',
            fences: [['hedge', [-0.75, -0.6], [3.6, -0.7], 1.3]],
            stack: 'door',
            walls: { left: {} },
            rear: [5.4, 6.7, 'shed'],
          },
        ],
        ['w1504752038', 'L', { stack: 'both', wall: 'render:#d6d1a4', rear: [5.4, 6.7, 'shed'] }],
        ['w1504752039', 'R', { rear: [5, 6.3, 'gable'] }],
      ],
    },
    { type: 'garage', edge: 3, homes: [['w1504752040', 'C', { eaves: 2.6, ridge: 2.6 }]] },

    // Sheds and garages in the gardens, all known from the height survey only. The smallest are
    // drawn up to 0.5 m larger than on the map.
    {
      type: 'shed',
      homes: [
        ['w1504752021', 'C', { edge: 3, eaves: 2.3, ridge: 2.8 }],
        ['w1504752022', 'C', { edge: 0, eaves: 2.2, ridge: 2.9 }],
        ['w1504752025', 'C', { edge: 3, roof: 'hip', eaves: 1.9, ridge: 2.2 }],
        ['w1504752023', 'C', { edge: 0, ridges: 'along', eaves: 1.9, ridge: 2.2, wall: 'board:#7b7466' }],
        ['w1504752024', 'C', { edge: 3, stretch: [0, 0, 0.3, 0.1], eaves: 1.9, ridge: 2.2 }],
        ['w1504751985', 'C', { edge: 0, eaves: 2.05, ridge: 2.3, wall: 'board:#5a5f58' }],
        ['w1504751984', 'C', { edge: 0, stretch: [0, 0, 0.1, 0.5], eaves: 1.9, ridge: 2.2 }],
        ['w1504751990', 'C', { edge: 0, eaves: 1.9, ridge: 2.2 }],
        ['w1504751989', 'C', { edge: 0, eaves: 2, ridge: 2.4 }],
        ['w1504751988', 'C', { edge: 0, eaves: 2.4, ridge: 3.4, wall: 'board:#6a6253' }],
        ['w1504751987', 'C', { edge: 1, stretch: [0.1, 0.1, 0.55, 0.55], eaves: 1.9, ridge: 2.2 }],
        ['w1507376478', 'C', { edge: 1, stretch: [0, 0, 0, 0.1], eaves: 1.9, ridge: 2.2 }],
        ['w1507376484', 'C', { edge: 0, stretch: [0.15, 0.15, 0.2, 0.25], eaves: 1.9, ridge: 2.2 }],
        ['w1507376481', 'C', { edge: 1, eaves: 1.8, ridge: 2.7 }],
        ['w1507376486', 'C', { edge: 1, ridges: 'across', eaves: 1.8, ridge: 2.6 }],
      ],
    },
    {
      type: 'garage',
      wall: gault,
      trim: '#8d8a83',
      gutter: '#4b4c4c',
      homes: [
        ['w1504752026', 'C', { edge: 2, ridges: 'across', eaves: 2.6, ridge: 3.2, cover: 'felt:#4d4a46' }],
        // Beside the drive west of 76.
        ['w1504751982', 'C', { edge: 1, side: 2.4, eaves: 2.4, ridge: 2.4, paint: '#5b6a62' }],
        [
          'w1504751983',
          'C',
          { edge: 1, ridges: 'across', eaves: 2.9, ridge: 4.1, cover: 'slate:#66686c', paint: '#4b5a55' },
        ],
      ],
    },
  ],
} satisfies StreetStudy
