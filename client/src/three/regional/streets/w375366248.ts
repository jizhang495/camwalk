import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The two photographs confirm the mix of lower brick, cream render,
// central timber infill and grey roofs. The council report describes
// the 2013 proposal. Use the survey for the low roofs at the west end.
// The unseen openings and shared door positions are estimates.
// https://democracy.cambridge.gov.uk/documents/s20339/130649FUL%20-%20Report.pdf#page=2
// https://www.rightmove.co.uk/house-prices/details/0bbec070-9ca1-463a-83c3-4db3b65972d9
// https://www.rightmove.co.uk/house-prices/details/189b9306-ed4d-4209-9e7b-db134a6cb9bd
const brick = 'brick:#b96746:#d79267:0.32'
const panel = 'board:#a88e77'
const charcoal = '#423a38'
const homes: Omit<HomeRow, 'homes'> = {
  type: 'postWarSemi',
  edge: 2,
  eaves: 5.13,
  ridge: 8.37,
  overhang: 0.23,
  cover: 'concrete:#766f66',
  crest: '#827c6f',
  wall: brick,
  upper: 'render:#f1debc',
  split: 2.69,
  sides: brick,
  patches: [[0.143, 1.48, 2.38, 4.967, panel]],
  trim: charcoal,
  pipe: charcoal,
  gutter: charcoal,
  frame: charcoal,
  sill: charcoal,
  heads: [2.14, 4.71],
  tall: [1.11, 1.17],
  upperWindows: [
    [0.158, 0.54, 1, 4.52, 0.96],
    [0.63, 1.72, 3],
  ],
  lower: [[0.63, 1.74, 3]],
  porch: 'hood',
  porchPaint: charcoal,
  porchShared: true,
  porchSize: [3.23, 0.86],
  hood: '#534841',
  door: 0.78,
  doorStyle: 'tall',
  sideLight: false,
  paint: '#332528',
  glazing: 'plain',
  stack: 'none',
  bins: false,
  screen: false,
  garden: 'open',
  plot: 2.42,
  paving: 'flags',
  drive: 'none',
  walls: {
    left: { upper: [[0.42, 0.56, 1, 4.38, 0.92]] },
    right: { upper: [[0.58, 0.56, 1, 4.38, 0.92]] },
  },
}

export default {
  surface: 'herringbone:#aa8a72',
  footway: 1.46,
  walks: [
    [0, -1, 'flags:#c0b39f'],
    [0, 1, 'flags:#c0b39f'],
  ],
  homes: [
    {
      ...homes,
      homes: [
        ['w613056127', 'R'],
        ['w613056126', 'L'],
        [
          'w613056125',
          'R',
          {
            edge: 4,
            stack: 'right',
            stackHigh: 1.28,
            stackWall: 'zinc:#77787a',
            stackLong: 0.69,
            pots: 0,
            side: { eaves: 2.63, roof: 'flat', wall: brick, walls: { front: {} } },
          },
        ],
        ['w613056124', 'L'],
        ['w613056123', 'R', { plot: 2.73, upper: brick }],
        ['w613056122', 'L', { plot: 2.71, upper: brick }],
      ],
    },
    // The two flats are below the adjoining pitches. A shallow
    // mono-pitch descends to the back. Keep the steps in the outlines.
    {
      ...homes,
      edge: [1, 3],
      mono: 'front',
      eaves: 5.7,
      ridge: 6.76,
      cover: 'zinc:#797370',
      plot: 2.25,
      patches: [],
      porch: 'none',
      porchShared: false,
      homes: [
        [
          'w613056118',
          'R',
          {
            front: { eaves: 2.66, roof: 'flat', walls: { front: { lower: [[0.48, 1.81, 3]] } } },
            lower: [],
          },
        ],
        [
          'w613056117',
          'L',
          {
            doorStyle: 'none',
            front: { eaves: 2.65, roof: 'flat', walls: { front: { door: 0.53 } } },
          },
        ],
      ],
    },
    {
      type: 'shed',
      edge: 1,
      wall: 'plank:#947052',
      eaves: 1.92,
      ridge: 2.14,
      homes: [['w613056121', 'C']],
    },
  ],
} satisfies StreetStudy
