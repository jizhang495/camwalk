import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Harshel Court occupies the old Croft plot. The two short ranges
// south of the access road are just 6.7 and 6.9 m deep across their
// long elevations. Turn their doors to the common forecourt and allow
// for eight small houses, consistent with the 39–41 m² examples.
// https://capturingcambridge.org/projects/queen-ediths/hartington-grove/
// https://www.getthedata.com/house-prices/property/1-harshel-court-hartington-grove-cambridge-cb1-7ub
// https://www.getthedata.com/house-prices/property/3-harshel-court-hartington-grove-cambridge-cb1-7ub
// Sources checked 26 December 2026. EA 1 m roof heights. Exact divisions,
// finishes, the porch details and extent of hardstanding estimated.
const court = {
  roof: 'gable',
  wall: 'brick:#ac8061',
  panelFrom: 1.25,
  panels: 'board:#e0ddd0',
  gutter: '#494546',
  trim: '#e9e7db',
  stack: 'none',
  cover: 'concrete:#65564f',
  door: 0.79,
  doorStyle: 'half',
  porch: 'hood',
  glazing: 'plain',
  lower: [[0.69, 1.47, 2]],
  upperWindows: [
    [0.27, 0.72, 1],
    [0.73, 1.32, 2],
  ],
  garden: 'beds',
  drive: 'none',
  paving: 'flags',
  flatBacks: true,
  screen: false,
} satisfies HomeChange
export default {
  homes: [
    {
      ...court,
      type: 'steppedRow',
      edge: 0,
      eaves: 5.6,
      ridge: 6.9,
      depth: 6.69,
      plot: 4.25,
      homes: [
        [
          'w172294591',
          'LRLRL',
          {
            each: {
              0: { paint: '#3d5661', garden: 'open' },
              1: { paint: '#556458', porch: 'none' },
              2: { paint: '#783f36', panels: 'board:#6b5445' },
              3: { paint: '#53483d', garden: 'picket' },
              4: { paint: '#42514b', garden: 'open', glazing: 'top' },
            },
          },
        ],
      ],
    },
    {
      ...court,
      type: 'steppedRow',
      edge: 2,
      eaves: 5.8,
      ridge: 7.1,
      depth: 6.94,
      plot: 4.05,
      wall: 'brick:#b08767',
      panels: 'board:#756355',
      homes: [
        [
          'w172294561',
          'RLR',
          {
            each: {
              0: { paint: '#384651', garden: 'open' },
              1: { paint: '#5a3934', porch: 'glazed', panels: 'board:#e4dbca' },
              2: { paint: '#455949', paving: 'block' },
            },
          },
        ],
      ],
    },
    // The older range immediately north addresses the bend in Hartington
    // Grove. Respect the recessed rear court in the mapped outline.
    {
      type: 'tallBayRow',
      road: 'w23911368',
      edge: 6,
      eaves: 6.1,
      ridge: 8.2,
      depth: 7.78,
      rear: [5.17, 6.36, 'gable'],
      outrigger: false,
      flatBacks: true,
      cover: 'slate:#5f6064',
      wall: 'gault:#b6a17d',
      dentil: 'brick:#97583f',
      arch: 'segment',
      porch: 'round',
      garden: 'wall',
      drive: 'none',
      paving: 'flags',
      at: [5.02, 10.42],
      homes: [
        [
          'w172294578',
          'LRL',
          {
            each: {
              0: { paint: '#344b58', garden: 'rail', panes: [2, 1] },
              1: { paint: '#375246', porch: 'none', loft: ['light'] },
              // The street turns away at the corner. Leave room to
              // approach this door obliquely across an open garden.
              2: { paint: '#713d38', garden: 'open', door: 1.3, paving: 'tiles', doorStyle: 'stained' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
