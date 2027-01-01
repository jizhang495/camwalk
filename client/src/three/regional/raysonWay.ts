import type { HomeRow, HomeChange, Wing } from './homeTypes'
import { green, rendered } from './galfridRoad'
import { chalk } from './whitehillRoad'

// Rayson Way and Norton Close, D07. Fit the 1 m Environment Agency
// last-return surface to the terrain, flight P_10771, 11 December 2019.
// The centres of twelve ridges on Rayson Way place the returns 1.49 m
// east and 0.60 m north of the outlines. Keep the mapped walls. The
// studies identify the photographed doors and the inferred neighbours.
type Front = Omit<HomeRow, 'homes'>

// Rayson Way has flats behind each of the long fronts. Use the
// same slab, tall side light and casements as at 24 Rawlyn Road.
// A second entrance is visible in the side wall of 16a.
export const flats = {
  ...green,
  edge: 0,
  wall: 'brick:#b47750:#d7ac7e:0.38',
  eaves: 5.19,
  ridge: 8.04,
  door: 4.94,
  cover: 'concrete:#846b57',
  trim: '#e2dfd4',
  lower: [
    [0.264, 1.06, 2, 2.18, 1.03],
    [0.581, 0.48, 1, 2.16, 1.93],
    [0.8, 2.31, 3],
  ],
  upperWindows: [
    [0.27, 1.05, 2, 4.91, 0.89],
    [0.525, 0.86, 2],
    [0.805, 2.28, 3],
  ],
  porchSize: [2.12, 0.75],
  porchAt: 0.53,
  pipe: '#3d362d',
  hood: '#ddd9ca',
  garden: 'picket',
  pickets: '#948164',
  footway: 6.34,
  walls: {
    left: {
      lower: [
        [0.75, 1.51, 3, 2.1, 0.78],
        [0.415, 0.47, 1, 3.18, 1.36],
      ],
      upper: [[0.75, 1.52, 3, 4.94, 0.81]],
    },
    right: {
      lower: [
        [0.24, 1.37, 3, 2.19, 0.77],
        [0.597, 0.47, 1, 3.15, 1.36],
      ],
      upper: [[0.24, 1.41, 3, 4.91, 0.78]],
    },
  },
} satisfies Front

export const chalkPair = {
  ...rendered,
  edge: 0,
  roof: 'hip',
  eaves: 5.14,
  ridge: 7.52,
  cover: 'concrete:#736455',
  crest: '#6a5848',
  overhang: 0.19,
  trim: chalk,
  pipe: '#d0cfc7',
  plinth: 'painted:#77746c',
  wall: 'render:#efeee9',
  paint: chalk,
  upperWindows: [
    [0.248, 1.13, 2],
    [0.656, 1.96, 3],
  ],
  lower: [[0.655, 2.09, 3]],
  porchSize: [1.96, 0.65],
  garden: 'open',
  drive: 'front',
  paving: 'concrete',
} satisfies Front

// Flat-roofed links between the hipped houses. The gaps vary from
// 4.4 to 4.9 m. Leave a narrow side gate beside each store.
export function link(left: number, right: number, facade: number, depth: number, wing: Wing): HomeChange {
  return { add: [{ at: [left, right, facade, depth], wing }] }
}
export function garage(left: number, right: number, paint: `#${string}` = chalk): HomeChange {
  return link(left, right, 0.13, 5.58, {
    roof: 'flat',
    eaves: 2.51,
    garage: true,
    paint,
    trim: '#69615a',
    walls: { left: {}, right: {} },
  })
}
export function store(left: number, right: number, paint: `#${string}`): HomeChange {
  return link(left, right, 0.31, 5.62, {
    roof: 'flat',
    eaves: 2.53,
    trim: '#655d53',
    paint,
    walls: { front: { door: 0.28, lower: [[0.71, 0.76, 2, 2.19, 0.94]] }, left: {}, right: {} },
  })
}
