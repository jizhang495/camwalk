import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The two sides have different plans. TL4555 puts the short eastern group
// of four further back with shallow roofs, followed by a much deeper row
// and six wider houses opposite. See the photographs under w430319535.
const buff = 'gault:#dac699'
const common = {
  wall: buff,
  cover: 'concrete:#645951',
  crest: '#6e645d',
  trim: '#ede8dc',
  gutter: '#c7bfb1',
  pipe: '#433e39',
  lintel: 'gault:#d4bf92',
  camber: true,
  glazing: 'sash',
  sill: '#ece9e3',
  stack: 'far',
  stackWall: buff,
  pots: 0,
  stackHigh: 1.13,
  stackLong: 0.78,
  porch: 'lean',
  hood: 'agedClay:#684b41',
  doorStyle: 'fan',
  garden: 'hedge',
  paving: 'flags',
  yard: false,
} satisfies HomeChange

export default {
  homes: [
    {
      type: 'councilPlain',
      ...common,
      edge: 0,
      eaves: 5.48,
      ridge: 7.76,
      porchShared: true,
      porchSize: [3.39, 1.03],
      door: 0.96,
      tall: [1.52, 1.44],
      heads: [2.49, 5.14],
      lower: [
        [0.347, 0.946, 1],
        [0.636, 0.968, 1],
        [0.884, 1.206, 0, 1.81],
      ],
      upperWindows: [
        [0.141, 0.93, 1],
        [0.636, 0.958, 1],
        [0.885, 0.913, 1],
      ],
      storePaint: '#c5b4a6',
      homes: [
        ['w430319550', 'R', { paint: '#664539', garden: 'picket', drive: 'front' }],
        ['w430319545', 'L', { paint: '#39585a', garden: 'hedge', drive: 'none' }],
        ['w430319540', 'R', { paint: '#f2ede4', wall: 'gault:#d3bf94', garden: 'open' }],
        [
          'w430319535',
          'L',
          {
            paint: '#a39997',
            bins: false,
            glazing: 'top',
            paving: 'concrete',
            garden: 'open',
            // The left hedge sits just inside no. 72. Its right-hand
            // neighbour is a low timber fence against the path to no. 68.
            fences: [
              ['hedge', [-0.022, -5.83], [-0.022, -1.03], 2.257],
              ['picket', [6.816, -5.57], [6.816, -0.361], 0.879, '#a48d79'],
            ],
          },
        ],
        [
          'w430319525',
          'L',
          {
            doorStyle: 'half',
            porch: 'hood',
            porchShared: false,
            porchSize: [1.77, 0.836],
            hood: '#dcd3c5',
            paint: '#30445f',
            garden: 'open',
            wall: 'gault:#d8bd89',
          },
        ],
        ['w26986891', 'R', { porchShared: false, porchSize: [1.68, 0.77], paint: '#605854', drive: 'front' }],
      ],
    },
    {
      type: 'councilPlain',
      ...common,
      edge: 2,
      eaves: 5.46,
      ridge: 7.72,
      door: 1.072,
      porchShared: true,
      lower: [[0.677, 1.78, 2]],
      upperWindows: [
        [0.187, 0.946, 1],
        [0.669, 1.541, 2],
      ],
      homes: [
        ['w26987088', 'R', { paint: '#e4e0d8', garden: 'picket', stack: 'none' }],
        ['w430319523', 'L', { paint: '#5c6856', garden: 'hedge', drive: 'front', paving: 'gravel' }],
        ['w430319528', 'R', { paint: '#72453c', porch: 'hood', garden: 'wall', wall: 'gault:#ccb58c' }],
        ['w430319537', 'L', { paint: '#e3dacf', porch: 'hood', doorStyle: 'half', garden: 'picket' }],
        ['w430319543', 'R', { paint: '#384b5b', garden: 'beds', drive: 'front', paving: 'concrete' }],
        ['w430319547', 'L', { paint: '#565247', garden: 'hedge', stack: 'none' }],
      ],
    },
    {
      type: 'councilPlain',
      ...common,
      edge: 2,
      eaves: 5.39,
      ridge: 7.26,
      door: 1.508,
      stack: 'door',
      tall: [1.43, 1.36],
      lower: [
        [0.456, 1.216, 2],
        [0.787, 1.842, 2],
      ],
      upperWindows: [
        [0.169, 0.83, 1],
        [0.456, 1.216, 2],
        [0.787, 1.842, 2],
      ],
      homes: [
        ['w26987087', 'R', { paint: '#e9e0d7', garden: 'picket', drive: 'front' }],
        ['w430319510', 'L', { paint: '#6f433a', drive: 'none', garden: 'hedge' }],
        ['w430319516', 'R', { paint: '#344954', doorStyle: 'tall', drive: 'front', paving: 'gravel' }],
        ['w430319518', 'L', { paint: '#ebe8df', garden: 'beds', drive: 'none', porch: 'glazed' }],
      ],
    },
  ],
} satisfies StreetStudy
