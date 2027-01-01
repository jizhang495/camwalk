import type { Finish, HomeChange, HomeRow, Wing } from './homeTypes'

// The older pairs on the north side of Carisbrooke Road. Heights are
// from the EA 2022 TL4060 composite. The photos in the individual records
// distinguish the partial dormers, continuous boarded fronts and the run
// of detached houses with a lower pitched roof over the side garage.
// Opaque doors and private rooms throughout. Rear openings are estimates.
const red = 'brick:#9d5c43'
const dark = 'brick:#864938'
const ivory = 'render:#e5e2d4'
const cream = '#e8e6db'
const board = 'board:#e7e3d8'
const tiles = 'concrete:#61584b'
const common: HomeChange = {
  edge: 0,
  roof: 'gable',
  ridge: 7.17,
  eaves: 3.81,
  rearEaves: 4.77,
  ridgeAt: 4.04,
  overhang: 0.17,
  wall: ivory,
  sides: red,
  cover: tiles,
  crest: '#806d59',
  trim: '#e3ded0',
  gutter: '#373532',
  frame: cream,
  glazing: 'mixed',
  porch: 'none',
  doorStyle: 'half',
  paint: cream,
  garden: 'open',
  drive: 'side',
  paving: 'concrete',
  bins: false,
  stack: 'none',
  stackWall: dark,
  stackHigh: 0.73,
  pots: 2,
}

function room(wall: Finish, width = 2.38): Wing {
  return {
    eaves: 2.74,
    ridge: 3.83,
    roof: 'lean',
    wall,
    trim: '#dcdacf',
    walls: { front: { lower: [[0.5, width, 3, 2.24, 1.41]] } },
  }
}

const rear: HomeChange['walls'] = {
  rear: {
    lower: [
      [0.242, 1.4, 2, 2.18, 1.1],
      [0.713, 1.84, 2, 2.11, 1.97],
    ],
    upper: [
      [0.248, 1.22, 2, 4.56, 1.12],
      [0.729, 2.08, 3, 4.56, 1.19],
    ],
  },
}
const porchRoof: Wing = { roof: 'lean', eaves: 2.51, ridge: 2.94, open: 2.35, posts: true, trim: cream }

// Nos. 28 and 26. In September 2023 there was still room for a
// rooflight beside the shared box. No. 28's subsequent permission to
// extend its dormer does not establish that work has finished.
// https://www.rightmove.co.uk/house-prices/details/611dd8de-4f9c-4c52-9f46-b69db22d23df
// https://planning-records.uk/cambridge/2024/ (24/00573/HFUL)
const tiledPair: HomeRow = {
  type: 'lowBungalow',
  ...common,
  floors: 2,
  upperWindows: [],
  cover: 'concrete:#79634d',
  door: 1.21,
  lower: [[0.38, 0.72, 1, 2.14, 1.03]],
  // The shared dormer and the rooflight above the porch are painted in places/carisbrookeRoad.
  homes: [
    [
      'w163036867',
      'L',
      {
        wall: 'plank:#78503a',
        paint: '#744533',
        stack: 'right',
        porch: 'hood',
        hood: '#493e36',
        porchSize: [3.27, 0.76],
        porchBase: red,
        porchFoot: 'near',
        porchAt: 0.253,
        patches: [[0.037, 0.45, 0.04, 3.78, red]],
        walls: { ...rear, left: { lower: [[0.43, 0.84, 1, 2.16, 1.06]], gable: [[0.51, 1.1, 2, 5.16, 1.11]] } },
        paving: 'block',
        drive: 'front',
        add: [
          { at: [3.32, 6.62, -0.89, 0], wing: room(ivory, 2.26) },
          {
            at: [-2.64, 0, 3.05, 8.56],
            wing: {
              eaves: 2.46,
              ridge: 3.91,
              roof: 'gable',
              wall: red,
              trim: '#473f38',
              garage: true,
              paint: '#dcd8ce',
            },
          },
        ],
      },
    ],
    [
      'w189224334',
      'R',
      {
        door: 1.35,
        paint: '#724f3b',
        patches: [[0.022, 0.34, 0.02, 3.71, red]],
        lower: [[0.342, 0.72, 1, 2.17, 1.03]],
        walls: {
          ...rear,
          right: {
            lower: [
              [0.167, 0.67, 1, 2.14, 1.13],
              [0.558, 1.23, 2, 2.19, 1.08],
            ],
            gable: [[0.542, 1.1, 2, 5.16, 1.18]],
          },
        },
        add: [
          { at: [0, 3.52, -0.89, 0], wing: room(ivory) },
          {
            at: [3.52, 6.63, -0.89, 0],
            wing: { roof: 'lean', eaves: 2.74, ridge: 3.83, open: 2.57, trim: cream },
          },
          {
            at: [6.63, 6.92, -0.89, 0],
            wing: {
              roof: 'lean',
              eaves: 2.74,
              ridge: 3.83,
              wall: red,
              walls: { front: {}, left: {}, right: {} },
            },
          },
          {
            at: [7.15, 9.97, 10.88, 16.28],
            wing: {
              eaves: 2.34,
              ridge: 3.23,
              roof: 'gable',
              wall: red,
              trim: '#8c5e43',
              garage: true,
              paint: cream,
            },
          },
        ],
      },
    ],
  ],
}

// The broad boarded dormer above Nos. 24 and 22 has three clearly visible
// groups of windows. The lower eave lines up across the party wall.
// The April 2021 photo shows a canopy over the side drive. The 2022
// consent covers a new pitched roof. Completion is unconfirmed.
// https://www.rightmove.co.uk/house-prices/details/5e9e357e-c4d8-46be-854d-39f86971bdc7
function apron(door: number, light: number, living: number): Wing {
  return {
    eaves: 2.79,
    ridge: 3.72,
    roof: 'lean',
    wall: ivory,
    trim: '#60594d',
    walls: {
      front: {
        door,
        lower: [
          [light, 1.21, 2, 2.27, 0.44],
          [living, 2.36, 3, 2.24, 1.39],
        ],
      },
    },
  }
}
const boardedPair: HomeRow = {
  type: 'lowBungalow',
  ...common,
  doorStyle: 'none',
  door: 1.14,
  floors: 2,
  eaves: 5.18,
  rearEaves: 4.74,
  depth: 6.7,
  split: 3.74,
  upper: 'plank:#deded7',
  sides: 'brick:#a3744f',
  upperWindows: [
    [0.306, 1.21, 2, 4.97, 1.08],
    [0.763, 2.11, 3, 5.01, 1.14],
  ],
  homes: [
    [
      'w163036862',
      'L',
      {
        drive: 'front',
        paving: 'block',
        paint: '#63423b',
        upperWindows: [
          [0.164, 0.82, 1, 4.97, 1.08],
          [0.682, 2.58, 3, 5.01, 1.14],
        ],
        walls: {
          ...rear,
          left: { lower: [[0.43, 1.07, 2, 2.14, 1.12]], upper: [[0.47, 1.03, 2, 4.69, 1.03]] },
        },
        add: [{ at: [0, 7.34, -1.26, 0], wing: apron(0.15, 0.326, 0.714) }],
      },
    ],
    [
      'w189224332',
      'R',
      {
        edge: 2,
        stretch: [0, -1.18],
        stack: 'left',
        doorStyle: 'none',
        fences: [['hedge', [10.91, -8.72], [10.91, -3.26], 0.99, '#728143']],
        walls: {
          ...rear,
          right: { lower: [[0.248, 0.78, 1, 2.11, 1.14]], upper: [[0.432, 1.14, 2, 4.77, 1.15]] },
        },
        rear: { eaves: 2.55, roof: 'flat', wall: red },
        add: [
          { at: [0, 6.67, -1.26, 0], wing: apron(0.905, 0.697, 0.258) },
          {
            at: [6.67, 7.1, -1.26, 0],
            wing: {
              wall: 'brick:#a3744f',
              eaves: 2.79,
              ridge: 3.72,
              roof: 'lean',
              trim: '#60594d',
              walls: { front: {}, left: {}, right: {} },
            },
          },
          { at: [7.1, 10.48, -0.87, 4.78], wing: porchRoof },
          {
            at: [7.1, 10.48, 4.78, 9.81],
            wing: {
              wall: red,
              eaves: 2.54,
              roof: 'flat',
              trim: '#4d493e',
              walls: { front: { door: 0.54 }, left: {} },
            },
          },
        ],
      },
    ],
  ],
}

// At the crossing by w217533067 the mapped wing overlaps the footpath.
// The scan leaves the passage open. Pull the end in to the measured
// upper roof and use the deeper rear wing for the lower returns.
const pathPair: HomeRow = {
  type: 'lowBungalow',
  ...common,
  floors: 2,
  upperWindows: [],
  depth: 6.74,
  ridgeAt: 4.43,
  side: false,
  rear: false,
  door: 1.03,
  lower: [[0.355, 0.84, 1, 2.19, 0.73]],
  dormerWall: board,
  dormers: [[0.733, 2.86, 3, 5.0, 1.16]],
  homes: [
    [
      'w163036886',
      'L',
      {
        edge: 2,
        stretch: [-1.14, 0],
        main: [0, 6.82],
        wall: 'plank:#744931',
        paint: '#49362e',
        porch: 'hood',
        stack: 'right',
        drive: 'front',
        walls: {
          ...rear,
          left: { lower: [[0.612, 1.21, 2, 2.22, 1.06]], gable: [[0.57, 1.13, 2, 5.12, 1.18]] },
        },
        add: [
          { at: [3.27, 6.82, -1.12, 0], wing: room(ivory, 2.26) },
          {
            at: [-2.22, 0, 4.51, 12.23],
            wing: {
              eaves: 4.87,
              ridge: 6.22,
              roof: 'cross',
              wall: red,
              cover: tiles,
              walls: {
                front: { lower: [[0.5, 1.05, 2, 2.21, 1.18]], upper: [[0.5, 1.05, 2, 4.66, 1.08]] },
                right: {},
              },
            },
          },
          {
            at: [0, 4.28, 6.74, 12.23],
            wing: { eaves: 4.87, ridge: 6.22, roof: 'cross', wall: red, cover: tiles },
          },
          { at: [4.28, 6.73, 6.74, 9.48], wing: { eaves: 2.55, ridge: 3.31, roof: 'lean', wall: red } },
        ],
      },
    ],
    [
      'w189224330',
      'R',
      {
        wall: ivory,
        porch: 'hood',
        paint: '#6a403a',
        drive: 'side',
        garden: 'beds',
        walls: {
          ...rear,
          right: { lower: [[0.612, 1.26, 2, 2.13, 1.18]], gable: [[0.532, 1.17, 2, 5.14, 1.12]] },
        },
        add: [{ at: [0, 3.27, -1.12, 0], wing: room(ivory, 2.27) }],
      },
    ],
  ],
}

// Nos. 16 and 14 have a narrow stepped eave over the door and a
// broader dormer above the brick sitting room. Both have a pitched
// attached garage, but only the second has a canopy in the photograph.
// https://www.rightmove.co.uk/house-prices/details/f45b8f12-b6c4-4ac2-9e2b-6c6c955521a3
// https://www.rightmove.co.uk/house-prices/details/a2d79e47-7cc7-4a1a-a2de-7f64cbaddb0f
function detached(wide: number, outer: number, from: number, end: number): HomeChange {
  return {
    main: [0, wide],
    side: false,
    rear: false,
    patches: [[0.236, wide * 0.432, 2.22, 3.84, board]],
    door: 1.12,
    lower: [[0.335, 0.69, 1, 3.67, 0.88]],
    dormers: [[0.734, 3.16, 3, 5.04, 1.14]],
    add: [
      { at: [0, wide * 0.535, -1.24, 0], wing: room(red, 2.44) },
      {
        at: [wide, outer, from, end],
        wing: {
          eaves: 2.54,
          ridge: 4.52,
          roof: 'cross',
          wall: red,
          trim: cream,
          cover: tiles,
          walls: {
            front: { lower: [[0.631, 2.23, 0, 2.16, 2.16]] },
            left: {},
            right: { lower: [[0.734, 0.98, 2, 2.09, 0.6]] },
          },
        },
      },
    ],
  }
}
const fourteen = detached(8.03, 11.82, 3.71, 9.89)
const detachedRun: HomeRow = {
  type: 'lowBungalow',
  ...common,
  floors: 2,
  upperWindows: [],
  eaves: 3.88,
  rearEaves: 4.85,
  ridge: 7.34,
  ridgeAt: 3.97,
  depth: 8.18,
  stack: 'left',
  stackIn: 0.39,
  stackHigh: 1.09,
  pots: 1,
  sideLight: true,
  doorStyle: 'tall',
  wall: red,
  dormerWall: board,
  walls: {
    ...rear,
    left: { gable: [[0.47, 1.05, 2, 5.12, 1.06]] },
    right: { gable: [[0.489, 1.09, 2, 5.16, 1.01]] },
  },
  homes: [
    ['w163036864', 'R', { ...detached(7.14, 10.65, 4.15, 11.43), garden: 'none', drive: 'none' }],
    [
      'w163036857',
      'R',
      {
        ...fourteen,
        door: 5.25,
        depth: 7.41,
        ridgeAt: 3.52,
        drive: 'none',
        garden: 'none',
        lower: [[0.579, 0.72, 1, 3.67, 0.92]],
        dormers: [[0.805, 3.14, 3, 5.03, 1.13]],
        patches: [[0.49, 3.43, 2.15, 3.84, board]],
        add: [...fourteen.add!, { at: [8.03, 11.82, -0.36, 3.71], wing: porchRoof }],
      },
    ],
    // Same section along the line beyond Farringford Close. Heights,
    // setback of each garage and changes in depth follow the survey.
    [
      'w163036889',
      'R',
      {
        ...detached(7.89, 10.53, 5.76, 11.64),
        depth: 8.81,
        ridgeAt: 4.33,
        paving: 'block',
        paint: '#6a3626',
        garden: 'beds',
      },
    ],
    [
      'w163036849',
      'R',
      {
        ...detached(7.27, 10.86, 4.86, 11.47),
        depth: 8.01,
        ridgeAt: 3.77,
        cover: 'concrete:#6b584b',
        dormerWall: 'plank:#744a36',
        garden: 'open',
      },
    ],
    // At No. 8 the outer roof rises to about 6.9 m, and at No. 6 the
    // main crest continues over the entire former garage frontage.
    [
      'w163036848',
      'R',
      {
        main: [0, 7.9],
        depth: 7.86,
        ridgeAt: 3.34,
        side: false,
        rear: false,
        door: 1.12,
        paint: '#4a4744',
        paving: 'gravel',
        garden: 'hedge',
        patches: [[0.236, 3.42, 2.22, 3.84, board]],
        lower: [[0.335, 0.69, 1, 3.67, 0.88]],
        dormers: [[0.734, 3.16, 3, 5.04, 1.14]],
        add: [
          { at: [0, 4.12, -1.24, 0], wing: room(red, 2.44) },
          {
            at: [7.9, 11.53, 3.07, 10.2],
            wing: {
              eaves: 4.98,
              ridge: 6.87,
              roof: 'cross',
              wall: red,
              trim: cream,
              cover: tiles,
              walls: {
                front: { lower: [[0.564, 2.28, 0, 2.24, 2.24]], upper: [[0.56, 1.83, 2, 4.74, 1.18]] },
                left: {},
                right: {},
              },
            },
          },
        ],
      },
    ],
    [
      'w163036877',
      'R',
      {
        edge: [0, 2],
        fill: true,
        depth: 7.21,
        ridgeAt: 3.16,
        door: 4.62,
        paving: 'block',
        garden: 'beds',
        drive: 'front',
        eaves: 5.19,
        split: 3.52,
        upper: board,
        porch: 'hood',
        lower: [
          [0.155, 1.98, 3, 2.24, 1.38],
          [0.56, 0.94, 1, 2.23, 0.91],
        ],
        upperWindows: [
          [0.152, 1.92, 2, 4.83, 1.17],
          [0.42, 1.17, 2, 4.83, 1.17],
          [0.791, 2.09, 3, 5.01, 1.07],
        ],
        add: [
          { at: [0, 4.21, -1.18, 0], wing: room(red, 2.44) },
          { at: [7.62, 10.91, 7.21, 10.14], wing: { eaves: 2.41, ridge: 3.28, roof: 'lean', wall: red } },
        ],
        rear: false,
      },
    ],
  ],
}

export const carisbrooke: HomeRow[] = [tiledPair, boardedPair, pathPair, detachedRun]
