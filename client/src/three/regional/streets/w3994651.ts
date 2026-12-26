import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Belvoir Road. Manhattan Drive has its own file, w3994652.ts, and 6 and 49 are models of their own.
// The limes, the lines on the road, the pillar box and a fence are in places/belvoirRoad.ts.
//
// Measured: eaves, ridges, depths, rear wings and box lofts, from the Environment Agency
// 1 m height survey flown on 11 December 2019. It lies about a metre beside the mapped
// outlines, which are kept.
// Seen: 1 to 13 in https://www.geograph.org.uk/photo/4839839 (25 February 2016), 25 to 29
// and 34 to 40 in https://www.geograph.org.uk/photo/6026762 (13 December 2015), and 17,
// 23, 25, 28 to 32 and 34 to 38 in https://www.geograph.org.uk/photo/1458216 (25 August
// 2009). 8 and 10 in https://www.rightmove.co.uk/properties/147046925 (2024), 1 in
// https://www.rightmove.co.uk/properties/172959374 (March 2026), and 34 and 36 in
// https://www.rightmove.co.uk/properties/152578382 (September 2024), all for looking only.
// 19 and 21 follow the council report 12/1096/FUL. The De Freville Conservation Area
// Appraisal of May 2020 describes the rest: buff brick with red dressings, plainer than
// the neighbouring roads, slate roofs with terracotta crests, low walls and hedges
// (https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf).
// Estimates: the fronts of 2, 4, 15, 20 to 26 on the even side, 31, 33, 35, and 37 to 50 without
// 38 and 40, door sides where no picture shows them, door colours and most front gardens.
type Piece = NonNullable<HomeChange['add']>[number]
/** Rooms behind the main roof: left, right, front and back, then the low and high side of their roof. */
const wing = (
  at: Piece['at'],
  eaves: number,
  ridge?: number,
  roof: 'shed' | 'gable' | 'lean' | 'hip' = 'shed'
): Piece => ({
  at,
  wing: ridge ? [eaves, ridge, roof] : eaves,
})
/** Loft box behind the ridge. */
const box = (at: Piece['at'], top: number): Piece => ({ at, wing: { eaves: top, wall: 'tile:#54565a' } })

const slates = 'slate:#605e5b'
const red = 'brick:#94604c'
const gault = 'gault:#b9a985'
/** Greyer than their blank end walls. Two narrow sashes share one pier, each under its own red arch. */
const arched: HomeChange = {
  wall: 'gault:#b5a680',
  sides: 'gault:#c6b88f',
  stackWall: 'gault:#b7a985',
  stackBand: 'gault:#b7a985',
  stackHigh: 1.7,
  stackLong: 1.8,
  cover: slates,
  outrigger: false,
  rear: false,
  band: red,
  bandAt: [3.68],
  dentil: red,
  cogged: 'none',
  heads: [2.42, 5.36],
  tall: [1.65, 1.6],
  lower: [
    [0.52, 0.56, 1],
    [0.7, 0.56, 1],
  ],
  upperWindows: [
    [0.26, 0.66, 1],
    [0.74, 0.66, 1],
  ],
}
/** The villas on the west side: a low stone bay under its own slates and two single sashes above. */
const villa: HomeChange = {
  wall: gault,
  stackWall: gault,
  stackBand: gault,
  cover: slates,
  rear: false,
  side: false,
  bandAt: [3.55],
  lintel: 'render:#d5c6a2',
  bay: { top: 'hip', lights: 1, pier: 0.24, wide: 2.4, out: 0.7, moulded: false },
  upperWindows: [
    [0.28, 0.8, 1],
    [0.72, 0.8, 1],
  ],
}
/** Red bays and flat red heads on the east side. */
const redBay: HomeChange = {
  wall: gault,
  stackWall: gault,
  stackBand: gault,
  stackHigh: 1.6,
  cover: slates,
  outrigger: false,
  rear: false,
  side: false,
  divider: 'hedge',
  arch: 'gauged',
  bandAt: [3.6],
  heads: [2.42, 5.1],
  tall: [1.65, 1.5],
  upperWindows: [
    [0.24, 0.7, 1],
    [0.7, 0.7, 1],
  ],
}
const terrace: HomeChange = {
  wall: gault,
  stackWall: gault,
  stackBand: gault,
  cover: slates,
  outrigger: false,
  rear: false,
  side: false,
}
export default {
  footway: 2.3,
  tarmac: true,
  // The poles beside 13 and before 17, the lamp with the round sign between 27 and 29 and the one
  // before 38 are seen, within a few metres, and so is the one between 1 and 3. The other two are
  // estimates.
  posts: [
    [0, 1, 80.8, 'pole'],
    [1, 1, 20.5, 'pole'],
    [0, -1, 20, 'lamp'],
    [0, 1, 53.4, 'lamp'],
    [1, 1, 31.5, 'lamp'],
    [1, 1, 61.6, 'limit'],
    [1, -1, 64, 'lamp'],
  ],
  // Where the survey caught them, as far as they fit between the kerbs.
  parking: [
    [0, 18.8, 1.9, 3],
    [0, 24.5, 1.9, 6],
    [0, 30.2, 1.9, 1],
    [0, 54.5, 1.9, 2],
    [0, 60.4, 1.9, 4],
    [0, 78.8, 1.9, 0],
    [0, 89.6, 1.9, 6],
    [0, 22.5, -1.9, 4],
    [0, 32.2, -1.9, 0],
    [0, 48, -1.9, 5],
    [0, 72, -1.9, 2],
    [1, 19.2, 1.9, 1],
    [1, 28.6, 1.9, 4],
    [1, 35.2, 1.9, 7],
    [1, 49.6, 1.9, 2],
    [1, 56.4, 1.9, 0],
    [1, 15.8, -1.9, 6],
    [1, 48.6, -1.9, 3],
    [1, 54.6, -1.9, 1],
    [1, 61.4, -1.9, 4],
    [1, 68.8, -1.9, 2],
    [1, 80.6, -1.9, 5],
  ],
  homes: [
    // 13 to 1, one build of seven. Doors and rear wings stand in pairs, the broad stacks between them.
    // The survey shows a box loft on each. 1 has newer slates and larger windows.
    {
      type: 'redArchRow',
      ...arched,
      eaves: 5.8,
      ridge: 8.55,
      depth: 7.3,
      footway: 5.6,
      garden: 'wall',
      gardenWall: 'gault:#b7a37a',
      divider: 'hedge',
      loft: ['box', 'light'],
      roofLights: [0.3, 0.7],
      homes: [
        [
          'w578669566',
          'R',
          {
            edge: 2,
            add: [wing([2, 4.3, 7.3, 11.2], 5.1, 6.6), wing([1.6, 4.3, 11.2, 15.5], 2.8, 3.4)],
          },
        ],
        [
          'w578669567',
          'L',
          {
            edge: 0,
            roofLights: [0.5],
            add: [
              wing([0, 2.4, 7.3, 11.2], 4.9, 6.6),
              wing([2.4, 3.8, 7.3, 11.2], 3.1),
              wing([0, 3.8, 11.2, 15.5], 2.8, 3.4),
            ],
          },
        ],
        [
          'w578669568',
          'R',
          { edge: 2, add: [wing([2, 4.2, 7.3, 11], 4.7, 6.5), wing([2, 4.2, 11, 15], 2.6, 3.3)] },
        ],
        [
          'w578669570',
          'L',
          { edge: 0, add: [wing([0, 2.6, 7.3, 11], 4.7, 6.5), wing([0, 2.6, 11, 15.6], 2.7, 3.4)] },
        ],
        [
          'w578669571',
          'R',
          { edge: 2, add: [wing([1.8, 4.3, 7.3, 11.2], 4.9, 6.5), wing([1.6, 4.3, 11.2, 15.3], 2.5, 2.9)] },
        ],
        [
          'w578669572',
          'L',
          {
            edge: 0,
            roofLights: [0.5],
            add: [wing([0, 2.4, 7.3, 11], 4.8, 6.3), wing([0, 1.6, 11, 11.9], 2.5)],
          },
        ],
        [
          'w578669573',
          'R',
          {
            edge: 0,
            loft: ['box'],
            cover: 'slate:#66696f',
            paint: '#b3202a',
            doorStyle: 'stained',
            garden: 'open',
            bins: false,
            upperWindows: [
              [0.26, 0.82, 1],
              [0.74, 0.82, 1],
            ],
            add: [
              wing([1.3, 4.2, 7.3, 10.3], 4.6, 5.9),
              wing([0, 1.3, 7.3, 10.3], 3),
              wing([0, 4.2, 10.3, 15], 2.7, 3.5, 'lean'),
            ],
          },
        ],
      ],
    },
    // 15, on the corner of Aylestone Road. It stands two metres behind its outline and its ridge turns
    // back over the whole width.
    {
      type: 'battlementVilla',
      ...villa,
      edge: 0,
      eaves: 5.7,
      ridge: 8.5,
      footway: 5.6,
      bay: { lights: 1, pier: 0.26, wide: 2.5 },
      homes: [
        [
          'w170216448',
          'R',
          {
            setBack: 2.1,
            depth: 10,
            rear: [5.3, 8.4, 'gable'],
            walls: {
              right: {
                lower: [
                  [0.3, 0.85, 1],
                  [0.7, 0.85, 1],
                ],
                upper: [
                  [0.3, 0.8, 1],
                  [0.7, 0.8, 1],
                ],
              },
            },
            garden: 'privet',
          },
        ],
      ],
    },
    // 17, with a stack of four pale pots and one small dormer.
    {
      type: 'battlementVilla',
      ...villa,
      edge: 0,
      eaves: 5.9,
      ridge: 8.8,
      depth: 8,
      footway: 5.6,
      bay: { lights: 1, pier: 0.26, wide: 2.4 },
      homes: [
        [
          'w170216477',
          'R',
          {
            pots: 4,
            loft: ['box'],
            dormers: [{ at: 0.3, wide: 1.2, roof: 'gable', wall: 'board:#e6e5de' }],
            add: [
              wing([1.9, 6, 8, 11.5], 5, 6.9),
              wing([0, 6, 11.5, 15.4], 3.4),
              wing([2.6, 6, 15.4, 16.4], 2.7),
            ],
            garden: 'wall',
          },
        ],
      ],
    },
    // 21 and 19, a pair of bungalows. The report of 2012 describes the gable and the wide dormer of 21.
    {
      type: 'bungalow',
      eaves: 2.8,
      ridge: 6.2,
      depth: 8.4,
      rear: false,
      side: false,
      footway: 5.6,
      wall: 'brick:#8c5f4d',
      cover: 'plain:#7a5140',
      lower: [
        [0.42, 0.9, 1],
        [0.76, 1.9, 3],
      ],
      stack: 'door',
      pots: 4,
      garden: 'wall',
      gardenWall: 'brick:#8c5f4d',
      drive: 'none',
      homes: [
        [
          'w179755584',
          'R',
          {
            edge: 0,
            roof: 'gable',
            add: [
              { at: [0.3, 6.1, 4.3, 7.9], wing: { eaves: 6, wall: 'board:#dedbd0' } },
              wing([0, 3.4, 8.4, 12.5], 2.7, 4, 'hip'),
              wing([3.4, 5.6, 8.4, 11.2], 2.6, 2.9, 'lean'),
            ],
          },
        ],
        [
          'w170216440',
          'L',
          {
            edge: 2,
            roof: 'hip',
            add: [wing([3, 7.2, 8.4, 13.2], 2.6, 4.1, 'hip'), wing([0, 2, 8.4, 10.2], 2.4)],
          },
        ],
      ],
    },
    // 23, with a low bay at its south end and two narrow sashes.
    {
      type: 'redBayRow',
      ...redBay,
      edge: 2,
      eaves: 5.7,
      ridge: 8.1,
      depth: 8.1,
      footway: 5.6,
      homes: [
        [
          'w170216392',
          'R',
          {
            crested: true,
            add: [
              wing([2.2, 5.9, 8.1, 12], 4.6, 5.7, 'lean'),
              wing([2.2, 5.9, 12, 14.6], 3),
              wing([0, 2.2, 10.2, 13.6], 2.6),
            ],
          },
        ],
      ],
    },
    // 25, one broad red gable to the street among the gault fronts. The two-storey roof runs seven
    // metres past the mapped outline. The survey smooths its ridge to 7.9 m and the photograph shows it higher.
    {
      type: 'gabledVilla',
      edge: 0,
      eaves: 6,
      ridge: 8.6,
      depth: 12,
      ridges: 'each',
      roof: 'gable',
      footway: 5.6,
      wall: 'brick:#9a5442',
      sides: gault,
      cover: 'slate:#66686c',
      band: 'render:#d5c6a2',
      bandAt: [3.15],
      gables: [],
      finial: '#a4523c',
      trim: '#a4523c',
      lintel: 'render:#d5c6a2',
      bay: { storeys: 1, top: 'parapet', shape: 'canted', paint: '#d8c59c', wide: 2.7 },
      upperWindows: [
        [0.28, 0.85, 1],
        [0.72, 0.85, 1],
      ],
      stackWall: gault,
      homes: [
        [
          'w170216410',
          'L',
          {
            stack: 'middle',
            pots: 4,
            add: [wing([0, 5.6, 12, 16.4], 5.3, 8.4, 'gable'), wing([0, 3.4, 16.4, 17.6], 2.7)],
            garden: 'wall',
          },
        ],
      ],
    },
    // 27 to 33, gault villas with their gables to the side and long rooms behind. 27 has its stone painted white.
    {
      type: 'battlementVilla',
      ...villa,
      edge: 4,
      eaves: 5.7,
      ridge: 8.5,
      depth: 8.3,
      footway: 5.6,
      homes: [
        [
          'w170216417',
          'R',
          {
            bay: { paint: '#eeece4', base: 'render:#eeece4' },
            lintel: 'render:#eeece4',
            sill: '#eeece4',
            keys: true,
            add: [wing([2, 5.6, 8.3, 14.7], 4.9, 6.7, 'gable'), wing([-0.6, 3.2, 14.7, 19.3], 2.7, 3.7, 'hip')],
          },
        ],
        [
          'w170216397',
          'R',
          {
            garden: 'rail',
            add: [wing([1.4, 5.4, 8.3, 14.9], 4.8, 6.8, 'gable'), wing([-1.6, 1.4, 14.8, 21.2], 3)],
          },
        ],
        [
          'w170216399',
          'R',
          {
            loft: ['box'],
            add: [wing([0.8, 5.2, 8.3, 15.3], 5.2, 7), wing([0, 5.2, 15.3, 21.4], 3.2)],
          },
        ],
        [
          'w170216423',
          'R',
          {
            edge: 2,
            setBack: 0.7,
            depth: 8.8,
            garden: 'privet',
            bay: { wide: 2.2 },
            add: [wing([0, 4.3, 8.8, 14], 5.3, 6.7, 'gable'), wing([0, 4.7, 14, 16.2], 3.2)],
          },
        ],
      ],
    },
    // 35, a narrow bungalow. Its ridge runs back from a hip over the street to a gable.
    {
      type: 'bungalow',
      edge: 0,
      eaves: 3,
      ridge: 5.4,
      depth: 18.2,
      ridges: 'each',
      roof: ['hip', 'gable'],
      footway: 5.6,
      wall: 'render:#ddd6c4',
      cover: 'plain:#75503f',
      door: 1,
      porch: 'hood',
      lower: [[0.66, 2, 3]],
      garden: 'wall',
      drive: 'none',
      homes: [['w170216407', 'R']],
    },
    // 39 and 37, a pair with one gable over the rooms behind both.
    {
      type: 'battlementVilla',
      ...villa,
      eaves: 5.8,
      ridge: 8.4,
      depth: 8.4,
      footway: 5.6,
      bay: { lights: 1, pier: 0.24, wide: 2.3 },
      homes: [
        [
          'w179755587',
          'R',
          { edge: 2, add: [wing([1.5, 4.4, 8.4, 13.2], 4.8, 7), wing([0, 1.5, 9.2, 13.6], 2.6)] },
        ],
        [
          'w170216420',
          'L',
          { edge: 0, add: [wing([0, 3.7, 8.4, 12.9], 4.8, 7), wing([0, 3.7, 12.9, 14.7], 3)] },
        ],
      ],
    },
    // 41, beside the lane.
    {
      type: 'battlementVilla',
      ...villa,
      edge: 2,
      eaves: 5.8,
      ridge: 8.8,
      depth: 8.7,
      plot: 4,
      homes: [
        [
          'w170216457',
          'R',
          {
            loft: ['box'],
            add: [wing([1.9, 6, 8.7, 12.3], 4.3, 6.6), wing([2, 6, 12.3, 21.3], 2.8, 4)],
          },
        ],
      ],
    },
    // 43, across the head of the lane.
    {
      type: 'battlementVilla',
      ...villa,
      road: 'w926055890',
      edge: 2,
      eaves: 5.7,
      ridge: 8.5,
      depth: 8.5,
      bay: { lights: 1, pier: 0.26, wide: 2.5 },
      garden: 'privet',
      plot: 3,
      homes: [
        [
          'w170216471',
          'R',
          { add: [wing([-0.1, 6.1, 8.5, 15.8], 4.9, 7.3, 'gable'), wing([-2.3, -0.1, 11.2, 16.2], 4.4, 5.6)] },
        ],
      ],
    },
    // 2 and 4, two villas side by side with a narrow way between them. No picture shows their fronts.
    // The survey shows both ridges, the wide loft of 4 and the lower gables behind.
    {
      type: 'battlementVilla',
      ...villa,
      edge: 4,
      eaves: 5.7,
      ridge: 8.8,
      depth: 7.6,
      footway: 5.6,
      garden: 'wall',
      gardenWall: gault,
      homes: [
        [
          'w170216401',
          'RL',
          {
            at: [6.9],
            each: {
              0: {
                main: [0, 6.1],
                add: [
                  wing([1.6, 6.1, 7.6, 11.7], 5.4, 7, 'gable'),
                  wing([1.6, 6.1, 11.7, 14], 2.3, 2.9, 'lean'),
                ],
              },
              1: {
                main: [0.8, 5.49],
                loft: ['box'],
                garden: 'privet',
                add: [wing([1.2, 4.6, 7.6, 14.2], 4.6, 5.6, 'gable'), wing([4.6, 5.49, 7.6, 12.4], 2.7)],
              },
            },
          },
        ],
      ],
    },
    // 8 in dark brick with stone dressings below a steep slate storey with two windows, and its white
    // painted neighbours, seen in https://www.rightmove.co.uk/properties/147046925 (2024, for looking
    // only). The last third has a bay and no door on the street.
    {
      type: 'stoneBayRow',
      ...terrace,
      edge: 8,
      depth: 7.3,
      footway: 5.6,
      garden: 'wall',
      gardenWall: gault,
      divider: 'hedge',
      homes: [
        [
          'w170216460',
          'RLR',
          {
            at: [6.4, 11],
            each: {
              0: {
                wall: 'gault:#8b7c62',
                sides: 'gault:#b7a37a',
                eaves: 5.7,
                ridge: 8.8,
                knee: [2.5, 0.55],
                ridgeAt: 3.6,
                rearEaves: 6.6,
                upstand: '#a08f6c',
                dormers: [
                  [0.28, 0.72, 1],
                  [0.72, 0.72, 1],
                ],
                dormerWall: 'tile:#4c4f54',
                stack: 'far',
                lintel: 'render:#ddcfae',
                bay: { paint: '#d8c59c', moulded: true },
                upperWindows: [
                  [0.24, 0.72, 1],
                  [0.7, 0.85, 1],
                ],
                add: [wing([3.4, 6.4, 7.3, 14.6], 5.2, 6.4), wing([1.2, 3.4, 7.3, 12], 3.4)],
              },
              1: {
                eaves: 5.6,
                ridge: 7.9,
                coat: 'painted:#e9e6dc',
                lintel: 'render:#e9e6dc',
                bay: {
                  top: 'hip',
                  lights: 1,
                  wide: 2.2,
                  out: 0.7,
                  moulded: false,
                  paint: '#e4e1d6',
                  base: 'render:#e4e1d6',
                },
                stack: 'door',
                garden: 'privet',
                upperWindows: [
                  [0.17, 0.7, 1],
                  [0.58, 0.6, 1],
                  [0.8, 0.6, 1],
                ],
                add: [wing([0, 2.2, 7.3, 14.6], 5.2, 6.4), wing([2.2, 4.6, 10.6, 14.6], 3)],
              },
              2: {
                eaves: 5.6,
                ridge: 7.9,
                coat: 'painted:#e9e6dc',
                sides: 'gault:#b7a37a',
                lintel: 'render:#e9e6dc',
                doorStyle: 'none',
                stack: 'none',
                bay: {
                  top: 'hip',
                  lights: 1,
                  wide: 2,
                  out: 0.7,
                  at: 0.5,
                  moulded: false,
                  paint: '#e4e1d6',
                  base: 'render:#e4e1d6',
                },
                upperWindows: [
                  [0.36, 0.6, 1],
                  [0.7, 0.6, 1],
                ],
              },
            },
          },
        ],
      ],
    },
    // 16 and 18, hipped all round with one stack in the middle, later than their neighbours.
    {
      type: 'tiledSemi',
      edge: 4,
      eaves: 5.3,
      ridge: 8.5,
      depth: 7.8,
      rear: false,
      side: false,
      footway: 5.6,
      garden: 'wall',
      gardenWall: 'brick:#8c5f4d',
      divider: 'hedge',
      drive: 'none',
      screen: false,
      homes: [
        [
          'w170216408',
          'LR',
          {
            at: [6.8],
            each: {
              0: { main: [0.7, 6.8], add: [wing([0.8, 6.2, 7.8, 12.3], 3.2)] },
              1: { main: [0, 6.1], loft: ['box'], add: [wing([0, 6, 7.8, 10], 2.9)] },
            },
          },
        ],
      ],
    },
    // 20 and 22. One gable covers the rooms behind both.
    {
      type: 'redBayRow',
      ...redBay,
      edge: 6,
      eaves: 5.8,
      ridge: 8.3,
      depth: 7.6,
      footway: 5.6,
      homes: [
        [
          'w170216416',
          'RL',
          {
            each: {
              0: { loft: ['box'], add: [wing([2.4, 4.9, 7.6, 13.3], 5.3, 7.4)] },
              1: { garden: 'privet', add: [wing([0, 2.7, 7.6, 13.3], 5, 7.4)] },
            },
          },
        ],
      ],
    },
    // 24, narrow and alone, with a full-width loft.
    {
      type: 'redBayRow',
      ...redBay,
      edge: 2,
      eaves: 5.9,
      ridge: 8.7,
      depth: 8.2,
      footway: 5.6,
      homes: [
        [
          'w170216409',
          'L',
          {
            loft: ['box'],
            add: [wing([0.7, 4.8, 8.2, 11], 5, 6.7, 'gable'), wing([0.4, 5.7, 11, 15.6], 2.4, 3.4, 'lean')],
          },
        ],
      ],
    },
    // 26a and 26, plain and without bays. The roof falls further behind than in front.
    {
      type: 'lintelRow',
      ...terrace,
      edge: 6,
      eaves: 5.6,
      ridge: 8.3,
      depth: 9.2,
      ridgeAt: 4.3,
      rearEaves: 5.6,
      footway: 5.6,
      garden: 'wall',
      divider: 'hedge',
      homes: [
        [
          'w170216446',
          'RL',
          {
            each: {
              0: { add: [wing([0, 5, 9.2, 10.4], 5)] },
              1: {
                garden: 'hedge',
                add: [
                  wing([-0.4, 3.1, 9.2, 11.1], 4.4, 5.4, 'lean'),
                  wing([-0.4, 3.1, 11.1, 14], 2.1, 3, 'lean'),
                ],
              },
            },
          },
        ],
      ],
    },
    // 28 to 32, four homes in one outline. The second has two slated dormers and 32 a tall bay in white.
    {
      type: 'stoneBayRow',
      ...terrace,
      edge: 10,
      eaves: 5.7,
      ridge: 8.4,
      depth: 8,
      footway: 5.6,
      band: red,
      bandAt: [3.6],
      bandOn: 'front',
      dentil: red,
      stackHigh: 1.6,
      loft: ['box'],
      bay: { paint: '#d8c59c' },
      upperWindows: [
        [0.24, 0.75, 1],
        [0.7, 0.85, 1],
      ],
      homes: [
        [
          'w170216391',
          'RLRL',
          {
            each: {
              0: {
                garden: 'privet',
                add: [wing([2.4, 5, 8, 10.8], 5, 6.5), wing([1.4, 5, 10.8, 16.6], 2.3, 3.7, 'lean')],
              },
              1: {
                garden: 'hedge',
                dormers: [
                  { at: 0.36, wide: 1.1, roof: 'gable' },
                  { at: 0.74, wide: 1.1, roof: 'gable' },
                ],
                add: [wing([0, 3.1, 8, 10.8], 5, 6.5), wing([0, 4.6, 10.8, 16.6], 2.3, 3.7, 'lean')],
              },
              2: {
                garden: 'privet',
                add: [wing([1.9, 5, 8, 10.8], 4.8, 6.8), wing([1.1, 5, 10.8, 16.6], 2.3, 3.7, 'lean')],
              },
              3: {
                coat: 'painted:#ece9e0',
                bay: {
                  storeys: 2,
                  top: 'flat',
                  lights: 3,
                  paint: '#eeece4',
                  base: 'render:#eeece4',
                  apron: 'render:#eeece4',
                },
                upperWindows: [[0.2, 0.75, 1]],
                add: [wing([0, 3.7, 8, 10.8], 5, 6.8), wing([0, 3.7, 10.8, 14.7], 2.3, 3.5, 'lean')],
              },
            },
          },
        ],
      ],
    },
    // 34 to 40, one build of four. 38 is rendered and 40 has no bay, but a tall window and a white dormer.
    {
      type: 'redBayRow',
      ...redBay,
      eaves: 5.6,
      ridge: 8.2,
      depth: 8.2,
      footway: 5.6,
      cogged: 'eaves',
      homes: [
        [
          'w579045576',
          'R',
          {
            edge: 4,
            wall: 'gault:#a99b82',
            sides: gault,
            paint: '#dcd3b4',
            divider: 'wall',
            bay: { base: 'gault:#a99b82' },
            add: [wing([2.2, 5, 8.2, 11.3], 4.4, 6.7), wing([2.2, 5, 11.3, 14.2], 2.6, 3.6, 'lean')],
          },
        ],
        [
          'w579045579',
          'L',
          {
            edge: 4,
            wall: 'gault:#a99b82',
            sides: gault,
            paint: '#8fb0cf',
            bay: { base: 'gault:#a99b82' },
            add: [
              // Dark boarded gable behind the ridge, seen over it from the street.
              {
                at: [0.6, 4.3, 4.3, 8.2],
                wing: { eaves: 7.7, ridge: 9, roof: 'gable', wall: 'board:#4d4a47', trim: '#a4523c' },
              },
              wing([0, 3.6, 8.2, 11.4], 4.8, 7),
              wing([0, 4.3, 11.4, 14], 2.8, 4.6, 'lean'),
            ],
          },
        ],
        [
          'w579045583',
          'R',
          {
            edge: 4,
            coat: 'render:#e6ddc4',
            bay: { brick: 'render:#e6ddc4', base: 'render:#e6ddc4' },
            garden: 'hedge',
            add: [wing([2.3, 5.5, 8.2, 11.6], 4.4, 6.5), wing([1.5, 5.5, 11.6, 14.4], 3.4, 5, 'lean')],
          },
        ],
        [
          'w579045587',
          'L',
          {
            edge: 2,
            bay: false,
            lower: [[0.74, 1.25, 2, 2.5, 2.4]],
            lintel: 'gault:#c3a56c',
            bandAt: [3.6, 5.02],
            // The copper hedge is in places/belvoirRoad.ts.
            garden: 'open',
            loft: ['box'],
            dormers: [{ at: 0.56, wide: 1.7, lights: 1, roof: 'gable', wall: 'board:#ecebe5' }],
            add: [
              wing([0, 4.2, 8.2, 13.4], 4.6, 7),
              wing([4.2, 6.1, 8.2, 13.4], 2.7),
              wing([0, 6.1, 13.4, 19.4], 2.5),
            ],
          },
        ],
      ],
    },
    // 42, higher than the rest of Weston Terrace, with a bay seen at the edge of the picture of 2015.
    {
      type: 'redBayRow',
      ...redBay,
      edge: 4,
      eaves: 5.6,
      ridge: 8.3,
      depth: 8,
      footway: 5.6,
      homes: [
        [
          'w579045591',
          'R',
          {
            loft: ['box'],
            add: [
              wing([2.5, 5.8, 8, 11.1], 3.9, 5.3, 'lean'),
              wing([0, 2.5, 8, 12], 2.4),
              wing([2.5, 5.8, 11.1, 12.2], 2.2),
            ],
          },
        ],
      ],
    },
    // 44 to 50, a lower and shallower roof. 50 is double fronted.
    {
      type: 'redArchRow',
      ...terrace,
      eaves: 5.5,
      ridge: 7.7,
      depth: 7.2,
      footway: 5.6,
      garden: 'wall',
      divider: 'hedge',
      upperWindows: [
        [0.24, 0.72, 1],
        [0.7, 0.85, 1],
      ],
      homes: [
        [
          'w579045593',
          'L',
          { edge: 4, add: [wing([0, 3.2, 7.2, 10.2], 4.2, 5.4, 'lean'), wing([0, 3.2, 10.2, 11.9], 2.2)] },
        ],
        [
          'w579045598',
          'R',
          {
            edge: 4,
            garden: 'privet',
            add: [wing([1.6, 4.9, 7.2, 9.9], 4, 5.3, 'lean'), wing([1.2, 4.9, 9.9, 13.5], 2.2, 3, 'lean')],
          },
        ],
        [
          'w579045602',
          'L',
          {
            edge: 2,
            loft: ['box'],
            add: [wing([0, 3.5, 7.2, 10.2], 4.1, 5.3, 'lean'), wing([0, 4.2, 10.2, 13.2], 2.3, 3.1, 'lean')],
          },
        ],
        [
          'w579045606',
          'C',
          {
            edge: 6,
            roof: ['gable', 'half'],
            lower: [
              [0.2, 1.02, 1],
              [0.8, 1.02, 1],
            ],
            upperWindows: [
              [0.2, 0.85, 1],
              [0.5, 0.7, 1],
              [0.8, 0.85, 1],
            ],
            add: [box([1.2, 4.6, 3.8, 6.9], 7.4), wing([0.8, 5.4, 7.2, 10.2], 2.3, 3.6, 'lean')],
          },
        ],
      ],
    },
    // 47 and 45, a pair of 1927 which looks up the road.
    {
      type: 'tallBaySemi',
      road: 'w3994651',
      eaves: 5.4,
      ridge: 8.8,
      depth: 9,
      rear: false,
      wall: 'render:#dfd9c8',
      stack: 'door',
      plot: 5,
      garden: 'wall',
      drive: 'none',
      screen: false,
      homes: [
        [
          'w179755586',
          'R',
          { edge: 4, main: [0.7, 7.6], side: false, add: [wing([0, 4.6, 9, 11.4], 2.5, 3.4, 'lean')] },
        ],
        [
          'w170216412',
          'L',
          {
            edge: 5,
            main: [0, 8.3],
            bay: { at: 0.59 },
            upperWindows: [[0.13, 0.95, 1]],
            side: 2.8,
            // Keeps the doorstep, which the ground lifts here, within reach of the solid wall.
            setBack: 0.03,
            add: [wing([0.2, 7.8, 9, 12.8], 2.6, 3.9, 'lean')],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
