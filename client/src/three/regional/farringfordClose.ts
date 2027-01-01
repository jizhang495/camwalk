import type { HomeChange, HomeRow, Wing } from './homeTypes'

// The south side of Carisbrooke Road between Badminton and Farringford.
// The former side garages have their own transverse roofs. Compare the
// older photograph with the completed gable at No. 7, below, before
// applying the estate plan to neighbouring plots.
// https://www.rightmove.co.uk/house-prices/details/8e755ad9-4ab7-49a8-958f-8edb64a75b33
const brick = 'brick:#a47a51'
const cream = 'board:#e5dfd1'
const white = '#e7e4dd'
const tiles = 'concrete:#655749'
const openings: HomeChange['walls'] = {
  rear: {
    lower: [
      [0.243, 2.24, 2, 2.16, 1.91],
      [0.714, 1.96, 3, 2.15, 1.04],
    ],
    upper: [
      [0.286, 2.31, 3, 4.79, 1.21],
      [0.737, 1.14, 2, 4.74, 1.09],
    ],
  },
  left: { gable: [[0.492, 1.04, 2, 5.19, 1.08]] },
  right: { gable: [[0.476, 1.04, 2, 5.19, 1.08]] },
}
const sittingRoom: Wing = {
  eaves: 2.58,
  ridge: 3.84,
  roof: 'lean',
  wall: brick,
  trim: white,
  walls: { front: { lower: [[0.49, 2.43, 3, 2.27, 1.34]] }, left: {}, right: {} },
}
function garage(
  wide: number,
  right: number,
  from: number,
  end: number
): NonNullable<HomeChange['add']>[number] {
  return {
    at: [wide, right, from, end],
    wing: {
      eaves: 2.53,
      ridge: 4.45,
      roof: 'gable',
      cover: tiles,
      wall: brick,
      trim: white,
      paint: '#ded9d0',
      walls: {
        front: { door: 0.164, lower: [[0.645, 2.29, 0, 2.16, 2.16]] },
        left: {},
        right: {},
        rear: { lower: [[0.674, 0.76, 2, 1.96, 0.52]] },
      },
    },
  }
}

// The builder's completed extension replaces the garage visible in
// the earlier sale archive. The matching casements and lapped cladding
// continue on this gable. The painter adds the details of the doors.
// https://prestigebuildingandbrickwork.co.uk/project/carisbrooke-road-extension/
const newGable: Wing = {
  roof: 'cross',
  eaves: 4.89,
  ridge: 6.35,
  wall: 'brick:#9d7356',
  cover: tiles,
  trim: white,
  paint: '#282b30',
  walls: {
    front: { lower: [[0.392, 1.71, 0, 2.16, 2.12]], upper: [[0.352, 1.91, 3, 4.59, 1.15]] },
    left: {},
    right: {},
    rear: { lower: [[0.574, 1.9, 2, 2.18, 2.01]], upper: [[0.44, 1.66, 2, 4.55, 1.06]] },
  },
}
const drive: HomeChange = {
  edge: 6,
  roof: 'gable',
  eaves: 3.84,
  ridge: 7.26,
  ridgeAt: 3.91,
  rearEaves: 5.03,
  overhang: 0.18,
  floors: 2,
  wall: brick,
  sides: brick,
  trim: white,
  frame: white,
  gutter: '#e3dfd1',
  pipe: '#48433c',
  cover: tiles,
  crest: '#7a6859',
  glazing: 'mixed',
  door: 1.18,
  doorStyle: 'tall',
  porch: 'none',
  paint: '#443932',
  sideLight: true,
  drive: 'none',
  garden: 'none',
  bins: false,
  stack: 'left',
  stackIn: 0.29,
  stackHigh: 1.08,
  pots: 1,
  stackWall: 'brick:#956d48',
  side: false,
  rear: false,
  walls: openings,
  lower: [[0.337, 0.69, 1, 3.54, 0.67]],
  upperWindows: [],
  dormers: [[0.724, 2.27, 3, 5.08, 1.12]],
  dormerWall: cream,
  patches: [[0.227, 3.02, 2.19, 3.84, cream]],
}

const dormers: HomeRow = {
  type: 'lowBungalow',
  ...drive,
  homes: [
    // Red-brown boards on the lean-to, below the pale upper wall.
    // https://www.rightmove.co.uk/house-prices/details/61839fd8-c2c6-489f-8f10-23f9e36317c6
    [
      'w163129701',
      'R',
      {
        main: [0, 7.3],
        depth: 7.44,
        ridgeAt: 3.93,
        door: 2.76,
        sideLight: false,
        lower: [[0.161, 0.91, 1, 2.17, 0.67]],
        dormerWall: 'board:#755241',
        walls: {
          ...openings,
          rear: {
            upper: [
              [0.148, 1.06, 2, 4.74, 1.17],
              [0.664, 2.47, 3, 4.74, 1.18],
            ],
          },
        },
        add: [
          { at: [0, 3.79, -1.33, 0], wing: sittingRoom },
          garage(7.29, 10.91, 4.68, 11.91),
          {
            at: [-0.04, 7.3, 7.44, 10.08],
            wing: {
              eaves: 2.38,
              ridge: 2.87,
              roof: 'lean',
              cover: 'zinc:#73716b',
              wall: 'board:#704935',
              paint: '#845543',
              walls: {
                rear: {
                  door: 0.29,
                  lower: [
                    [0.11, 1.26, 3, 2.18, 1.17],
                    [0.546, 1.96, 3, 2.18, 1.17],
                    [0.852, 1.81, 3, 2.18, 1.17],
                  ],
                },
                left: {},
                right: {},
              },
            },
          },
        ],
      },
    ],
    [
      'w163129690',
      'R',
      {
        main: [0, 7.32],
        depth: 6.91,
        ridgeAt: 3.68,
        door: 1.21,
        paint: '#232936',
        stackHigh: 1.29,
        lower: [],
        loft: ['light'],
        roofLights: [0.701],
        walls: { ...openings, right: {} },
        add: [
          { at: [0, 3.92, -1.33, 0], wing: sittingRoom },
          { at: [7.32, 11.05, 0, 10.54], wing: newGable },
        ],
      },
    ],
    [
      'w163129709',
      'R',
      {
        main: [0, 7.58],
        depth: 7.79,
        wall: 'brick:#916241',
        sides: 'brick:#986642',
        patches: [[0.234, 3.02, 2.21, 3.84, 'board:#714831']],
        lower: [[0.336, 0.57, 1, 3.64, 0.95]],
        paint: '#ede4d0',
        add: [{ at: [0, 3.98, -1.32, 0], wing: sittingRoom }, garage(7.57, 11.16, 4.37, 10.75)],
      },
    ],
    // Corner return with a second high ridge, from the EA TL4060
    // composite. Openings on both wings are estimated.
    [
      'w163129707',
      'L',
      {
        main: [0, 8.13],
        depth: 7.16,
        ridgeAt: 3.78,
        door: 1.38,
        cover: 'concrete:#665848',
        patches: [[0.205, 3.25, 2.22, 3.84, cream]],
        drive: 'front',
        paving: 'concrete',
        garden: 'open',
        walls: { ...openings, left: {} },
        add: [
          { at: [3.92, 8.12, -1.32, 0], wing: sittingRoom },
          {
            at: [-6.03, 0, 5.26, 10.88],
            wing: {
              roof: 'gable',
              eaves: 4.92,
              ridge: 6.87,
              wall: brick,
              trim: white,
              walls: {
                front: { lower: [[0.433, 2.3, 0, 2.21, 2.21]], upper: [[0.484, 1.75, 3, 4.63, 1.18]] },
                right: {},
              },
            },
          },
          {
            at: [0, 1.02, 7.16, 10.88],
            wing: { roof: 'lean', eaves: 2.54, ridge: 3.54, wall: brick, walls: { rear: {} } },
          },
        ],
      },
    ],
  ],
}

// The full-width upper floor at No. 3 has a projecting garage below
// the left windows. The two cream panels stop short of the central
// stair lights. The deep lower rear slope follows the survey section.
// https://www.rightmove.co.uk/house-prices/details/2ab5e83e-4c0e-4472-8ef9-8d47cf9437ea
const boarded: HomeRow = {
  type: 'lowBungalow',
  ...drive,
  edge: 2,
  door: 5.71,
  sideLight: false,
  paint: '#eeeada',
  doorStyle: 'half',
  eaves: 5.18,
  ridge: 7.3,
  ridgeAt: 3.78,
  depth: 8.04,
  wall: 'render:#eee9df',
  stack: 'right',
  porch: 'hood',
  porchSize: [1.83, 0.73],
  porchPaint: white,
  lower: [
    [0.383, 0.61, 1, 2.17, 0.74],
    [0.751, 2.98, 4, 2.29, 1.46],
  ],
  upperWindows: [
    [0.15, 2.32, 3, 4.94, 1.07],
    [0.48, 1.11, 2, 4.91, 0.82],
    [0.756, 2.95, 4, 4.93, 1.1],
  ],
  dormers: [],
  patches: [
    [0.153, 2.95, 2.54, 3.88, 'board:#d5be9b'],
    [0.763, 3.56, 0.05, 3.84, 'board:#d5be9b'],
  ],
  rear: { eaves: 2.58, ridge: 3.54, wall: brick, roof: 'lean' },
  add: [
    {
      at: [0.04, 3.34, -1.42, 0],
      wing: { eaves: 2.53, roof: 'flat', garage: true, wall: brick, trim: '#d8ceaf', paint: '#e4e1d6' },
    },
  ],
  homes: [['w163129727', 'L']],
}
export const carisbrookeOdd = [dormers, boarded]
