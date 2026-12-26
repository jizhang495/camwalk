import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Across the backs of St Margaret’s Square the ground falls to Cavendish
// Avenue. All three long fronts look south, with gardens towards the street.
// Cambridge City Council, 18 May 2011, sections 1.1 and 1.2: the row of four
// ending at No. 65 has cream render, tiles and gables above the end houses.
// https://democracy.cambridge.gov.uk/documents/s4585/11-0262%20report.pdf
// https://capturingcambridge.org/queen-ediths/cavendish-avenue/cavendish-avenue-history/
//
// OSM 16 Dec 2026 and the 2022 EA lidar composite. Compare the two
// short pairs and the 35 m fronts. The matching run nearest Hinton Avenue
// is modelled on the report. Its exact numbers are uncertain. The other
// two terraces follow the same spacing. Gables, door positions, garden
// boundaries and the finishes of individual houses are estimates. The
// level of w172294596 follows w172294716. The unmatched sides of the
// pairs use the eaves and ridges of their partners. No height at w172294565.
const avenue = {
  type: 'councilPlain',
  road: 'w23911370',
  // The route has only the northern footway at the playable perimeter.
  // Set back the hedges and continue the drives across the grass strip.
  footway: 6.6,
  crossing: 4.65,
  edge: 0,
  wall: 'render:#e7ddc5',
  cover: 'plain:#715044',
  crest: '#80553e',
  frame: '#f4efe6',
  trim: '#e7e4dc',
  glazing: 'top',
  doorStyle: 'panel',
  porch: 'hood',
  hood: '#eae8db',
  stackWall: 'brick:#915c47',
  pots: 3,
  garden: 'hedge',
  drive: 'front',
  paving: 'gravel',
  flatBacks: true,
} as const
const end: HomeChange = {
  gables: [{ wide: 5.3, at: 0.56, top: 7.86, wall: 'render:#e7ddc5' }],
  lower: [[0.67, 2.24, 4]],
  upperWindows: [
    [0.21, 1.05, 2],
    [0.66, 1.86, 3],
  ],
}
export default {
  homes: [
    // The drive turns south of the final pair. This smaller house faces
    // the spur. Assume a low upper storey under the 4.8 m eaves.
    {
      type: 'lowSemi',
      edge: 2,
      eaves: 4.8,
      ridge: 6.5,
      roof: 'gable',
      cover: 'plain:#685246',
      wall: 'brick:#aa7357',
      bay: false,
      lower: [[0.67, 2.34, 3]],
      upperWindows: [
        [0.23, 1.17, 2],
        [0.67, 1.95, 3],
      ],
      heads: [2.13, 4.41],
      tall: [1.3, 1.1],
      porch: 'lean',
      garden: 'open',
      drive: 'front',
      screen: false,
      homes: [['w172294718', 'L', { paint: '#3b4741' }]],
    },
    // The west end of the study has a rear return on the third house.
    {
      ...avenue,
      eaves: 6.1,
      ridge: 7.9,
      depth: 7.72,
      wall: 'render:#d9d1b8',
      rear: [3.05, 4.36, 'gable'],
      homes: [
        [
          'w172294716',
          'RLLR',
          {
            each: {
              0: { paint: '#4f5f52', drive: 'side', garden: 'privet' },
              1: { paint: '#384760', garden: 'open', porch: 'glazed' },
              2: { paint: '#693934', paving: 'block', garden: 'beds' },
              3: { paint: '#f1e8d6', drive: 'side', porch: 'lean', hood: 'plain:#6f5041' },
            },
          },
        ],
      ],
    },
    // A wide pair on a deeper building line, then two gault fronts.
    {
      ...avenue,
      eaves: 6.3,
      ridge: 8.4,
      depth: 6.43,
      roof: 'hip',
      lower: [
        [0.47, 1.43, 2],
        [0.8, 1.86, 3],
      ],
      upperWindows: [
        [0.17, 1.05, 2],
        [0.46, 1.42, 2],
        [0.8, 1.56, 3],
      ],
      homes: [
        ['w172294558', 'L', { paint: '#485961', porch: 'gable', garden: 'privet' }],
        [
          'w177338231',
          'R',
          { paint: '#764630', wall: 'render:#e3d6be', rear: [3.1, 3.81, 'lean'], paving: 'concrete' },
        ],
      ],
    },
    {
      ...avenue,
      eaves: 5.6,
      ridge: 8,
      depth: 8.35,
      wall: 'gault:#c8ad80',
      bay: { shape: 'square', wide: 2.52, lights: 3, top: 'hip' },
      lower: [],
      upperWindows: [
        [0.22, 1.06, 2],
        [0.66, 1.74, 3],
      ],
      rear: [3, 4.45, 'gable'],
      homes: [
        ['w172294632', 'L', { paint: '#395142', garden: 'wall', drive: 'side' }],
        ['w177338259', 'R', { paint: '#4c3b32', porch: 'glazed', paving: 'block' }],
      ],
    },
    {
      ...avenue,
      eaves: 5.75,
      ridge: 8.23,
      wall: 'brick:#ad7559',
      porch: 'gable',
      upper: 'render:#efe6d8',
      side: [5.55, 7.82, 'gable'],
      lower: [[0.65, 2.28, 3]],
      upperWindows: [
        [0.25, 1.25, 2],
        [0.65, 1.78, 3],
      ],
      homes: [['w172294565', 'L', { paint: '#4a5369', garden: 'beds' }]],
    },
    {
      ...avenue,
      eaves: 6.1,
      ridge: 7.9,
      depth: 7.66,
      rear: [3.02, 4.14, 'gable'],
      homes: [
        [
          'w172294596',
          'RLLR',
          {
            each: {
              0: { ...end, paint: '#3c4b58', paving: 'block' },
              1: { paint: '#7b4535', porch: 'glazed', garden: 'wall' },
              2: { paint: '#f2ecdf', garden: 'open', paving: 'gravel' },
              3: { ...end, paint: '#324b46', drive: 'side' },
            },
          },
        ],
      ],
    },
    // The end projections and the deeper rooms of the eastern pair share
    // the original outline. Fit the rear roofs independently of the gables.
    {
      ...avenue,
      eaves: 6,
      ridge: 8,
      depth: 7.47,
      rear: [2.72, 3.72, 'lean'],
      homes: [
        [
          'w172294679',
          'RLLR',
          {
            each: {
              0: { ...end, paint: '#4f5949', drive: 'side' },
              1: { paint: '#325665', garden: 'picket', drive: 'none', porch: 'recess' },
              2: { paint: '#634939', garden: 'open', paving: 'block' },
              3: { ...end, paint: '#823d2c', drive: 'side', porch: 'glazed' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
