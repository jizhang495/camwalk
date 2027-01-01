import type { HomeChange, HomeRow } from './homeTypes'
import { chalk, pair, red, terrace } from './whitehillRoad'

// Stanesfield Road and Close, D07 B423 and B445. This part of the
// 1950s estate has low slab hoods and pairs of windows in the narrow
// fronts. The three long terraces have shared entrances and end stacks.
// Heights are estimated from the 1 m EA DSM above DTM (P_10771,
// 11 December 2019) and from the door heights in the photographs.
// Neighbouring pairs supply the unseen sides, rear details and colours.
type Front = Omit<HomeRow, 'homes'>

export const slab = {
  ...pair,
  eaves: 5.1,
  ridge: 7.57,
  crest: '#604f42',
  trim: '#ded9ca',
  door: 1.49,
  porch: 'hood',
  porchSize: [1.78, 0.69],
  hood: '#9b8a70',
  screen: false,
  paint: chalk,
  heads: [2.25, 4.88],
  tall: [1.32, 1.04],
  lower: [[0.676, 1.98, 3]],
  upperWindows: [
    [0.223, 1.09, 2],
    [0.519, 1.01, 2],
    [0.793, 1.05, 2],
  ],
  glazing: 'top',
  stackHigh: 0.86,
  stackLong: 0.75,
  sideLight: false,
  garden: 'open',
  drive: 'none',
  walls: {
    left: { upper: [[0.48, 0.51, 1, 4.28, 1.02]] },
    right: { upper: [[0.57, 0.51, 1, 4.28, 1.02]] },
  },
} satisfies Front

// At 16–26 and 32–38 the stair window moves to the end gable and
// two slim casements replace the three-light ground-floor opening.
export const twoLights = {
  ...slab,
  wall: red,
  door: 1.67,
  lower: [
    [0.578, 0.98, 2],
    [0.849, 0.97, 2],
  ],
  upperWindows: [
    [0.578, 1.03, 2],
    [0.849, 0.97, 2],
  ],
  walls: {
    left: {
      upper: [
        [0.43, 0.48, 1, 4.25, 1.04],
        [0.855, 0.86, 2],
      ],
    },
    right: {
      upper: [
        [0.145, 0.86, 2],
        [0.57, 0.48, 1, 4.25, 1.04],
      ],
    },
  },
} satisfies Front

export const shortRow = {
  ...terrace,
  edge: 0,
  overhang: 0.14,
  eaves: 5.12,
  ridge: 7.6,
  door: 0.96,
  porchSize: [3.59, 0.76],
  hood: '#806e5c',
  trim: '#e9e7dc',
  heads: [2.24, 4.91],
  tall: [1.39, 1.06],
  upperWindows: [
    [0.191, 1.01, 2],
    [0.617, 2.04, 3],
  ],
  lower: [[0.615, 2.01, 3]],
  glazing: 'top',
  walls: { left: {}, right: {} },
  screen: false,
} satisfies Front

// A low utility room filling part of the gap. A door and a light
// sometimes face the street. Right and left here follow the wall,
// independent of the hand of the house door.
export function utility(
  left: number,
  right: number,
  door: number | undefined,
  light: number | undefined,
  paint: `#${string}` = chalk
): NonNullable<HomeChange['add']> {
  return [
    {
      at: [left, right, 0.1, 3.27],
      wing: {
        roof: 'flat',
        eaves: 2.54,
        wall: 'brick:#a46b50:#c59370:0.33',
        trim: '#786555',
        paint,
        walls: {
          front: { door, lower: light ? [[light, 0.66, 1, 2.12, 0.92]] : [] },
          left: {},
          right: {},
        },
      },
    },
  ]
}
