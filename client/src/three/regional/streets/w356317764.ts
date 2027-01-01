import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

function corner(x: number): NonNullable<HomeChange['add']>[number] {
  return {
    at: [x, x + 3.89, -0.29, 0],
    wing: {
      eaves: 5.12,
      walls: { front: { lower: [[0.51, 1.35, 2]], upper: [[0.51, 1.32, 2]] } },
    },
  }
}

// Carlton Way between Perse Way and Brimley Road, photographed at Nos.
// 26, 28, 34, 42, 50, 65, 69, 73, 75, 79, 85 and 89. The street-facing corners
// and window groups are measured against the opposite paths.
// https://www.rightmove.co.uk/house-prices/cb4-2df.html
// https://www.rightmove.co.uk/house-prices/cb4-2de.html
// EA 1 m composite (2022) gives the ridges and rear steps. Lower returns,
// gardens and the opening patterns beyond the photographs are estimates.
export default {
  homes: [
    {
      // Nos. 63–69. The red and black garage gables are separate from
      // the brickwork above the white ground-floor walls.
      type: 'postWarSemi',
      edge: 0,
      eaves: 5.13,
      ridge: 7.25,
      cover: 'concrete:#66564c',
      crest: '#6a594e',
      wall: 'render:#e3dece',
      split: 2.23,
      upper: 'gault:#ba936b',
      sides: 'brick:#975b45',
      quoins: 'brick:#854533',
      stack: 'door',
      stackIn: 3.26,
      pots: 1,
      door: 1.27,
      doorStyle: 'panel',
      paint: '#e5e3db',
      heads: [2.19, 4.99],
      tall: [1.28, 1.02],
      lower: [[0.66, 1.82, 2]],
      upperWindows: [
        [0.41, 1.18, 2],
        [0.79, 1.13, 2],
      ],
      porchSize: [2.32, 0.55],
      hood: '#d3cebd',
      gutter: '#594735',
      screen: false,
      drive: 'side',
      paving: 'concrete',
      crossing: 3.25,
      footway: 7.77,
      garden: 'picket',
      homes: [
        [
          'w137017656',
          'LR',
          {
            ridge: 7.17,
            cover: 'concrete:#665042',
            upper: 'gault:#aa896b',
            each: {
              0: { garden: 'hedge', paint: '#414e48' },
              1: {
                paint: '#972a26',
                sill: '#9a332a',
                add: [
                  {
                    at: [6.94, 9.53, 0.4, 5.91],
                    wing: {
                      eaves: 2.2,
                      ridge: 2.72,
                      roof: 'cross',
                      garage: true,
                      trim: '#942823',
                      paint: '#e6e4df',
                    },
                  },
                ],
              },
            },
          },
        ],
        [
          'w137017622',
          'LR',
          {
            each: {
              0: {
                paint: '#f5f1ed',
                add: [
                  {
                    at: [-3.16, -0.6, 0.99, 5.62],
                    wing: {
                      eaves: 2.14,
                      ridge: 2.64,
                      roof: 'cross',
                      garage: true,
                      wall: 'gault:#a7876a',
                      trim: '#574235',
                      paint: '#674837',
                    },
                  },
                ],
              },
              1: {
                bins: true,
                add: [
                  {
                    at: [6.52, 9.57, 0.36, 5.51],
                    wing: {
                      eaves: 2.21,
                      ridge: 2.87,
                      roof: 'cross',
                      garage: true,
                      wall: 'gault:#b79c7a',
                      trim: '#282825',
                      paint: '#342f2c',
                    },
                  },
                ],
              },
            },
          },
        ],
      ],
    },
    {
      // Two detached houses before Hall Farm Road. The wider window
      // stands forward at the south end of the red front at No. 73.
      type: 'lowSemi',
      edge: 0,
      eaves: 5.21,
      ridge: 6.88,
      depth: 5.53,
      rear: { eaves: 5.04, ridge: 5.97, roof: 'gable' },
      wall: 'brick:#774132',
      cover: 'concrete:#54483d',
      stack: 'far',
      stackIn: 4.05,
      stackWall: 'brick:#714436',
      pots: 1,
      garden: 'open',
      gutter: '#3e3c38',
      footway: 8.04,
      crossing: 3.25,
      door: 3.19,
      doorStyle: 'panel',
      porch: 'gable',
      porchSize: [2.49, 1.03],
      hood: 'plain:#754337',
      trim: '#8b4c36',
      paint: '#e2e2dd',
      lower: [],
      upperWindows: [
        [0.24, 2.65, 3],
        [0.75, 2.34, 3],
      ],
      heads: [2.41, 5.05],
      tall: [1.44, 1.05],
      bay: { shape: 'square', at: 0.76, wide: 2.81, out: 0.3, storeys: 1, top: 'hood', lights: 4 },
      homes: [
        ['w137017636', 'R', { glazing: 'top', garden: 'wall', drive: 'front', paving: 'flags' }],
        [
          'w137017669',
          'R',
          {
            glazing: 'bars',
            drive: 'full',
            paving: 'block',
            add: [
              {
                at: [8.68, 10.63, 0.26, 4.91],
                wing: {
                  eaves: 2.13,
                  ridge: 2.55,
                  roof: 'lean',
                  paint: '#783a32',
                  wall: 'plank:#916340',
                  walls: { front: { lower: [[0.34, 0.85, 0]] } },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      // Nos. 75–101. The four groups step towards the pavement between
      // the gables. At No. 95 the last returns along the ridge are 6.5 m.
      // Taller returns over the rear extension appear to include tree canopy.
      type: 'lowSemi',
      edge: 0,
      eaves: 5.12,
      ridge: 6.68,
      footway: 6.88,
      crossing: 3.25,
      wall: 'brick:#955d43',
      cover: 'concrete:#605049',
      crest: '#514643',
      trim: '#e8e1d7',
      gutter: '#453b35',
      sill: '#85473c',
      stack: 'far',
      stackIn: 3.1,
      stackWall: 'brick:#825840',
      pots: 1,
      heads: [2.19, 4.93],
      tall: [1.28, 1.04],
      lower: [[0.72, 1.56, 2]],
      upperWindows: [
        [0.237, 1.29, 2],
        [0.718, 1.51, 2],
      ],
      door: 2.58,
      doorStyle: 'panel',
      porch: 'hood',
      porchSize: [1.94, 0.68],
      hood: '#cec6b5',
      garden: 'hedge',
      paving: 'flags',
      drive: 'none',
      homes: [
        [
          'w137017642',
          'LR',
          {
            depth: 5.96,
            at: [5.33],
            rear: 2.67,
            wall: 'brick:#946348',
            each: {
              0: {
                door: 1.04,
                plot: 0.65,
                garden: 'none',
                crossing: undefined,
                stack: 'none',
                paint: '#4c4a41',
                upperWindows: [[0.66, 1.57, 2]],
              },
              1: {
                footway: 8.54,
                door: 3.36,
                doorStyle: 'stained',
                paint: '#eee9df',
                wall: 'render:#e4deca',
                upper: 'brick:#965c40',
                split: 2.28,
                sides: 'brick:#975d41',
                gutter: '#dedbd0',
                garden: 'picket',
                paving: 'flags',
                lower: [[0.742, 2.14, 3]],
              },
            },
          },
        ],
        ['w1350943653', 'L', { footway: 8.68, paint: '#744130', garden: 'open', paving: 'concrete' }],
        [
          'w1350943652',
          'R',
          {
            // No. 79. The shared brick passage, small window and long
            // door light come before the cream panel beneath the wide pair.
            footway: 7.91,
            door: 3.42,
            doorStyle: 'fan',
            sideLight: true,
            paint: '#ede9e0',
            garden: 'open',
            drive: 'full',
            paving: 'block',
            passage: [0.914, 0.96],
            porchSize: [1.94, 0.56],
            patches: [[0.304, 4.73, 0, 2.23, 'render:#e3ddce']],
            lower: [
              [0.154, 1.56, 2],
              [0.741, 0.95, 2],
            ],
            upperWindows: [
              [0.154, 1.56, 2],
              [0.741, 0.95, 2],
            ],
            stackIn: 2.89,
            gutter: '#e4e0d8',
            cover: 'concrete:#615750',
            glazing: 'top',
          },
        ],
        [
          'w1350943651',
          'L',
          {
            edge: 2,
            depth: 6.02,
            rear: 2.97,
            footway: 7.04,
            paint: '#485f58',
            garden: 'wall',
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w137017665',
          'L',
          {
            depth: 6.31,
            rear: { eaves: 4.94, ridge: 5.87, roof: 'gable' },
            stackIn: 1.95,
            wall: 'render:#ded6bd',
            upper: 'brick:#995c40',
            sides: 'brick:#94593c',
            split: 2.24,
            paint: '#244e7f',
            door: 3.47,
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
            // The paved forecourt narrows before the first timber post.
            crossing: 6.88,
          },
        ],
        [
          'w1350943656',
          'R',
          {
            // No. 85. The covered passage beside the north party wall
            // leads back to the private gate, separate from the front door.
            wall: 'brick:#986448',
            patches: [[0.667, 5.88, 0, 2.21, 'render:#e6dfcf']],
            loft: ['solar'],
            stackIn: 3.65,
            door: 4.35,
            passage: [0.091, 1.04],
            lower: [
              [0.259, 1.04, 2],
              [0.762, 1.44, 2],
            ],
            upperWindows: [
              [0.257, 1.27, 2],
              [0.758, 1.43, 2],
            ],
            garden: 'picket',
            paint: '#e6e3db',
            fences: [['fence', [7.38, 7.94], [8.81, 7.94], 1.92, '#514132']],
          },
        ],
        [
          'w1350943655',
          'L',
          {
            paint: '#f5efe0',
            wall: 'brick:#8c5139',
            garden: 'picket',
            bins: true,
            lower: [
              [0.17, 0.92, 2],
              [0.758, 1.5, 2],
            ],
          },
        ],
        [
          'w1350943654',
          'R',
          {
            wall: 'brick:#8e573c',
            door: 3.05,
            paint: '#196044',
            garden: 'open',
            leaves: '#425735',
            fences: [
              ['hedge', [0.22, -5.73], [2.49, -6.14], 2.54],
              ['hedge', [0.22, -5.73], [0.22, -0.91], 1.94],
            ],
            porchSize: [1.65, 0.52],
            hood: '#383b37',
            paving: 'gravel',
            drive: 'front',
            lower: [
              [0.158, 0.92, 2],
              [0.75, 1.34, 2],
            ],
            upperWindows: [
              [0.16, 0.96, 1],
              [0.75, 1.35, 2],
            ],
            sill: '#e6e1d7',
            add: [
              {
                at: [7.33, 9.68, 2.62, 6.42],
                wing: { eaves: 2.28, garage: true, trim: '#635043', paint: '#2e3230' },
              },
            ],
          },
        ],
        ['w1350943657', 'L', { garden: 'wall', paint: '#f5ecdc', paving: 'block' }],
        ['w1350943658', 'R', { garden: 'open', drive: 'front', paint: '#6c3530', paving: 'concrete' }],
        [
          'w137017634',
          'L',
          {
            edge: 2,
            depth: 6.12,
            rear: 2.74,
            paint: '#545e54',
            garden: 'picket',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        ['w1350943659', 'R', { garden: 'hedge', paint: '#314c62', drive: 'front' }],
        ['w137017651', 'L', { garden: 'wall', paint: '#373736', paving: 'block' }],
        ['w1350943660', 'R', { garden: 'picket', paint: '#ebdfd1', paving: 'concrete' }],
      ],
    },
    {
      // The four pairs opposite the Perse Way bend. Short brick returns
      // stand a little ahead of the pale strip over both front doors.
      type: 'postWarSemi',
      edge: 2,
      eaves: 5.29,
      overhang: 0.36,
      ridge: 7.5,
      cover: 'plain:#5c473e',
      crest: '#644a3f',
      wall: 'brick:#a46749',
      gutter: '#41413f',
      porch: 'none',
      door: 2.56,
      doorStyle: 'tall',
      paint: '#efece4',
      heads: [2.26, 5.03],
      tall: [1.36, 1.19],
      patches: [[0.228, 3.22, 2.48, 5.24, 'render:#e4e0d4']],
      lower: [[0.143, 1.71, 2]],
      upperWindows: [[0.236, 2.22, 3]],
      stack: 'far',
      stackIn: 3.09,
      pots: 1,
      garden: 'open',
      drive: 'full',
      screen: false,
      paving: 'tarmac',
      crossing: 3.25,
      homes: [
        [
          'w137012791',
          'RL',
          {
            footway: 14.41,
            ridge: 8.07,
            each: {
              0: { add: [corner(0)], paint: '#60615b', garden: 'wall', drive: 'front' },
              1: { add: [corner(3.16)], garden: 'hedge', drive: 'side', paving: 'concrete' },
            },
          },
        ],
        [
          'w137012800',
          'RL',
          {
            // Looking from the separate cycle path at Nos. 28 and 26.
            // No. 26 has a low tiled extension in front of the main wall.
            footway: 15.78,
            ridge: 7.62,
            wall: 'brick:#965939',
            each: {
              0: {
                door: 2.72,
                garden: 'hedge',
                drive: 'side',
                paving: 'concrete',
                add: [corner(0)],
              },
              1: {
                loft: ['lights'],
                roofLights: [0.15, 0.5, 0.83],
                paving: 'gravel',
                door: 1.83,
                lower: [],
                upperWindows: [
                  [0.224, 2.22, 3],
                  [0.697, 1.37, 2],
                ],
                add: [
                  {
                    at: [3.32, 7.18, -2.27, 0],
                    wing: {
                      eaves: 2.46,
                      ridge: 3.16,
                      roof: 'lean',
                      walls: { front: { lower: [[0.52, 1.28, 2]] } },
                    },
                  },
                  {
                    at: [7.2, 9.84, -2.27, 3.19],
                    wing: {
                      eaves: 2.46,
                      ridge: 3.16,
                      roof: 'cross',
                      garage: true,
                      paint: '#e4ded0',
                    },
                  },
                ],
              },
            },
          },
        ],
        [
          'w137012796',
          'RL',
          {
            footway: 17.12,
            ridge: 7.35,
            wall: 'gault:#c69f73',
            each: {
              0: { add: [corner(0)], paint: '#415663', paving: 'block', drive: 'front' },
              1: { add: [corner(3.27)], paint: '#f4f1e6', paving: 'gravel', drive: 'front', garden: 'wall' },
            },
          },
        ],
        [
          'w137012806',
          'RL',
          {
            footway: 18.84,
            ridge: 7.43,
            wall: 'gault:#c6a477',
            each: {
              0: {
                add: [corner(0)],
                paint: '#e1ddcf',
                paving: 'concrete',
              },
              1: {
                add: [
                  corner(3.18),
                  {
                    at: [7.09, 9.71, 0.76, 6.14],
                    wing: {
                      eaves: 2.22,
                      ridge: 2.87,
                      roof: 'cross',
                      garage: true,
                      trim: '#ecead8',
                      paint: '#91ae4f',
                    },
                  },
                ],
                bins: true,
                fences: [
                  ['fence', [0, -5.92], [0, -0.52], 0.95, '#79685b'],
                  ['hedge', [10.12, -5.82], [10.12, 0.71], 2.29],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      // Nos. 40–50 by the school. The broad gables at each end step
      // ahead of four shorter plots with pairs of shared slab canopies.
      type: 'lowSemi',
      edge: 2,
      eaves: 5.13,
      ridge: 6.77,
      wall: 'gault:#b29970',
      cover: 'concrete:#655850',
      crest: '#6b6254',
      trim: '#e8e3d6',
      gutter: '#ded9ca',
      sill: '#8a3426',
      stack: 'far',
      stackIn: 3.43,
      stackWall: 'gault:#a99171',
      pots: 1,
      porch: 'hood',
      porchShared: true,
      porchSize: [7.95, 0.78],
      hood: '#cbc3b1',
      door: 3.29,
      doorStyle: 'panel',
      sideLight: false,
      paint: '#e8e1d3',
      heads: [2.14, 4.96],
      tall: [1.17, 0.98],
      lower: [
        [0.281, 0.89, 2, 2.12, 0.89],
        [0.747, 1.96, 3],
      ],
      upperWindows: [
        [0.28, 1.41, 2],
        [0.741, 1.45, 2],
      ],
      drive: 'full',
      paving: 'flags',
      garden: 'open',
      crossing: 3.25,
      homes: [
        [
          'w137012788',
          'R',
          {
            footway: 8.65,
            ridges: 'across',
            stack: 'none',
            porch: 'none',
            doorStyle: 'none',
            lower: [[0.5, 2.46, 2]],
            upperWindows: [[0.5, 2.02, 2]],
            walls: { right: { door: 0.44 } },
            drive: 'side',
            garden: 'hedge',
          },
        ],
        ['w1350943645', 'L', { footway: 8.42, paint: '#292522' }],
        ['w1350943644', 'R', { footway: 8.11, paint: '#ebe9dc', paving: 'concrete' }],
        [
          'w1350943643',
          'L',
          { footway: 7.84, paint: '#5b3227', paving: 'block', garden: 'fence', drive: 'front' },
        ],
        ['w1350943642', 'R', { footway: 7.55, paint: '#8a352c', garden: 'picket', drive: 'front' }],
        [
          'w1350943646',
          'L',
          {
            footway: 7.24,
            ridges: 'across',
            ridge: 7.09,
            heads: [2.36, 4.96],
            porch: 'none',
            stack: 'none',
            doorStyle: 'none',
            lower: [[0.5, 2.46, 2]],
            upperWindows: [[0.5, 2.01, 2]],
            glazing: 'top',
            gutter: '#4b4036',
            sill: '#674338',
            walls: { left: { door: 0.36 } },
            paving: 'gravel',
            add: [
              {
                at: [-1.41, 0, 0.26, 3.47],
                wing: { eaves: 2.73, trim: '#5b4037', walls: { front: {} } },
              },
            ],
            fences: [
              ['fence', [-2.66, 0.34], [-1.4, 0.34], 1.89, '#61372b'],
              ['wall', [-2.78, -4.01], [-2.78, 0.32], 0.8],
            ],
          },
        ],
      ],
    },
    {
      // No. 52, then the two straight stepped rows from the Brimley Road
      // corner to Alex Wood Road. The long eastern return at No. 62
      // and gable of No. 52 follow the EA profile across each terrace.
      // https://www.rightmove.co.uk/house-prices/cb4/brimley-road.html
      type: 'lowSemi',
      edge: 2,
      eaves: 4.97,
      ridge: 6.63,
      wall: 'brick:#985d44',
      cover: 'concrete:#584f48',
      trim: '#d8d0c2',
      gutter: '#45403a',
      stack: 'door',
      stackIn: 3.18,
      stackWall: 'brick:#804739',
      pots: 1,
      door: 2.71,
      doorStyle: 'panel',
      porch: 'hood',
      porchSize: [1.96, 0.65],
      paint: '#e6e1d6',
      glazing: 'top',
      heads: [2.15, 4.87],
      tall: [1.21, 1.04],
      lower: [[0.741, 1.98, 3]],
      upperWindows: [
        [0.226, 1.14, 2],
        [0.735, 1.49, 2],
      ],
      crossing: 3.25,
      garden: 'hedge',
      drive: 'front',
      paving: 'concrete',
      homes: [
        [
          'w175859177',
          'L',
          {
            edge: 4,
            main: [3.01, 10.27],
            side: {
              eaves: 2.31,
              ridge: 2.69,
              roof: 'lean',
              walls: { left: { lower: [[0.57, 1.8, 2]] } },
            },
            walls: { left: { upper: [[0.49, 1.91, 3]] } },
            footway: 6.34,
            door: 5.05,
            garden: 'picket',
            stack: 'none',
            wall: 'brick:#825043',
            upperWindows: [
              [0.421, 1.24, 2],
              [0.759, 1.54, 2],
            ],
          },
        ],
        [
          'w1350943635',
          'R',
          {
            footway: 6.31,
            paint: '#efeadd',
            garden: 'open',
            drive: 'none',
            paving: 'flags',
          },
        ],
        ['w1350943636', 'L', { footway: 8.06, paint: '#345958', paving: 'gravel', garden: 'picket' }],
        ['w1350943637', 'R', { footway: 8.34, garden: 'wall', drive: 'none', paving: 'flags' }],
        ['w1350943638', 'L', { footway: 8.81, paint: '#614233', garden: 'open', paving: 'block' }],
        [
          'w175859175',
          'R',
          {
            footway: 8.84,
            depth: 5.88,
            rear: { eaves: 4.83, ridge: 5.81, roof: 'gable' },
            door: 1.17,
            garden: 'hedge',
            drive: 'none',
            stack: 'none',
            paint: '#385472',
          },
        ],
        [
          'w137012793',
          'L',
          {
            footway: 7.67,
            wall: 'brick:#8d543b',
            paving: 'flags',
            garden: 'picket',
          },
        ],
        ['w1350943625', 'R', { footway: 7.71, wall: 'brick:#8d543b', paint: '#315c50', garden: 'wall' }],
        [
          'w1350943624',
          'L',
          {
            footway: 7.65,
            wall: 'brick:#8d543b',
            drive: 'none',
            garden: 'picket',
            paving: 'flags',
          },
        ],
        [
          'w1350943623',
          'R',
          {
            footway: 6.96,
            wall: 'brick:#8d543b',
            paint: '#686860',
            garden: 'open',
            paving: 'gravel',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
