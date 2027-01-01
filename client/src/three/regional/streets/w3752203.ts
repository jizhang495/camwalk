import type { StreetStudy } from '../streetStudies'
import { arch, bungalow } from '../elfledaRoad'
import { chalk, paving, red } from '../whitehillRoad'

// East from Whitehill Road. The square bays and recessed arches
// continue on both sides, but numbers 57 to 60 have angled returns.
// The plots between the turn and the mapped end of the street face
// the old turning head. Do not extend the public road into the track.
export default {
  surface: 'asphalt:#978f86',
  tarmac: true,
  footway: 1.85,
  posts: [
    [0, -1, 13.6, 'lamp'],
    [0, -1, 48.6, 'pole'],
    [0, 1, 92.2, 'lamp'],
  ],
  homes: [
    // 35 has darker frames and a pair of glass leaves inside its arch.
    // The neighbouring low wall masks the foot of 36.
    // https://www.rightmove.co.uk/house-prices/details/73f9a181-c83e-4814-a180-384e9fff0978
    {
      ...arch,
      edge: 1,
      depth: 9.39,
      homes: [
        [
          'w168721694',
          'R',
          {
            ...paving,
            frame: '#5b342e',
            sill: '#522d25',
            paint: '#512f26',
            doorStyle: 'tall',
            glazing: 'top',
            screen: false,
            bay: { lights: 2, out: 0.58 },
          },
        ],
        [
          'w430080336',
          'L',
          { garden: 'open', drive: 'none', glazing: 'plain', screen: false, bay: { lights: 2 } },
        ],
        ['w168721693', 'R', { garden: 'wall', paint: '#764430', drive: 'side' }],
        ['w430080347', 'L', { ...paving, bay: { apron: 'render:#ebd5b7' } }],
        ['w168721700', 'R', { garden: 'hedge', paint: '#395545', drive: 'none' }],
        ['w430080382', 'L', { ...paving, paint: '#542f2b' }],
      ],
    },
    // The narrower half at 41 steps out behind the front. No 44 has
    // a glazed low storey against the alley with a felt roof. Its
    // width and the narrower one opposite follow the pictured returns.
    // https://www.rightmove.co.uk/house-prices/details/65189257-538d-426b-ad64-bb7cc78db4a2
    {
      ...arch,
      edge: 1,
      depth: 8.93,
      ridge: 8.41,
      homes: [
        [
          'w168721682',
          'R',
          {
            door: 0.94,
            upperWindows: [[0.219, 0.85, 1]],
            bay: { at: 0.701, wide: 1.86 },
            garden: 'wall',
            drive: 'none',
          },
        ],
        ['w808168133', 'L', { ...paving, paint: '#4d3931' }],
        [
          'w168721696',
          'R',
          {
            ...paving,
            paint: '#593d2a',
            screen: false,
            add: [
              {
                at: [5.77, 7.54, 0.07, 4.12],
                wing: {
                  eaves: 2.67,
                  roof: 'flat',
                  wall: red,
                  trim: '#413930',
                  walls: { front: { lower: [[0.49, 1.12, 2, 2.18, 1.13]] } },
                },
              },
            ],
          },
        ],
        [
          'w430080397',
          'L',
          {
            ...paving,
            loft: ['light'],
            roofLights: [0.73],
            screen: false,
            paint: chalk,
            bay: { out: 0.73, at: 0.689 },
            walls: {
              left: {
                upper: [
                  [0.24, 0.61, 1],
                  [0.48, 0.68, 1],
                ],
              },
            },
            add: [
              {
                at: [-3.16, 0, 0.08, 4.62],
                wing: {
                  eaves: 2.62,
                  roof: 'flat',
                  wall: 'brick:#985239',
                  trim: '#363530',
                  walls: { front: { lower: [[0.514, 1.96, 2, 2.13, 1.31]] }, left: {} },
                },
              },
            ],
          },
        ],
      ],
    },
    // 45–52 turn through nearly 180 degrees. Each pair looks back
    // towards the street. Use its own frame and keep the rear additions.
    // The four inside corners have room for short gardens before the
    // drives meet. The sides facing the road have the full depth.
    {
      ...arch,
      edge: 1,
      plot: 7.21,
      homes: [
        ['w168721688', 'R', { drive: 'side', paint: '#783f2c', garden: 'hedge' }],
        ['w430080402', 'L', { plot: 3.24, garden: 'wall', paint: chalk }],
        ['w168721685', 'R', { edge: 2, garden: 'open', paint: '#425052' }],
        ['w430080409', 'L', { edge: 2, drive: 'side', garden: 'picket' }],
        ['w168721704', 'R', { edge: 3, plot: 3.44, drive: 'none', garden: 'hedge' }],
        [
          'w808168132',
          'L',
          { edge: 5, plot: 3.18, garden: 'wall', side: { eaves: 2.64, roof: 'flat', garage: true } },
        ],
        ['w808168131', 'R', { edge: 3, garden: 'wall', paint: '#854236' }],
        [
          'w168721684',
          'L',
          {
            edge: 3,
            main: [2.66, 8.63],
            side: 2.64,
            door: 3.83,
            upperWindows: [[0.444, 1.04, 2]],
            bay: { at: 0.781 },
          },
        ],
      ],
    },
    // 54 has a broad red gate beside the arch and warm white infill.
    // https://www.rightmove.co.uk/house-prices/details/b372bd3c-f7a0-4c0f-ba2a-5c17b1905aa5
    {
      ...arch,
      edge: 3,
      depth: 8.83,
      homes: [
        [
          'w168721698',
          'R',
          { garden: 'open', drive: 'front', paint: '#512f28', screen: false, bay: { apron: 'render:#e8b394' } },
        ],
        [
          'w430080427',
          'L',
          { ...paving, paving: 'concrete', screen: false, paint: chalk, bay: { apron: 'render:#eadab8' } },
        ],
        ['w168721689', 'R', { drive: 'side', garden: 'hedge', paint: '#574538' }],
        ['w430080440', 'L', { garden: 'wall', paint: chalk }],
      ],
    },
    // The gable with three roof lights at 57 is a loft conversion.
    // Keep the hip on its neighbour and on the similar pair beyond.
    // https://www.rightmove.co.uk/house-prices/details/54563860-d173-4254-a4c5-7a0b0c83ef76
    {
      ...arch,
      edge: 3,
      depth: 8.26,
      eaves: 5.54,
      ridge: 8.17,
      door: 1.26,
      bay: { ...arch.bay, shape: 'canted', at: 0.695, wide: 2.53, out: 0.61 },
      homes: [
        [
          'w168721683',
          'R',
          {
            ...paving,
            screen: false,
            paint: '#273244',
            bay: { apron: 'dash:#c3b293' },
            doorStyle: 'tall',
            roof: 'gable',
            loft: ['lights'],
            roofLights: [0.23, 0.51, 0.88],
            stack: 'none',
          },
        ],
        [
          'w430080448',
          'L',
          { garden: 'open', drive: 'side', stack: 'none', paint: chalk, bay: { apron: 'dash:#bfab86' } },
        ],
        ['w168721699', 'R', { ...paving, drive: 'side', paint: '#252526' }],
        ['w430080460', 'L', { garden: 'wall', drive: 'front', paint: '#425c5c' }],
      ],
    },
    // Detached houses where the two ends meet Whitehill. The door
    // of 61 aligns with the clipped path under the centre light.
    // https://www.rightmove.co.uk/house-prices/details/7ba90702-ef92-4515-ab6c-12bb9995985b
    {
      type: 'postWarSemi',
      edge: 5,
      depth: 6.49,
      main: [1.98, 9.77],
      door: 5.82,
      eaves: 5.03,
      ridge: 7.3,
      ridgeAt: 2.12,
      roof: 'hip',
      cover: 'plain:#b76438',
      crest: '#bd784e',
      side: { eaves: 2.42, ridge: 3.47, roof: 'lean', walls: { front: {} } },
      heads: [2.28, 4.76],
      tall: [1.25, 1.08],
      glazing: 'plain',
      gutter: '#38312d',
      pipe: '#332a28',
      wall: 'brick:#b45c41:#ce8260:0.42',
      frame: '#433633',
      paint: '#2c2221',
      trim: chalk,
      bay: false,
      porch: 'hood',
      porchSize: [1.49, 0.31],
      sideLight: false,
      lower: [
        [0.354, 1.65, 3],
        [0.843, 1.65, 3],
      ],
      upperWindows: [
        [0.36, 1.09, 2],
        [0.59, 1.09, 2],
        [0.837, 1.09, 2],
      ],
      stack: 'none',
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      bins: false,
      homes: [['w808168135', 'L']],
    },
    {
      type: 'postWarSemi',
      edge: 1,
      depth: 5.16,
      door: 4.93,
      eaves: 5.09,
      ridge: 7.13,
      roof: 'hip',
      wall: red,
      frame: chalk,
      bay: false,
      porch: 'hood',
      sideLight: false,
      lower: [
        [0.235, 2.21, 3],
        [0.766, 2.21, 3],
      ],
      upperWindows: [
        [0.242, 1.93, 3],
        [0.51, 1.05, 2],
        [0.761, 1.93, 3],
      ],
      garden: 'hedge',
      drive: 'none',
      homes: [['w168721692', 'C']],
    },
    // Narrow return attached to the Whitehill pair. The only clear
    // photograph is from the rear. Use the frame colour and brick,
    // infer the front openings and retain the private corner.
    // https://www.rightmove.co.uk/house-prices/details/d85bdad6-d8f6-4774-9ad4-bbfa752969fa
    {
      type: 'postWarSemi',
      edge: 2,
      depth: 7.56,
      rear: 2.76,
      door: 0.87,
      frame: '#41413f',
      wall: 'brick:#b8714b',
      upperWindows: [[0.42, 1.83, 3]],
      lower: [[0.68, 1.72, 3]],
      bay: false,
      porch: 'none',
      stack: 'none',
      plot: 3.78,
      sideLight: false,
      roof: 'hip',
      drive: 'none',
      garden: 'wall',
      homes: [['w808168134', 'L']],
    },
    // Low detached plan behind 44. Survey fixes height and return,
    // but the details behind the gate are estimates.
    {
      ...bungalow,
      edge: 5,
      depth: 6.84,
      ridge: 4.15,
      drive: 'none',
      garden: 'none',
      door: 7.44,
      screen: false,
      lower: [
        [0.17, 1.72, 3],
        [0.34, 1.4, 2],
        [0.708, 1.66, 3],
        [0.874, 1.53, 2],
      ],
      rear: [2.7, 3.93, 'gable'],
      homes: [['w808168137', 'C']],
    },
  ],
} satisfies StreetStudy
