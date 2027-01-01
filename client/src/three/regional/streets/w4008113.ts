import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'
const flats: BlockOptions = {
  floors: 2,
  roof: 'gable',
  ridges: 'along',
  wall: 'gault:#c7ad8b',
  cover: 'concrete:#645850',
  trim: '#e8e3da',
  gutter: '#6a6662',
  frame: '#efece3',
  glazing: 'top',
  door: '#555f66',
  head: 2.216,
  street: ['WwswW', 'WwDwW'],
  sizes: { W: [1.781, 1.207, 3], w: [1.21, 1.207, 2] },
}

export default {
  homes: [
    // 111–117 stand back along High Street immediately west of the lane.
    // The terrace, low red courses and two paired stacks follow RGL's 2023
    // view in the Museum of Cambridge archive.
    {
      type: 'councilPlain',
      road: 'w42222553',
      edge: 3,
      homes: [
        [
          'w130141744',
          'LRLR',
          {
            at: [5.73, 11.18, 16.674],
            each: {
              0: { paint: '#962339', stack: 'right', garden: 'paved', drive: 'full', paving: 'tarmac' },
              1: {
                door: 1.024,
                paint: '#273d3d',
                stack: 'none',
                fences: [['fence', [0.065, -3.72], [3.37, -3.72], 1.128, '#796e62']],
              },
              2: {
                door: 1.082,
                paint: '#494844',
                stack: 'right',
                cover: 'concrete:#574f49',
                loft: ['lights'],
                roofLights: [0.168, 0.537, 0.736],
                fences: [['fence', [0.032, -3.709], [0.61, -3.709], 1.041, '#766d61']],
              },
              3: { paint: '#232e2b', stack: 'none', frame: '#333237', trim: '#3a3736' },
            },
          },
        ],
      ],
      eaves: 5.385,
      ridge: 7.638,
      roof: 'hip',
      pots: 4,
      stackHigh: 1.023,
      potColour: '#8e4533',
      overhang: 0.181,
      cover: 'concrete:#6b6056',
      wall: 'gault:#e3d0a8',
      gutter: '#20252b',
      frame: '#e6e7e0',
      sill: '#d7cdb8',
      heads: [2.354, 5.014],
      tall: [1.373, 1.315],
      lower: [[0.696, 1.552, 3]],
      upperWindows: [
        [0.247, 1.093, 2],
        [0.711, 1.512, 3],
      ],
      door: 1.306,
      doorStyle: 'panel',
      glazing: 'top',
      bay: false,
      outrigger: false,
      band: 'brick:#b45b48',
      bandAt: [0.909, 2.481, 3.623, 5.136],
      bandHigh: [0.112, 0.13, 0.103, 0.105],
      lintel: 'brick:#b1624f',
      doorLintel: true,
      stackWall: 'gault:#c6b38a',
      plot: 3.94,
      garden: 'open',
      bins: false,
      drive: 'none',
      paving: 'concrete',
    },
    // Two detached houses on the west side of Martin's Stile. Keep the
    // unrecorded upper openings plain. The measured ridges differ from
    // those of the 1930s pairs at the far end of the footpath.
    {
      type: 'infill',
      edge: 0,
      roof: 'gable',
      glazing: 'top',
      bay: false,
      eaves: 5.322,
      ridge: 7.093,
      wall: 'render:#d1c4ac',
      cover: 'concrete:#65574f',
      drive: 'none',
      plot: 3.481,
      garden: 'open',
      bins: false,
      stack: 'none',
      outrigger: false,
      lower: [
        [0.208, 2.101, 3],
        [0.768, 1.674, 3],
      ],
      upperWindows: [
        [0.211, 1.759, 3],
        [0.506, 0.832, 1],
        [0.78, 1.74, 3],
      ],
      homes: [
        ['w130141742', 'C', { paint: '#5e473d' }],
        ['w130141751', 'C', { wall: 'brick:#bd8161', eaves: 5.203, ridge: 7.101, paint: '#52635a' }],
      ],
    },
  ],
  blocks: [
    // The OSM outlines and 1 m samples show three separate shallow
    // two-storey ranges. Window counts and shared doors are estimates.
    [
      'w130141746',
      'councilFlats',
      {
        ...flats,
        wall: 'gault:#ae9475',
        front: 1,
        eaves: 5.108,
        ridge: 6.31,
        walls: { 0: ['.'], 2: ['.'], 3: ['Ww.wW'] },
        paths: [
          [
            [6.73, 0],
            [6.73, -2.83],
            [11.66, -2.83],
          ],
        ],
      },
    ],
    [
      'w130141752',
      'councilFlats',
      {
        ...flats,
        front: 2,
        eaves: 5.144,
        ridge: 6.256,
        walls: { 0: ['Ww.wW'], 1: ['.'], 3: ['.'] },
        paths: [
          [
            [6.49, 0],
            [6.49, -9.872],
          ],
        ],
      },
    ],
    [
      'w130141749',
      'councilFlats',
      {
        ...flats,
        wall: 'brick:#a87158',
        front: 2,
        eaves: 5.132,
        ridge: 6.188,
        walls: { 0: ['Ww.wW'], 1: ['.'], 3: ['.'] },
        paths: [
          [
            [6.164, 0],
            [6.164, -9.474],
          ],
        ],
      },
    ],
    // Old Chesterton Substation. 3.7–3.8 m across the roof. Keep the
    // closed service doors on the long west wall, seen from the bend.
    [
      'w860134938',
      'store',
      {
        front: 3,
        eaves: 3.694,
        ridge: 3.694,
        parapet: 0.116,
        cover: 'felt',
        wall: 'brick:#95674f',
        trim: '#857a6e',
        door: '#454d47',
        walls: { 3: ['.L.'], 0: ['.s.'], 2: ['.s.'] },
        widths: { 3: [0.292, 0.416, 0.292] },
        sizes: { s: [0.914, 0.432, 3] },
        frame: '#474f49',
        usual: ['.'],
        overhang: 0.059,
      },
    ],
  ],
} satisfies StreetStudy
