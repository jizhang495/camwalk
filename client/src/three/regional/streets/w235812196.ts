import type { StreetStudy } from '../streetStudies'

// Two houses against the service lane behind Chesterton Road. OSM gives
// the 1.9 m offset to the lane and the break behind the first frontage.
// The EA composite (flight unknown) gives 3.0 and 8.2 m for w235812194.
// Read this as a steep roof with rooms in it. The second has no return,
// so its roofline, like the openings and colours, is an estimate.
// Local brick and slate palette from the 2020 De Freville appraisal.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
export default {
  homes: [
    {
      type: 'lowBungalow',
      edge: 0,
      eaves: 3.25,
      ridge: 8.2,
      depth: 5.1,
      roof: 'gable',
      stack: 'far',
      pots: 2,
      wall: 'gault:#b2a17b',
      cover: 'slate:#5b6063',
      gutter: '#333738',
      frame: '#e8e6dc',
      dormers: [
        { at: 0.31, wide: 1.62, high: 1.24, lights: 2, roof: 'gable' },
        { at: 0.73, wide: 1.5, high: 1.24, lights: 2, roof: 'gable' },
      ],
      lower: [
        [0.23, 1.56, 2],
        [0.76, 1.65, 2],
      ],
      rear: [3.1, 5.15, 'gable'],
      porch: 'none',
      garden: 'none',
      drive: 'none',
      screen: false,
      bins: false,
      homes: [['w235812194', 'C', { paint: '#345255' }]],
    },
    {
      type: 'cottage',
      edge: 0,
      eaves: 5.4,
      ridge: 7.7,
      depth: 7.3,
      wall: 'painted:#e5dfcc',
      lintel: 'brick:#945946',
      cover: 'slate:#646669',
      doorStyle: 'fan',
      porch: 'none',
      garden: 'none',
      drive: 'none',
      screen: false,
      bins: false,
      rear: [2.65, 3.42, 'lean'],
      homes: [['w235812192', 'L', { paint: '#854a37' }]],
    },
  ],
} satisfies StreetStudy
