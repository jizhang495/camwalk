import type { HomeChange, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D10 B230. PPG shows the first pair and the boarded return beside No. 7.
// The later insulation and loft proposals do not establish the present finish.
// https://docs.planning.org.uk/20251223/179/T7D3SRDXHPE00/7emcs5cirku49rrm.pdf#page=2
// https://www.rightmove.co.uk/house-prices/details/815b43f0-0abc-4887-a73f-4e859de3008a
// https://www.rightmove.co.uk/house-prices/details/15f781d4-53b8-4b4a-908d-25915eb8b10c
// https://docs.planning.org.uk/20250424/179/SV7O9YDXKQ200/qu80lldwc6sno1tm.pdf
// Heights and rear returns estimated from the surface model.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const pair: HomeChange = {
  edge: 3,
  roof: 'hip',
  overhang: 0.181,
  wall: 'gault:#bdb184',
  plinth: 'brick:#a06d58',
  cover: 'concrete:#60534a',
  crest: '#5e5347',
  stack: 'none',
  stackWall: 'gault:#97875f',
  stackBand: 'gault:#84785c',
  stackLong: 0.947,
  stackHigh: 0.87,
  pots: 2,
  potColour: '#725342',
  trim: '#dfddd2',
  gutter: '#363733',
  pipe: '#3f3c36',
  frame: '#eae8de',
  sill: '#dddbd3',
  heads: [2.216, 4.804],
  tall: [1.286, 1.217],
  lower: [],
  glazing: 'top',
  upperWindows: [
    [0.181, 0.356, 1, 4.773, 0.982],
    [0.64, 1.039, 2],
  ],
  door: 1.024,
  doorStyle: 'panel',
  sideLight: false,
  porch: 'hood',
  porchSize: [1.338, 0.398],
  hood: '#ada28a',
  paint: '#4c5754',
  bay: {
    shape: 'canted',
    storeys: 1,
    top: 'hip',
    hipRise: 0.49,
    at: 0.64,
    wide: 2.093,
    out: 0.637,
    lights: 2,
    fascia: '#6e6457',
  },
  garden: 'open',
  drive: 'none',
  screen: false,
  bins: false,
}

// The first two halves project together at the back. Most of the other
// pairs have a return beside each outer wall, leaving a gap in the middle.
const back: Wing = { roof: 'hip', eaves: 5.209, ridge: 7.154 }

const sharedGable: Wing = {
  eaves: 5.167,
  ridge: 7.053,
  roof: 'gable',
  wall: 'gault:#b09a7d',
  trim: '#54463e',
  walls: { rear: { lower: [[0.5, 1.281, 2, 2.117, 1.216]], upper: [[0.5, 1.229, 2, 4.791, 1.2]] } },
}

export default {
  homes: [
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.213,
      ridge: 7.974,
      heads: [2.249, 4.917],
      tall: [1.358, 1.251],
      homes: [
        [
          'w130127368',
          'L',
          {
            stack: 'far',
            stackHigh: 0.793,
            paint: '#2a2523',
            doorStyle: 'half',
            wall: 'gault:#b9aa90',
            drive: 'front',
            paving: 'concrete',
            fences: [['hedge', [5.29, -0.382], [5.29, -4.255], 1.162]],
            add: [{ at: [2.968, 5.639, 7.74, 12.321], under: [2.968, 8.31], wing: back }],
          },
        ],
        [
          'w430102473',
          'R',
          {
            paint: '#28524d',
            wall: 'gault:#bcb086',
            drive: 'full',
            paving: 'concrete',
            add: [{ at: [-0.038, 2.632, 7.74, 12.319], under: [-2.709, 2.632], wing: back }],
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.096,
      ridge: 7.873,
      door: 1.138,
      bay: { ...pair.bay, wide: 2.172, at: 0.621 },
      upperWindows: [
        [0.176, 0.356, 1, 4.787, 0.967],
        [0.621, 1.033, 2],
      ],
      homes: [
        [
          'w130127360',
          'L',
          {
            stack: 'far',
            paint: '#2a4f43',
            doorStyle: 'half',
            wall: 'gault:#b2a778',
            drive: 'front',
            paving: 'gravel',
            fences: [['hedge', [5.594, -0.285], [5.594, -4.194], 2.19]],
            add: [
              {
                at: [-2.807, 0, 0.106, 6.833],
                wing: {
                  roof: 'flat',
                  eaves: 2.527,
                  wall: 'board:#914e40',
                  trim: '#754338',
                  paint: '#70665b',
                  walls: { front: { door: 0.728, lower: [] } },
                },
              },
              { at: [0.032, 3.073, 7.654, 12.041], wing: [5.169, 6.343, 'gable'] },
            ],
          },
        ],
        [
          'w430102653',
          'R',
          {
            wall: 'gault:#c1b88c',
            paint: '#5b483e',
            drive: 'none',
            add: [{ at: [3.112, 6.044, 7.621, 11.937], wing: [5.173, 6.305, 'gable'] }],
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.109,
      ridge: 7.886,
      cover: 'concrete:#7d6557',
      crest: '#71554b',
      homes: [
        [
          'w130127371',
          'L',
          {
            stack: 'far',
            stackHigh: 0.724,
            pots: 1,
            wall: 'gault:#d3c7a1',
            paint: '#764035',
            garden: 'wall',
            gardenWall: 'gault:#c9bb95',
            paving: 'flags',
            divider: 'hedge',
            add: [
              { at: [0, 3.254, 7.666, 13.152], wing: 2.769 },
              { at: [3.254, 5.69, 7.666, 9.724], wing: 2.694 },
            ],
          },
        ],
        [
          'w430102117',
          'R',
          {
            paint: '#414037',
            wall: 'gault:#cbb889',
            drive: 'front',
            paving: 'concrete',
            fences: [['fence', [0.239, -0.232], [0.239, -4.221], 0.907, '#8c4735']],
            add: [{ at: [2.789, 5.688, 7.666, 12.174], wing: [5.174, 6.246, 'gable'] }],
          },
        ],
      ],
    },
    // Beyond the recorded views the window sizes and finishes follow the
    // earlier pairs. The roof returns and party lines follow each plot.
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.169,
      ridge: 7.929,
      homes: [
        [
          'w130127356',
          'L',
          {
            wall: 'gault:#b4a479',
            garden: 'hedge',
            // Leave the full pavement around the inside of the bend.
            footway: 4.78,
            drive: 'front',
            paving: 'gravel',
            add: [{ at: [0.036, 3.02, 7.325, 12.21], wing: [5.137, 6.188, 'gable'] }],
          },
        ],
        [
          'w430102174',
          'R',
          {
            paint: '#564539',
            wall: 'gault:#c0b082',
            garden: 'open',
            add: [{ at: [0, 5.706, 7.378, 10.651], wing: 2.845 }],
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.132,
      ridge: 7.847,
      homes: [
        [
          'w130127365',
          'L',
          {
            stack: 'far',
            stackHigh: 1.019,
            paint: '#333f47',
            garden: 'open',
            wall: 'gault:#c1b28a',
            add: [{ at: [-0.022, 2.99, 7.242, 12.218], wing: [5.126, 6.167, 'gable'] }],
          },
        ],
        [
          'w430102217',
          'R',
          {
            wall: 'gault:#bcaa7d',
            paint: '#5b3730',
            garden: 'wall',
            drive: 'front',
            paving: 'gravel',
            add: [{ at: [2.629, 5.632, 7.242, 12.228], wing: [5.134, 6.164, 'gable'] }],
          },
        ],
      ],
    },
    // D10 B230. These two pairs turn towards the end of the street.
    // The archive view of No. 31 shows white render next to exposed brick,
    // a low white wall and a broad gravel drive.
    // https://www.rightmove.co.uk/house-prices/details/d64fee1c-0ff3-4345-92cb-15718b75ca3f
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.167,
      ridge: 7.963,
      homes: [
        [
          'w130127373',
          'L',
          {
            wall: 'gault:#b9a979',
            stack: 'far',
            stackHigh: 0.798,
            garden: 'open',
            add: [{ at: [-0.02, 2.258, 7.92, 12.348], wing: 2.617 }],
          },
        ],
        [
          'w430102248',
          'R',
          {
            wall: 'gault:#c0ad7d',
            paint: '#364444',
            garden: 'wall',
            drive: 'front',
            paving: 'gravel',
            add: [{ at: [0.369, 5.791, 7.965, 12.143], wing: 2.876 }],
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.068,
      ridge: 7.853,
      cover: 'concrete:#785e49',
      homes: [
        [
          'w130127358',
          'L',
          {
            stack: 'far',
            pots: 0,
            wall: 'render:#e5dfd2',
            plinth: 'render:#ddd7cc',
            paint: '#e5e1da',
            upperWindows: [[0.637, 1.203, 2]],
            garden: 'wall',
            gardenWall: 'render:#eeeadf',
            drive: 'none',
            add: [{ at: [0.107, 5.357, 7.413, 10.884], wing: 3.01 }],
          },
        ],
        [
          'w430102294',
          'R',
          {
            wall: 'gault:#b29b6d',
            paint: '#403d3a',
            drive: 'full',
            paving: 'gravel',
            porch: 'none',
            doorHead: 'render:#a79a80',
            fences: [
              ['wall', [-0.016, -0.429], [-0.016, -4.531], 0.719, '#f1e9df'],
              ['picket', [6.365, -0.319], [6.365, -4.688], 0.931, '#987e5a'],
            ],
            gardenWall: 'render:#e8e4dc',
            add: [{ at: [2.748, 5.77, 7.366, 12.53], wing: 2.806 }],
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.18,
      ridge: 7.996,
      homes: [
        [
          'w130127355',
          'L',
          {
            stack: 'far',
            wall: 'gault:#c0ae85',
            garden: 'hedge',
            add: [{ at: [-0.049, 2.972, 7.484, 12.244], wing: [5.063, 6.193, 'gable'] }],
          },
        ],
        [
          'w430102332',
          'R',
          {
            wall: 'gault:#b9a77b',
            paint: '#484f45',
            drive: 'front',
            paving: 'concrete',
            loft: ['box'],
            add: [{ at: [2.258, 5.909, 7.424, 12.265], wing: [5.03, 6.193, 'gable'] }],
          },
        ],
      ],
    },
    // The return at Nos. 37 and 39 has one peak over four windows.
    // The flat roof adjoining it at No. 39 sits above tall sliding lights.
    // https://www.rightmove.co.uk/house-prices/details/c81c3b2c-0a46-45ac-b428-5a76963de6e4
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.126,
      ridge: 7.911,
      homes: [
        [
          'w130127372',
          'L',
          {
            stack: 'far',
            wall: 'gault:#b8a579',
            garden: 'open',
            add: [{ at: [2.87, 5.615, 8.184, 12.319], under: [2.87, 8.349], wing: sharedGable }],
          },
        ],
        [
          'w430102357',
          'R',
          {
            wall: 'gault:#c4b789',
            paint: '#545048',
            garden: 'open',
            drive: 'front',
            paving: 'gravel',
            add: [
              { at: [0.016, 2.748, 8.21, 12.312], under: [-2.727, 2.748], wing: sharedGable },
              {
                at: [2.748, 5.749, 8.246, 12.208],
                wing: {
                  eaves: 2.889,
                  roof: 'flat',
                  trim: '#3d3531',
                  walls: { rear: { lower: [[0.5, 2.533, 3, 2.474, 2.298]] } },
                },
              },
            ],
          },
        ],
      ],
    },
    // D10 B248. The shallow hoods and the dark side passage
    // are visible over the low border of No. 43.
    // https://www.rightmove.co.uk/house-prices/details/4b849355-b95b-46f3-9e72-926d56258f4b
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.165,
      ridge: 7.885,
      overhang: 0.201,
      wall: 'gault:#c7b68a',
      plinth: 'brick:#965742',
      cover: 'concrete:#63574b',
      pipe: '#392e29',
      homes: [
        [
          'w130127363',
          'L',
          {
            stack: 'far',
            stackHigh: 0.923,
            garden: 'hedge',
            add: [{ at: [0.026, 2.966, 7.36, 12.086], wing: [5.127, 6.25, 'gable'] }],
          },
        ],
        [
          'w430102404',
          'R',
          {
            paint: '#f2eee1',
            doorStyle: 'panel',
            screen: true,
            garden: 'beds',
            paving: 'flags',
            add: [{ at: [2.644, 5.579, 7.352, 11.853], wing: [5.113, 6.23, 'gable'] }],
          },
        ],
      ],
    },
    // The photograph from the garden of No. 49 also catches the next pair.
    // No. 47 has a high gable facing the gardens. No. 49 has a deep dormer
    // above a broad, lower gable. The older view supplies the entrance.
    // https://rah.co.uk/property/franks-lane-cambridge/
    // https://www.rightmove.co.uk/house-prices/details/cbfd659f-f971-4b8e-b7b5-a162e0b45664
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.081,
      ridge: 7.867,
      wall: 'gault:#cbb78d',
      homes: [
        [
          'w130127357',
          'L',
          {
            stack: 'far',
            stackHigh: 0.902,
            garden: 'hedge',
            drive: 'front',
            walls: {
              rear: {
                upper: [
                  [0.22, 1.312, 2],
                  [0.72, 1.007, 1],
                ],
              },
            },
            add: [{ at: [2.9, 5.532, 7.525, 9.494], wing: 2.763 }],
          },
        ],
        [
          'w430102440',
          'R',
          {
            paint: '#58523f',
            wall: 'gault:#c9ae84',
            garden: 'open',
            add: [
              {
                at: [2.144, 5.529, 7.53, 12.332],
                wing: {
                  eaves: 5.361,
                  ridge: 7.041,
                  roof: 'gable',
                  walls: { rear: { upper: [[0.5, 1.458, 2, 4.78, 1.247]] } },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      ...pair,
      eaves: 5.127,
      ridge: 7.973,
      homes: [
        [
          'w130127364',
          'L',
          {
            stack: 'far',
            stackHigh: 0.844,
            paint: '#9b3725',
            doorStyle: 'half',
            paving: 'gravel',
            wall: 'gault:#cbbb8a',
            loft: ['box'],
            garden: 'open',
            screen: true,
            drive: 'full',
            fences: [
              ['hedge', [-1.432, -0.344], [-1.432, -5.919], 1.948],
              ['hedge', [5.526, -0.368], [5.526, -5.774], 1.921],
              ['fence', [-1.432, 11.853], [-1.543, 28.362], 1.78, '#887362'],
              ['fence', [5.598, 11.84], [5.795, 28.419], 1.656, '#917863'],
            ],
            add: [
              {
                at: [-0.019, 5.568, 7.624, 11.622],
                wing: {
                  eaves: 2.821,
                  ridge: 3.617,
                  roof: 'gable',
                  wall: 'gault:#c29b6c',
                  trim: '#584236',
                  walls: { rear: { lower: [[0.5, 2.839, 4, 2.396, 2.217]] } },
                },
              },
            ],
          },
        ],
        [
          'w430102487',
          'R',
          {
            wall: 'gault:#c3b588',
            paint: '#53584e',
            drive: 'front',
            paving: 'concrete',
            add: [{ at: [0.017, 4.868, 7.603, 10.71], wing: 2.769 }],
          },
        ],
      ],
    },
    // D10 B262. The survey at the junction indicates one storey. Keep
    // the central door, approach and four lower windows from the earlier
    // two-storey version. There is no direct photograph of this frontage.
    {
      type: 'lowBungalow',
      edge: 1,
      eaves: 2.779,
      ridge: 4.932,
      roof: 'hip',
      overhang: 0.194,
      wall: 'gault:#b4a488',
      cover: 'concrete:#64574d',
      plinth: 'brick:#524743',
      trim: '#554a42',
      gutter: '#353437',
      pipe: '#3c3937',
      frame: '#e5e3dc',
      door: 7.148,
      porch: 'none',
      doorStyle: 'fan',
      sideLight: false,
      paint: '#553332',
      lower: [
        [0.099, 1.488, 2],
        [0.302, 1.502, 2],
        [0.696, 1.472, 2],
        [0.902, 1.499, 2],
      ],
      tall: [1.534, 1.215],
      heads: [2.265, 4.598],
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      bins: false,
      screen: false,
      stack: 'none',
      homes: [['w130126634', 'L']],
    },
    // The detached house closes the view at the turning space. The two
    // parts sit at right angles. Window positions are estimates here.
    {
      type: 'detached',
      edge: [1, 3],
      eaves: 5.148,
      ridge: 7.203,
      roof: 'hip',
      wall: 'gault:#beac86',
      cover: 'concrete:#6c5f50',
      stack: 'none',
      paint: '#78352f',
      porch: 'none',
      doorStyle: 'none',
      bay: false,
      glazing: 'sash',
      lower: [[0.203, 1.277, 2]],
      upperWindows: [[0.203, 1.206, 2]],
      front: {
        eaves: 5.121,
        ridge: 7.026,
        roof: 'gable',
        walls: {
          front: {
            door: 0.795,
            lower: [[0.269, 1.436, 2]],
            upper: [
              [0.23, 1.167, 2],
              [0.787, 1.172, 2],
            ],
          },
        },
      },
      garden: 'none',
      bins: false,
      screen: false,
      homes: [['w130127369', 'L']],
    },
  ],
} satisfies StreetStudy
