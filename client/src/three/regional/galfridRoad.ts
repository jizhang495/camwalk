import type { HomeChange, HomeRow } from './homeTypes'
import { slab, twoLights } from './stanesfieldRoad'
import { chalk, red } from './whitehillRoad'

// D07. Ridges, gaps and low returns use the 1 m EA last-return surface
// above the terrain, flight P_10771, 11 December 2019. The views cited
// in the street studies establish the visible details of each group.
// Colours further along a row and rear openings are estimates.
type Front = Omit<HomeRow, 'homes'>

// The two lights over two ground-floor casements and the side stair
// window also occur on Stanesfield Road. The hood at 16 is tiled.
export const casements = {
  ...twoLights,
  eaves: 4.99,
  ridge: 7.38,
  heads: [2.22, 4.78],
  tall: [1.23, 1.02],
  porch: 'lean',
  porchSize: [1.87, 0.76],
  hood: 'plain:#89553b',
  trim: '#eee9da',
  door: 1.54,
  doorStyle: 'tall',
  bins: false,
} satisfies Front

// The rendered pairs at 41–43 and 33–35 share a narrow upper
// casement above the door and broad lights at the party wall.
export const rendered = {
  ...slab,
  eaves: 5.06,
  ridge: 7.55,
  wall: 'render:#efece3',
  sill: '#e0dbc9',
  plinth: 'painted:#363331',
  heads: [2.25, 4.86],
  tall: [1.43, 1.1],
  lower: [[0.666, 1.97, 3]],
  upperWindows: [
    [0.25, 1.01, 2],
    [0.666, 1.94, 3],
  ],
  door: 1.49,
  hood: '#c6beb2',
  porchPaint: chalk,
  bins: false,
} satisfies Front

// Along the east side of the green each of the longer fronts has
// a short slab over a door and a tall light beside it.
export const green = {
  ...slab,
  edge: 3,
  eaves: 5.18,
  ridge: 8,
  wall: red,
  cover: 'concrete:#79675b',
  heads: [2.18, 4.89],
  tall: [1.45, 1.12],
  lower: [
    [0.265, 1.02, 2, 2.18, 0.99],
    [0.575, 0.47, 1, 2.14, 1.92],
    [0.822, 2.36, 3],
  ],
  upperWindows: [
    [0.27, 0.97, 2, 4.92, 0.87],
    [0.531, 0.96, 1],
    [0.81, 2.31, 3],
  ],
  door: 5.03,
  doorStyle: 'tall',
  porchSize: [2.31, 0.68],
  porchAt: 0.531,
  hood: '#d9d9d3',
  paint: chalk,
  stackLong: 1.28,
  bins: false,
  walls: {
    left: { upper: [[0.71, 1.07, 2]] },
    right: { lower: [[0.25, 0.95, 2, 2.19, 0.88]], upper: [[0.21, 0.91, 2]] },
  },
} satisfies Front

// West of the green, narrower transverse roofs cross the common
// ridge at either end of each pair. The lower bay windows
// stand slightly proud of the gables. The door is at the inner corner.
export const flats = {
  ...slab,
  edge: 1,
  eaves: 5.09,
  ridge: 7.54,
  wall: 'gault:#e0c9a3:#c9ad82:0.34',
  cover: 'plain:#83624e',
  stack: 'none',
  door: 6.38,
  porch: 'recess',
  porchSize: [1.19, 0.65],
  paint: chalk,
  tall: [1.12, 1.02],
  lower: [[0.815, 1.99, 3]],
  upperWindows: [[0.803, 1.89, 3]],
  bins: false,
} satisfies Front

export function endGable(right: boolean, width: number): HomeChange {
  const inner = 4.69
  return {
    main: right ? [0, inner] : [width - inner, width],
    side: {
      roof: 'cross',
      eaves: 5.09,
      ridge: 7.57,
      walls: {
        front: {
          lower: [[0.5, 2.59, 3, 2.24, 1.37]],
          upper: [[0.5, 2.03, 3, 4.77, 1.18]],
        },
        [right ? 'right' : 'left']: { door: 0.56 },
      },
    },
  }
}
