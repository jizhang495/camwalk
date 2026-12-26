import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Wycliffe Road by the western spur. The estate has groups of flats
// amongst the low houses (Council cleaning schedule, 2014, GH95).
// https://democracy.cambridge.gov.uk/documents/s30078/Building%20Cleaning%20-%20Specification%20LOT%203.pdf#page=35
// Two sizes of casement and shallow pitched roof follow the existing
// Wycliffe elevations in 19/1670/FUL, 3 Feb 2021, see w3959625.
// Footprints and walks from Dec 2026 OSM, roofs fitted to the EA 2022
// composite, flight date unknown. Borrow eaves from the adjoining flats
// on w132572871. Colours, finishes, doors and positions of stairs estimated.
const brick = {
  depth: 7.99,
  drive: 'none',
  garden: 'open',
  paving: 'flags',
  wall: 'brick:#a87c63',
  cover: 'concrete:#594d45',
  flatBacks: true,
  gutter: '#403f3b',
  trim: '#dad8cf',
  door: 2.45,
  porch: 'hood',
  lower: [
    [0.14, 0.89, 1],
    [0.74, 1.99, 2],
  ],
  upperWindows: [
    [0.18, 1.1, 2],
    [0.71, 1.99, 2],
  ],
  walls: {
    rear: {
      lower: [
        [0.25, 2.03, 3, 2.2, 1.76],
        [0.73, 2.03, 3, 2.2, 1.76],
      ],
      upper: [
        [0.24, 1.64, 2],
        [0.72, 1.84, 2],
      ],
    },
  },
} satisfies HomeChange
const elbow = {
  floors: 2,
  usual: ['.'],
  wall: 'brick:#aa7c60',
  cover: 'concrete:#594d45',
  gutter: '#403f3b',
  trim: '#dad8cf',
  overhang: 0.22,
  sizes: { W: [2.16, 1.26, 3], w: [1.31, 1.26, 2] },
  canopy: 'slab',
  slab: '#dad6cb',
} satisfies BlockOptions

export default {
  homes: [
    {
      type: 'lowSemi',
      ...brick,
      edge: 3,
      road: 'w859866479',
      footway: 1.41,
      crossing: 1.04,
      eaves: 5.5,
      ridge: 6.74,
      door: 2.23,
      paint: '#42474b',
      garden: 'beds',
      homes: [['w132572871', 'R']],
    },
    {
      type: 'steppedRow',
      ...brick,
      edge: 1,
      eaves: 5.8,
      ridge: 6.9,
      panels: 'board:#e1dfd2',
      homes: [
        ['w859866489', 'R', { paint: '#3a5154', paving: 'concrete' }],
        ['w132572870', 'L', { paint: '#733f33', porch: 'lean', garden: 'beds' }],
      ],
    },
    // A short path links the isolated house to the turn of the walk.
    {
      type: 'lowSemi',
      ...brick,
      edge: 1,
      road: 'w153011914',
      footway: 1.44,
      crossing: 1.05,
      depth: 8.22,
      eaves: 5.7,
      ridge: 6.9,
      door: 2.19,
      wall: 'brick:#ac795a',
      paint: '#4f473c',
      porch: 'none',
      homes: [['w132572873', 'L']],
    },
  ],
  blocks: [
    // Long eastern bar and short arm running back to the houses.
    [
      'w132572874',
      'councilFlats',
      {
        ...elbow,
        front: 2,
        eaves: 5.52,
        ridge: 6.73,
        bars: [
          { edge: 2, deep: 7.67 },
          { edge: 7, deep: 7.98, more: [0, 3.91] },
        ],
        walls: {
          0: ['.s.', '...'],
          1: ['s.w'],
          2: ['WwwgwWw', 'WwwDwWw'],
          3: ['s..'],
          4: ['w.'],
          5: ['wWW', 'wFW'],
          7: ['wWw', 'wWw'],
        },
        door: '#4a453f',
      },
    ],
    // The second elbow has its landing and entrance on the north wall.
    [
      'w132572865',
      'councilFlats',
      {
        ...elbow,
        front: 5,
        eaves: 5.6,
        ridge: 6.81,
        bars: [
          { edge: 5, deep: 8.08 },
          { edge: 2, deep: 8.08, more: [0, 4] },
        ],
        walls: {
          0: ['WwW', 'WFw'],
          2: ['Wwn', 'Wwn'],
          3: ['.s.'],
          4: ['.n.', '...'],
          5: ['WwngwW', 'WwsDwW'],
          7: ['s'],
        },
        door: '#344754',
        wall: 'brick:#af8062',
      },
    ],
  ],
} satisfies StreetStudy
