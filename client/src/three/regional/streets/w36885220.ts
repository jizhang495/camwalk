import type { StreetStudy } from '../streetStudies'

// Castle Street, from the Newton downhill. The 2012 appraisal, p.17,
// identifies the old shopfronts ending in a three-storey house. OSM at
// 774e0cc2a gives individual houses, so retain the shop woodwork and
// leave all signs blank. Sash spacing, paint and uses are conjectural.
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=18
// EA 1 m heights. The three middle front walls share a 7.25 m deep
// roof, then a deeper, lower roof steps down the slope by Castle Park.
// The flags meet the front doors here. No projecting bays.
const buff = 'gault:#beae8e'
const slate = 'slate:#5e6368'
const white = 'painted:#eee9dc'
const green = '#354b48'

export default {
  homes: [
    {
      type: 'plainRow',
      edge: 6,
      depth: 7.23,
      eaves: 5.6,
      ridge: 7.2,
      rear: [4.35, 5.73, 'gable'],
      outrigger: false,
      wall: buff,
      coat: white,
      panes: [3, 2],
      upperWindows: [
        [0.27, 1, 1],
        [0.71, 1, 1],
      ],
      homes: [
        [
          'w127812940',
          'R',
          { paint: '#433e39', shop: { door: 'left', paint: green, stall: 0.73, high: 2.74 } },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 3,
      depth: 7.22,
      eaves: 6.23,
      ridge: 8.31,
      wall: buff,
      cover: slate,
      outrigger: false,
      arch: 'gauged',
      heads: [2.63, 5.44],
      panes: [2, 2],
      homes: [
        [
          'w1474752406',
          'L',
          { paint: '#403d48', coat: 'render:#ded6bf', shop: { door: 'right', paint: '#633837', stall: 0.7 } },
        ],
        [
          'w127812941',
          'R',
          { paint: green, shop: { door: 'middle', paint: '#415265', fascia: '#2d3a47', awning: '#9b8a6c' } },
        ],
        [
          'w127812945',
          'L',
          {
            edge: 4,
            paint: '#632f30',
            coat: white,
            rear: [4.3, 5.3, 'lean'],
            shop: { door: 'right', paint: '#4c433c', stall: 0.49 },
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 3,
      eaves: 5,
      ridge: 7.5,
      depth: 10.04,
      wall: 'gault:#b09b76',
      cover: slate,
      outrigger: false,
      panes: [3, 2],
      heads: [2.25, 4.45],
      upperWindows: [
        [0.22, 1, 1],
        [0.53, 1, 1],
        [0.82, 1, 1],
      ],
      homes: [
        [
          'w127812960',
          'R',
          { paint: '#394439', shop: { door: 'left', paint: '#465756', high: 2.67, stall: 0.64 } },
        ],
      ],
    },
    {
      type: 'tallTownRow',
      edge: 3,
      eaves: 9.4,
      ridge: 12.5,
      depth: 9.66,
      wall: buff,
      cover: slate,
      outrigger: false,
      panes: [3, 2],
      arch: 'gauged',
      lintel: 'gault:#ad9d79',
      band: 'render:#e1d7c5',
      bandAt: [3.46],
      garden: 'paved',
      raise: 0.12,
      cellar: [],
      heads: [2.88, 5.89],
      homes: [['w127812948', 'RL', { paint: green, each: { 1: { paint: '#563d35' } } }]],
    },
  ],
} satisfies StreetStudy
