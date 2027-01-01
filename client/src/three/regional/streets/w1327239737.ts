import type { StreetStudy } from '../streetStudies'

// The two gables sit together in the middle of the west pair. On the
// north half the dark solar panels occupy the front slope. June 2024
// ground and drone views show the two roof lights on this side.
// https://www.greatercambridge.org.uk/news/milton-road-update-june-2024
const cream = 'render:#ece5d9'
export default {
  homes: [
    {
      type: 'gabletSemi',
      edge: 0,
      eaves: 6.064,
      ridge: 8.437,
      depth: 8.929,
      roof: 'gable',
      cover: 'plain:#b16b4b',
      crest: '#995d41',
      rear: [5.481, 6.913, 'hip'],
      stack: 'far',
      stackWall: 'brick:#8c5845',
      stackLong: 1.336,
      stackHigh: 0.886,
      wall: cream,
      upper: cream,
      quoins: false,
      sides: cream,
      trim: '#f1eee5',
      gutter: '#555454',
      bay: {
        shape: 'canted',
        storeys: 2,
        wide: 3.017,
        out: 0.749,
        at: 0.738,
        top: 'gable',
        gable: cream,
        apron: cream,
        base: 'brick:#98634e',
        lights: 3,
      },
      door: 1.414,
      porch: 'arch',
      doorStyle: 'half',
      doorHead: 'brick:#915338',
      upperWindows: [[0.184, 1.393, 3]],
      lower: [],
      heads: [2.383, 5.499],
      tall: [1.427, 1.502],
      garden: 'hedge',
      plot: 6.456,
      drive: 'side',
      paving: 'gravel',
      divider: 'fence',
      dividerHigh: 0.932,
      screen: false,
      homes: [
        [
          'w170756168',
          'LR',
          {
            each: {
              0: { paint: '#595457', loft: ['lights'], garden: 'privet', paving: 'block' },
              1: {
                paint: '#48685f',
                loft: ['solar'],
                wall: 'render:#d3ddd7',
                upper: 'render:#d3ddd7',
                drive: 'front',
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
