import type { StreetStudy } from '../streetStudies'

// The south end of this pair faces Milton Road. The front windows
// and doors face the cycle loop by King's Hedges Road, edge 0.
// https://www.geograph.org.uk/photo/5505720
export default {
  walks: [[0, -1, 'asphalt:#a8a39b']],
  homes: [
    {
      type: 'paleSemi',
      edge: 0,
      roof: 'hip',
      ridge: 7.973,
      eaves: 5.357,
      overhang: 0.208,
      cover: 'plain:#6d4534',
      crest: '#674132',
      trim: '#e7e3d7',
      gutter: '#2c2722',
      pipe: '#36332c',
      wall: 'render:#e6ddc6',
      split: 2.763,
      upper: 'tile:#97432c',
      stack: 'door',
      stackHigh: 0.342,
      stackWall: 'brick:#87432f',
      pots: 4,
      potColour: '#a45e43',
      glazing: 'top',
      frame: '#eeeae1',
      sill: '#e3dac7',
      bay: { shape: 'square', at: 0.706, wide: 2.799, out: 0.724, top: 'hip', hipRise: 0.466, lights: 3 },
      hood: 'plain:#7a4934',
      paint: '#714238',
      door: 1.345,
      porch: 'hood',
      porchSize: [2.263, 0.688],
      upperWindows: [
        [0.243, 1.116, 2, 4.884, 1.272],
        [0.706, 1.965, 3, 4.884, 1.272],
      ],
      drive: 'none',
      garden: 'none',
      screen: false,
      bins: false,
      homes: [
        [
          'w429955984',
          'R',
          {
            walls: { left: { upper: [[0.387, 0.668, 1, 4.951, 1.449]] }, right: {} },
            add: [
              {
                at: [-1.549, 0, 5.878, 8.176],
                wing: {
                  eaves: 2.49,
                  roof: 'flat',
                  wall: 'render:#d9d4c3',
                  trim: '#857b65',
                  walls: { left: {}, front: {}, rear: {} },
                },
              },
            ],
          },
        ],
        [
          'w127908735',
          'L',
          { paint: '#4b5854', walls: { left: {}, right: { upper: [[0.621, 0.711, 1, 4.937, 1.423]] } } },
        ],
      ],
    },
  ],
} satisfies StreetStudy
