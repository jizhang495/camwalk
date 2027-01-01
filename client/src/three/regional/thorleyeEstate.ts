import type { HomeChange, HomeRow } from './homeTypes'
import { slab } from './stanesfieldRoad'
import { chalk, red } from './whitehillRoad'

// D07 B445. The EA flight P_10771 on 11 December 2019 shows narrow
// ridges at around 7.3 m above the terrain, often with a second, lower
// one behind a single-storey room. The photographs in the four studies
// anchor doors, finishes and the treatment of the front gardens. Unseen
// details follow other members of the same group. All homes are private.
type Front = Omit<HomeRow, 'homes'>
type Additions = NonNullable<HomeChange['add']>
const blue = '#29416a'

export const maisonette = {
  ...slab,
  wall: 'brick:#b26b51:#89533f:0.27',
  cover: 'concrete:#61564a',
  trim: '#675a4f',
  eaves: 5.18,
  ridge: 7.53,
  heads: [2.26, 4.89],
  tall: [1.51, 1.23],
  lower: [[0.742, 1.53, 2]],
  upperWindows: [
    [0.285, 0.98, 2],
    [0.742, 1.53, 2],
  ],
  door: 1.68,
  doorStyle: 'tall',
  stepColour: '#923e31',
  porchSize: [1.93, 0.72],
  hood: '#beb29f',
  porchPaint: chalk,
  glazing: 'top',
  stackHigh: 1.04,
  stackLong: 0.81,
  garden: 'open',
  paving: 'concrete',
  walls: { left: {}, right: {} },
} satisfies Front

// Each outer flat has a low return with a door facing the passage,
// then a narrower two-storey wing set back nearly three metres. The
// handed pair uses the same roof line on both sides of the green.
export function endRooms(end: number, depth: number): Additions {
  const left = end ? end - 0.01 : -1.38
  const right = end ? end + 1.38 : 0.01
  return [
    {
      at: [left, right, 0.02, 2.91],
      wing: {
        eaves: 2.73,
        roof: 'flat',
        trim: '#645b52',
        paint: blue,
        walls: { front: {}, [end ? 'right' : 'left']: { door: 0.57 } },
      },
    },
    {
      at: [left, right, 2.91, depth],
      wing: {
        eaves: 4.83,
        ridge: 6.31,
        roof: 'gable',
        walls: { front: {}, left: {}, right: {} },
      },
    },
  ]
}

// Brick stores across the passage. Width and depth are from the 1 m
// survey. Where the little high window is visible it faces the green.
export function sheds(left: number, right: number, front: number, back: number): Additions {
  return [
    {
      at: [left, right, front, back],
      wing: {
        roof: 'flat',
        eaves: 2.39,
        trim: '#645c52',
        wall: red,
        paint: blue,
        walls: {
          front: { lower: [[0.51, 0.58, 1, 2.04, 1.11]] },
          left: { door: 0.33 },
          right: { door: 0.68 },
        },
      },
    },
  ]
}
