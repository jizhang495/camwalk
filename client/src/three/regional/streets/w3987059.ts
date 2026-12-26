import type { HomeChange, HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Kerridge Close, about 1985: small houses back to back round a paved court, each
// behind a yard of brown pales. ../places/kerridgeClose.ts draws the yards, the bin
// stores, the paving, the cars and the cherry tree.
//
// Seen in the undated photographs of one house offered at
// https://www.carterjonas.co.uk/house/for-sale/cambridge/cah260229 (online on
// 25 December 2026): mottled brick of buff, pink, red and black, brown casements of
// two lights with a bar across each, half-glazed doors in pairs under small tiled
// roofs on two struts, grey tiles, a few roof lights and dark pipes.
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019:
// eaves, ridges and depths. The two halves of a block meet in one ridge over the
// wall between them. 7A has a full roof and runs 2.9 m further east than the map
// says. Its size agrees with the council report on the application of 2012
// (12/0935/FUL).
// Estimated: which houses have a roof light, the shade of single doors, all end
// walls, and that 14 to 20 and 21 to 40, which no photograph shows, look like the rest.
const mottled = 'brick:#c3a684'
const brown = '#4a3328'
const row = {
  type: 'leanPorch',
  wall: mottled,
  cover: 'concrete:#77716a',
  crest: '#6b655f',
  hood: 'concrete:#6b635c',
  trim: brown,
  frame: '#3b2a24',
  sill: '#3b2a24',
  gutter: '#2e2a29',
  porchSize: [1.36, 0.82],
  porchPaint: '#33251f',
  stack: 'none',
  doorStyle: 'half',
  paint: '#3f2c24',
  door: 0.72,
  lower: [[0.64, 1.12, 2]],
  upperWindows: [[0.46, 1.08, 2]],
  heads: [2.08, 4.62],
  tall: [1.2, 1.16],
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  bins: false,
  flatBacks: true,
} satisfies Partial<HomeRow>
const light = (at = 0.5): HomeChange => ({ roofLights: [at] })
const black: HomeChange = { paint: '#1f1d1d' }
const red: HomeChange = { paint: '#6a3324' }
/** Half of a roof whose ridge is the wall to the house behind. */
const half = (eaves: number, ridge: number, depth: number, plot = 3): HomeOptions => ({
  eaves,
  ridge,
  depth,
  plot,
  mono: 'rear',
})

export default {
  tarmac: true,
  homes: [
    // 7A and 7 to 13, from the north
    {
      ...row,
      edge: 2,
      eaves: 5.4,
      ridge: 7.3,
      depth: 8.6,
      plot: 3,
      stretch: [0, 0, 0, 2.9],
      homes: [
        [
          'w863628288',
          'L',
          {
            wall: 'brick:#b99a78',
            walls: {
              left: { lower: [[0.5, 0.6, 1]] },
              rear: { lower: [[0.5, 1.7, 2, 2.1, 2.02]], upper: [[0.5, 1.2, 2]] },
            },
          },
        ],
      ],
    },
    {
      ...row,
      ...half(5.3, 7.95, 5.7),
      edge: 2,
      homes: [
        ['w48204303', 'R'],
        ['w863628300', 'L', light()],
        ['w863628299', 'R', { ...light(0.72), ...red }],
        ['w863628298', 'L', { ...light(0.35), ...black }],
        ['w863628297', 'R'],
        ['w863628296', 'L', light(0.6)],
        ['w863628295', 'R', { walls: { right: { upper: [[0.5, 0.6, 1]] } } }],
      ],
    },
    // 14 to 20 behind them, from the south, with a path along their doors
    {
      ...row,
      ...half(5.3, 7.95, 5.45, 1.1),
      edge: 0,
      homes: [
        ['w134456043', 'R', { walls: { left: { upper: [[0.5, 0.6, 1]] } } }],
        ['w863628294', 'L', red],
        ['w863628293', 'R', light(0.4)],
        ['w863628292', 'L'],
        ['w863628291', 'R', light(0.65)],
        ['w863628290', 'L', black],
        ['w863628289', 'R', light()],
      ],
    },
    // 1 to 6. The houses behind them are 38 to 48 Sturton Street.
    {
      ...row,
      ...half(5.1, 8.1, 5.1),
      edge: 0,
      homes: [
        ['w134456040', 'R', { walls: { left: { upper: [[0.5, 0.6, 1]] } } }],
        ['w863628305', 'L', light(0.4)],
        ['w863628304', 'R', black],
        ['w863628303', 'L', light(0.6)],
        ['w863628302', 'R', light(0.35)],
        ['w863628301', 'L', red],
      ],
    },
    // 21 to 26 on the north side, from the east
    {
      ...row,
      ...half(5.1, 8.05, 4.95),
      edge: 1,
      homes: [
        ['w863628283', 'R', { walls: { left: { upper: [[0.5, 0.6, 1]] } } }],
        ['w863628284', 'L', light(0.62)],
        ['w863628285', 'R'],
        ['w863628286', 'L', { ...light(0.4), ...red }],
        ['w863628287', 'R', light(0.55)],
        ['w134456032', 'L', { walls: { right: { upper: [[0.5, 0.6, 1]] } } }],
      ],
    },
    // 32 to 27 on the south side, from the west
    {
      ...row,
      ...half(5.1, 8.05, 4.95, 2.1),
      edge: 3,
      homes: [
        ['w863628278', 'R', { walls: { left: { upper: [[0.5, 0.6, 1]] } } }],
        ['w863628279', 'L', light(0.6)],
        ['w863628280', 'R', black],
        ['w863628281', 'L'],
        ['w863628282', 'R', light(0.4)],
        ['w134456027', 'L', { walls: { right: { upper: [[0.5, 0.6, 1]] } } }],
      ],
    },
    // 33 to 40, a row with gardens behind, from the east. It steps back in the middle.
    {
      ...row,
      edge: 1,
      eaves: 5.45,
      ridge: 7.4,
      depth: 8.1,
      plot: 3,
      homes: [
        ['w863628312', 'R', { walls: { left: { upper: [[0.5, 0.6, 1]] } } }],
        ['w863628313', 'L', light()],
        ['w863628314', 'R', red],
        ['w48204306', 'L'],
      ],
    },
    {
      ...row,
      edge: 1,
      eaves: 5.4,
      ridge: 7.4,
      depth: 7.55,
      plot: 3,
      homes: [
        ['w134456049', 'R'],
        ['w863628317', 'L', { ...light(0.6), ...black }],
        ['w863628316', 'R', light(0.4)],
        ['w863628315', 'L', { walls: { right: { upper: [[0.35, 0.6, 1]] } } }],
      ],
    },
  ],
} satisfies StreetStudy
