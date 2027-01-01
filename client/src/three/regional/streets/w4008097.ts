import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D10 B262. The older pair at the bend appears beyond the balcony at
// No. 39. The returns and later infill follow the roof survey. Here the
// shallow roofs of 45a to 46c mark single-storey homes on both sides.
// https://www.rightmove.co.uk/house-prices/details/9190ea37-071f-4e4b-8cf3-fa80b5cae1fe
// https://democracy.cambridge.gov.uk/Data/Planning/20061108/Agenda/Item%203.4%20-%20060821FUL%2039%20%E2%80%93%2042%20Fallowfield.pdf
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const pair: HomeChange = {
  roof: 'gable',
  overhang: 0.173,
  wall: 'gault:#b19974',
  cover: 'concrete:#726456',
  plinth: 'brick:#754d42',
  glazing: 'top',
  gutter: '#393a36',
  pipe: '#403933',
  frame: '#e4e1db',
  trim: '#6a5141',
  porch: 'hood',
  doorStyle: 'half',
  tall: [1.289, 1.158],
  heads: [2.166, 4.964],
  sideLight: false,
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  bins: false,
  screen: false,
  stack: 'none',
}
const low: HomeChange = {
  ...pair,
  wall: 'gault:#c1a782',
  door: 1.081,
  porch: 'recess',
  cover: 'concrete:#665c58',
  lower: [
    [0.363, 0.833, 1],
    [0.718, 2.028, 3],
  ],
  doorStyle: 'panel',
}

export default {
  homes: [
    {
      type: 'postWarSemi',
      ...pair,
      edge: 0,
      eaves: 5.229,
      ridge: 7.824,
      lower: [[0.608, 1.984, 3]],
      upperWindows: [
        [0.197, 1.06, 2],
        [0.62, 1.762, 3],
      ],
      homes: [
        ['w135966369', 'R', { paint: '#365a50', stack: 'door', stackHigh: 0.928, stackWall: 'brick:#8c543d' }],
        ['w430102354', 'L', { paint: '#575650', garden: 'hedge', drive: 'front', paving: 'block' }],
      ],
    },
    {
      type: 'buffHouse',
      ...pair,
      edge: 1,
      eaves: 5.748,
      ridge: 8.515,
      wall: 'gault:#c19870',
      frame: '#563934',
      lower: [[0.636, 1.665, 2]],
      upperWindows: [
        [0.224, 0.666, 1],
        [0.644, 1.361, 2],
      ],
      walls: { left: { lower: [], upper: [] } },
      heads: [2.163, 4.91],
      porch: 'lean',
      homes: [['w135975535', 'R', { paint: '#345443' }]],
    },
    {
      type: 'buffHouse',
      ...pair,
      edge: 1,
      eaves: 5.557,
      ridge: 8.231,
      wall: 'gault:#c0a176',
      frame: '#685047',
      door: 0.973,
      lower: [[0.68, 1.774, 2]],
      upperWindows: [
        [0.207, 0.776, 1],
        [0.679, 1.553, 2],
      ],
      homes: [
        ['w135966368', 'L', { paint: '#233653' }],
        ['w430102417', 'R', { paint: '#405344' }],
      ],
    },
    {
      type: 'lowBungalow',
      ...low,
      edge: 1,
      eaves: 2.922,
      ridge: 4.157,
      homes: [
        ['w135966379', 'R', { paint: '#31554c', add: [{ at: [0.487, 3.516, 7.642, 11.818], wing: 2.951 }] }],
        ['w430102431', 'R', { paint: '#385349', add: [{ at: [3.238, 6.238, 7.579, 11.65], wing: 2.937 }] }],
      ],
    },
    {
      type: 'lowBungalow',
      ...low,
      edge: 3,
      eaves: 2.856,
      ridge: 4.114,
      // Retain the low red-brick front and the position of each door. The
      // shallow shared ridge stops before the low service rooms at the back.
      depth: 9.032,
      rear: 2.839,
      roof: 'hip',
      door: 1.871,
      wall: 'brick:#a25641',
      plinth: 'brick:#754437',
      lower: [[0.683, 1.917, 3]],
      homes: [
        ['w1017433647', 'R', { paint: '#6a4d3e' }],
        ['w1017433648', 'R', { paint: '#335844', wall: 'brick:#9f513e' }],
        ['w135962618', 'R', { paint: '#4b6247' }],
      ],
    },
    {
      type: 'postWarSemi',
      ...pair,
      edge: 3,
      eaves: 5.154,
      ridge: 7.692,
      heads: [2.163, 4.852],
      wall: 'gault:#ad9162',
      door: 1.144,
      lower: [[0.654, 1.817, 3]],
      upperWindows: [
        [0.186, 0.973, 2],
        [0.631, 1.547, 2],
      ],
      homes: [
        ['w135966370', 'L', { paint: '#6d3430' }],
        ['w430102451', 'R', { paint: '#404338' }],
      ],
    },
  ],
} satisfies StreetStudy
