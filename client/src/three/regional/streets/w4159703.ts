import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Colin Bass IMG_9940 and IMG_9941. Each pair follows a separate
// ridge behind the previous one. The first doors stand on the short
// return of the porch. The end pair has a much narrower drive.
// https://www.michellebullivant.com/cambridgeshirehistory/stulpfield-road-grantchester
function entrance(centre: number): NonNullable<HomeRow['add']>[number] {
  return {
    at: [centre - 1.138, centre + 0.798, -1.192, 0],
    wing: {
      eaves: 2.352,
      ridge: 2.558,
      roof: 'gable',
      cover: 'zinc:#9fa991',
      trim: '#e2e4d7',
      walls: { front: { door: 0.589 }, left: { lower: [[0.541, 0.534, 1, 2.035, 0.684]] }, right: {} },
    },
  }
}
const terrace: HomeRow = {
  type: 'estateRow',
  edge: [8, 0],
  fill: true,
  stretch: [-2.589, 2.616],
  at: [8.708, 17.354, 25.913, 34.592, 43.236],
  setBack: 3.436,
  depth: 6.068,
  ridgeAt: 3.009,
  levels: [18.41, 20.051],
  roof: 'gable',
  overhang: 0.264,
  wall: 'gault:#b48358:#9e663d:0.32',
  cover: 'pantile:#695748',
  crest: '#72513a',
  gutter: '#ede7d8',
  trim: '#eeede7',
  pipe: '#edeae3',
  pipes: 'corner',
  stack: 'middle',
  stackLong: 0.631,
  stackHigh: 0.826,
  stackWall: 'brick:#94603d',
  pots: 1,
  potColour: '#594534',
  porch: 'none',
  doorStyle: 'none',
  sideLight: false,
  paint: '#edece5',
  storePaint: '#e9e7de',
  frame: '#f3f2ec',
  sill: '#e6e2d9',
  glazing: 'top',
  heads: [2.123, 4.657],
  tall: [1.288, 1.164],
  lower: [
    [0.323, 1.149, 2],
    [0.817, 1.129, 2],
  ],
  upperWindows: [
    [0.323, 1.191, 2],
    [0.818, 1.205, 2],
  ],
  garden: 'none',
  drive: 'none',
  homes: [
    [
      'w179424816',
      'LLLLLL',
      {
        each: {
          0: { walls: { left: {} }, add: [entrance(5.013)], stack: 'left', stackIn: 5.474 },
          1: {
            wall: 'gault:#b78b63:#976c4c:0.31',
            lower: [
              [0.086, 0.886, 0],
              [0.297, 1.136, 2],
              [0.853, 1.048, 1],
            ],
            loft: ['light'],
            add: [entrance(5.033)],
            paint: '#e6e2d5',
          },
          2: {
            setBack: 6.476,
            levels: [18.474, 20.127],
            wall: 'gault:#b99065:#9b6a43:0.29',
            add: [entrance(5.217)],
            pipes: 'stack',
          },
          3: {
            setBack: 6.476,
            levels: [18.474, 20.127],
            lower: [
              [0.092, 0.823, 0],
              [0.317, 1.184, 2],
              [0.804, 1.167, 2],
            ],
            add: [entrance(5.012)],
            paint: '#525346',
          },
          4: {
            setBack: 9.71,
            levels: [18.428, 20.191],
            wall: 'gault:#b58455:#956645:0.27',
            stack: 'none',
            add: [entrance(3.278)],
            upperWindows: [
              [0.194, 1.222, 2],
              [0.691, 1.195, 1],
            ],
            lower: [
              [0.167, 1.129, 2],
              [0.695, 1.115, 1],
            ],
          },
          5: {
            setBack: 9.71,
            levels: [18.428, 20.191],
            wall: 'gault:#c29062:#a06846:0.29',
            walls: { right: {} },
            upperWindows: [
              [0.259, 1.169, 2],
              [0.758, 1.515, 2],
            ],
            lower: [
              [0.151, 1.147, 1],
              [0.774, 1.573, 2],
            ],
            add: [
              entrance(3.279),
              {
                at: [8.94, 12.387, 1.08, 6.316],
                wing: {
                  eaves: 2.48,
                  roof: 'flat',
                  garage: true,
                  trim: '#f3ebe3',
                  paint: '#7d862d',
                  wall: 'render:#e0dbce',
                },
              },
            ],
          },
        },
      },
    ],
  ],
}

// In March 2016 the way from Coton Road to Widnall Close had continuous
// tarmac walks, a short verge by the lamp and white casements above privet.
// https://www.geograph.org.uk/photo/5005671 and 5005672 (N Chadwick)
export default {
  walks: [
    [0, 1, 'asphalt:#797570'],
    [0, -1, 'asphalt:#807973'],
    [1, 1, 'asphalt:#736f69'],
    [1, -1, 'asphalt:#807971'],
    [2, 1, 'asphalt:#77756e'],
    [2, -1, 'asphalt:#756e65'],
    [3, 1, 'asphalt:#827d74'],
    [4, 1, 'asphalt:#797269'],
    [3, -1, 'asphalt:#847a6e'],
    [4, -1, 'asphalt:#837a6b'],
    [5, -1, 'asphalt:#817a6e'],
    [5, 1, 'asphalt:#79726b'],
    [6, -1, 'asphalt:#817568'],
    [6, 1, 'asphalt:#807668'],
    // The tarmac walk runs behind the grassy kerb at Sladwell Close.
    // https://www.onthemarket.com/details/16832257/
    [8, 1, 'grass:#86904e'],
    [9, 1, 'grass:#889554'],
  ],
  // Illustrative occupancy of the eastern kerb, clear of all four paths.
  parking: [
    [7, 10.73, -1.801, 0, true],
    [8, 9.1, -1.795, 4, true],
  ],
  posts: [
    [1, 1, 10.873, 'lamp', 0.242, 5.45],
    // On the raised pavement north of the dropped crossing to Tabrum Close.
    [5, -1, 45.41, 'lamp', 0.231, 5.291],
  ],
  homes: [
    // The pair stands closer to the road and further south than the old
    // walls. Move the party wall as well. The survey and the close view
    // of No. 2 agree on the ridge, inset stacks and projecting hoods.
    // https://www.rightmove.co.uk/house-prices/details/6be58154-ad55-45c8-9e70-cece2f8fd268
    {
      type: 'lowSemi',
      edge: 0,
      fill: true,
      // The porch projects 846 mm from the surveyed wall. Both stand
      // forward of the old outline, which also runs too far back.
      setBack: 0.846,
      depth: 6.152,
      ridgeAt: 2.985,
      levels: [17.316, 20.099],
      roof: 'gable',
      overhang: 0.255,
      wall: 'gault:#bca57c:#a88b69:0.32',
      cover: 'slate:#474340',
      crest: '#605853',
      trim: '#534f4b',
      gutter: '#39362e',
      pipe: '#312e2a',
      pipes: 'stack',
      frame: '#f3f3eb',
      sill: '#ede9db',
      glazing: 'top',
      tall: [1.57, 1.133],
      heads: [2.364, 4.886],
      porch: 'gable',
      porchSize: [1.693, 0.846],
      porchFace: 'board:#88806f',
      porchPaint: '#e6e8df',
      hood: 'slate:#524e4c',
      doorStyle: 'half',
      paint: '#edece2',
      sideLight: false,
      door: 2.594,
      stackLong: 0.694,
      stackHigh: 1.035,
      pots: 1,
      potColour: '#805337',
      stackWall: 'gault:#92805f:#91734f:0.25',
      stackBand: 'brick:#755c43',
      garden: 'none',
      drive: 'none',
      homes: [
        [
          'w201593318',
          'L',
          {
            stretch: [2.137, -2.178, 3.142],
            stack: 'left',
            stackIn: 3.343,
            door: 2.481,
            paint: '#e1e3dd',
            lower: [[0.741, 1.783, 3]],
            upperWindows: [
              [0.49, 1.289, 2],
              [0.824, 1.24, 2],
            ],
            walls: {
              left: { upper: [[0.569, 1.182, 2]] },
              right: {},
              rear: {
                upper: [
                  [0.278, 1.288, 2],
                  [0.716, 1.185, 2],
                ],
                lower: [[0.245, 1.684, 3]],
              },
            },
            add: [
              {
                at: [-2.751, 0, 0.932, 5.762],
                wing: { eaves: 2.509, roof: 'flat', walls: { front: { lower: [[0.547, 0.914, 0]] } } },
              },
            ],
          },
        ],
        [
          'w201593325',
          'R',
          {
            stretch: [2.263, -2.738, 3.142],
            stack: 'right',
            stackIn: 3.096,
            wall: 'gault:#c2ac84:#a68c69:0.33',
            lower: [[0.785, 1.809, 3]],
            upperWindows: [
              [0.542, 1.253, 2],
              [0.859, 1.25, 2],
            ],
            walls: {
              right: { upper: [[0.581, 1.296, 2, 4.61, 1.185]] },
              left: {},
              rear: {
                upper: [
                  [0.289, 1.296, 2],
                  [0.769, 1.165, 2],
                ],
                lower: [[0.752, 1.662, 3]],
              },
            },
            add: [
              {
                at: [6.978, 9.555, 0.906, 5.972],
                wing: { eaves: 2.527, roof: 'flat', wall: 'gault:#b29a71', walls: { front: {} } },
              },
            ],
          },
        ],
      ],
    },
    // The southern corner has much lower ridges and warm mottled brick.
    // The Cheffins brochure shows white pipes, a door flush with the
    // porch front and two small upper lights. Keep the north gable plain
    // above the hall window visible from Coton Road.
    {
      type: 'lowSemi',
      edge: 0,
      fill: true,
      setBack: 1.03,
      depth: 5.441,
      ridgeAt: 2.762,
      levels: [18.275, 19.846],
      roof: 'gable',
      overhang: 0.267,
      wall: 'gault:#b69b77:#915c43:0.33',
      cover: 'pantile:#675947',
      crest: '#59473a',
      trim: '#ede8d9',
      gutter: '#e5e2d2',
      pipes: 'corner',
      frame: '#f0f0e7',
      sill: '#e8e5d6',
      glazing: 'top',
      tall: [1.391, 1.142],
      heads: [2.168, 4.602],
      porch: 'hood',
      porchSize: [1.68, 1.03],
      porchFoot: 'both',
      porchPaint: '#e9ecdf',
      hood: '#e7e4d8',
      door: 3.483,
      doorStyle: 'panel',
      sideLight: false,
      paint: '#ecece7',
      stackLong: 0.667,
      stackHigh: 0.843,
      pots: 1,
      potColour: '#734b34',
      stackWall: 'brick:#865e3b',
      garden: 'none',
      drive: 'none',
      homes: [
        [
          'w201629971',
          'L',
          {
            stretch: [0.142, 0.17, 1.697],
            wall: 'gault:#c1a373:#af8357:0.33',
            stack: 'left',
            stackIn: 3.118,
            lower: [[0.813, 1.743, 3]],
            upperWindows: [
              [0.342, 1.225, 2],
              [0.796, 1.638, 3],
            ],
            walls: { left: { lower: [[0.46, 1.217, 2]] } },
            add: [{ at: [4.106, 7.943, 5.441, 7.718], wing: { eaves: 2.48, ridge: 3.066, roof: 'lean' } }],
          },
        ],
        [
          'w179424796',
          'R',
          {
            stretch: [-0.107, -0.102, 1.44],
            setBack: 0.773,
            stack: 'right',
            stackIn: 5.174,
            porch: 'none',
            doorStyle: 'none',
            add: [
              {
                at: [4.694, 6.547, -0.773, 0],
                wing: {
                  eaves: 2.415,
                  roof: 'flat',
                  cover: 'felt:#454a42',
                  trim: '#f1edde',
                  walls: { front: { door: 0.322 }, left: {}, right: {} },
                },
              },
            ],
            lower: [[0.756, 1.326, 2]],
            upperWindows: [
              [0.287, 1.173, 2],
              [0.759, 1.318, 2],
            ],
            walls: {
              right: { lower: [[0.422, 1.227, 2, 2.063, 1.166]] },
              rear: {
                upper: [
                  [0.241, 1.028, 2],
                  [0.754, 1.286, 2],
                ],
                lower: [
                  [0.368, 1.163, 2],
                  [0.745, 1.23, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    terrace,
  ],
} satisfies StreetStudy
