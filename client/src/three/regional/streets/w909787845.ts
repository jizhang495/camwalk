import type { StreetStudy } from '../streetStudies'

// The last two doors of the row that starts at no. 24, beyond
// the pavement turning off w206266813. Survey TL4060.
export default {
  tarmac: true,
  homes: [
    {
      type: 'flushRow',
      edge: 0,
      floors: 3,
      eaves: 8.046,
      ridge: 10.879,
      wall: 'brick:#ad6246',
      upper: 'render:#e3decf',
      split: 5.254,
      cover: 'plain:#635140',
      crest: '#6b5447',
      trim: '#ece8df',
      overhang: 0.116,
      pipe: '#3b352e',
      gutter: '#352f29',
      sill: '#c8b789',
      frame: '#e8e6dd',
      porch: 'hood',
      porchSize: [1.697, 0.824],
      porchPaint: '#ae9b78',
      hood: '#817961',
      glazing: 'plain',
      door: 1.106,
      doorStyle: 'plank',
      screen: false,
      garden: 'open',
      paving: 'concrete',
      stack: 'none',
      lower: [[0.656, 1.571, 2, 2.075, 1.367]],
      upperWindows: [
        [0.242, 0.724, 1],
        [0.665, 1.428, 2],
      ],
      homes: [
        ['w869928336', 'L', { paint: '#e9e1d5', patches: [[0.666, 2.111, 0.23, 8.033, 'render:#e2d9c8']] }],
        [
          'w869928335',
          'R',
          {
            paint: '#f0eadb',
            walls: {
              left: {
                lower: [[0.253, 1.049, 2]],
                upper: [
                  [0.251, 1.061, 2],
                  [0.66, 0.827, 1],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
