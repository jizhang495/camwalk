import type { StreetStudy } from '../streetStudies'
import type { HomeChange } from '../homeTypes'
import type { BlockOptions } from '../homeBlocks'

// Hooper Street, from the Gwydir bollards to the railway. Fronts are on
// the long walls even where Ainsworth Street is nearer the end gables.
// Cambridge City Council, Mill Road Conservation Area Appraisal (2011),
// pp. 39–40. The 2019 Jubilee House report describes a detached 4½
// storey brick building under conversion and rear balconies, so allow
// four tiers of lights despite the older map's three storeys.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/MILL%20CAA.pdf
// https://democracy.cambridge.gov.uk/documents/g3635/Public%20reports%20pack%2006th-Nov-2019%2010.00%20Planning.pdf#page=169
// EA 1 m profiles, supplemented by mapped roof shapes and storeys.
// The newer, deeper two-storey row to the south follows the 2023 works.
// https://www.rocktownsend.co.uk/residential-projects/phase-1-mill-road-cambridge
// Exact divisions, door handing, glazing and yard additions are estimates.
const old: HomeChange = {
  wall: 'gault:#baa981',
  cover: 'slate:#606269',
  garden: 'none',
  flatBacks: true,
  outrigger: false,
  panes: [2, 1],
  scraper: true,
}
const south: HomeChange = {
  wall: 'gault:#bba689',
  cover: 'slate:#535455',
  frame: '#464748',
  flatBacks: true,
  eaves: 5.94,
  ridge: 8.2,
  garden: 'open',
  paving: 'block',
  drive: 'none',
  heads: [2.46, 5.25],
  tall: [1.79, 1.91],
}
const garages: BlockOptions = {
  eaves: 2.62,
  ridge: 3.42,
  wall: 'gault:#b29b73',
  roof: 'gable',
  cover: 'concrete:#655c55',
  trim: '#bdb4a7',
  garageDoor: '#6d7875',
  sizes: { G: [2.45, 2.17, 0] },
}
export default {
  homes: [
    // West of Sturton. Two shorter homes tucked behind the frontage
    // have no direct pavement connection in the map.
    {
      type: 'flushRow',
      edge: 3,
      garden: 'none',
      drive: 'none',
      flatBacks: true,
      wall: 'gault:#b9a487',
      cover: 'slate:#575c5e',
      homes: [
        ['w939319357', 'R', { eaves: 5.5, ridge: 6.5, paint: '#504744' }],
        [
          'w1000549983',
          'L',
          {
            eaves: 5.75,
            ridge: 7.34,
            wall: 'brick:#9b705a',
            lower: [
              [0.41, 1.56, 2],
              [0.75, 1.75, 2],
            ],
            upperWindows: [
              [0.19, 1.08, 1],
              [0.47, 1.42, 2],
              [0.76, 1.75, 2],
            ],
          },
        ],
      ],
    },
    {
      ...old,
      type: 'lintelRow',
      edge: 3,
      eaves: 7.5,
      ridge: 10.6,
      depth: 8.1,
      wall: 'gault:#b59b71',
      garden: 'open',
      paving: 'flags',
      paint: '#364942',
      heads: [2.88, 6.12],
      tall: [1.98, 1.89],
      porch: 'round',
      keystone: true,
      lower: [
        [0.17, 1.46, 2],
        [0.82, 1.46, 2],
      ],
      upperWindows: [
        [0.17, 1.43, 2],
        [0.5, 1.12, 1],
        [0.82, 1.43, 2],
      ],
      stack: 'both',
      loft: ['lights'],
      homes: [['w134255451', 'C']],
    },
    {
      ...old,
      type: 'bandedRow',
      edge: 5,
      depth: 7.7,
      eaves: 5.3,
      ridge: 8.2,
      rear: [4.8, 6.4, 'gable'],
      garden: 'paved',
      homes: [['w134255452', 'RLL', { each: { 0: { paint: '#394f54' }, 2: { coat: 'painted:#eee6da' } } }]],
    },
    // Small gault ranges along the older north kerb.
    {
      ...old,
      type: 'lintelRow',
      edge: 3,
      depth: 7.03,
      eaves: 6.1,
      ridge: 7.8,
      motif: true,
      homes: [['w37800289', 'LRL', { each: { 0: { paint: '#423f4d' }, 1: { paint: '#58362f' } } }]],
    },
    {
      ...old,
      type: 'plainRow',
      edge: 5,
      eaves: 5.4,
      ridge: 6.9,
      homes: [
        ['w37800291', 'RL', { depth: 4.7, rear: [4.22, 5.45, 'gable'], each: { 0: { paint: '#40574d' } } }],
        [
          'w37800292',
          'R',
          { depth: 7.26, rear: [4.73, 5.94, 'gable'], eaves: 5.7, ridge: 7.6, coat: 'painted:#e6dfcf' },
        ],
        [
          'w37800293',
          'RLRLRLR',
          {
            edge: 3,
            depth: 7.04,
            eaves: 5.8,
            ridge: 7.4,
            each: {
              1: { paint: '#813a32' },
              3: { coat: 'render:#eee7d9' },
              4: { paint: '#365662' },
              6: { paint: '#435440' },
            },
          },
        ],
      ],
    },
    {
      ...old,
      type: 'lintelRow',
      road: 'w3987060',
      edge: 0,
      depth: 6.4,
      eaves: 5.7,
      ridge: 7.5,
      wall: 'gault:#c5b088',
      lintel: 'render:#eee8d9',
      motif: true,
      homes: [
        [
          'w37800282',
          'RLRLL',
          { each: { 1: { coat: 'painted:#e8ded2' }, 2: { paint: '#364457' }, 3: { loft: ['light'] } } },
        ],
      ],
    },
    {
      ...old,
      type: 'lintelRow',
      edge: 5,
      eaves: 6.6,
      ridge: 7.6,
      depth: 4.9,
      heads: [2.76, 5.6],
      tall: [1.81, 1.7],
      rear: [5.2, 6.3, 'gable'],
      lower: [
        [0.27, 1.16, 2],
        [0.47, 1.16, 2],
        [0.66, 1.16, 2],
        [0.85, 1.16, 2],
      ],
      upperWindows: [
        [0.1, 1.04, 1],
        [0.28, 1.04, 1],
        [0.47, 1.04, 1],
        [0.66, 1.04, 1],
        [0.85, 1.04, 1],
      ],
      homes: [['w37800285', 'L', { paint: '#3d5156' }]],
    },
    {
      ...old,
      type: 'plainRow',
      road: 'w1466596266',
      edge: 2,
      eaves: 5.9,
      ridge: 7.4,
      wall: 'gault:#b4a07d',
      lower: [
        [0.44, 1.17, 1],
        [0.79, 1.17, 1],
      ],
      upperWindows: [
        [0.17, 0.86, 1],
        [0.44, 1.09, 1],
        [0.79, 1.09, 1],
      ],
      homes: [['w37800287', 'R']],
    },
    // The deep new row is split by the cycle route from Headly Street.
    {
      ...south,
      type: 'flushRow',
      edge: 1,
      depth: 11.6,
      homes: [
        [
          'w860622273',
          'RLRLRL',
          { each: { 0: { paint: '#56443a' }, 2: { paint: '#634535' }, 4: { paint: '#473c38' } } },
        ],
      ],
    },
    {
      ...south,
      type: 'flushRow',
      edge: 1,
      depth: 9.7,
      paint: '#4a3931',
      lower: [
        [0.44, 1.28, 1],
        [0.79, 1.59, 2],
      ],
      upperWindows: [
        [0.16, 0.8, 1],
        [0.44, 1.18, 1],
        [0.79, 1.59, 2],
      ],
      homes: [
        ['w1062467396', 'L'],
        ['w1062467395', 'R', { edge: 3, depth: 7.18, rear: [5.3, 6.3, 'gable'], wall: 'gault:#b49d7a' }],
      ],
    },
  ],
  blocks: [
    [
      'w134255450',
      'courtFlats',
      {
        front: 3,
        floors: 4,
        eaves: 11.6,
        ridge: 13.6,
        ground: 3.17,
        wall: 'brick:#9f6449',
        cover: 'slate:#52545d',
        lintel: 'brick:#813f33',
        glazing: 'bars',
        trim: '#d3c9b3',
        frame: '#e7e7da',
        sill: '#d0bca2',
        door: '#3f4f53',
        canopy: 'none',
        overhang: 0.14,
        piers: 0.11,
        bands: [
          [3.19, 0.14, 'gault:#c0aa81'],
          [10.95, 0.1, 'gault:#cea980'],
        ],
        walls: { 3: ['wwwww', 'wwDww'], 1: ['JwwJ', 'BwwB', 'FwwF'], 0: ['wgw', 'wgw'], 2: ['wnw'] },
        rail: 'glass:#424349',
        balcony: [1.08],
        sizes: { w: [1.18, 1.72, 2] },
        paths: [
          [
            [1518.42, 291.98],
            [1518.3, 293.5],
          ],
        ],
      },
    ],
    // Both long banks open into the same narrow lane. Keep the Hooper
    // return solid and turn the short western bank towards the drive.
    [
      'w135023405',
      'store',
      { ...garages, front: 0, eaves: 2.36, ridge: 3.72, garageDoor: '#55635f', walls: { 0: ['GGGGG'] } },
    ],
    [
      'w936814438',
      'store',
      { ...garages, front: 3, ridge: 3.1, walls: { 3: ['GGGGGGGGGGGGGG'], 1: ['...s...s...s..'] } },
    ],
    ['w936814439', 'store', { ...garages, front: 1, garageDoor: '#767a80', walls: { 1: ['GGGGGGGGGGGGGG'] } }],
    // Unidentified small premises near the railway. Keep them anonymous.
    [
      'w1197056471',
      'courtFlats',
      {
        front: 5,
        floors: 2,
        eaves: 5.58,
        ridge: 7.19,
        wall: 'gault:#b6a17b',
        cover: 'slate:#535458',
        bands: [],
        walls: { 5: ['www', 'wwd'] },
        paths: false,
        usual: ['n'],
      },
    ],
    [
      'w435193951',
      'courtFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.46,
        ridge: 7.38,
        wall: 'brick:#a87158',
        cover: 'slate:#585756',
        bands: [],
        walls: { 3: ['wn', 'Wd'] },
        paths: false,
        usual: ['s'],
      },
    ],
    [
      'w1337808031',
      'store',
      {
        front: 2,
        eaves: 2.54,
        ridge: 2.83,
        roof: 'lean',
        wall: 'plank:#7e6956',
        cover: 'zinc:#505357',
        walls: { 2: ['LssL'] },
        door: '#545350',
      },
    ],
  ],
} satisfies StreetStudy
