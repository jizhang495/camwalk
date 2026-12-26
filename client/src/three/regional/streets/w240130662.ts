import type { StreetStudy } from '../streetStudies'

// South side of Madingley Road. Small pair set well back behind the
// verge. EA 1 m height from the eastern half, shared ridge to the west.
// Gault, slate and stacks estimated from the character of the road in
// the West Cambridge Conservation Area Appraisal (2011). The uses and
// roofs of the narrow garden buildings are less certain.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
export default {
  homes: [
    {
      type: 'flatFront',
      edge: 1,
      road: 'w135602861',
      depth: 6.61,
      eaves: 5.8,
      ridge: 8.6,
      flatBacks: true,
      wall: 'gault:#b79a72',
      lintel: 'brick:#98583e',
      cover: 'slate:#5f5c5d',
      paint: '#3c5248',
      // Estimated straight walks to the separate asphalt footway
      // w270695246. Its angle to the pair gives the west walk an extra 12 cm.
      garden: 'open',
      bins: false,
      screen: false,
      drive: 'none',
      glazing: 'bars',
      lower: [[0.68, 1.51, 2]],
      upperWindows: [
        [0.24, 0.82, 1],
        [0.68, 1.34, 2],
      ],
      door: 1.1,
      homes: [
        ['w164365621', 'R', { plot: 14.6 }],
        ['w740973795', 'L', { paint: '#6d4037', plot: 14.72 }],
      ],
    },
  ],
  blocks: [
    [
      'w164365631',
      'store',
      {
        front: 1,
        eaves: 3.01,
        ridge: 4.72,
        roof: 'gable',
        ridges: 'across',
        wall: 'gault:#ae946f',
        cover: 'slate:#605b5d',
        walls: { 1: ['GG'], 0: ['wsw'], 3: ['wd'] },
        garageDoor: '#43514a',
        // Four adjoining 1.35 m strips form a single estimated apron
        // from both door sills to the same footway, clear of the road.
        paths: [
          [
            [0.74, -0.02],
            [0.74, -12.92],
          ],
          [
            [2.09, -0.02],
            [2.09, -12.92],
          ],
          [
            [3.44, -0.02],
            [3.44, -12.92],
          ],
          [
            [4.79, -0.02],
            [4.79, -12.92],
          ],
        ],
      },
    ],
    [
      'w164365632',
      'store',
      {
        front: 0,
        eaves: 2.34,
        ridge: 3.12,
        roof: 'gable',
        wall: 'board:#776651',
        cover: 'felt:#5c5651',
        walls: { 0: ['wdw'], 1: ['L'] },
        door: '#645841',
        paths: false,
      },
    ],
    [
      'w164365651',
      'store',
      {
        front: 3,
        eaves: 2.73,
        ridge: 3.61,
        roof: 'gable',
        wall: 'gault:#ae946f',
        cover: 'slate:#605b5d',
        walls: { 3: ['wL'], 0: ['s'] },
        door: '#455344',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
