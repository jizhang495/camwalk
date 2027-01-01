import type { HomeChange, HomeRow, Wing } from './homeTypes'

// Badminton Close. The garage and the front door sit under the same
// fascia on the long arm of the street. The red hanging tiles stop at
// a brick pier between the two living rooms. The outer brick gables
// carry a single high window beside the stair.
// https://www.rightmove.co.uk/house-prices/details/a51bda33-ea46-4c70-8213-0a1bae394c9c
const buff = 'brick:#aa7a55'
const red = 'brick:#92503e'
const white = '#e7e5da'
const hung = 'tile:#9e4933'
const pale = 'board:#e4e0d3'
const rear: HomeChange['walls'] = {
  rear: {
    lower: [
      [0.252, 1.8, 2, 2.18, 2.02],
      [0.736, 1.43, 2, 2.15, 1.04],
    ],
    upper: [
      [0.224, 1.17, 2, 4.94, 1.18],
      [0.701, 1.91, 2, 4.94, 1.25],
    ],
  },
}
const end = { upper: [[0.526, 1.04, 2, 5.12, 1.05]] } satisfies NonNullable<HomeChange['walls']>['right']
const common: HomeChange = {
  edge: 0,
  roof: 'gable',
  eaves: 5.18,
  ridge: 7.38,
  overhang: 0.16,
  floors: 2,
  wall: buff,
  sides: buff,
  upper: hung,
  split: 2.39,
  frame: white,
  trim: white,
  gutter: '#e2ded2',
  cover: 'concrete:#62584b',
  crest: '#706454',
  glazing: 'mixed',
  door: 1.08,
  sideLight: true,
  doorStyle: 'tall',
  paint: white,
  porch: 'hood',
  porchSize: [2.19, 0.77],
  hood: '#e5e3db',
  lower: [[0.661, 2.3, 3, 2.18, 1.24]],
  upperWindows: [
    [0.178, 1.13, 2, 4.97, 1.19],
    [0.636, 2.04, 3, 4.97, 1.21],
  ],
  stack: 'none',
  pots: 1,
  stackHigh: 0.78,
  stackIn: 0.31,
  stackWall: buff,
  garden: 'open',
  drive: 'front',
  bins: false,
  paving: 'concrete',
  screen: false,
  side: false,
  rear: false,
  walls: rear,
}
function garage(
  left: number,
  right: number,
  from: number,
  to: number,
  paint: NonNullable<HomeChange['paint']> = white
): NonNullable<HomeChange['add']>[number] {
  return {
    at: [left, right, from, to],
    wing: {
      eaves: 2.42,
      roof: 'flat',
      wall: buff,
      trim: white,
      paint,
      garage: true,
      walls: { left: {}, right: {}, rear: { lower: [[0.5, 1.11, 2, 2.04, 0.71]] } },
    },
  }
}

// When the mapped front includes its side room the door and the
// casements are still measured across the original two-storey bay.
function inset(wide: number, room: number): HomeChange {
  const at = (from: number) => (room + (wide - room) * from) / wide
  return {
    door: room + 1.08,
    lower: [[at(0.664), 2.21, 3, 2.18, 1.23]],
    upperWindows: [
      [at(0.199), 1.16, 2, 4.97, 1.23],
      [at(0.649), 2.03, 3, 4.97, 1.22],
    ],
  }
}

// The four-house terrace turns the corner of Carisbrooke Road.
// The northern pair stands about 1.8 m behind the other. Each has
// a pale-brick lower floor, darker piers and red hanging tiles.
// https://www.rightmove.co.uk/house-prices/details/91424be4-68b1-439d-bfb2-958f12f8ae02
const terrace: HomeRow = {
  type: 'lowSemi',
  ...common,
  eaves: 5.12,
  ridge: 7.2,
  wall: 'brick:#cb9c72',
  sides: 'brick:#9d7959',
  stackWall: red,
  upper: 'tile:#ad4f32',
  porch: 'none',
  sideLight: false,
  door: 1.06,
  doorStyle: 'half',
  drive: 'none',
  garden: 'none',
  lower: [[0.675, 2.32, 3, 2.14, 1.05]],
  upperWindows: [
    [0.198, 1.22, 2, 4.94, 1.17],
    [0.673, 1.74, 2, 4.94, 1.18],
  ],
  patches: [
    [0.045, 0.5, 0.02, 5.12, red],
    [0.943, 0.57, 0.02, 5.12, red],
  ],
  homes: [
    ['w190432063', 'L', { depth: 8.74, stack: 'left', walls: { ...rear, right: {} } }],
    [
      'w190432068',
      'L',
      {
        depth: 8.74,
        stack: 'left',
        door: 0.84,
        patches: [
          [0.042, 0.35, 0.01, 5.12, red],
          [0.945, 0.46, 0.02, 5.12, red],
        ],
        lower: [[0.68, 1.92, 3, 2.11, 1.08]],
        upperWindows: [
          [0.197, 0.99, 2, 4.93, 1.17],
          [0.681, 1.56, 2, 4.93, 1.16],
        ],
      },
    ],
    [
      'w190432065',
      'L',
      {
        depth: 8.4,
        stack: 'left',
        stackWall: 'brick:#9a503b',
        paint: '#e0e3dc',
        cover: 'concrete:#655347',
        add: [
          {
            at: [0.07, 5.46, 8.4, 11.13],
            wing: {
              eaves: 2.4,
              ridge: 3.16,
              roof: 'lean',
              wall: buff,
              walls: {
                rear: {
                  lower: [
                    [0.25, 2.12, 2, 2.15, 2.08],
                    [0.735, 1.58, 3, 2.21, 1.19],
                  ],
                },
              },
            },
          },
        ],
      },
    ],
    [
      'w190432064',
      'L',
      {
        depth: 8.4,
        doorStyle: 'none',
        lower: [[0.735, 2.24, 3, 2.14, 1.05]],
        patches: [
          [0.05, 0.53, 0.01, 5.12, red],
          [0.953, 0.47, 0.01, 5.12, red],
        ],
        walls: { ...rear, left: {} },
        rear: { eaves: 4.71, ridge: 5.84, roof: 'gable', wall: buff },
        add: [
          {
            at: [0.04, 2.34, -2.73, 0],
            wing: {
              eaves: 2.46,
              ridge: 3.16,
              roof: 'lean',
              wall: 'brick:#be905f',
              trim: white,
              cover: 'plain:#8c4e39',
              walls: { front: { lower: [[0.51, 1.02, 1, 2.14, 1.08]] }, left: {}, right: { door: 0.31 } },
            },
          },
        ],
      },
    ],
  ],
}

// The entrances of these three pairs are on the end walls. There
// is a shared path behind each clear glass bay. The lower windows
// vary from narrow kitchen lights to almost floor-length glazing.
// https://www.rightmove.co.uk/house-prices/details/5a5c3c76-74e8-4942-b3b0-af98da82212d
// https://www.rightmove.co.uk/house-prices/details/69393e8a-46b4-4dec-a690-aa7ebbbe869f
// https://www.rightmove.co.uk/house-prices/details/b5267cca-5608-49e3-9c07-6093fb314977
const render = 'render:#ece4d7'
const kitchen: Wing = {
  eaves: 2.44,
  ridge: 3.03,
  roof: 'lean',
  wall: buff,
  trim: white,
  walls: {
    rear: {
      lower: [
        [0.294, 1.76, 2, 2.18, 2.02],
        [0.751, 1.49, 2, 2.11, 1.13],
      ],
    },
  },
}
const sidePair: HomeChange = {
  ...common,
  doorStyle: 'none',
  sideLight: false,
  porch: 'none',
  wall: render,
  upper: 'tile:#ac472e',
  sides: 'brick:#a5654a',
  split: 2.43,
  drive: 'none',
  garden: 'none',
  stackWall: 'brick:#9b694b',
  upperWindows: [
    [0.317, 1.21, 2, 4.96, 1.28],
    [0.738, 1.18, 2, 4.96, 1.26],
  ],
  lower: [[0.583, 2.76, 3, 2.27, 2.08]],
  patches: [[0.023, 0.31, 0.03, 5.16, 'brick:#ac704c']],
}
const bend: HomeRow = {
  type: 'lowSemi',
  ...sidePair,
  depth: 8.55,
  homes: [
    [
      'w190432062',
      'R',
      { stack: 'left', walls: { ...rear, right: { door: 0.57, upper: [[0.516, 0.64, 1, 4.98, 0.87]] } } },
    ],
    [
      'w163129712',
      'L',
      {
        lower: [[0.591, 2.34, 3, 2.27, 0.98]],
        walls: { ...rear, left: { door: 0.462 } },
      },
    ],
    [
      'w163129689',
      'R',
      {
        stack: 'left',
        walls: { ...rear, right: { door: 0.538 } },
        add: [{ at: [0.06, 5.51, 8.55, 11.61], wing: kitchen }],
      },
    ],
    [
      'w190432060',
      'L',
      {
        walls: { ...rear, left: { door: 0.418 } },
        lower: [],
        bay: {
          shape: 'square',
          out: 0.46,
          wide: 2.87,
          at: 0.51,
          storeys: 1,
          base: render,
          lights: 3,
          top: 'hood',
        },
        add: [{ at: [0.1, 4.88, 8.55, 10.87], wing: 2.36 }],
      },
    ],
    [
      'w163129720',
      'R',
      {
        stack: 'left',
        walls: { ...rear, right: { door: 0.38, lower: [[0.556, 0.67, 1, 2.27, 2.02]] } },
        lower: [[0.579, 3.28, 3, 2.27, 2.13]],
        add: [garage(5.39, 8.13, 4.87, 10.25)],
      },
    ],
    [
      'w190432059',
      'L',
      {
        walls: { ...rear, left: { door: 0.533 } },
        add: [garage(-3.07, 0, 4.87, 10.09)],
      },
    ],
  ],
}

// Both side drives of the white pair are visible. The garage at
// No. 14 is a blue ribbed door. No. 13 has a canopy over a clear
// carport leading to the door in the two-storey side wing.
// https://www.rightmove.co.uk/house-prices/details/d1cbd82c-da93-456f-a74a-ce9a0f59116a
// https://www.rightmove.co.uk/house-prices/details/17205ba4-7e7d-46dc-b275-40b43afe2d97
const west: HomeRow = {
  type: 'lowSemi',
  ...sidePair,
  homes: [
    [
      'w163129721',
      'R',
      {
        depth: 8.53,
        stack: 'left',
        walls: { ...rear, right: { door: 0.37 } },
        add: [garage(5.74, 8.26, 5.73, 10.96)],
      },
    ],
    [
      'w190432054',
      'L',
      {
        depth: 8.53,
        walls: { ...rear, left: { door: 0.59 } },
        add: [garage(-2.47, 0, 6.78, 12.12, '#45654e')],
      },
    ],
    [
      'w163129708',
      'R',
      {
        edge: 1,
        depth: 8.73,
        stack: 'left',
        main: [0, 5.43],
        upper: pale,
        walls: { ...rear, right: {} },
        lower: [[0.575, 2.87, 3, 2.24, 1.26]],
        add: [
          {
            at: [5.42, 8.13, 0.19, 3.5],
            wing: { eaves: 2.42, ridge: 3.02, roof: 'lean', open: 2.26, cover: 'zinc:#959291' },
          },
          {
            at: [7.97, 8.13, 0.21, 3.49],
            wing: { eaves: 2.44, roof: 'flat', wall: red, walls: { front: {}, left: {}, right: {} } },
          },
          {
            at: [5.42, 8.13, 3.5, 8.75],
            wing: {
              eaves: 5.06,
              ridge: 6.54,
              roof: 'cross',
              wall: buff,
              trim: white,
              walls: { front: { door: 0.646, upper: [[0.522, 1.18, 2, 4.98, 1.21]] }, right: {} },
            },
          },
          {
            at: [0.29, 8.14, 8.73, 11.71],
            wing: {
              eaves: 4.39,
              ridge: 6.33,
              roof: 'gable',
              wall: buff,
              walls: {
                rear: {
                  upper: [[0.57, 1.47, 2, 5.14, 1.15]],
                  lower: [
                    [0.267, 2.33, 2, 2.23, 2.09],
                    [0.73, 2.24, 3, 2.18, 1.04],
                  ],
                },
              },
            },
          },
        ],
      },
    ],
    [
      'w190432053',
      'L',
      {
        edge: 1,
        depth: 8.73,
        upper: pale,
        wall: 'render:#c2b39c',
        lower: [[0.563, 2.98, 3, 2.29, 1.26]],
        patches: [
          [0.037, 0.56, 0.02, 5.16, 'brick:#b37758'],
          [0.563, 2.96, 0.08, 1.03, pale],
        ],
        walls: { ...rear, left: { door: 0.841 } },
        add: [garage(-2.79, 0, 2.53, 8.11, '#344969')],
      },
    ],
    [
      'w163129687',
      'R',
      {
        depth: 8.26,
        stack: 'left',
        upper: buff,
        walls: { ...rear, right: { door: 0.149, upper: [[0.62, 1.04, 2, 4.91, 1.21]] } },
        rear: { roof: 'gable', eaves: 4.71, ridge: 6.49, wall: buff },
        add: [garage(5.7, 8.48, 1.94, 7.58)],
      },
    ],
    [
      'w190432051',
      'L',
      {
        depth: 8.26,
        upper: buff,
        door: 1.66,
        doorStyle: 'half',
        lower: [
          [0.472, 2.73, 3, 2.21, 2.01],
          [0.818, 2.13, 3, 2.18, 1.33],
        ],
        upperWindows: [
          [0.139, 1.31, 2, 4.89, 1.17],
          [0.484, 2.28, 3, 4.87, 1.26],
          [0.83, 2.08, 2, 4.93, 1.24],
        ],
        walls: { ...rear, left: end },
      },
    ],
  ],
}

// Four detached houses beyond the turning head. Nos. 19 and 20
// face north. The higher bay and boarded panel swap sides on the
// adjoining gable. The EA crest height here is distinctly lower.
// https://www.rightmove.co.uk/house-prices/details/c63b2974-4a67-44ed-8328-7ef77110907e
const south: HomeRow = {
  type: 'lowSemi',
  ...common,
  edge: 2,
  eaves: 5.12,
  ridge: 6.86,
  ridges: 'across',
  upper: buff,
  stack: 'none',
  sideLight: false,
  garden: 'none',
  drive: 'none',
  porch: 'none',
  door: 3.04,
  lower: [
    [0.151, 1.25, 2, 2.23, 1.24],
    [0.772, 1.36, 2, 2.22, 1.28],
  ],
  upperWindows: [
    [0.266, 2.08, 3, 4.83, 1.24],
    [0.766, 1.11, 2, 4.81, 0.78],
  ],
  patches: [[0.273, 2.28, 2.34, 5.16, 'board:#674b3f']],
  walls: { ...rear, left: end, right: end },
  homes: [
    [
      'w163129700',
      'L',
      {
        depth: 8.72,
        add: [garage(-2.56, 0, -1.87, 4.21)],
      },
    ],
    [
      'w163129713',
      'L',
      {
        depth: 8.14,
        upper: 'brick:#ad7653',
        add: [garage(-2.49, 0, -1.49, 5.33)],
      },
    ],
    [
      'w163129716',
      'L',
      {
        depth: 8.02,
        doorStyle: 'none',
        glazing: 'plain',
        lower: [[0.17, 1.31, 2, 2.2, 1.28]],
        patches: [[0.273, 2.19, 2.31, 5.13, pale]],
        add: [
          {
            at: [2.41, 4.84, -1.94, 0],
            wing: {
              roof: 'flat',
              eaves: 2.42,
              trim: white,
              wall: pale,
              walls: {
                front: {
                  door: 0.49,
                  lower: [
                    [0.127, 0.49, 1, 2.17, 1.94],
                    [0.871, 0.49, 1, 2.17, 1.94],
                  ],
                },
                left: { lower: [[0.48, 0.94, 1, 2.14, 1.89]] },
              },
            },
          },
          {
            at: [4.84, 7.18, -1.91, 0],
            wing: {
              roof: 'flat',
              eaves: 2.42,
              trim: white,
              wall: buff,
              walls: { front: { lower: [[0.5, 1.98, 2, 2.14, 2.05]] }, right: {} },
            },
          },
          {
            at: [6, 7.18, 0, 6.71],
            wing: { roof: 'flat', eaves: 2.41, wall: buff, walls: { right: {}, rear: {} } },
          },
        ],
      },
    ],
    [
      'w163129723',
      'R',
      {
        edge: 3,
        depth: 8.28,
        main: [-1.56, 4.18],
        door: 2.86,
        front: { eaves: 2.71, ridge: 3.84, roof: 'gable', wall: buff },
        side: { eaves: 4.89, ridge: 6.52, roof: 'cross', wall: buff },
        lower: [[0.137, 1.02, 2, 2.2, 1.14]],
        upperWindows: [
          [0.37, 1.96, 3, 4.84, 1.21],
          [1.13, 1.12, 2, 4.88, 0.77],
        ],
        patches: [[0.363, 2.13, 2.34, 5.12, 'board:#624a3d']],
      },
    ],
  ],
}

// At the turning head, the right half has light render on both
// storeys. The roof of the garage extends over a white half-glazed door.
// https://www.rightmove.co.uk/house-prices/details/86b5368a-7ced-4ebb-b8b6-1b3c8b269715
const east: HomeRow = {
  type: 'lowSemi',
  ...common,
  homes: [
    [
      'w190432057',
      'R',
      {
        edge: 2,
        wall: 'render:#ad9683',
        doorStyle: 'half',
        upper: 'render:#ad9683',
        sides: buff,
        depth: 8.68,
        stack: 'left',
        drive: 'none',
        garden: 'none',
        walls: { ...rear, right: end },
        add: [garage(5.6, 8.39, -0.53, 4.92)],
      },
    ],
    [
      'w163129717',
      'L',
      {
        ...inset(8.5, 2.97),
        edge: 2,
        main: [2.97, 8.5],
        drive: 'none',
        garden: 'none',
        depth: 8.68,
        wall: buff,
        walls: { ...rear, left: end },
        add: [garage(0, 2.97, -4.54, 2.51)],
      },
    ],

    // The white door under a low slab and the long horizontal window
    // beside it show up on the August 2018 view. The garage belongs to
    // the adjoining house, set behind and to the right.
    // https://www.rightmove.co.uk/house-prices/details/c7cb516c-c570-4e3d-aee3-636510fae1fd
    [
      'w190432049',
      'R',
      {
        edge: 2,
        depth: 8.53,
        stack: 'left',
        drive: 'none',
        garden: 'none',
        wall: 'brick:#b3835d',
        lower: [[0.651, 2.13, 3, 2.18, 2.03]],
        doorStyle: 'panel',
        patches: [[0.055, 0.59, 0.02, 5.16, buff]],
        walls: { ...rear, right: end },
        add: [
          {
            at: [5.59, 8.31, -0.54, 5.01],
            wing: {
              roof: 'flat',
              eaves: 2.42,
              trim: white,
              wall: buff,
              walls: { front: { lower: [[0.516, 2.06, 3, 2.18, 0.73]] }, left: {}, right: {} },
            },
          },
        ],
      },
    ],
    [
      'w163129729',
      'L',
      {
        edge: 2,
        depth: 8.53,
        patches: [[0.054, 0.58, 0.02, 5.16, buff]],
        walls: { ...rear, left: end },
        add: [garage(-2.67, 0, -0.42, 5.74)],
        drive: 'none',
        garden: 'none',
      },
    ],
    // No. 26 in December 2016, the cream boarding continues across
    // the pair. No. 25 had permission for an extension in 2025.
    // No completion date established.
    // https://www.rightmove.co.uk/house-prices/details/26c83e80-b2de-46aa-8709-71ef91c0138e
    // https://planningtrack.co.uk/authorities/cambridge-city-council/applications/25-01219-hful
    [
      'w190432048',
      'R',
      {
        edge: 3,
        depth: 8.43,
        stack: 'left',
        wall: red,
        sides: red,
        upper: pale,
        patches: [
          [0.939, 0.62, 0.02, 5.16, red],
          [0.058, 0.53, 2.38, 5.16, red],
        ],
        walls: { ...rear, right: end },
        porch: 'glazed',
        porchSize: [1.91, 0.68],
        drive: 'none',
        garden: 'none',
        doorStyle: 'half',
        add: [garage(5.7, 8.35, 0.02, 6.24)],
      },
    ],
    [
      'w163129688',
      'L',
      {
        edge: 3,
        depth: 8.43,
        wall: red,
        sides: red,
        upper: pale,
        patches: [
          [0.94, 0.58, 0.02, 5.16, red],
          [0.046, 0.51, 2.38, 5.16, red],
          [0.653, 2.18, 0.07, 0.99, pale],
        ],
        walls: { ...rear, left: end },
        add: [garage(-2.93, 0, -0.44, 5.8)],
        drive: 'none',
        garden: 'none',
        doorStyle: 'panel',
      },
    ],

    // The old garage at No. 27 has a three-light window. The red
    // canopy carries on past the small hood over the entrance.
    // https://www.rightmove.co.uk/house-prices/details/7beb403f-61cb-47e9-a5fc-ef09dd242849
    [
      'w190432067',
      'R',
      {
        ...inset(7.6, 2.34),
        edge: 3,
        main: [0, 5.26],
        depth: 8.56,
        stack: 'left',
        wall: red,
        sides: red,
        upper: pale,
        hood: '#853f2e',
        porchSize: [1.91, 0.74],
        drive: 'none',
        garden: 'none',
        lower: [[0.772, 2.24, 2, 2.21, 2.08]],
        walls: { ...rear, right: end },
        add: [
          {
            at: [5.26, 8.01, -0.52, 8.23],
            wing: {
              eaves: 2.46,
              roof: 'flat',
              wall: red,
              trim: white,
              walls: { front: { lower: [[0.493, 2.17, 3, 2.09, 1.24]] }, left: {}, right: {} },
            },
          },
          {
            at: [0.08, 3.48, 8.56, 11.69],
            wing: {
              eaves: 5.52,
              roof: 'flat',
              wall: red,
              walls: {
                rear: { lower: [[0.52, 2.11, 2, 2.17, 1.98]], upper: [[0.51, 1.78, 2, 5.01, 1.14]] },
                left: {},
                right: {},
              },
            },
          },
        ],
      },
    ],

    // No. 28. A single-storey room with four large panes and a hipped
    // roof occupies the front of the former garage.
    // https://www.rightmove.co.uk/house-prices/details/ab295a76-6558-410a-a418-97cd81a8bf51
    [
      'w163129719',
      'L',
      {
        edge: 3,
        depth: 8.56,
        wall: red,
        sides: red,
        upper: pale,
        doorStyle: 'none',
        sideLight: false,
        porch: 'none',
        glazing: 'plain',
        patches: [[0.937, 0.67, 0.03, 5.16, red]],
        drive: 'none',
        garden: 'none',
        lower: [[0.69, 2.03, 2, 2.18, 2.06]],
        walls: { ...rear, left: end },
        add: [
          {
            at: [-2.99, 2.13, -2.63, 0],
            wing: {
              eaves: 2.47,
              ridge: 3.09,
              roof: 'hip',
              wall: red,
              trim: white,
              walls: { front: { lower: [[0.327, 2.47, 2, 2.19, 1.98]] }, right: { door: 0.469 }, left: {} },
            },
          },
          {
            at: [-2.99, 0, 0, 7.89],
            wing: { eaves: 2.54, ridge: 3.21, roof: 'lean', wall: red, walls: { left: {}, front: {} } },
          },
        ],
      },
    ],
    // The white doors of Nos. 30 and 31 face the same concrete apron.
    // At No. 30 the wheel strips run into gravel.
    // https://www.rightmove.co.uk/house-prices/details/a51bda33-ea46-4c70-8213-0a1bae394c9c
    [
      'w163129718',
      'L',
      {
        edge: 3,
        depth: 8.61,
        stack: 'right',
        wall: 'brick:#a76043',
        gutter: '#282727',
        drive: 'none',
        garden: 'none',
        doorStyle: 'panel',
        patches: [[0.956, 0.55, 0.03, 5.16, buff]],
        walls: { ...rear, left: end },
        add: [garage(-2.29, 0, -0.45, 5.01)],
      },
    ],
    [
      'w190432056',
      'R',
      {
        ...inset(7.5, 2.46),
        edge: 5,
        main: [0, 5.04],
        drive: 'none',
        garden: 'none',
        depth: 8.61,
        wall: 'render:#e5e1d5',
        lower: [[0.775, 2.23, 3, 2.19, 1.33]],
        walls: { ...rear, right: end },
        add: [garage(5.04, 7.54, -0.44, 5.02, '#4f6149')],
      },
    ],
    // https://www.rightmove.co.uk/house-prices/details/5fa94e72-1930-4238-9ac0-dd0d3160ccc4
    [
      'w163129706',
      'L',
      {
        edge: 2,
        depth: 8.67,
        stack: 'right',
        doorStyle: 'none',
        sideLight: false,
        porch: 'none',
        upper: pale,
        drive: 'none',
        garden: 'none',
        walls: { ...rear, left: end },
        patches: [[0.956, 0.49, 0.03, 5.16, buff]],
        lower: [],
        loft: ['box', 'lights'],
        add: [
          garage(-2.77, 0, -0.4, 5.23),
          {
            at: [0.05, 4.68, -1.96, 0],
            wing: {
              eaves: 2.48,
              ridge: 3.31,
              roof: 'lean',
              wall: buff,
              trim: white,
              cover: 'concrete:#574944',
              walls: { front: { door: 0.21, lower: [[0.677, 2.1, 3, 2.23, 1.26]] }, left: {}, right: {} },
            },
          },
        ],
      },
    ],

    // The roof lights and long lean-to at No. 32 above appear in the
    // adjoining archive. The rear of its roof is raised in the 2022
    // profile. Keep the older door pattern only where not altered.
    // https://www.rightmove.co.uk/house-prices/details/e7befd84-5f14-458e-897e-07d85b7a9bd3
    [
      'w190432066',
      'R',
      {
        ...inset(8.5, 2.54),
        edge: 4,
        main: [0, 5.96],
        depth: 8.67,
        drive: 'none',
        garden: 'none',
        glazing: 'plain',
        lower: [[0.756, 2.36, 3, 2.19, 2.06]],
        patches: [[0.969, 0.52, 0.02, 5.17, buff]],
        upper: 'tile:#8a4531',
        walls: { ...rear, right: end },
        add: [garage(5.96, 8.44, -0.43, 5.07)],
      },
    ],
    // At the end by the service court the ridge runs at right angles
    // to the pairs. The upper glazing is set in a dark boarded strip.
    [
      'w163129728',
      'R',
      {
        edge: 4,
        main: [0, 6.13],
        depth: 8.88,
        ridges: 'across',
        eaves: 5.21,
        ridge: 6.77,
        wall: buff,
        upper: buff,
        door: 2.37,
        patches: [[0.71, 2.58, 2.4, 5.16, 'board:#654437']],
        lower: [
          [0.153, 1.14, 2, 2.17, 1.23],
          [0.717, 2.08, 3, 2.19, 1.28],
        ],
        upperWindows: [
          [0.249, 1.03, 2, 4.76, 0.74],
          [0.717, 2.07, 3, 4.81, 1.3],
        ],
        walls: { ...rear, left: end, right: end },
        front: { eaves: 2.44, roof: 'flat', garage: true, trim: white },
        side: {
          eaves: 2.44,
          roof: 'flat',
          trim: white,
          wall: buff,
          walls: { front: {}, right: {}, rear: { lower: [[0.52, 0.93, 2]] } },
        },
      },
    ],
  ],
}

export const badminton: HomeRow[] = [terrace, bend, west, south, east]
