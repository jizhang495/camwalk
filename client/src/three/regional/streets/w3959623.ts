import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Wycliffe Road, eastern courts. John Sutton, 27 Feb 2023, identifies
// the council estate and its approach from Brooks Road.
// https://www.geograph.org.uk/photo/7418566
// Existing house elevations in the Council plans of 3 Feb 2021, p.51
// (19/1670/FUL, see w3959625) inform the shallow gables and unequal lights.
// The two opposing walkways and interlocking corners follow OSM 16 Dec 2026.
// EA composite 2022, flight unknown. Ridges continue along the runs where
// heights are missing. Entrances, wall tones, stairs and landscaping estimated.
const court = {
  wall: 'brick:#b18364',
  cover: 'concrete:#605044',
  gutter: '#47413d',
  trim: '#dedacf',
  frame: '#efece2',
  flatBacks: true,
  eaves: 5.62,
  ridge: 6.89,
  garden: 'open',
  paving: 'flags',
  drive: 'none',
  door: 2.55,
  porch: 'hood',
  lower: [
    [0.14, 0.93, 1],
    [0.74, 2.08, 3],
  ],
  upperWindows: [
    [0.18, 1.1, 2],
    [0.72, 1.9, 2],
  ],
  walls: {
    rear: {
      lower: [
        [0.24, 2.01, 3, 2.22, 1.78],
        [0.73, 2.18, 3, 2.22, 1.78],
      ],
      upper: [
        [0.24, 1.74, 2],
        [0.73, 1.83, 2],
      ],
    },
  },
} satisfies HomeChange
const walk = { footway: 1.45, crossing: 1.04 } satisfies HomeChange
const stair = {
  floors: 2,
  eaves: 5.57,
  ridge: 6.88,
  overhang: 0.21,
  usual: ['.'],
  wall: 'brick:#b18364',
  cover: 'concrete:#605044',
  gutter: '#47413d',
  trim: '#dedacf',
  frame: '#efece2',
  canopy: 'slab',
  slab: '#ddd8ca',
  sizes: { W: [2.12, 1.25, 3], w: [1.23, 1.24, 2] },
} satisfies BlockOptions

export default {
  homes: [
    // The northern path tails out beside the last garden.
    {
      type: 'lowSemi',
      ...court,
      ...walk,
      road: 'w859866481',
      edge: 3,
      depth: 7.95,
      homes: [
        ['w132573825', 'L', { paint: '#524539', garden: 'beds' }],
        ['w430755399', 'R', { paint: '#734538', paving: 'concrete' }],
        ['w430755401', 'L', { paint: '#e6e4da', glazing: 'top', doorStyle: 'panel' }],
        ['w430755404', 'R', { paint: '#374b4d', plot: 4.14 }],
      ],
    },
    {
      type: 'lowSemi',
      ...court,
      ...walk,
      road: 'w859866481',
      edge: 1,
      depth: 7.99,
      wall: 'brick:#aa7d64',
      door: 2.7,
      lower: [
        [0.15, 1.04, 2],
        [0.73, 2.22, 3],
      ],
      homes: [['w132573829', 'L', { paint: '#46575d', garden: 'beds' }]],
    },
    // The facing groups along the three sides of the walk from the bend.
    {
      type: 'steppedRow',
      ...court,
      ...walk,
      road: 'w226254774',
      edge: 3,
      depth: 7.42,
      panels: 'board:#d8d5c7',
      door: 2.91,
      lower: [
        [0.14, 1.12, 2],
        [0.74, 2.26, 3],
      ],
      upperWindows: [
        [0.18, 1.2, 2],
        [0.72, 2.08, 3],
      ],
      homes: [
        ['w132573836', 'R', { paint: '#314348' }],
        ['w859866497', 'L', { paint: '#eae5d9', panels: 'board:#8e8778', garden: 'beds' }],
      ],
    },
    {
      type: 'lowSemi',
      ...court,
      ...walk,
      road: 'w226254774',
      edge: 1,
      depth: 8.17,
      wall: 'brick:#ac7c5f',
      eaves: 5.69,
      ridge: 6.9,
      porch: 'none',
      homes: [
        ['w859866501', 'L', { paint: '#e0dacc', garden: 'beds' }],
        ['w859866502', 'R', { paint: '#513931', porch: 'hood' }],
        ['w132573846', 'L', { paint: '#365052', paving: 'concrete' }],
      ],
    },
    // Narrower houses follow the main road, with a wider frontage
    // stepping back before the corner and the garage entrance.
    {
      type: 'lowSemi',
      ...court,
      edge: 2,
      depth: 6.91,
      eaves: 5.54,
      ridge: 6.84,
      wall: 'brick:#ab775e',
      door: 2.12,
      lower: [
        [0.14, 0.8, 1],
        [0.74, 1.83, 2],
      ],
      upperWindows: [
        [0.17, 0.93, 1],
        [0.72, 1.71, 2],
      ],
      homes: [
        ['w859866503', 'R', { paint: '#4d565a', drive: 'front', paving: 'block' }],
        ['w859866504', 'L', { paint: '#843c2d', garden: 'beds' }],
      ],
    },
    {
      type: 'lowSemi',
      ...court,
      edge: 2,
      depth: 7.71,
      eaves: 5.78,
      ridge: 6.84,
      wall: 'brick:#ae7d63',
      door: 2.9,
      upperWindows: [
        [0.19, 1.31, 2],
        [0.72, 2.21, 3],
      ],
      homes: [['w132573835', 'R', { paint: '#3b514c', drive: 'front', paving: 'concrete' }]],
    },
  ],
  blocks: [
    // T plans. The projecting wings meet the party walls of the
    // perpendicular rows, so leave both ends at each junction blind.
    [
      'w132573840',
      'councilFlats',
      {
        ...stair,
        front: 7,
        door: '#3b5147',
        bars: [
          { edge: 7, deep: 7.61 },
          { edge: 4, deep: 7.72, more: [0, 3.94] },
        ],
        walls: {
          0: ['.s.', '...'],
          1: ['w.'],
          2: ['Ww', 'Fw'],
          4: ['wWw', 'wFw'],
          5: ['s.'],
          7: ['WwgWw', 'WwDWw'],
        },
      },
    ],
    [
      'w132573827',
      'councilFlats',
      {
        ...stair,
        front: 5,
        door: '#454950',
        wall: 'brick:#ac7c5f',
        bars: [
          { edge: 5, deep: 8.16 },
          { edge: 0, deep: 7.91, more: [4.13, 0] },
        ],
        walls: {
          0: ['wWw', 'wWw'],
          2: ['Www', 'Fww'],
          3: ['s'],
          5: ['wWgwW', 'wWDwW'],
          6: ['.n.', '...'],
          7: ['.w'],
        },
      },
    ],
  ],
} satisfies StreetStudy
