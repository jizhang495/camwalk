import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Rustat Road at the southern walk out of Flamsteed Close. East Area
// Committee, 22 June 2006, 25 Rustat Road, describes the hipped pairs,
// lean-tos and rear glazing. It is evidence of the local form only.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20060622/Agenda/Item%2010.6%20-%2025%20Rustat%20Road.pdf
// The map (16 December 2026) shows which walls come forward and which
// gardens have back wings. The west roofs use the 2022 EA 1 m composite
// fits on w172508639 and w172508645. Other heights are interpolated,
// finishes, roof details, openings, garden boundaries and drives inferred.
const rustat = {
  road: 'w143731104',
  wall: 'brick:#a36850',
  upper: 'dash:#ded2b7',
  cover: 'plain:#684e44',
  sides: 'brick:#a87657',
  gardenWall: 'brick:#9e624c',
  gutter: '#393738',
  stackWall: 'brick:#945d4a',
  drive: 'front',
  paving: 'block',
  garden: 'wall',
  divider: 'hedge',
  screen: true,
  flatBacks: true,
} satisfies HomeChange
const lean = [2.46, 3.32, 'lean'] satisfies HomeChange['rear']

export default {
  homes: [
    // Continue the roof and low bay across from w172506969 (w48615153).
    {
      ...rustat,
      type: 'paleSemi',
      edge: 2,
      eaves: 5.5,
      ridge: 8.1,
      depth: 8.6,
      roof: ['gable', 'hip'],
      cover: 'plain:#715142',
      upper: 'render:#e3dbca',
      stack: 'far',
      garden: 'hedge',
      drive: 'side',
      paving: 'gravel',
      lower: [[0.36, 1.42, 2]],
      upperWindows: [
        [0.14, 1.05, 2],
        [0.36, 1.48, 2],
        [0.73, 2.42, 3],
      ],
      bay: { at: 0.73, wide: 3.07, out: 0.71 },
      rear: lean,
      homes: [['w172506971', 'R', { paint: '#743a34' }]],
    },
    // East verge facing the approach. The first house is nearly twice
    // the usual width, with room for two bays and an entrance on axis.
    {
      ...rustat,
      type: 'detached',
      edge: 2,
      eaves: 5.95,
      ridge: 8.88,
      depth: 11.96,
      upper: 'render:#e3ddcd',
      stack: 'both',
      stackIn: 2.72,
      bay: { wide: 3.15, out: 0.72, twin: true, at: 0.78, top: 'hip', base: 'brick:#9d694f' },
      upperWindows: [
        [0.22, 2.44, 3],
        [0.5, 1.65, 2],
        [0.78, 2.44, 3],
      ],
      garden: 'privet',
      drive: 'side',
      paving: 'gravel',
      flank: 'hedge',
      walls: {
        left: {
          lower: [
            [0.25, 1.23, 2],
            [0.62, 1.48, 2],
          ],
          upper: [
            [0.23, 1.32, 2],
            [0.61, 1.56, 2],
          ],
        },
      },
      homes: [['w172506956', 'C', { paint: '#30434a' }]],
    },
    // Recessed inside doors on either side of the 9.7 m shared wall.
    {
      ...rustat,
      type: 'wingPair',
      eaves: 5.76,
      ridge: 8.64,
      depth: 9.7,
      front: [5.44, 7.35, 'hip'],
      porch: 'hood',
      door: 1.23,
      upperWindows: [[0.15, 1.12, 2]],
      homes: [
        ['w172506983', 'R', { edge: [4, 0], paint: '#643637', garden: 'hedge' }],
        ['w172506970', 'L', { edge: [2, 4], paint: '#374954', paving: 'concrete' }],
      ],
    },
    {
      ...rustat,
      type: 'wingPair',
      edge: [4, 6],
      eaves: 5.78,
      ridge: 8.72,
      depth: 9.05,
      upper: 'render:#e5dec9',
      front: [5.6, 7.42, 'hip'],
      rear: [2.6, 3.52, 'hip'],
      door: 2.29,
      porch: 'gable',
      stack: 'middle',
      lower: [[0.4, 2.23, 3]],
      upperWindows: [
        [0.15, 1.2, 2],
        [0.4, 2.16, 3],
      ],
      garden: 'open',
      paving: 'gravel',
      homes: [['w172506959', 'L', { paint: '#434b3d' }]],
    },
    // West side. A set-back north wing looks along the footpath.
    {
      ...rustat,
      type: 'paleSemi',
      edge: 0,
      eaves: 5.8,
      ridge: 8.56,
      depth: 9.65,
      side: {
        eaves: 5.25,
        ridge: 6.8,
        roof: 'hip',
        walls: { right: { lower: [[0.33, 1.18, 2]], upper: [[0.6, 1.16, 2]] } },
      },
      rear: lean,
      stack: 'middle',
      bay: { wide: 2.5, at: 0.68, out: 0.62 },
      garden: 'hedge',
      flank: 'hedge',
      drive: 'front',
      paving: 'flags',
      homes: [['w172508640', 'L', { paint: '#845040' }]],
    },
    {
      ...rustat,
      type: 'baySemi',
      edge: 2,
      eaves: 6.1,
      ridge: 8.7,
      depth: 10.96,
      wall: 'brick:#9b654c',
      upper: 'dash:#e4d8be',
      cover: 'plain:#624c41',
      bay: { wide: 2.92, at: 0.7, apron: 'tile:#904f3e', skirt: true },
      porch: 'hood',
      stack: 'far',
      door: 1.35,
      upperWindows: [[0.18, 1.19, 2]],
      homes: [
        ['w172508638', 'R', { paint: '#34434d', garden: 'privet', drive: 'side', rear: lean }],
        [
          'w172508639',
          'L',
          { paint: '#6c3433', paving: 'gravel', rear: { eaves: 2.4, ridge: 3.24, roof: 'lean', glazed: true } },
        ],
      ],
    },
    {
      ...rustat,
      type: 'wingPair',
      edge: [0, 2],
      depth: 11.38,
      eaves: 5.5,
      ridge: 8.6,
      front: [5.2, 7.1, 'hip'],
      door: 1.12,
      upperWindows: [[0.15, 0.98, 2]],
      stack: 'middle',
      garden: 'hedge',
      paving: 'concrete',
      homes: [['w172508645', 'L', { paint: '#395247' }]],
    },
  ],
} satisfies StreetStudy
