import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Belgrave Road, from Mill Road to St Philip's Road, both sides, with the sheds behind.
//
// Measured: outlines, eaves, ridges, stacks, raised rear roofs and the rooms behind come from
// the Environment Agency 1 m height survey flown on 11 December 2019. It has Nos. 1 to 7
// about 2.2 m nearer the road than the map, and No. 38 broader than its neighbours.
//
// Seen: https://www.geograph.org.uk/photo/6239868 (17 August 2019) and
// https://www.geograph.org.uk/photo/6927552 (3 October 2020), both from Mill Road, and
// https://www.geograph.org.uk/photo/6298552 (17 October 2019) with Nos. 39 to 45. The bay of
// No. 21 and the row from No. 26 to 38 are also in family pictures of about 1948 at
// https://capturingcambridge.org/romsey/belgrave-road/21-belgrave-road/. In the long view of 2019
// the numbers of the painted fronts were worked out from their angles: white 1, 7, 23 and 25,
// cream 11 and 13, white 10.
//
// Estimates: everything below the upper windows from No. 9 to 35 and from No. 10 to 24, the
// bays of Nos. 18 to 24, all door colours, and which house has which car in front. The archway
// of No. 35 is described in a council report of April 2010 (09/0869/FUL), not seen.

const gault = 'gault:#b9a673'
const dark = 'gault:#94845f'
const brown = 'gault:#a29372'
const red = 'brick:#a5553f'
const white = 'painted:#e8e8e4'
const cream = 'painted:#e9e0bd'
const head = 'render:#eceae3'

/** Two sashes upstairs with the front door and one broad window below. */
const twins: HomeChange = {
  panes: [1, 1],
  upperWindows: [
    [0.27, 0.8, 1],
    [0.72, 0.8, 1],
  ],
  lower: [[0.68, 1.35, 2]],
}
type Yard = Exclude<NonNullable<HomeOptions['yard']>, false>
const yard: Yard = { deep: 12.5, kind: 'fence', gate: 'none' }
const plain: HomeOptions['walls'] = { left: {}, right: {} }

export default {
  tarmac: true,
  footway: 1.65,
  posts: [
    [0, -1, 22.5, 'lamp'],
    [0, 1, 39.3, 'pole'],
    [0, -1, 90.8, 'lamp'],
    [0, 1, 122.4, 'pole'],
  ],
  // Cars stand along both kerbs in all three photographs. The kerbs are in places/plans/belgraveRoad.ts.
  parking: [
    [0, 19.6, -2.65, 6],
    [0, 25.6, -2.1, 3],
    [0, 31.4, -2.06, 0],
    [0, 37.2, -1.93, 1],
    [0, 45.9, -1.92, 2],
    [0, 55.6, -1.92, 5],
    [0, 64.4, -1.92, 0],
    [0, 77.4, -1.92, 6],
    [0, 86.2, -1.92, 4],
    [0, 95, -1.92, 1],
    [0, 103.6, -1.92, 3],
    [0, 126.8, -1.92, 0],
    [0, 135.6, -1.92, 2],
    [0, 41.6, 1.92, 5],
    [0, 50.4, 1.92, 1],
    [0, 60, 1.92, 4],
    [0, 70, 1.92, 0],
    [0, 81.4, 1.92, 3],
    [0, 90.8, 1.92, 6],
    [0, 99.6, 1.92, 2],
    [0, 110, 1.92, 0],
    [0, 131, 1.92, 1],
  ],
  homes: [
    // West side, odd numbers. 1 to 7, four small houses straight on the pavement.
    {
      type: 'redArchRow',
      edge: 0,
      stretch: [0, 0, 2.2],
      eaves: 5.6,
      ridge: 7.8,
      depth: 6.5,
      rear: false,
      wall: gault,
      lintel: red,
      bandAt: [],
      panes: [1, 1],
      door: 0.9,
      lower: [[0.7, 0.85, 1]],
      upperWindows: [[0.5, 0.85, 1]],
      gutter: '#26282a',
      pots: 8,
      yard: { ...yard, deep: 8 },
      homes: [
        [
          'w134022928',
          'RLRL',
          {
            each: {
              0: {
                coat: white,
                walls: { left: {} },
                outrigger: { two: 2.8, one: 1.2, wide: 2.5, roof: 'lean', eaves: 4.1, ridge: 5.4 },
              },
              1: {
                paint: '#e6e4dc',
                outrigger: { two: 2.8, one: 2.6, wide: 2.5, roof: 'lean', eaves: 4.1, ridge: 5.4 },
              },
              2: {
                stack: 'none',
                paint: '#26282a',
                outrigger: { two: 2.8, one: 2, wide: 2.5, roof: 'lean', eaves: 4.1, ridge: 5.4 },
              },
              3: {
                coat: white,
                paint: '#e6e4dc',
                walls: { right: {} },
                outrigger: { two: 2.8, one: 1, wide: 2.5, roof: 'lean', eaves: 4.1, ridge: 5.4 },
              },
            },
          },
        ],
      ],
    },
    // 9 to 13, lower, one window on each floor. 11 and 13 are painted.
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.6,
      ridge: 7.45,
      depth: 7.2,
      wall: brown,
      heads: [2.4, 4.95],
      tall: [1.6, 1.5],
      panes: [1, 1],
      gutter: '#26282a',
      yard,
      homes: [
        [
          'w134022923',
          'LRL',
          {
            each: {
              0: {
                paint: '#33453f',
                outrigger: { two: 5.8, wide: 2.9, eaves: 4.8, ridge: 5.6 },
                walls: { left: {} },
              },
              1: {
                coat: cream,
                paint: '#e6e4dc',
                stack: 'none',
                outrigger: { two: 5.9, wide: 2.5, eaves: 4.9, ridge: 5.7 },
              },
              2: {
                coat: cream,
                paint: '#26384d',
                stack: 'none',
                outrigger: { two: 3.2, one: 2.8, wide: 3, eaves: 4.9, ridge: 5.7 },
                walls: { right: {} },
              },
            },
          },
        ],
      ],
    },
    // 15 and 17 stand 1.7 m further back behind shrubs.
    {
      ...twins,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.5,
      ridge: 7.6,
      depth: 7.4,
      rear: false,
      wall: gault,
      lintel: head,
      garden: 'beds',
      yard,
      homes: [
        [
          'w134022916',
          'RL',
          {
            each: {
              0: {
                paint: '#5b3a2c',
                walls: { left: {} },
                outrigger: { two: 3.3, one: 2, wide: 2.8, eaves: 4.7, ridge: 5.7 },
              },
              1: {
                paint: '#33453f',
                walls: { right: {} },
                outrigger: { two: 3.3, one: 1.7, wide: 2.6, eaves: 4.7, ridge: 5.7 },
              },
            },
          },
        ],
      ],
    },
    // 19 and 21, narrow, each with a small stone bay. The lane to the Old Bakery passes the end wall.
    {
      type: 'stoneBayRow',
      edge: 2,
      eaves: 5.3,
      ridge: 7.1,
      depth: 6.7,
      rear: false,
      wall: gault,
      lintel: 'render:#ddd0ae',
      sill: '#ddd0ae',
      plinth: 'brick:#6b5146',
      porch: 'none',
      door: 0.62,
      panes: [2, 1],
      heads: [2.35, 4.75],
      bay: { wide: 1.75, out: 0.55, roundels: true, paint: '#ddd0ae' },
      upperWindows: [[0.58, 0.9, 1]],
      garden: 'beds',
      yard,
      homes: [
        [
          'w134022913',
          'RL',
          {
            each: {
              0: {
                paint: '#26384d',
                walls: { left: {} },
                // The kit would cut this wing short beside the lane.
                add: [{ at: [0.78, 3.48, 6.7, 9.3], wing: [5, 6.3, 'shed'] }],
              },
              1: {
                paint: '#5e2f2b',
                walls: { right: {} },
                outrigger: { two: 2.7, one: 6, wide: 2.7, eaves: 5, ridge: 6.3, low: 2.7, lowRoof: 'flat' },
              },
            },
          },
        ],
      ],
    },
    // 23 and 25, a taller white pair with one dark roof over bays and doors.
    {
      type: 'roofedBayRow',
      edge: 0,
      eaves: 5.7,
      ridge: 7.9,
      depth: 7.1,
      wall: gault,
      coat: white,
      panes: [1, 1],
      gutter: '#26282a',
      upperWindows: twins.upperWindows,
      bay: { wide: 1.9, brick: white, base: white },
      yard,
      homes: [
        [
          'w134022929',
          'R',
          {
            frame: '#7c4631',
            paint: '#6d3d2b',
            sides: white,
            walls: { left: {} },
            outrigger: { two: 5.6, wide: 3.2, eaves: 4.9, ridge: 5.7 },
          },
        ],
        [
          'w430040771',
          'L',
          {
            paint: '#e6e4dc',
            loft: ['box'],
            walls: { right: {} },
            outrigger: { two: 3, one: 2.8, wide: 2.5, eaves: 4.9, ridge: 5.7, low: 2.8 },
          },
        ],
      ],
    },
    // 27 to 31, the first two once called Lincoln Cottages. One roof runs on over 33 and 35.
    {
      ...twins,
      type: 'lintelRow',
      edge: 0,
      eaves: 5.6,
      ridge: 7.5,
      depth: 7.2,
      rear: false,
      wall: 'gault:#c0ae7d',
      lintel: head,
      garden: 'wall',
      yard,
      homes: [
        [
          'w134022919',
          'RLL',
          {
            each: {
              0: {
                paint: '#33453f',
                stack: 'none',
                walls: { left: {} },
                outrigger: { two: 5.6, wide: 2.9, eaves: 4.7, ridge: 5.6 },
              },
              1: { paint: '#26282a', outrigger: { two: 2.9, one: 2.6, wide: 2.8, eaves: 4.7, ridge: 5.6 } },
              2: {
                paint: '#7a2f2b',
                stack: 'none',
                outrigger: { two: 3.4, one: 1.4, wide: 2.7, eaves: 4.6, ridge: 5.5 },
              },
            },
          },
        ],
      ],
    },
    // 33, and 35 with three flats under the same roof. An archway at its right end leads to the
    // yard of the bungalow behind.
    {
      ...twins,
      type: 'lintelRow',
      eaves: 5.6,
      ridge: 7.5,
      wall: brown,
      lintel: head,
      garden: 'wall',
      homes: [
        [
          'w134022896',
          'R',
          {
            edge: 2,
            depth: 6.9,
            rear: false,
            paint: '#3e5266',
            yard,
            outrigger: { two: 3.6, wide: 4, roof: 'lean', eaves: 4.6, ridge: 5.5 },
          },
        ],
        [
          'w134022925',
          'C',
          {
            edge: 0,
            depth: 6.6,
            main: [0, 8.4],
            // Walkers get through the archway only where the outline is not solid. A front set back
            // by a hair makes the kit take the walls as drawn, with the rooms behind named here.
            setBack: 0.01,
            side: false,
            add: [
              { at: [0, 5.5, 6.6, 12.8], wing: [5.6, 7.1, 'gable'] },
              {
                // As deep as the roof it carries on, which shares its ridge with No. 33.
                at: [8.4, 11.1, 0, 6.73],
                wing: {
                  eaves: 5.6,
                  ridge: 7.5,
                  roof: 'hip',
                  open: 2.7,
                  walls: { front: { upper: [[0.5, 0.9, 1]] }, right: {}, rear: { upper: [[0.5, 0.9, 1]] } },
                },
              },
            ],
            outrigger: false,
            door: 4.2,
            lower: [
              [0.12, 0.95, 1],
              [0.26, 0.95, 1],
              [0.52, 0.95, 1],
              [0.67, 0.95, 1],
            ],
            upperWindows: [
              [0.12, 0.85, 1],
              [0.27, 0.85, 1],
              [0.51, 0.85, 1],
              [0.67, 0.85, 1],
            ],
            paint: '#33453f',
            stack: 'none',
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
          },
        ],
      ],
    },
    // 39 to 45, gault with white bays behind a brick wall. Photographed.
    {
      type: 'stoneBayRow',
      edge: 2,
      eaves: 6.1,
      ridge: 8.1,
      depth: 7.5,
      rear: false,
      wall: gault,
      lintel: head,
      sill: '#eceae3',
      dentil: gault,
      cogged: 'eaves',
      porch: 'none',
      panes: [1, 1],
      heads: [2.5, 5.2],
      tall: [1.7, 1.7],
      bay: { wide: 2.3, paint: '#f0efea' },
      upperWindows: [
        [0.24, 0.78, 1],
        [0.72, 0.78, 1],
      ],
      pots: 5,
      potColour: '#b0492f',
      gutter: '#26282a',
      gardenWall: 'brick:#8a5a45',
      yard,
      homes: [
        [
          'w134022921',
          'RLRL',
          {
            each: {
              0: {
                paint: '#26384d',
                stack: 'none',
                walls: { left: {} },
                outrigger: { two: 4, one: 1.4, wide: 3.2, eaves: 5, ridge: 6.7 },
              },
              1: {
                paint: '#e6e4dc',
                loft: ['box'],
                garden: 'privet',
                outrigger: { two: 5.2, one: 1, wide: 3.2, eaves: 5, ridge: 6.7 },
              },
              2: {
                paint: '#33453f',
                stack: 'none',
                outrigger: { two: 4.8, one: 1, wide: 3.6, eaves: 5, ridge: 6.6 },
              },
              3: {
                paint: '#26282a',
                walls: { right: {} },
                outrigger: { two: 3.8, one: 1.2, wide: 3.2, eaves: 5, ridge: 6.6 },
              },
            },
          },
        ],
      ],
    },

    // East side, even numbers. 38, once a grocer's, turns its gable to this road and runs back
    // along St Philip's Road. 36 to 28 are one row, 26 stands half a metre higher.
    {
      ...twins,
      type: 'lintelRow',
      edge: 16,
      eaves: 5.6,
      ridge: 8,
      depth: 7.35,
      rear: false,
      wall: dark,
      lintel: head,
      garden: 'wall',
      gutter: '#26282a',
      yard,
      homes: [
        [
          'w134022930',
          'LLRLRLL',
          {
            at: [7.1, 12, 16.9, 21.75, 26.6, 31.5],
            each: {
              0: {
                ridges: 'each',
                depth: 9.4,
                eaves: 5.5,
                door: 1.1,
                paint: '#e6e4dc',
                lower: [
                  [0.5, 1.35, 2],
                  [0.82, 0.85, 1],
                ],
                upperWindows: [
                  [0.18, 0.8, 1],
                  [0.5, 0.8, 1],
                  [0.82, 0.8, 1],
                ],
                stack: 'middle',
                pots: 4,
                outrigger: false,
                yard: false,
                walls: {
                  left: {
                    lower: [
                      [0.3, 0.9, 1],
                      [0.72, 0.9, 1],
                    ],
                    upper: [
                      [0.3, 0.8, 1],
                      [0.72, 0.8, 1],
                    ],
                  },
                },
                add: [{ at: [2.2, 7.1, 9.4, 11.9], wing: [5.4, 7.4, 'gable'] }],
              },
              1: { paint: '#33453f', outrigger: { two: 4.6, wide: 3.1, eaves: 5, ridge: 5.9 } },
              2: {
                paint: '#26282a',
                stack: 'none',
                outrigger: { two: 4.9, wide: 3.1, eaves: 4.8, ridge: 6.4 },
              },
              3: { paint: '#7a2f2b', outrigger: { two: 3.9, wide: 3.3, eaves: 4.8, ridge: 6.4 } },
              4: {
                paint: '#e6e4dc',
                stack: 'none',
                ridgeAt: 3.7,
                rearEaves: 7.7,
                outrigger: { two: 2.8, wide: 3.6, roof: 'flat', eaves: 7.6 },
              },
              5: {
                paint: '#26384d',
                ridgeAt: 3.7,
                rearEaves: 7.7,
                outrigger: { two: 2.8, wide: 4, roof: 'flat', eaves: 7.6 },
              },
              6: {
                eaves: 6.15,
                ridge: 8.5,
                paint: '#5b3a2c',
                walls: { right: {} },
                // The survey has a tall wing, a low room beside it and an open way along the side of
                // No. 24, which the map builds over. The front stands where it was, to a hair.
                setBack: 0.01,
                outrigger: false,
                add: [
                  { at: [0, 2.8, 7.35, 11.4], wing: [4.9, 6.5, 'shed'] },
                  { at: [2.8, 4.1, 7.35, 10.9], wing: 2.9 },
                ],
              },
            },
          },
        ],
      ],
    },
    // 24 to 18, each on its own with a narrow way between.
    {
      type: 'redBayRow',
      edge: 2,
      eaves: 6,
      ridge: 8.2,
      depth: 7.7,
      wall: brown,
      panes: [1, 1],
      upperWindows: [
        [0.24, 0.8, 1],
        [0.7, 0.9, 1],
      ],
      walls: plain,
      yard,
      homes: [
        [
          'w134022927',
          'L',
          {
            paint: '#33453f',
            loft: ['box'],
            outrigger: { two: 4, one: 2.8, wide: 2.9, roof: 'gable', eaves: 5.3, ridge: 6.4 },
          },
        ],
        [
          'w134022922',
          'L',
          {
            paint: '#26384d',
            loft: ['box'],
            outrigger: { two: 3.9, one: 3.4, wide: 3.2, roof: 'gable', eaves: 5, ridge: 6.1, low: 2.7 },
          },
        ],
        [
          'w134022899',
          'L',
          {
            eaves: 5.7,
            ridge: 7.9,
            paint: '#e6e4dc',
            outrigger: { two: 3.6, one: 1, wide: 3, eaves: 4.6, ridge: 5.6 },
          },
        ],
        [
          'w134022898',
          'L',
          {
            paint: '#7a2f2b',
            loft: ['box'],
            outrigger: { two: 2.8, one: 2.4, side: 'both', roof: 'lean', eaves: 4.4, ridge: 5.7, low: 2.7 },
          },
        ],
      ],
    },
    // 16 to 10, two pairs with white bays. Their name tablets are left blank.
    {
      type: 'stoneBayRow',
      edge: 6,
      eaves: 5.7,
      ridge: 7.95,
      depth: 7.5,
      rear: false,
      wall: brown,
      lintel: head,
      sill: '#eceae3',
      panes: [1, 1],
      bay: { paint: '#eeece4' },
      upperWindows: [
        [0.24, 0.78, 1],
        [0.72, 0.78, 1],
      ],
      yard,
      homes: [
        [
          'w134022905',
          'RL',
          {
            each: {
              0: {
                paint: '#33453f',
                walls: { left: {} },
                plaque: [0.48, 4.1],
                outrigger: { two: 3.4, one: 2, wide: 2.9, eaves: 4.9, ridge: 6.1 },
              },
              1: {
                paint: '#26282a',
                walls: { right: {} },
                plaque: [0.48, 4.1],
                outrigger: { two: 3.4, wide: 2.9, eaves: 4.9, ridge: 6.1 },
              },
            },
          },
        ],
        [
          'w134022924',
          'RL',
          {
            depth: 7.2,
            each: {
              0: {
                paint: '#5e2f2b',
                walls: { left: {} },
                outrigger: { two: 3.4, one: 1.6, wide: 3, eaves: 4.8, ridge: 6.1 },
              },
              1: {
                coat: white,
                paint: '#3e5266',
                walls: { right: {} },
                outrigger: { two: 3.4, one: 1.4, wide: 3, eaves: 4.8, ridge: 6.1 },
              },
            },
          },
        ],
      ],
    },
    // 8 to 2. The brick of 4 is yellower, and a big shrub hides the front of 2.
    {
      ...twins,
      type: 'lintelRow',
      edge: 10,
      eaves: 5.6,
      ridge: 7.95,
      depth: 7.2,
      rear: false,
      wall: dark,
      lintel: head,
      sill: '#eceae3',
      garden: 'wall',
      gutter: '#26282a',
      yard,
      homes: [
        [
          'w134022903',
          'RLRL',
          {
            each: {
              0: {
                paint: '#33453f',
                walls: { left: {} },
                outrigger: { two: 4, wide: 2.9, roof: 'lean', eaves: 3.8, ridge: 5.6 },
              },
              1: {
                paint: '#e6e4dc',
                outrigger: { two: 4, one: 1.4, wide: 3.1, roof: 'lean', eaves: 3.8, ridge: 5.6 },
              },
              2: {
                wall: 'gault:#c2ad72',
                paint: '#e6e4dc',
                stack: 'none',
                loft: ['box'],
                outrigger: { two: 3.5, one: 1.4, wide: 3, eaves: 4.6, ridge: 5.8 },
              },
              3: {
                paint: '#26384d',
                walls: { right: {} },
                outrigger: { two: 3.5, wide: 3, eaves: 4.6, ridge: 5.8 },
                fences: [['hedge', [2.1, -0.85], [4.5, -0.85], 2]],
              },
            },
          },
        ],
      ],
    },

    // Sheds in the gardens and yards, all known from the height survey only. The smallest are
    // drawn up to 0.4 m larger than on the map.
    {
      type: 'shed',
      homes: [
        ['w1504751992', 'C', { edge: 0, ridges: 'across', eaves: 1.8, ridge: 2.7 }],
        ['w1504751991', 'C', { edge: 0, fill: true, eaves: 2, ridge: 2 }],
        ['w1504751993', 'C', { edge: 0, roof: 'hip', stretch: [0, 0, 0, 0.2], eaves: 2.1, ridge: 3 }],
        ['w1504752000', 'C', { edge: 0, ridges: 'across', eaves: 2.4, ridge: 2.8 }],
        ['w1504752001', 'C', { edge: 0, eaves: 1.9, ridge: 2.2 }],
        ['w1504751999', 'C', { edge: 0, ridges: 'across', roof: 'hip', eaves: 2.4, ridge: 2.7 }],
        ['w1504752002', 'C', { edge: 0, roof: 'hip', eaves: 2.1, ridge: 2.9 }],
        ['w1504751998', 'C', { edge: 0, stretch: [0.22, 0.22], eaves: 1.9, ridge: 2.2 }],
        ['w1507376482', 'C', { edge: 2, eaves: 2, ridge: 3.6 }],
        ['w1507376483', 'C', { edge: 2, stretch: [0.15, 0.15], eaves: 1.9, ridge: 1.9 }],
        ['w1507376485', 'C', { edge: 2, stretch: [0, 0, 0, 0.4], eaves: 1.9, ridge: 2.2 }],
        ['w1507376479', 'C', { edge: 2, stretch: [0.23, 0.23], eaves: 1.9, ridge: 2.2 }],
      ],
    },
    {
      type: 'garage',
      wall: gault,
      cover: 'slate:#66686c',
      paint: '#4b5a55',
      homes: [
        // A workshop on the yard behind Mill Road, and one that goes with the Old Bakery.
        ['w1507376480', 'C', { edge: 3, eaves: 3, ridge: 4.1 }],
        ['w1504752003', 'C', { edge: 0, ridges: 'across', eaves: 2.7, ridge: 4.4 }],
      ],
    },
  ],
} satisfies StreetStudy
