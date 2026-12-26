import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Wycliffe Road, north-west end. The existing elevations of no. 60 in
// 19/1670/FUL, Planning Committee 3 February 2021 p.51, show low gables,
// a door between unequal windows and two broad garden windows. Use the
// proportions across the estate, without assigning that number.
// https://democracy.cambridge.gov.uk/documents/b15885/Committee%20Plans%20Pack%203%20Feb%2021%2003rd-Feb-2021%2010.00%20Planning.pdf?T=9#page=51
// The two wings turn into the houses. OSM 16 Dec 2026 and EA composite
// 2022, flight unknown. Carry the ridge across gaps in the survey. Wall
// tones, panels, handing, paths and the stairs within each block estimated.
const low = {
  drive: 'none',
  garden: 'open',
  paving: 'flags',
  wall: 'brick:#ad7e60',
  cover: 'concrete:#5c5148',
  gutter: '#48423c',
  flatBacks: true,
  trim: '#e8e6dc',
  eaves: 5.42,
  ridge: 6.8,
  heads: [2.19, 4.85],
  door: 2.46,
  lower: [
    [0.14, 0.9, 1],
    [0.74, 1.94, 2],
  ],
  upperWindows: [
    [0.18, 1.02, 1],
    [0.72, 1.87, 2],
  ],
  walls: {
    rear: {
      lower: [
        [0.25, 1.92, 3, 2.21, 1.79],
        [0.72, 2.03, 3, 2.21, 1.79],
      ],
      upper: [
        [0.24, 1.63, 2],
        [0.73, 1.75, 2],
      ],
    },
  },
} satisfies HomeChange
const walk = { footway: 1.44, crossing: 1.03 } satisfies HomeChange

export default {
  homes: [
    // Four narrow fronts along the first leg of the bent walk.
    {
      type: 'lowSemi',
      ...low,
      ...walk,
      road: 'w859866483',
      edge: 3,
      depth: 7.49,
      door: 2.14,
      lower: [
        [0.14, 0.82, 1],
        [0.73, 1.83, 2],
      ],
      porch: 'none',
      homes: [
        ['w132573843', 'L', { paint: '#3d514f', garden: 'beds' }],
        ['w859866511', 'R', { paint: '#663732', doorStyle: 'panel', porch: 'hood' }],
        ['w859866510', 'R', { paint: '#efeadd', glazing: 'top' }],
        ['w859866509', 'L', { paint: '#344758', paving: 'concrete' }],
      ],
    },
    // On the inner corner, the short walk ends before the last house.
    {
      type: 'lowSemi',
      ...low,
      ...walk,
      road: 'w859866483',
      edge: 1,
      depth: 7.78,
      door: 3.01,
      lower: [
        [0.14, 1.2, 2],
        [0.73, 2.31, 3],
      ],
      upperWindows: [
        [0.2, 1.42, 2],
        [0.71, 2.21, 3],
      ],
      homes: [['w132573838', 'L', { paint: '#375651', plot: 7.65, wall: 'brick:#a9795f' }]],
    },
    // Two wide houses turn southwards with the other leg.
    {
      type: 'steppedRow',
      ...low,
      ...walk,
      road: 'w859866483',
      edge: 2,
      depth: 8.41,
      eaves: 5.22,
      door: 2.78,
      panels: 'board:#dbd6c8',
      porch: 'hood',
      homes: [
        ['w132573834', 'L', { paint: '#643f35', garden: 'beds' }],
        ['w859866512', 'R', { paint: '#394859', panels: 'board:#797369' }],
      ],
    },
    // A straight of three faces the parallel walk to the west.
    {
      type: 'lowSemi',
      ...low,
      ...walk,
      road: 'w859866482',
      edge: 0,
      depth: 7.64,
      eaves: 5.13,
      ridge: 6.92,
      heads: [2.17, 4.58],
      wall: 'brick:#a3755d',
      lower: [
        [0.14, 1, 1],
        [0.74, 2.27, 3],
      ],
      homes: [
        ['w859866498', 'R', { paint: '#52524a', garden: 'beds' }],
        ['w859866499', 'L', { paint: '#7e3e33', glazing: 'top', paving: 'block' }],
        ['w132572862', 'R', { paint: '#2d414c', doorStyle: 'fan' }],
      ],
    },
    // The gable is close to the walk. Return both doors to the road.
    {
      type: 'lowSemi',
      ...low,
      edge: 1,
      depth: 8.12,
      eaves: 5.5,
      ridge: 6.7,
      door: 2.53,
      homes: [
        ['w859866513', 'L', { paint: '#e4e3d7', garden: 'beds' }],
        ['w132572860', 'R', { paint: '#524235', drive: 'front', paving: 'block' }],
      ],
    },
  ],
  blocks: [
    // Blank party walls against the adjoining houses. Extend the
    // intersecting roofs only as far as the ridge of the other bar.
    [
      'w132573837',
      'councilFlats',
      {
        floors: 2,
        front: 7,
        eaves: 5.5,
        ridge: 6.81,
        wall: 'brick:#ad7e60',
        cover: 'concrete:#5c5148',
        gutter: '#48423c',
        overhang: 0.23,
        bars: [
          { edge: 2, deep: 7.99 },
          { edge: 7, deep: 7.59, more: [0, 4.05] },
        ],
        usual: ['.'],
        walls: {
          0: ['.s.'],
          2: ['WwswWw', 'WwnwWw'],
          3: ['.s.', '...'],
          4: ['w.'],
          5: ['WwW', 'WFw'],
          7: ['WgW', 'WDW'],
        },
        canopy: 'slab',
        door: '#384a45',
        slab: '#d3ccc0',
      },
    ],
    [
      'w132572868',
      'councilFlats',
      {
        floors: 2,
        front: 5,
        eaves: 5.49,
        ridge: 6.73,
        wall: 'brick:#a9795f',
        cover: 'concrete:#5c5148',
        gutter: '#48423c',
        overhang: 0.21,
        bars: [
          { edge: 5, deep: 8.02 },
          { edge: 2, deep: 7.68, more: [0, 4.05] },
        ],
        usual: ['.'],
        walls: {
          0: ['Ww', 'Fw'],
          2: ['wW', 'wW'],
          3: ['.s.'],
          4: ['.n.', '...'],
          5: ['WwsgwW', 'WwnDwW'],
          7: ['s'],
        },
        canopy: 'slab',
        door: '#414c54',
        slab: '#dfd7c7',
      },
    ],
  ],
} satisfies StreetStudy
