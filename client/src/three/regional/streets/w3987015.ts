import type { Home, HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The estate at the east end of Sleaford Street, 50 to 136 and 51 to 77, of about 1988. Two rows
// stand back to back in each block, with one ridge over the wall between them, so every home
// is half a house deep. Their fronts look on lawns and slab paths. ../places/sleafordEstate.ts
// draws the ground, the black gables of the porches and the railings over the flat ones.
//
// Seen in undated photographs with offers of homes, online on 25 December 2026:
// - 104 to 112 from the south and the whole of 94 to 112 from above, https://street.co.uk
//   (112 Sleaford Street): brick, red corners, windows, dormers, porches, the red porch of 110,
//   and flat porches of red brick on the north side
// - 80 to 86 from the south, https://www.zoopla.co.uk (Sleaford Street): the doors of 82 to 86 at
//   their west end, the balcony of 80 over its porch
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019: eaves and
// ridges. The survey has 51 to 61 about 2.5 m farther west and 98 to 108 up to 1.8 m farther
// north than the outlines, which stay where the map has them.
// Estimated: the doors of every home not named above, the windows in the end walls and
// the whole look of 63 to 77, of which no photograph was found. The survey shows their dormers.
const buff = 'gault:#cda971',
  red = 'brick:#a8573f',
  black = '#2f3032',
  steps = '#8f5a49'

const estate = {
  type: 'leanPorch',
  eaves: 5.4,
  ridge: 9,
  depth: 4.7,
  mono: 'rear',
  wall: buff,
  lintel: red,
  upperLintel: buff,
  sill: '#9d5540',
  cover: 'slate:#64635f',
  crest: '#a59a80',
  trim: black,
  gutter: '#40302c',
  pipe: '#4a3530',
  frame: '#2c2928',
  paint: '#282523',
  stepColour: steps,
  overhang: 0.16,
  porch: 'none',
  doorStyle: 'none',
  heads: [2.32, 5.02],
  tall: [1.22, 1.06],
  lower: [[0.72, 1.12, 2]],
  upperWindows: [
    [0.3, 1.12, 2],
    [0.72, 1.12, 2],
  ],
  dormers: [[0.5, 2.55, 3, 7.22, 0.84]],
  dormerRoof: 'gable',
  dormerWall: 'board:#36383a',
  garden: 'none',
} satisfies Partial<HomeRow>

type Side = 'L' | 'R'
type Porch = { flat?: boolean; brick?: HomeRow['wall'] }
/**
 * Brick porch at the door end of a front of this width, with a store beside the door. A flat one
 * carries a balcony before a glazed door.
 */
const porch = (side: Side, wide: number, { flat, brick }: Porch = {}): HomeChange => {
  const from = 0.2,
    to = Math.min(flat ? 2 : 2.25, wide * 0.49)
  const door = flat ? 0.5 : 0.31
  return {
    add: [
      {
        at: side === 'L' ? [from, to, -1, 0] : [wide - to, wide - from, -1, 0],
        wing: {
          eaves: flat ? 2.6 : 2.36,
          ridge: flat ? undefined : 3.06,
          roof: flat ? 'flat' : 'gable',
          wall: brick ?? (flat ? red : buff),
          trim: flat ? '#a8573f' : black,
          paint: '#282523',
          walls: { front: { door: side === 'L' ? door : 1 - door }, left: {}, right: {} },
        },
      },
    ],
    ...(flat && {
      upperWindows: [
        [0.24, 0.95, 1, 4.86, 2.1],
        [0.72, 1.12, 2],
      ],
    }),
  }
}
const home = (id: string, side: Side, wide: number, look?: Porch, change?: HomeChange): Home => [
  id,
  side,
  { ...porch(side, wide, look), ...change },
]
/** End wall with one small window on each floor of the home, or none. */
const blank: HomeRow['walls'] = { left: {}, right: {} }
const flat = { flat: true }

export default {
  homes: [
    // 60 to 50, facing north
    {
      ...estate,
      edge: 1,
      walls: blank,
      homes: [
        home('w48468227', 'R', 4.5),
        home('w48468228', 'R', 4.5),
        home('w48468229', 'R', 4.9),
        home('w48468226', 'R', 4.3),
        home('w48468225', 'R', 4.2),
        home('w48468224', 'R', 4.4),
      ],
    },
    // 92 to 82, facing south
    {
      ...estate,
      edge: 3,
      walls: blank,
      homes: [
        home('w48468238', 'L', 4.3),
        home('w48468239', 'L', 4.3),
        home('w48468240', 'L', 4.4),
        home('w48468241', 'L', 4.9),
        home('w48468242', 'L', 4.5),
        home('w48468243', 'L', 4.6),
      ],
    },
    // 70 to 62, facing north
    {
      ...estate,
      edge: 1,
      walls: { left: { upper: [[0.4, 0.55, 1, 4.9, 0.75]] }, right: {} },
      homes: [
        home('w48468222', 'R', 4.4),
        home('w48468223', 'R', 4.2),
        home('w48468221', 'R', 4.6),
        home('w48468220', 'L', 5.3),
        home('w48468219', 'L', 5.4),
      ],
    },
    // 80 to 72, facing south
    {
      ...estate,
      edge: 3,
      walls: { left: {}, right: { upper: [[0.6, 0.55, 1, 4.9, 0.75]] } },
      homes: [
        home('w48468234', 'R', 5.4, flat),
        home('w48468255', 'R', 5.3),
        home('w48468254', 'L', 4.6),
        home('w48468256', 'L', 4.1),
        home('w48468258', 'R', 4.5, flat),
      ],
    },
    // 102 to 94, facing north to the car park
    {
      ...estate,
      edge: 2,
      depth: 5.1,
      eaves: 5.3,
      walls: blank,
      homes: [
        home('w48468253', 'L', 4.5, flat),
        home('w48468252', 'L', 4.6, flat),
        home('w48468250', 'L', 4.6),
        home('w48468248', 'L', 4.6, flat),
        home('w48468246', 'L', 4.5, flat),
      ],
    },
    // 112 to 104, facing south to the lawn
    {
      ...estate,
      edge: 0,
      depth: 5.1,
      eaves: 5.3,
      walls: blank,
      homes: [
        home('w48468251', 'R', 4.6),
        home('w48468247', 'R', 4.6, { brick: red }),
        home('w48468245', 'R', 4.6),
        home('w48468244', 'R', 4.5),
        home('w48468249', 'R', 4.6),
      ],
    },
    // 124 to 114, facing south-west
    {
      ...estate,
      edge: 3,
      depth: 6.25,
      dormers: [[0.5, 2.3, 3, 7.22, 0.84]],
      walls: blank,
      homes: [
        home('w48468266', 'L', 3.9),
        home('w48468214', 'L', 3.9),
        home('w48468215', 'L', 3.9),
        home('w48468216', 'L', 3.8),
        home('w48468281', 'L', 3.9),
        home('w48468282', 'L', 3.9),
      ],
    },
    // 136 to 126, facing north-east to the railway
    {
      ...estate,
      edge: 1,
      depth: 6.25,
      dormers: [[0.5, 2.3, 3, 7.22, 0.84]],
      walls: blank,
      homes: [
        home('w48468284', 'R', 3.9),
        home('w48468283', 'R', 3.9),
        home('w48468286', 'R', 3.9),
        home('w48468285', 'R', 3.8),
        home('w48468218', 'R', 4),
        home('w48468217', 'R', 3.8),
      ],
    },
    // 55 to 51, facing west
    {
      ...estate,
      edge: 3,
      depth: 4,
      dormers: [[0.5, 2.3, 3, 7.22, 0.84]],
      ridge: 8.9,
      walls: blank,
      homes: [home('w134125330', 'L', 4.6), home('w134125335', 'L', 4), home('w134125336', 'L', 4.4)],
    },
    // 57 to 61, facing east
    {
      ...estate,
      edge: 1,
      depth: 4,
      dormers: [[0.5, 2.3, 3, 7.22, 0.84]],
      ridge: 8.9,
      walls: blank,
      homes: [home('w134125334', 'R', 4), home('w134125341', 'R', 4.2), home('w134125332', 'R', 4.7)],
    },
    // 63. The map cuts off its south corner, so its front turns a little from that of 65.
    {
      ...estate,
      edge: 4,
      depth: 4.7,
      ridge: 8.95,
      walls: blank,
      stretch: [0, 2.1],
      side: false,
      homes: [home('w48468264', 'R', 4.4)],
    },
    // 69 to 65 beside it, facing south-west, then 71 to 77 behind them
    {
      ...estate,
      edge: 3,
      depth: 4.7,
      walls: blank,
      homes: [home('w48468267', 'L', 4.4), home('w48468274', 'L', 4.4), home('w48468273', 'L', 4.2)],
    },
    {
      ...estate,
      edge: 1,
      depth: 4.75,
      walls: blank,
      homes: [
        home('w48468272', 'R', 4.4),
        home('w48468270', 'R', 4.2),
        home('w48468269', 'R', 4.6),
        home('w48468268', 'R', 4.5),
      ],
    },
  ],
} satisfies StreetStudy
