import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Elizabeth Way north of Montague Road. Dec 2026 OSM shows much
// shallower detached plans here, and EA 2022 ridges around 7 m. Use
// that pitch for the pair with no height. Wider replacement windows,
// plain porches, garden treatment and the sheltered rear doors inferred.
// The De Freville appraisal (2020 §5.77) covers the transition to the
// older stock south of these plots.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
const way = {
  road: 'w3994624',
  edge: 1,
  cover: 'concrete:#61544b',
  wall: 'brick:#a17c63',
  drive: 'none',
  paving: 'flags',
  garden: 'open',
  gutter: '#373732',
  trim: '#e7e5dc',
  frame: '#edebe0',
  porch: 'hood',
  screen: false,
} satisfies HomeChange
export default {
  homes: [
    {
      type: 'lowSemi',
      ...way,
      eaves: 5.21,
      ridge: 6.86,
      depth: 8.92,
      rear: [2.47, 3.21, 'lean'],
      panels: 'board:#c9c6b7',
      doorStyle: 'half',
      homes: [['w170220744', 'R', { garden: 'beds', paint: '#37544c' }]],
    },
    {
      type: 'postWarSemi',
      ...way,
      eaves: 5.86,
      ridge: 7.42,
      depth: 8.34,
      wall: 'gault:#bea781',
      porch: 'canopy',
      garden: 'hedge',
      stack: 'far',
      homes: [['w170220753', 'L', { paint: '#564339' }]],
    },
    {
      type: 'lowSemi',
      ...way,
      eaves: 5.72,
      ridge: 6.92,
      depth: 8.7,
      panels: 'tile:#88584a',
      porch: 'canopy',
      garden: 'beds',
      homes: [
        ['w170220757', 'R', { paint: '#283e54' }],
        ['w170220747', 'L', { edge: 3, depth: 9.73, paint: '#efeade', rear: 2.89, panels: 'board:#cdc5b0' }],
      ],
    },
    {
      type: 'infill',
      ...way,
      edge: 3,
      eaves: 6,
      ridge: 7.9,
      depth: 8.6,
      rear: [2.49, 3.15, 'lean'],
      wall: 'gault:#c2a780',
      band: 'brick:#96553e',
      bandAt: [2.87],
      homes: [['w131302498', 'L', { paint: '#5e3130' }]],
    },
    {
      type: 'lowSemi',
      ...way,
      edge: 5,
      eaves: 5.72,
      ridge: 7.56,
      depth: 9.3,
      wall: 'brick:#ae775e',
      rear: 2.72,
      panels: 'board:#d8d5c9',
      porch: 'canopy',
      homes: [['w131302501', 'RL', { at: [6.05], each: { 0: { paint: '#3c4949' }, 1: { paint: '#d5d1c1' } } }]],
    },
    {
      type: 'infill',
      ...way,
      edge: 5,
      eaves: 5.71,
      ridge: 7.67,
      depth: 8.4,
      wall: 'gault:#bda277',
      porch: 'lean',
      roof: 'hip',
      rear: [2.6, 3.3, 'lean'],
      homes: [
        ['w131302511', 'R', { depth: 8.71, paint: '#3b4349' }],
        ['w131302510', 'L', { edge: 3, paint: '#744635', garden: 'beds' }],
        ['w131302503', 'R', { depth: 8.92, paint: '#344e49', porch: 'none' }],
      ],
    },
  ],
  // Detached rear plot. No invented cut-through to Elizabeth Way.
  blocks: [
    [
      'w131302512',
      'gardenCourt',
      {
        front: 3,
        eaves: 5.9,
        ridge: 7.1,
        floors: 2,
        wall: 'brick:#ac805d',
        cover: 'concrete:#5e534b',
        paths: false,
        walls: { 0: ['ws'], 1: ['WnW'], 2: ['s.n'], 3: ['wnW', 'wdW'] },
      },
    ],
  ],
} satisfies StreetStudy
