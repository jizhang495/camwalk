import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The two terraces across the walk south of Wycliffe Road. Follow the
// two-storey proportions of the Council's existing elevations of no.60
// (3 February 2021, 19/1670/FUL, see w3959625). No number assigned.
// December 2026 OSM. Heights are medians from EA 2022 composite, date of
// flight unknown. Keep the two different pitches. The doors, colours,
// rear windows, panels and planting are estimated.
const path = {
  depth: 8.11,
  drive: 'none',
  garden: 'open',
  paving: 'flags',
  footway: 1.46,
  crossing: 1.02,
  flatBacks: true,
  cover: 'concrete:#64574c',
  gutter: '#47423b',
  frame: '#eceae1',
  door: 2.52,
  lower: [
    [0.14, 0.94, 1],
    [0.74, 2.14, 3],
  ],
  upperWindows: [
    [0.18, 1.02, 2],
    [0.72, 1.89, 2],
  ],
  walls: {
    rear: {
      lower: [
        [0.25, 2.15, 3, 2.2, 1.82],
        [0.74, 2.15, 3, 2.2, 1.82],
      ],
      upper: [
        [0.25, 1.71, 2],
        [0.73, 1.78, 2],
      ],
    },
  },
} satisfies HomeChange

export default {
  homes: [
    {
      type: 'lowSemi',
      ...path,
      edge: 0,
      eaves: 4.91,
      ridge: 6.95,
      heads: [2.16, 4.43],
      tall: [1.29, 1.14],
      wall: 'brick:#a87659',
      porch: 'none',
      homes: [
        ['w859866487', 'L', { paint: '#334a50', paving: 'concrete' }],
        ['w859866488', 'R', { paint: '#783832', garden: 'beds', porch: 'hood' }],
        ['w132572864', 'L', { paint: '#53504c', glazing: 'top' }],
      ],
    },
    {
      type: 'steppedRow',
      ...path,
      edge: 2,
      eaves: 5.79,
      ridge: 6.9,
      porch: 'hood',
      wall: 'brick:#b28668',
      panels: 'board:#ddd9ca',
      heads: [2.25, 5.13],
      homes: [
        ['w859866485', 'R', { paint: '#635549' }],
        ['w859866486', 'L', { paint: '#4b5358', paving: 'block', panels: 'board:#807b72' }],
        ['w132572861', 'R', { paint: '#32504b', garden: 'beds', doorStyle: 'panel' }],
      ],
    },
  ],
} satisfies StreetStudy
