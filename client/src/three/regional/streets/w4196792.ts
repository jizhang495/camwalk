import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Argyle Street, both lips of the back lane. Continue argyleCurve's
// gault fronts and dark slates (Geograph 4849967, 17 October 2015).
// https://www.geograph.org.uk/photo/4849967
// OSM at 774e0cc2a gives the four separate gable-roofed houses and the
// turn past the garages. The EA 2022 composite gives low eaves and a ridge
// just below 6 m on the pair across the yard. Their lofts, door hands,
// material colours, kitchen wings and number of garage doors estimated.
const front = {
  road: 'w4196787',
  edge: 1,
  wall: 'gault:#b3a17f',
  stackWall: 'gault:#958268',
  lintel: 'brick:#925947',
  arch: 'gauged',
  band: 'brick:#965d49',
  bandAt: [2.79],
  outrigger: { two: 2.3, one: 2.05 },
  garden: 'paved',
  heads: [2.38, 4.83],
} satisfies HomeChange

const yard = {
  floors: 1,
  roof: 'gable',
  ridge: 5.9,
  cover: 'concrete:#695448',
  wall: 'gault:#b89d71',
  stack: 'none',
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  porch: 'hood',
  plot: 1.45,
  flatBacks: true,
  lower: [
    [0.41, 1.34, 2],
    [0.76, 2.1, 3],
  ],
  loft: ['lights'],
  doorStyle: 'half',
} satisfies HomeChange

export default {
  homes: [
    {
      ...front,
      type: 'lintelRow',
      depth: 7.06,
      eaves: 5.6,
      ridge: 7.7,
      homes: [
        [
          'w133170641',
          'L',
          { paint: '#314649', doorStyle: 'fan', walls: { left: { upper: [[0.65, 0.75, 1]] } } },
        ],
      ],
    },
    {
      ...front,
      type: 'lintelRow',
      // Continue the roof and cogged cornice across w1446978991.
      depth: 7.35,
      eaves: 5.5,
      ridge: 7.6,
      wall: 'gault:#bbaa87',
      cover: 'slate:#616469',
      crest: '#726563',
      stackWall: 'gault:#a18f70',
      stackBand: 'brick:#865543',
      panes: [2, 1],
      doorStyle: 'long',
      motif: true,
      dentil: 'gault:#c2b38e',
      cogged: 'eaves',
      homes: [
        ['w1446978992', 'R', { paint: '#31415d', wall: 'gault:#c4ad85' }],
        ['w1446978993', 'L', { paint: '#783e35', outrigger: { one: 3.5 } }],
        [
          'w133170634',
          'R',
          {
            paint: '#383937',
            arch: 'flat',
            lintel: 'render:#dcd7c8',
            walls: { right: { upper: [[0.7, 0.78, 1]] } },
          },
        ],
      ],
    },
    {
      ...yard,
      type: 'lowBungalow',
      edge: 1,
      depth: 11.61,
      eaves: 3.5,
      homes: [['w133170658', 'R', { paint: '#41514c' }]],
    },
    {
      ...yard,
      type: 'lowBungalow',
      edge: 3,
      depth: 11.8,
      eaves: 3.9,
      rear: [2.65, 3.34, 'lean'],
      homes: [['w133170635', 'L', { paint: '#5e4038', frame: '#eee6d8' }]],
    },
  ],
  blocks: [
    [
      'w133170651',
      'store',
      {
        front: 3,
        roof: 'gable',
        ridges: 'along',
        eaves: 3.1,
        ridge: 4.4,
        wall: 'gault:#bfa780',
        cover: 'concrete:#665143',
        garageDoor: '#555e60',
        walls: { 3: ['GGGGG'] },
        sizes: { G: [2.43, 2.24, 0] },
      },
    ],
  ],
} satisfies StreetStudy
