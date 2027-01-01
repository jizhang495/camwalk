import type { HomeChange, HomeRow } from './homeTypes'

// Tavistock Road, McManus estate. The photos and site records distinguish
// the two kinds of bungalow, the detached group with inset garages and the
// long dormer pairs. The less visible side walls, colours and garden
// divisions are estimates. All additions to the outlines are private.
// Environment Agency 2022 composite TL4060, 1 m last returns over terrain.
// The pair IDs follow the survey. They are not postal address guesses.
const brick = 'brick:#a4664d'
const buff = 'brick:#b1805b'
const tiles = 'concrete:#65584d'
const render = 'render:#e4e1d6'
const white = 'board:#ebe7dc'
const cream = '#eae7df'

// A narrow pane on the drive side and a door part way down the gable.
// Unlike the homes with a glazed front porch, neither window is a door.
const left: HomeChange = {
  door: -0.64,
  walls: { left: { door: 0.62, lower: [[0.4, 0.46, 1, 2.08, 1.03]] } },
  stack: 'right',
}
const right: HomeChange = {
  door: -0.64,
  walls: { right: { door: 0.38, lower: [[0.6, 0.46, 1, 2.08, 1.03]] } },
}
const bungalows: HomeChange = {
  eaves: 2.61,
  ridge: 4.73,
  roof: 'gable',
  overhang: 0.18,
  wall: brick,
  sides: brick,
  cover: tiles,
  crest: '#7f6856',
  trim: cream,
  gutter: '#d3d0c9',
  stackWall: 'brick:#925238',
  stackHigh: 0.69,
  pots: 1,
  garden: 'open',
  drive: 'side',
  paving: 'concrete',
  glazing: 'top',
  doorStyle: 'none',
  porch: 'none',
  lower: [
    [0.275, 1.41, 2, 2.19, 1.22],
    [0.703, 1.94, 3, 2.19, 1.34],
  ],
}

const north: HomeRow = {
  type: 'lowBungalow',
  ...bungalows,
  edge: 3,
  ridge: 4.87,
  homes: [
    // Two short trees and a clipped return are visible by this gable.
    // https://www.rightmove.co.uk/house-prices/details/c971627a-4cf5-42aa-8d98-4163550ccae5
    [
      'w190440683',
      'R',
      {
        ...right,
        edge: 5,
        depth: 8.48,
        rear: 2.65,
        wall: 'brick:#af654a',
        sides: 'brick:#af654a',
        cover: 'concrete:#8e7661',
        lower: [
          [0.253, 1.32, 2, 2.24, 1.19],
          [0.702, 1.81, 2, 2.24, 1.43],
        ],
        fences: [
          ['hedge', [0.19, -5.51], [4.73, -5.51], 0.56, '#596230'],
          ['hedge', [0.19, -0.77], [0.19, -5.51], 0.63, '#4d5428'],
        ],
      },
    ],
    [
      'w163129711',
      'L',
      {
        doorStyle: 'half',
        paint: cream,
        porch: 'glazed',
        stack: 'right',
        cover: 'concrete:#8e7661',
        lower: [[0.668, 2.07, 3, 2.18, 1.35]],
      },
    ],
    // Stepped front and long flat-roofed additions behind this pair.
    [
      'w190440684',
      'R',
      {
        ...right,
        edge: [9, 1],
        depth: 8.69,
        front: {
          eaves: 2.58,
          ridge: 3.92,
          roof: 'gable',
          walls: { front: { lower: [[0.5, 1.84, 3, 2.18, 1.23]] } },
        },
        rear: 2.69,
        wall: buff,
        paving: 'block',
        lower: [[0.777, 1.79, 2, 2.16, 1.31]],
      },
    ],
    [
      'w163129704',
      'L',
      {
        ...left,
        edge: [5, 1],
        depth: 8.69,
        front: {
          eaves: 2.63,
          ridge: 3.88,
          roof: 'gable',
          walls: { front: { lower: [[0.5, 2.12, 3, 2.21, 1.25]] } },
        },
        rear: 2.69,
        wall: buff,
        lower: [[0.784, 1.38, 2, 2.18, 1.2]],
      },
    ],
    // No. 15, brown boarded panel from the second sill to the plinth.
    // https://www.rightmove.co.uk/house-prices/details/703df43f-7cc5-4bf1-b031-f14cb1743e91
    ['w190440701', 'R', { ...right, wall: buff, garden: 'beds' }],
    [
      'w163129703',
      'L',
      {
        ...left,
        wall: buff,
        paving: 'block',
        lower: [
          [0.267, 1.75, 2, 2.19, 1.22],
          [0.813, 1.53, 2, 2.19, 1.16],
        ],
        patches: [[0.813, 1.53, 0.11, 1.07, 'plank:#7a533f']],
        screen: true,
      },
    ],
    ['w190440703', 'R', { ...right, gutter: '#dedbce', paving: 'block' }],
    ['w163129714', 'L', { ...left, wall: 'painted:#d6d3c6', paving: 'gravel', garden: 'beds' }],
  ],
}

// The seven detached plots at the bend. Last returns put the wall plate
// near 5 m and the grey concrete ridge at 7.1–7.3 m. The side storeys
// are much lower. No. 23 has a two-storey projecting frame to the left.
// https://www.rightmove.co.uk/house-prices/details/ff53473e-33e7-4dc5-8be4-aae5afa7e260
const garage: HomeChange['side'] = {
  eaves: 2.49,
  ridge: 4.19,
  roof: 'gable',
  wall: brick,
  cover: tiles,
  trim: cream,
  paint: cream,
  garage: true,
}
const detached: HomeRow = {
  type: 'lowSemi',
  edge: 7,
  roof: 'gable',
  eaves: 5.12,
  ridge: 7.23,
  wall: brick,
  cover: 'concrete:#534d47',
  stack: 'left',
  stackIn: 0.41,
  stackHigh: 0.74,
  stackWall: 'brick:#8e5040',
  pots: 1,
  trim: cream,
  gutter: '#d5d6ce',
  side: garage,
  rear: 2.61,
  bay: {
    shape: 'square',
    at: 0.744,
    wide: 3.18,
    out: 0.271,
    storeys: 2,
    top: 'flat',
    lights: 3,
    apron: render,
    base: render,
  },
  heads: [2.28, 4.89],
  door: 3.17,
  sideLight: true,
  doorStyle: 'half',
  paint: cream,
  porch: 'hood',
  porchSize: [2.11, 0.78],
  paving: 'concrete',
  drive: 'side',
  garden: 'open',
  lower: [],
  upperWindows: [[0.289, 1.26, 1, 4.9, 0.91]],
  patches: [[0.287, 3.56, 2.21, 5.03, 'plank:#5e4036']],
  homes: [
    ['w163129693', 'R', { depth: 7.52, main: [0, 7.74], paint: '#676c67', garden: 'beds' }],
    [
      'w163129696',
      'R',
      {
        depth: 7.93,
        main: [0, 7.73],
        side: {
          eaves: 2.51,
          ridge: 4.26,
          roof: 'cross',
          wall: brick,
          cover: 'concrete:#504943',
          paint: cream,
          walls: { front: { door: 0.155, lower: [[0.646, 2.32, 0]] } },
        },
      },
    ],
    [
      'w163129698',
      'R',
      {
        edge: 5,
        depth: 7.72,
        main: [0, 7.66],
        door: 6.52,
        bay: { at: 0.826 },
        patches: [[0.519, 3.59, 2.26, 5.05, 'board:#765847']],
        upperWindows: [[0.515, 1.44, 2]],
        side: { ...garage, roof: 'cross' },
        rear: [2.61, 3.78, 'lean'],
        drive: 'front',
        paving: 'block',
      },
    ],
    [
      'w163129710',
      'R',
      { depth: 7.79, main: [0, 7.86], paint: '#5d473b', patches: [[0.281, 3.61, 2.13, 5.08, 'board:#d6d0bf']] },
    ],
    ['w163129692', 'R', { depth: 7.45, main: [0, 7.61], garden: 'beds', paving: 'block', paint: '#403938' }],
    [
      'w163129702',
      'R',
      {
        edge: 0,
        main: [0, 8.36],
        depth: 6.91,
        side: { ...garage, roof: 'cross' },
        paving: 'gravel',
        garden: 'beds',
        bay: { wide: 3.32 },
        wall: 'brick:#a66247',
        paint: '#f1ead4',
      },
    ],
    [
      'w162797843',
      'R',
      {
        edge: 0,
        wall: 'brick:#9f634a',
        paving: 'block',
        patches: [[0.289, 3.56, 2.23, 5.08, 'board:#e1ded0']],
      },
    ],
  ],
}

// Beyond the bend, the surviving low pairs. Last returns fall below
// three metres behind several of the front roofs at their additions.
const outer: HomeRow = {
  type: 'lowBungalow',
  ...bungalows,
  edge: 0,
  ridge: 4.61,
  homes: [
    ['w190440705', 'R', { ...right, depth: 9.52, wall: 'brick:#a77055', paving: 'block' }],
    [
      'w162797869',
      'L',
      {
        ...left,
        edge: [0, 2],
        depth: 9.52,
        front: { eaves: 2.62, ridge: 3.75, roof: 'gable', wall: brick },
        lower: [[0.788, 1.76, 2, 2.21, 1.31]],
        wall: render,
      },
    ],
    ['w190440675', 'R', { ...right, wall: 'painted:#dad3c5', garden: 'beds', rear: 2.68 }],
    ['w162797851', 'L', { ...left, wall: render, paving: 'block', depth: 9.48, rear: 2.75 }],
    ['w190440677', 'R', { ...right, wall: buff, paving: 'block' }],
    ['w162797862', 'L', { ...left, wall: buff, screen: true }],
    ['w190440681', 'R', { ...right, wall: render, gutter: '#54463c', cover: 'concrete:#665951', ridge: 4.75 }],
    ['w162797848', 'L', { ...left, wall: render, cover: 'concrete:#665951', ridge: 4.75, paving: 'block' }],
    [
      'w190440695',
      'R',
      { ...right, wall: 'brick:#ad7659', rear: 2.62, add: [{ at: [1.27, 6.22, 9.36, 11.75], wing: 2.64 }] },
    ],
    ['w162797865', 'L', { ...left, garden: 'beds', paving: 'gravel', wall: 'brick:#a96f58' }],
  ],
}

// The opposite side includes low homes with one large front window.
// Observe the light beside the outer door, the shared stack and the
// pitched room at the Holyrood Close corner.
// https://www.rightmove.co.uk/house-prices/details/4853a6ef-477f-46d2-adfc-2ecfe4fd4d76
// https://www.grayandtoynbee.com/property/34856494/cb4/cambridge/tavistock-road/semi-detached-bungal/2-bedrooms
const inner: HomeRow = {
  type: 'lowBungalow',
  ...bungalows,
  edge: 2,
  eaves: 2.58,
  ridge: 4.68,
  wall: render,
  sides: 'brick:#a55942',
  gutter: '#51443a',
  glazing: 'mixed',
  lower: [[0.684, 2.26, 3, 2.23, 1.32]],
  doorStyle: 'half',
  door: 1.4,
  sideLight: true,
  paint: cream,
  homes: [
    [
      'w163036879',
      'L',
      {
        edge: 3,
        depth: 9.84,
        stack: 'right',
        cover: 'concrete:#554e41',
        rear: { eaves: 2.66, ridge: 3.86, roof: 'gable' },
        add: [
          {
            at: [5.26, 10.12, -1.91, 0],
            wing: {
              eaves: 2.62,
              ridge: 4.08,
              roof: 'gable',
              wall: brick,
              walls: { front: { lower: [[0.5, 1.81, 2, 2.19, 1.22]] } },
            },
          },
        ],
        lower: [[0.324, 2.08, 3, 2.14, 1.31]],
      },
    ],
    [
      'w190443603',
      'R',
      {
        edge: 1,
        depth: 9.84,
        wall: 'render:#d3d1c6',
        door: 1.81,
        sideLight: false,
        doorStyle: 'half',
        cover: 'concrete:#554e41',
        trim: '#6c685e',
        patches: [
          [0.047, 0.62, 0.08, 2.53, brick],
          [0.158, 0.71, 0.13, 2.29, 'plank:#644d43'],
        ],
        lower: [[0.738, 2.04, 3, 2.25, 1.31]],
        add: [
          {
            at: [7.01, 9.72, 10.37, 15.23],
            wing: {
              eaves: 2.38,
              ridge: 3.12,
              roof: 'gable',
              wall: 'board:#82796a',
              trim: cream,
              paint: '#aab48e',
              garage: true,
            },
          },
        ],
      },
    ],
    // Each half of this pair fronts the road around the bend, with
    // the blank gable also facing the approach from Holyrood Close.
    ['w190443598', 'L', { stack: 'right', wall: 'brick:#ad664b', paving: 'block' }],
    ['w163036866', 'R', { wall: 'painted:#d2cdbb', garden: 'beds' }],
    ['w190443596', 'L', { stack: 'right', wall: 'brick:#ae694f', paint: '#4b4842', paving: 'gravel' }],
    ['w163036851', 'R', { wall: 'brick:#a4604f', paving: 'concrete', screen: true }],
    [
      'w163036868',
      'L',
      {
        stack: 'right',
        depth: 9.64,
        rear: 2.7,
        porch: 'glazed',
        paving: 'block',
        gutter: '#ede6d7',
        cover: 'concrete:#776553',
      },
    ],
    [
      'w190443595',
      'R',
      {
        paving: 'block',
        cover: 'concrete:#746451',
        walls: { right: { lower: [[0.393, 1.84, 3, 2.23, 1.22]] } },
        patches: [[0.047, 0.614, 0.04, 2.53, brick]],
        add: [
          {
            at: [6.91, 9.69, 9.72, 14.18],
            wing: { eaves: 2.48, garage: true, roof: 'flat', paint: cream, trim: '#564539' },
          },
        ],
      },
    ],
    ['w190443606', 'L', { stack: 'right', wall: 'painted:#d8d0ba', paving: 'block', paint: '#574238' }],
    ['w163036890', 'R', { wall: 'painted:#ddd9cb', paint: '#3e4941', paving: 'block', porch: 'glazed' }],
    // No. 22 has a narrow side entrance and a white garage well back
    // from its rendered front. The long left driveway has block paving.
    // https://www.rightmove.co.uk/house-prices/details/30a5e249-daad-4b82-a21e-154988106d06
    [
      'w190443600',
      'L',
      {
        ...left,
        glazing: 'top',
        doorStyle: 'none',
        door: -0.65,
        lower: [
          [0.281, 1.34, 2, 2.21, 1.37],
          [0.731, 2.15, 3, 2.21, 1.37],
        ],
        paving: 'block',
        gutter: cream,
        cover: 'concrete:#645e54',
        bins: false,
        add: [
          {
            at: [-3.83, -0.93, 10.16, 15.18],
            wing: {
              eaves: 2.43,
              ridge: 3.28,
              roof: 'gable',
              garage: true,
              paint: cream,
              wall: 'board:#e2e1d9',
            },
          },
        ],
      },
    ],
    [
      'w163036880',
      'R',
      {
        ...right,
        doorStyle: 'none',
        door: -0.64,
        lower: [
          [0.281, 1.34, 2, 2.21, 1.37],
          [0.731, 2.15, 3, 2.21, 1.37],
        ],
        garden: 'beds',
        cover: 'concrete:#645e54',
      },
    ],
  ],
}

// Taller pairs at the north-west bend. The slope behind the ridge is
// steeper than the front one. Recess the outer entrances by one metre
// where the front room projects. The panels between the upstairs lights
// and their shared flat roof are drawn together in places/tavistockRoad.
const chalet: HomeChange = {
  eaves: 2.86,
  rearEaves: 4.75,
  ridgeAt: 4.87,
  ridge: 7.17,
  wall: render,
  sides: brick,
  cover: tiles,
  crest: '#726158',
  overhang: 0.18,
  trim: cream,
  gutter: '#45413d',
  glazing: 'mixed',
  paint: '#394345',
  doorStyle: 'half',
  door: 1.02,
  porch: 'hood',
  porchSize: [1.78, 0.79],
  garden: 'open',
  drive: 'side',
  paving: 'concrete',
  stackWall: 'brick:#92503c',
  stackHigh: 0.72,
  pots: 2,
  lower: [
    [0.337, 1.06, 1, 2.12, 0.416],
    [0.726, 2.33, 3, 2.21, 1.37],
  ],
  patches: [[0.216, 2.93, 0.09, 2.8, white]],
}
const leftGable: HomeChange = {
  stack: 'right',
  walls: { left: { lower: [[0.443, 1.02, 2, 2.18, 1.04]], gable: [[0.432, 1.13, 2, 5.16, 1.11]] } },
}
const rightGable: HomeChange = {
  walls: { right: { lower: [[0.553, 1.02, 2, 2.18, 1.04]], gable: [[0.581, 1.13, 2, 5.16, 1.11]] } },
}
const dark = 'plank:#704b3f'
const dormerPairs: HomeRow = {
  type: 'lowBungalow',
  ...chalet,
  edge: 2,
  dormers: [[0.726, 3.19, 3, 5.07, 1.26]],
  dormerWall: white,
  homes: [
    [
      'w190443597',
      'L',
      { ...leftGable, paint: '#5d3531', patches: [[0.211, 2.82, 0.07, 2.78, dark]], paving: 'block' },
    ],
    ['w163036878', 'R', { ...rightGable, garden: 'beds', paint: cream, porch: 'none', dormerWall: dark }],
    ['w190443594', 'L', { ...leftGable, paint: cream, drive: 'front', paving: 'block', ridgeAt: 5.11 }],
    [
      'w163036856',
      'R',
      {
        ...rightGable,
        paint: '#353635',
        dormerWall: dark,
        patches: [[0.21, 2.82, 0.07, 2.77, dark]],
        ridgeAt: 5.11,
      },
    ],
    ['w190443592', 'L', { ...leftGable, paint: '#623327', garden: 'beds' }],
    ['w163036883', 'R', { ...rightGable, paint: cream, porch: 'none', ridgeAt: 4.87, dormerWall: dark }],
    // The pairs across the road face the other way at larger setbacks.
    ['w162797859', 'L', { ...leftGable, edge: 0, paint: '#444342', garden: 'beds', drive: 'front' }],
    ['w190440697', 'R', { ...rightGable, edge: 0, paint: cream, wall: 'render:#dad1bb', paving: 'block' }],
    [
      'w162797856',
      'L',
      {
        ...leftGable,
        edge: 0,
        ridgeAt: 5.14,
        dormerWall: 'board:#dfded8',
        paint: '#886451',
        paving: 'concrete',
      },
    ],
    [
      'w190440687',
      'R',
      { ...rightGable, edge: 0, ridgeAt: 5.14, garden: 'beds', paving: 'block', paint: '#494744' },
    ],
  ],
}

// A brick porch projects beyond the main front on the west side.
// The oblique photograph shows its flat white hood below the stair
// light. Its left wall is in line with the exposed red brick gable.
// https://www.rightmove.co.uk/house-prices/details/c9bc2a22-2799-4ff6-b89d-671d9ba9164c
const west: HomeRow = {
  type: 'lowBungalow',
  ...chalet,
  edge: 0,
  setBack: 1.09,
  depth: 6.33,
  eaves: 3.86,
  ridgeAt: 3.79,
  porch: 'none',
  gutter: '#d9d7cc',
  lower: [[0.333, 0.614, 1, 3.67, 1.03]],
  paint: cream,
  homes: [
    [
      'w162797872',
      'L',
      {
        ...leftGable,
        door: 0.799,
        doorStyle: 'none',
        drive: 'front',
        paving: 'block',
        patches: [],
        sides: 'brick:#b77557',
        add: [
          {
            at: [0, 3.29, -1.93, 0],
            wing: {
              eaves: 2.47,
              roof: 'flat',
              trim: cream,
              wall: 'brick:#ba7351',
              paint: cream,
              walls: { front: { door: 0.243, lower: [[0.786, 0.693, 1, 2.12, 0.79]] }, left: {}, right: {} },
            },
          },
          {
            at: [3.29, 7.04, -1.09, 0],
            wing: {
              eaves: 2.77,
              roof: 'lean',
              ridge: 3.85,
              wall: render,
              walls: { front: { lower: [[0.54, 2.38, 3, 2.18, 1.35]] } },
            },
          },
          {
            at: [-2.57, 0.42, 9.22, 14.33],
            wing: { eaves: 2.51, roof: 'flat', wall: brick, trim: cream, paint: '#26384d', garage: true },
          },
        ],
      },
    ],
    [
      'w190440699',
      'R',
      {
        ...rightGable,
        patches: [[0.21, 2.92, 0.03, 3.74, dark]],
        add: [
          {
            at: [0, 3.67, -1.09, 0],
            wing: {
              eaves: 2.77,
              roof: 'lean',
              ridge: 3.85,
              wall: render,
              walls: { front: { lower: [[0.49, 2.28, 3, 2.21, 1.36]] } },
            },
          },
        ],
      },
    ],
  ],
}

// A matching flat dormer extends across the centre line, framed by
// vertical boarding. The two views establish both outer ends.
// https://www.rightmove.co.uk/house-prices/details/86c76106-0c69-4022-aac8-126b1ae52a78
// https://www.zoopla.co.uk/to-rent/details/65764498/
const closePair: HomeRow = {
  type: 'lowBungalow',
  ...chalet,
  edge: 2,
  setBack: 1.09,
  depth: 6.21,
  eaves: 3.86,
  ridgeAt: 3.77,
  porch: 'none',
  homes: [
    [
      'w190443591',
      'L',
      {
        ...leftGable,
        // The entrance lies on the return, inside the projecting gable.
        // Its threshold is reached along the shared drive in places/tavistockRoad.
        doorStyle: 'none',
        door: 0.16,
        paint: '#e9e5dc',
        garden: 'none',
        wall: render,
        patches: [],
        walls: { left: { lower: [[0.492, 1.131, 2, 2.18, 1.113]], gable: [[0.425, 1.14, 2, 5.05, 1.09]] } },
        lower: [],
        add: [
          {
            at: [0, 3.63, -3.51, 0],
            wing: {
              eaves: 2.66,
              ridge: 3.91,
              roof: 'gable',
              wall: 'brick:#b66348',
              cover: 'concrete:#735345',
              trim: cream,
              walls: { front: { lower: [[0.5, 1.51, 2, 2.17, 1.28]] }, right: {}, left: { door: 0.228 } },
            },
          },
          {
            at: [3.63, 7.3, -1.09, 0],
            wing: {
              eaves: 2.81,
              ridge: 3.86,
              roof: 'lean',
              wall: render,
              walls: { front: { lower: [[0.5, 2.26, 3, 2.21, 1.33]] } },
            },
          },
          {
            at: [-3.27, -0.45, 10.73, 15.22],
            wing: { eaves: 2.31, ridge: 3.05, roof: 'gable', wall: brick, garage: true, paint: cream },
          },
        ],
      },
    ],
    [
      'w163036858',
      'R',
      {
        ...rightGable,
        stretch: [0, -0.81],
        sideLight: true,
        paint: '#252326',
        door: 1.03,
        doorStyle: 'tall',
        wall: render,
        porch: 'hood',
        porchFoot: 'near',
        porchBase: brick,
        porchAt: 0.226,
        porchSize: [2.78, 1.26],
        hood: '#e0ddd3',
        lower: [[0.304, 0.56, 1, 3.71, 0.94]],
        patches: [[0.216, 2.57, 0.11, 3.82, white]],
        add: [
          {
            at: [0, 3.23, -1.09, 0],
            wing: {
              eaves: 2.81,
              ridge: 3.86,
              roof: 'lean',
              wall: render,
              walls: { front: { lower: [[0.51, 2.25, 3, 2.18, 1.34]] } },
            },
          },
          {
            at: [3.23, 4.23, -1.01, 0],
            wing: {
              eaves: 2.46,
              roof: 'flat',
              wall: white,
              trim: '#dedbd2',
              walls: { front: { lower: [[0.48, 0.7, 1, 2.12, 0.34]] }, left: {}, right: {} },
            },
          },
          {
            at: [2.46, 5.26, 15.93, 21.38],
            wing: {
              eaves: 2.42,
              roof: 'flat',
              wall: brick,
              trim: '#e7e5da',
              paint: '#dddcd6',
              garage: true,
              walls: { right: {}, left: {}, rear: {} },
            },
          },
        ],
        drive: 'none',
        paving: 'concrete',
      },
    ],
  ],
}

// Fontwell Avenue turns the shared crest across Tavistock Road. The
// survey's short centre projection accords with the 1960s corner semi.
// https://media.onthemarket.com/properties/8815148/1303775480/document-0.pdf
const fontwell: HomeRow = {
  type: 'lowBungalow',
  ...chalet,
  edge: [0, 2],
  road: 'w4076115',
  eaves: 3.87,
  ridgeAt: 3.84,
  patches: [[0.22, 3.07, 0.11, 3.74, dark]],
  front: {
    eaves: 2.76,
    ridge: 3.95,
    roof: 'lean',
    wall: render,
    walls: { front: { lower: [[0.5, 2.33, 3, 2.21, 1.31]] } },
  },
  lower: [[0.33, 0.88, 1, 3.63, 0.87]],
  porch: 'none',
  dormers: [[0.718, 3.15, 3, 5.13, 1.26]],
  dormerWall: white,
  homes: [
    ['w163036885', 'L', { ...leftGable, paint: cream, garden: 'beds' }],
    ['w190444614', 'R', { ...rightGable, wall: brick, dormerWall: dark, paving: 'block' }],
  ],
}

// The tall hip on the Carisbrooke corner runs at right angles to the
// neighbouring bungalows. Its rear limit is indistinct in the survey.
const corner: HomeRow = {
  type: 'lowSemi',
  edge: 0,
  road: 'w4076110',
  eaves: 4.97,
  ridge: 7.34,
  roof: 'hip',
  wall: brick,
  cover: 'concrete:#5d5448',
  depth: 10.03,
  main: [0, 11.91],
  rear: 2.72,
  side: garage,
  porch: 'hood',
  paint: '#e9e6d8',
  paving: 'block',
  stack: 'middle',
  stackWall: brick,
  pots: 2,
  lower: [
    [0.39, 2.77, 3],
    [0.811, 2.18, 3],
  ],
  upperWindows: [
    [0.168, 1.29, 2],
    [0.44, 2.28, 3],
    [0.813, 2.21, 3],
  ],
  homes: [['w163036852', 'R']],
}

export const tavistock: HomeRow[] = [
  north,
  detached,
  outer,
  inner,
  dormerPairs,
  west,
  closePair,
  fontwell,
  corner,
]
