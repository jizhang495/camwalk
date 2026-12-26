import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coldhams Grove. East Area Committee 26 March 2013, pp.43-44, describes
// flats, terraces and semis, with Cambridge stock brick and tiles at
// no.10, one of the pair at the head of the street.
// https://democracy.cambridge.gov.uk/documents/g1264/Public%20reports%20pack%2026th-Mar-2013%2019.00%20East%20Area%20Committee.pdf?T=10#page=49
// Retrofit examples including Coldhams Grove in the 2024 presentation:
// https://lse.lhcprocure.org.uk/media/nuzbjjsv/lhc-retrofit-for-a-net-zero-future-presentation.pdf#page=65
// OSM December 2026 supplies the pairs of flats at the mouth, the longer
// houses and the pair round the head. EA composite 2022 (flight unknown)
// for heights. Estimate the door counts and sides, roof ends, casements,
// relative shades and how far the more recent finishes extend.
const grove = {
  flatBacks: true,
  roof: 'gable',
  wall: 'gault:#b9a078',
  cover: 'plain:#655044',
  glazing: 'top',
  upperWindows: [
    [0.21, 1.1, 2],
    [0.69, 1.81, 3],
  ],
  gutter: '#3c3734',
  stackWall: 'gault:#ab9167',
  stackHigh: 0.91,
  pots: 2,
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  walls: {
    rear: {
      lower: [
        [0.25, 1.43, 2],
        [0.69, 1.8, 3],
      ],
      upper: [
        [0.24, 1.18, 2],
        [0.71, 1.66, 3],
      ],
    },
  },
} satisfies HomeChange
const stair = {
  floors: 2,
  roof: 'gable',
  ridges: 'along',
  wall: 'gault:#b79c74',
  cover: 'plain:#665144',
  gutter: '#393834',
  trim: '#e7dfd3',
  glazing: 'top',
  canopy: 'hood',
  sill: '#ddd5c9',
  head: 2.21,
  sizes: { W: [2.2, 1.28, 3], w: [1.28, 1.27, 2] },
} satisfies BlockOptions
export default {
  homes: [
    {
      type: 'councilPlain',
      ...grove,
      edge: 0,
      depth: 7.5,
      eaves: 5.6,
      ridge: 7.8,
      lower: [[0.68, 2.14, 3]],
      porch: 'hood',
      homes: [
        [
          'w132573832',
          'RLLR',
          {
            each: {
              0: { paint: '#3a5359', drive: 'front', paving: 'block' },
              1: { paint: '#6d3930', wall: 'render:#dfd8c8', garden: 'beds' },
              2: { paint: '#50423c', porch: 'none', garden: 'hedge' },
              3: { paint: '#ece5db', drive: 'front', paving: 'concrete' },
            },
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      ...grove,
      edge: 2,
      depth: 7.4,
      eaves: 5.98,
      ridge: 7.9,
      screen: false,
      lower: [[0.67, 2.38, 4]],
      upperWindows: [
        [0.2, 1.22, 2],
        [0.68, 2.08, 3],
      ],
      homes: [
        [
          'w132573828',
          'LRL',
          {
            each: {
              0: { paint: '#733a32', drive: 'front', paving: 'gravel' },
              // Keep the paired approaches clear at the turn into the footway.
              1: { paint: '#375044', porch: 'hood', bins: false },
              2: {
                paint: '#584137',
                door: 1.75,
                drive: 'front',
                paving: 'block',
                glazing: 'plain',
                bins: false,
              },
            },
          },
        ],
      ],
    },
    // Front across the turning head. Keep the path round the gable open.
    {
      type: 'councilPlain',
      ...grove,
      edge: 1,
      depth: 7.06,
      plot: 6.12,
      eaves: 5.59,
      ridge: 7.8,
      roof: 'hip',
      wall: 'gault:#c0aa80',
      porch: 'hood',
      homes: [
        ['w132573845', 'RL', { each: { 0: { paint: '#31475a', garden: 'beds' }, 1: { paint: '#634339' } } }],
      ],
    },
  ],
  blocks: [
    [
      'w132573833',
      'councilFlats',
      {
        ...stair,
        front: 0,
        eaves: 5.31,
        ridge: 7.4,
        door: '#2f4c50',
        walls: { 0: ['WwnwW', 'WwDwW'], 1: ['.s.', '...'], 2: ['wWWw', 'wFFw'], 3: ['.s.'] },
        stacks: [
          [3.22, 3.8, 2],
          [11.21, 3.8, 2],
        ],
      },
    ],
    [
      'w132573842',
      'councilFlats',
      {
        ...stair,
        front: 2,
        eaves: 5.88,
        ridge: 7.33,
        door: '#564036',
        walls: { 0: ['WwwW', 'WFFW'], 1: ['.s.'], 2: ['WwgwW', 'WwDwW'], 3: ['.s.', '...'] },
        wall: 'gault:#c4ac83',
        canopy: 'slab',
        stacks: [
          [3.7, 3.8, 2],
          [11.4, 3.8, 2],
        ],
      },
    ],
  ],
} satisfies StreetStudy
