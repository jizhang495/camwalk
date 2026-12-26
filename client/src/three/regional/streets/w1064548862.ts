import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Montague Road, final plots before Elizabeth Way. De Freville appraisal
// (2020), §§5.72–73 for gault with red detailing, canted stone bays, and
// the small pointed roofs on the north side.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// Fronts measured on Dec 2026 OSM outlines. Use each pair's EA 2022
// roofline, matching the other half where unsurveyed. Bay variants,
// windows to the rear, door hands and the lengths of additions inferred.
const red = 'brick:#9e5942'
const montague = {
  road: 'w3994648',
  edge: 5,
  outrigger: false,
  wall: 'gault:#bca77c',
  band: red,
  bandAt: [3.02],
  bandHigh: 0.15,
  bandOn: 'front',
  dentil: red,
  cover: 'slate:#61656b',
  crest: '#ad6044',
  pots: 6,
  stackBand: red,
  heads: [2.6, 5.43],
  tall: [1.83, 1.62],
  garden: 'wall',
  gardenWall: 'gault:#b39e78',
  paving: 'tiles',
  drive: 'none',
  doorStyle: 'stained',
  rear: [5.15, 6.35, 'shed'],
} satisfies HomeChange
export default {
  homes: [
    // North side, from the west. Slightly taller paired stone bays.
    {
      type: 'tallBayRow',
      ...montague,
      depth: 10.25,
      eaves: 6.5,
      ridge: 8.4,
      porch: 'round',
      bay: { wide: 2.76, out: 0.84, top: 'turret', rise: 1.85, moulded: true },
      homes: [
        ['w671736870', 'L', { edge: 3, paint: '#28444b' }],
        [
          'w671736868',
          'R',
          {
            paint: '#732933',
            rear: [
              [5, [5.4, 6.38, 'shed']],
              [4.6, 2.94],
            ],
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      ...montague,
      depth: 8.27,
      eaves: 6.2,
      ridge: 7.9,
      bay: { wide: 2.47, out: 0.71, top: 'battlement', moulded: true },
      homes: [
        ['w671736867', 'L', { paint: '#443836', stack: 'door' }],
        ['w671736865', 'R', { paint: '#406256', stack: 'door', doorStyle: 'fan' }],
      ],
    },
    {
      type: 'tallBayRow',
      ...montague,
      depth: 8.4,
      eaves: 6.62,
      ridge: 8.6,
      porch: 'arch',
      wall: 'gault:#c3af87',
      lintel: red,
      bay: { wide: 2.55, out: 0.79, top: 'turret', rise: 1.55, skirt: true },
      homes: [
        ['w671736864', 'L', { paint: '#28465c' }],
        ['w671736863', 'R', { paint: '#994c33', garden: 'privet' }],
      ],
    },
    {
      type: 'redBayRow',
      ...montague,
      depth: 8.9,
      eaves: 5.96,
      ridge: 8.85,
      wall: 'gault:#ad9975',
      bay: { wide: 2.36, out: 0.72, top: 'hip' },
      rear: [
        [4.5, [5.35, 6.61, 'shed']],
        [3.6, 2.92],
      ],
      homes: [
        ['w671736862', 'R', { paint: '#375853', loft: ['light'] }],
        ['w671736861', 'L', { edge: 3, doorStyle: 'panel', paint: '#622f2e' }],
      ],
    },
    {
      type: 'stoneBayRow',
      ...montague,
      depth: 9.08,
      eaves: 6.45,
      ridge: 8.48,
      bay: { top: 'parapet', moulded: true, roundels: true },
      gardenWall: red,
      homes: [
        ['w671736860', 'L', { paint: '#304656' }],
        ['w671736858', 'R', { paint: '#514439', doorStyle: 'long' }],
      ],
    },
    // Taller roof slopes south of the carriageway, with lower sills.
    {
      type: 'stoneBayRow',
      ...montague,
      edge: 1,
      depth: 10.55,
      eaves: 5.53,
      ridge: 8.51,
      heads: [2.38, 4.97],
      bay: { wide: 2.5, out: 0.7, top: 'battlement' },
      rear: [
        [4.3, [4.9, 6.2, 'shed']],
        [3.7, [2.42, 3.16, 'lean']],
      ],
      homes: [
        ['w671736823', 'R', { paint: '#34564a', loft: ['light'] }],
        ['w671736821', 'L', { paint: '#662e39', loft: ['lights'] }],
      ],
    },
    {
      type: 'redBayRow',
      ...montague,
      edge: 3,
      depth: 8.08,
      eaves: 5.53,
      ridge: 7.8,
      heads: [2.39, 4.99],
      wall: 'gault:#b3a079',
      porch: 'round',
      keystone: true,
      bay: { wide: 2.4, top: 'hip' },
      homes: [
        ['w671736820', 'R', { paint: '#2c4656' }],
        ['w671736818', 'L', { paint: '#383938', garden: 'beds', doorStyle: 'panel' }],
      ],
    },
    // The deep-set house by the service lane has a much wider front.
    {
      type: 'detached',
      road: 'w3994648',
      edge: 1,
      depth: 7.8,
      eaves: 5.6,
      ridge: 8.12,
      wall: 'render:#e4dece',
      cover: 'plain:#815443',
      bay: { twin: true, wide: 3.15, at: 0.79 },
      upperWindows: [
        [0.21, 2.12, 3],
        [0.5, 1.13, 2],
        [0.79, 2.12, 3],
      ],
      porch: 'gable',
      garden: 'open',
      drive: 'none',
      plot: 3.4,
      screen: false,
      homes: [['w169445992', 'C']],
    },
  ],
  // The L-shaped block turns the corner. Keep the junction free of
  // canopies and use the small return for the common stair.
  blocks: [
    [
      'w131301535',
      'cityFlats',
      {
        front: 6,
        floors: 3,
        eaves: 8.1,
        ridge: 8.1,
        parapet: 0.19,
        wall: 'brick:#ad8063',
        frame: '#e7e4d7',
        trim: '#565852',
        canopy: 'none',
        bands: [
          [2.65, 0.14, 'render:#e3dfd2'],
          [5.33, 0.14, 'render:#e3dfd2'],
        ],
        walls: {
          0: ['Wn'],
          1: ['WwnWwnW'],
          2: ['.s.'],
          3: ['wnW'],
          4: ['Wn'],
          5: ['nwn'],
          6: ['WgnW', 'WDnW'],
        },
        sizes: { W: [2.33, 1.3, 3] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
