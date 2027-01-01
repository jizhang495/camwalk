import type { StreetStudy } from '../streetStudies'

// 119–125 High Street stand well back from the street. The rear lane
// w4008079 is nearest to the backs. The pair at 119 and 121 looks across
// private lawns to Martin's Stile Lane, which must remain open.
// https://www.rightmove.co.uk/house-prices/details/347c72f6-5f14-4339-95b7-4a3c11748965
// Heights estimated from the 1 m TL4555 returns on both party walls.
const red = 'brick:#9a5944'
export default {
  homes: [
    {
      type: 'paleSemi',
      edge: 3,
      road: 'w437668381',
      eaves: 5.459,
      ridge: 7.815,
      cover: 'plain:#874f41',
      trim: '#55473d',
      gutter: '#57463f',
      wall: 'render:#e6dfcf',
      quoins: red,
      stackWall: red,
      stackHigh: 1.171,
      potColour: '#995339',
      frame: '#eae8e1',
      porch: 'canopy',
      porchSize: [3.218, 1.358],
      porchFoot: 'posts',
      porchPaint: '#dedbd0',
      hood: '#c2b7a5',
      door: 1.216,
      doorStyle: 'plank',
      bay: { shape: 'square', storeys: 1, top: 'hood', out: 0.5, wide: 2.56, at: 0.71, lights: 3, base: red },
      upperWindows: [
        [0.21, 1.206, 2],
        [0.7, 2.252, 3],
      ],
      garden: 'open',
      divider: 'fence',
      drive: 'none',
      paving: 'block',
      bins: false,
      screen: false,
      homes: [
        [
          'w108259579',
          'L',
          {
            paint: '#a93a30',
            add: [
              {
                at: [-3.38, 0, -1.364, 3.162],
                wing: {
                  eaves: 2.547,
                  roof: 'flat',
                  wall: red,
                  trim: '#d1c6b3',
                  paint: '#bb574a',
                  walls: { front: { door: 0.788 } },
                },
              },
            ],
          },
        ],
        ['w430102095', 'R', { paint: '#354a4d', wall: 'render:#dcdacb' }],
      ],
    },
    // The listing at https://www.rightmove.co.uk/properties/92202786
    // shows the low outer wing, sage door and pale render at No. 123.
    // The opposite end is w430102102 in the Swallow Gardens study.
    // Keep one ridge, with a single stack on the No. 125 side.
    {
      type: 'infill',
      edge: 3,
      roof: ['hip', 'gable'],
      ridges: 'along',
      main: [1.379, 8],
      side: false,
      eaves: 5.66,
      ridge: 8.03,
      cover: 'plain:#785348',
      wall: 'brick:#aa654c',
      upper: 'render:#e8dfcc',
      split: 2.903,
      quoins: 'brick:#aa654c',
      trim: '#413935',
      gutter: '#36332c',
      frame: '#ecebe5',
      door: 2.481,
      paint: '#93a486',
      doorStyle: 'half',
      porch: 'arch',
      ring: 'brick:#af6448',
      porchSize: [1.427, 0.866],
      glazing: 'top',
      upperWindows: [
        [0.334, 1.151, 2, 5.186, 1.429],
        [0.731, 2.361, 3, 5.186, 1.429],
      ],
      lower: [[0.731, 2.409, 3, 2.438, 1.633]],
      add: [
        {
          at: [-1.146, 1.379, 0.043, 5.794],
          wing: {
            eaves: 2.821,
            ridge: 4.108,
            roof: 'hip',
            wall: 'brick:#ae694d',
            walls: { front: { lower: [[0.5, 1.263, 2, 2.412, 1.587]] } },
          },
        },
      ],
      plot: 9.151,
      drive: 'none',
      garden: 'open',
      paving: 'concrete',
      homes: [['w130141755', 'L']],
    },
  ],
} satisfies StreetStudy
