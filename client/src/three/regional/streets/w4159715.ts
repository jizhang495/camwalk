import type { StreetStudy } from '../streetStudies'

// The eastern wing in the map is a single, low, six-house run. Door
// centres and party lines between the services are estimates. The two
// narrow hoods and paired casements in IMG_9938 also occur at No. 5.
// https://www.michellebullivant.com/cambridgeshirehistory/stulpfield-road-grantchester
export default {
  walks: [
    [0, -1, 'asphalt:#8a8175'],
    [0, 1, 'asphalt:#736c62'],
    [1, -1, 'asphalt:#877e72'],
    [1, 1, 'asphalt:#78746a'],
    [2, -1, 'asphalt:#867d71'],
    [2, 1, 'asphalt:#7c786e'],
  ],
  posts: [[1, 1, 13.231, 'lamp', 0.211, 5.371]],
  homes: [
    {
      type: 'estateRow',
      edge: 3,
      fill: true,
      stretch: [-3.613, 2.191, 3.38],
      setBack: 1.221,
      depth: 5.923,
      ridgeAt: 2.942,
      levels: [18.059, 19.752],
      at: [8.45, 16.842, 25.351, 33.787, 42.181],
      wall: 'gault:#b68a61:#996844:0.28',
      cover: 'pantile:#705943',
      crest: '#735941',
      trim: '#e9e6de',
      pipe: '#43392c',
      gutter: '#eae7dc',
      pipes: 'corner',
      roof: 'gable',
      overhang: 0.293,
      stack: 'middle',
      stackHigh: 0.878,
      stackLong: 0.544,
      stackWall: 'brick:#a06a45',
      pots: 1,
      potColour: '#68442d',
      porch: 'hood',
      porchSize: [2.009, 1.221],
      porchFoot: 'posts',
      porchPaint: '#e3e5dc',
      hood: '#d3ddda',
      doorStyle: 'half',
      sideLight: false,
      paint: '#eeeae1',
      door: 4.386,
      storePaint: '#d7d4c9',
      frame: '#f1efe9',
      sill: '#ece9da',
      glazing: 'top',
      heads: [2.149, 4.701],
      tall: [1.253, 1.168],
      lower: [
        [0.282, 1.18, 2],
        [0.789, 1.189, 2],
      ],
      upperWindows: [
        [0.282, 1.219, 2],
        [0.789, 1.196, 2],
      ],
      garden: 'none',
      drive: 'none',
      homes: [
        [
          'w179424788',
          'LLLLLL',
          {
            each: {
              0: {
                door: 4.419,
                walls: { left: {} },
                upperWindows: [
                  [0.217, 1.117, 2],
                  [0.699, 1.423, 2],
                ],
              },
              1: {
                door: 4.231,
                wall: 'gault:#bd9469:#a76947:0.29',
                lower: [
                  [0.064, 0.674, 0],
                  [0.216, 1.148, 2],
                  [0.807, 1.202, 2],
                ],
                upperWindows: [
                  [0.228, 1.141, 1],
                  [0.804, 1.185, 2],
                ],
                paint: '#5d5940',
              },
              2: {
                door: 4.352,
                wall: 'gault:#ac805d:#9b6846:0.3',
                storePaint: '#ede7db',
                lower: [
                  [0.062, 0.798, 0],
                  [0.277, 1.147, 2],
                  [0.789, 1.164, 2],
                ],
                upperWindows: [
                  [0.277, 1.219, 1],
                  [0.789, 1.15, 1],
                ],
              },
              3: {
                paint: '#794736',
                door: 4.205,
                doorStyle: 'tall',
                lower: [
                  [0.077, 0.779, 0],
                  [0.291, 1.163, 2],
                  [0.838, 1.487, 3],
                ],
                pipe: '#f0ecd9',
              },
              4: {
                paint: '#ecebe7',
                gutter: '#32312d',
                wall: 'gault:#b58961:#896540:0.31',
                lower: [
                  [0.065, 0.759, 0],
                  [0.274, 1.131, 2],
                  [0.803, 1.398, 2],
                ],
                porchSize: [2.223, 1.134],
              },
              5: {
                doorStyle: 'panel',
                door: 4.138,
                walls: { right: {} },
                lower: [
                  [0.074, 0.835, 0],
                  [0.242, 1.16, 2],
                  [0.787, 1.231, 2],
                ],
                add: [
                  {
                    at: [8.467, 10.681, 0.442, 5.257],
                    wing: { eaves: 2.413, roof: 'flat', garage: true, paint: '#d6d0b9' },
                  },
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
