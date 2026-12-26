import type { StreetStudy } from '../streetStudies'

// West side of Hinton Avenue, Cherry Hinton Road to Cavendish Avenue.
// Across the street, the photograph of No. 11 has pale canted bays, red
// bands and door arches on buff brick and a slate roof with broad stacks.
// Cambridge City Council describes the mixed roof profiles in §§9.12–13.
// https://www.bluesproperty.com/assets/files/downloads/project/Hinton-Avenue_1342023.pdf#page=1
// https://democracy.cambridge.gov.uk/documents/s63911/23-02094-FUL%20-%205%20Hinton%20Avenue.pdf
// These 2023 references guide the style here. The bays, divisions of the
// long outlines, finishes, garden walls and rear wing heights are estimates.
//
// EA 2022 composite, OSM 16 December 2026. Keep each pair under one
// ridge. Take the lower eaves where the northern sample runs into the
// roof (8.2 / 8.2 at w172667481) and infer w172667475 from its partner.
// Every long rear wing here is already in the outline.

// The playable edge follows the kerb on this side. Leave an unbroken
// strip between it and the garden walls, with paths across the verge.
const verge = { footway: 6.6, crossing: 4.65 }
const pair = {
  ...verge,
  type: 'stoneBayRow',
  edge: 0,
  outrigger: false,
  wall: 'gault:#bba47c',
  cover: 'slate:#585c62',
  crest: '#62514a',
  band: 'brick:#9c5540',
  bandHigh: 0.16,
  bandOn: 'front',
  lintel: 'brick:#9c5540',
  arch: 'segment',
  dentil: 'brick:#a45b44',
  trim: '#f0e5cd',
  sill: '#eadfc9',
  doorStyle: 'stained',
  stackWall: 'gault:#a58c67',
  stackBand: 'brick:#975342',
  pots: 6,
  garden: 'wall',
  drive: 'front',
  paving: 'gravel',
  screen: false,
  flatBacks: true,
} as const

export default {
  homes: [
    // A taller roof just behind the corner, with a broad front and short
    // return to Cherry Hinton Road. Keep the north end clear of the junction.
    {
      ...verge,
      type: 'tallBayRow',
      edge: 0,
      eaves: 6.3,
      ridge: 9.3,
      roof: 'hip',
      outrigger: false,
      upper: 'render:#e4dccb',
      wall: 'brick:#9d624a',
      cover: 'plain:#6c5044',
      bay: { wide: 2.7, out: 0.83, top: 'hip', lights: 3 },
      doorStyle: 'half',
      porch: 'arch',
      garden: 'hedge',
      paving: 'gravel',
      drive: 'front',
      homes: [
        [
          'w173463222',
          'LR',
          {
            each: {
              0: { paint: '#334650', lower: [[0.39, 0.9, 1]], upperWindows: [[0.23, 1.6, 2]] },
              1: { paint: '#5e3935', garden: 'open', upperWindows: [[0.23, 1.6, 2]] },
            },
          },
        ],
      ],
    },
    {
      ...pair,
      depth: 7.46,
      eaves: 6.5,
      ridge: 8.75,
      rear: [5.2, 6.41, 'gable'],
      bandAt: [3.1, 5.9],
      heads: [2.65, 5.54],
      tall: [1.72, 1.6],
      homes: [
        ['w172667560', 'R', { paint: '#2c4863', loft: ['light'], paving: 'tiles' }],
        [
          'w173463221',
          'L',
          { paint: '#5b3630', garden: 'picket', bay: { wide: 2.04 }, rear: [3.2, 4.33, 'lean'] },
        ],
      ],
    },
    {
      ...pair,
      depth: 7.22,
      eaves: 6.69,
      ridge: 8.35,
      type: 'tallBayRow',
      porch: 'round',
      bay: { wide: 2.6, out: 0.7 },
      bandAt: [3.16, 5.96],
      heads: [2.74, 5.73],
      tall: [1.82, 1.65],
      rear: [5.58, 6.66, 'gable'],
      homes: [
        ['w172667481', 'R', { paint: '#283c40', loft: ['box'], paving: 'block', garden: 'open' }],
        ['w173463219', 'L', { edge: 2, paint: '#51614d', drive: 'none', coat: 'painted:#ece6d8' }],
      ],
    },
    {
      ...pair,
      depth: 6.87,
      eaves: 7.1,
      ridge: 8.45,
      rear: [5.35, 6.6, 'gable'],
      wall: 'gault:#b6a079',
      bay: { wide: 2.56, out: 0.75, lights: 2 },
      cogged: 'eaves',
      bandAt: [3.17, 6.34],
      heads: [2.82, 6.05],
      tall: [1.91, 1.8],
      homes: [
        ['w172667477', 'R', { paint: '#6b3830', loft: ['light'], paving: 'flags' }],
        ['w173463233', 'L', { edge: 2, paint: '#274355', garden: 'privet', rear: [3.1, 4.34, 'lean'] }],
      ],
    },
    // A narrow frontage beside a broader one. Both run deep into the plot.
    {
      ...pair,
      depth: 7.24,
      eaves: 6.7,
      ridge: 8.7,
      rear: [4.9, 6.21, 'gable'],
      bandAt: [3.1, 6.05],
      heads: [2.65, 5.7],
      tall: [1.78, 1.62],
      homes: [
        [
          'w172667475',
          'R',
          { paint: '#364c43', bay: { wide: 1.95, out: 0.54 }, drive: 'none', garden: 'picket' },
        ],
        [
          'w173463230',
          'L',
          { edge: 2, paint: '#303643', bay: { wide: 2.64 }, paving: 'block', loft: ['lights'] },
        ],
      ],
    },
    {
      ...pair,
      type: 'redBayRow',
      depth: 8,
      eaves: 6.65,
      ridge: 8.35,
      rear: [5.65, 6.9, 'gable'],
      wall: 'gault:#c2ab81',
      bay: { wide: 2.67, out: 0.78, lights: 2 },
      porch: 'round',
      bandAt: [3.03, 5.86],
      heads: [2.73, 5.7],
      tall: [1.79, 1.7],
      homes: [
        ['w172667499', 'R', { paint: '#534039', loft: ['box'], garden: 'privet' }],
        ['w173463228', 'L', { edge: 2, paint: '#1d4150', paving: 'tiles', garden: 'wall' }],
      ],
    },
  ],
  // A much shallower block at the foot of the run, with its only rear
  // projection at the northern end. Use and exact door count uncertain.
  blocks: [
    [
      'w172667465',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 6.4,
        ridge: 8.1,
        roof: 'gable',
        wall: 'gault:#bda47a',
        cover: 'slate:#615e5b',
        frame: '#edece5',
        door: '#33474b',
        bands: [[3.15, 0.18, 'brick:#915845']],
        canopy: 'hood',
        walls: { 0: ['WnwWnwWnwWnwWnw', 'WDwWnwWDwWnwWDw'], 1: ['.w.', '.s.'], 4: ['wWsWwWsWwWsW'] },
        usual: ['s'],
      },
    ],
  ],
} satisfies StreetStudy
