import type { HomeChange, HomeRow, Wing } from './homeTypes'

// Belmore Close. The first three pairs follow the road. The detached
// group at the bend has four lower gables facing the path and the two
// terraces turn towards the green. See the individual frontage records.
const buff = 'brick:#bb916d'
const red = 'brick:#965038'
const white = '#e9e7de'
const tile = 'tile:#734737'
const rear: HomeChange['walls'] = {
  rear: {
    lower: [
      [0.272, 1.98, 2, 2.2, 2.07],
      [0.746, 1.49, 2, 2.18, 1.12],
    ],
    upper: [
      [0.246, 1.33, 2, 4.91, 1.21],
      [0.701, 1.76, 2, 4.93, 1.23],
    ],
  },
}
const common: HomeChange = {
  eaves: 5.22,
  ridge: 7.37,
  roof: 'gable',
  overhang: 0.16,
  floors: 2,
  wall: buff,
  sides: buff,
  frame: white,
  trim: white,
  gutter: '#eee8dd',
  cover: 'concrete:#635849',
  crest: '#705f54',
  glazing: 'mixed',
  paint: white,
  door: 1.13,
  doorStyle: 'none',
  porch: 'none',
  stack: 'none',
  stackWall: 'brick:#946148',
  pots: 2,
  stackHigh: 0.79,
  stackIn: 0.26,
  garden: 'none',
  drive: 'none',
  screen: false,
  bins: false,
  side: false,
  rear: false,
  walls: rear,
}

type Part = NonNullable<HomeChange['add']>[number]
function garage(
  left: number,
  right: number,
  from: number,
  to: number,
  paint: HomeChange['paint'] = white
): Part {
  return {
    at: [left, right, from, to],
    wing: {
      eaves: 2.38,
      roof: 'flat',
      wall: red,
      trim: white,
      paint,
      garage: true,
      walls: { left: {}, right: {}, rear: { lower: [[0.46, 0.93, 2, 2.02, 0.72]] } },
    },
  }
}

// White hanging boards above a painted lower floor. Entrances at
// the outer ends, next to narrow drives. The porch at No. 2 has
// grown into a room with its own pitched roof.
// https://www.rightmove.co.uk/house-prices/details/f9bfc414-4ab5-46f6-bc58-eeca242c01e1
// https://www.rightmove.co.uk/house-prices/details/3cf4ca4e-2d7c-4b83-a469-e57791fd1b83
const leftDoor: HomeChange['walls'] = {
  ...rear,
  left: { door: 0.514, lower: [[0.684, 0.71, 1, 2.19, 2.08]] },
}
const rightDoor: HomeChange['walls'] = {
  ...rear,
  right: { door: 0.46, lower: [[0.608, 0.77, 1, 2.18, 1.12]] },
}
const along: HomeRow = {
  type: 'lowSemi',
  ...common,
  edge: 0,
  wall: 'render:#e4e1d6',
  upper: 'board:#dedbd1',
  sides: red,
  split: 2.45,
  eaves: 5.24,
  ridge: 7.4,
  stackWall: 'brick:#874836',
  pots: 1,
  lower: [[0.558, 2.91, 3, 2.15, 2.04]],
  upperWindows: [
    [0.324, 1.24, 2, 4.89, 1.14],
    [0.779, 1.16, 2, 4.91, 1.15],
  ],
  patches: [[0.027, 0.32, 0.02, 5.22, red]],
  homes: [
    [
      'w162923894',
      'L',
      {
        stack: 'right',
        walls: leftDoor,
        depth: 8.5,
        add: [garage(-3.06, 0, 5.38, 10.94)],
      },
    ],
    [
      'w430114047',
      'R',
      {
        depth: 8.5,
        walls: rightDoor,
        lower: [],
        upperWindows: [
          [0.345, 1.17, 1, 4.93, 0.88],
          [0.779, 1.12, 1, 4.89, 1.15],
        ],
        add: [
          {
            at: [0.01, 4.19, -2.63, 0],
            wing: {
              eaves: 2.39,
              ridge: 3.08,
              roof: 'lean',
              wall: 'brick:#b97650',
              trim: white,
              walls: { front: { lower: [[0.533, 2.72, 2, 2.21, 2.12]] }, left: {}, right: {} },
            },
          },
          garage(5.55, 7.99, 5.68, 10.77),
        ],
      },
    ],
    [
      'w162923907',
      'L',
      {
        depth: 8.44,
        stack: 'right',
        walls: leftDoor,
        lower: [[0.586, 2.98, 3, 2.22, 2.12]],
        add: [
          garage(-2.48, 0, 5.71, 10.71, '#4b4a4c'),
          {
            at: [0, 5.68, 8.45, 11.42],
            wing: {
              eaves: 2.42,
              roof: 'flat',
              walls: {
                rear: {
                  lower: [
                    [0.336, 2.25, 2, 2.19, 2.09],
                    [0.786, 1.29, 2, 2.15, 0.91],
                  ],
                },
              },
            },
          },
        ],
      },
    ],
    [
      'w430114102',
      'R',
      {
        depth: 8.44,
        paint: white,
        walls: { ...rear, right: { door: 0.46, lower: [[0.61, 0.91, 1, 2.14, 1.65]] } },
        add: [garage(5.67, 7.46, 6.7, 11.39)],
      },
    ],
    // Only one pair has the extra two-storey brick garage wing on the left.
    // Its ridge sits below the original roof. The side entrance stays private.
    // https://www.rightmove.co.uk/properties/90030873
    // C/01/0191, Cambridge Planning Subcommittee, 2 May 2001, item 10.
    [
      'w162923930',
      'L',
      {
        depth: 8.8,
        main: [2.48, 7.5],
        stack: 'right',
        lower: [],
        patches: [[0.334, 0.038, 0.04, 5.22, red]],
        pipe: '#403b35',
        upperWindows: [
          [0.517, 1.18, 2, 4.92, 1.14],
          [0.844, 1.18, 2, 4.92, 1.14],
        ],
        side: {
          eaves: 5.04,
          ridge: 6.99,
          roof: 'cross',
          wall: red,
          trim: white,
          paint: white,
          walls: {
            front: { lower: [[0.534, 1.96, 0, 2.23]], upper: [[0.568, 1.12, 2, 4.77, 1.16]] },
            left: { door: 0.45 },
            rear: { upper: [[0.52, 1.13, 2, 4.74, 1.12]] },
          },
        },
        add: [
          {
            at: [2.48, 7.43, -1.22, 0],
            wing: {
              eaves: 2.43,
              ridge: 3.68,
              roof: 'lean',
              wall: 'brick:#ad6049',
              trim: white,
              walls: { front: { lower: [[0.593, 3.02, 3, 2.22, 1.23]] }, left: {}, right: {} },
            },
          },
        ],
        walls: rear,
        rear: { eaves: 3.54, ridge: 4.33, roof: 'lean', wall: red },
      },
    ],
    [
      'w906588819',
      'R',
      {
        depth: 8.8,
        wall: 'board:#eee9df',
        upper: 'board:#eee9df',
        patches: [],
        walls: rightDoor,
        lower: [[0.533, 2.58, 3, 2.19, 1.25]],
      },
    ],
  ],
}

// The band of brown tiles above the ground-floor window reaches up
// the left half of each gable. A raised side room stands over the
// rear of the two garages by the path w28621564.
// https://www.rightmove.co.uk/house-prices/details/a3043af5-fe97-4c30-b3ad-d06a435680cb
// https://www.rightmove.co.uk/house-prices/details/e84568bf-9541-4b2a-926c-94f9c9c69b84
// https://www.rightmove.co.uk/house-prices/details/721ae13e-7d83-4495-844c-5f492c74adf9
const gables: HomeRow = {
  type: 'lowSemi',
  ...common,
  edge: 0,
  ridges: 'across',
  ridge: 6.86,
  eaves: 5.16,
  lower: [[0.325, 2.39, 3, 2.29, 1.16]],
  upperWindows: [
    [0.323, 2.41, 3, 4.98, 1.23],
    [0.771, 1.21, 1, 4.96, 0.74],
  ],
  patches: [[0.318, 2.48, 2.26, 5.16, tile]],
  homes: [
    [
      'w163129726',
      'L',
      {
        depth: 8.59,
        sides: 'brick:#ae7f5d',
        wall: 'brick:#b8865f',
        add: [
          {
            at: [3.32, 8.94, -1.94, 0],
            wing: {
              eaves: 2.45,
              ridge: 3.51,
              roof: 'hip',
              wall: buff,
              trim: white,
              walls: { front: { door: 0.32, lower: [[0.745, 2.42, 0]] }, left: {}, right: {} },
            },
          },
          {
            at: [6.2, 8.94, 0, 3.29],
            wing: { eaves: 2.47, ridge: 3.47, roof: 'lean', wall: buff, walls: { front: {}, right: {} } },
          },
          {
            at: [6.2, 8.94, 3.29, 8.55],
            wing: {
              eaves: 5.39,
              roof: 'flat',
              wall: buff,
              trim: '#5c5046',
              walls: { front: {}, right: {}, rear: { upper: [[0.54, 1.37, 2, 5, 1.12]] } },
            },
          },
        ],
      },
    ],
    [
      'w163129725',
      'L',
      {
        edge: 3,
        depth: 8.41,
        lower: [],
        upperWindows: [
          [0.298, 2.48, 3, 4.91, 1.26],
          [0.744, 1.28, 1, 4.89, 0.88],
        ],
        patches: [[0.29, 2.54, 2.31, 5.15, tile]],
        add: [
          {
            at: [0.31, 4.95, -2.32, 0],
            wing: {
              eaves: 2.43,
              roof: 'flat',
              wall: buff,
              trim: white,
              walls: {
                front: { door: 0.792, lower: [[0.327, 2.52, 3, 2.21, 1.22]] },
                left: {},
                right: { lower: [[0.516, 1.09, 2, 2.21, 1.27]] },
              },
            },
          },
          garage(6.39, 9.11, -1.58, 3.61, '#328894'),
          {
            at: [6.39, 9.11, 3.61, 8.56],
            wing: {
              eaves: 5.19,
              roof: 'flat',
              trim: '#675a4b',
              wall: buff,
              walls: { front: { upper: [[0.519, 1.94, 2, 4.86, 1.28]] }, right: {} },
            },
          },
        ],
      },
    ],
    [
      'w163129694',
      'R',
      {
        depth: 8.14,
        add: [
          {
            at: [0, 2.68, -2.42, 0],
            wing: {
              eaves: 2.42,
              ridge: 3.15,
              roof: 'lean',
              wall: buff,
              trim: white,
              walls: { front: { door: 0.515 }, left: {}, right: { lower: [[0.42, 0.71, 1, 2.2, 0.69]] } },
            },
          },
          {
            at: [-2.47, 0, -1.76, 3.44],
            wing: {
              eaves: 2.42,
              ridge: 3,
              roof: 'lean',
              cover: 'plain:#8a4c37',
              garage: true,
              trim: white,
              wall: buff,
              walls: { left: {} },
            },
          },
          {
            at: [-2.47, 0, 3.44, 8.12],
            wing: {
              roof: 'flat',
              eaves: 2.45,
              wall: buff,
              walls: { rear: { lower: [[0.52, 1.16, 2, 2.11, 0.74]] }, left: {}, front: {} },
            },
          },
        ],
      },
    ],
    [
      'w163129699',
      'L',
      {
        main: [0, 6.7],
        depth: 8.58,
        side: { eaves: 5.22, ridge: 5.97, roof: 'cross', wall: buff },
        lower: [[0.318, 2.54, 3, 2.19, 1.24]],
        patches: [[0.319, 2.55, 2.17, 5.13, 'tile:#6f4435']],
        upperWindows: [
          [0.318, 2.55, 3, 4.91, 1.28],
          [0.764, 1.17, 1, 4.76, 0.76],
        ],
        add: [
          {
            at: [3.89, 6.4, -2.08, 0],
            wing: {
              eaves: 2.54,
              roof: 'flat',
              wall: buff,
              trim: '#b5b8a4',
              walls: { front: { door: 0.704 }, left: { lower: [[0.601, 1.09, 1, 2.2, 0.64]] }, right: {} },
            },
          },
        ],
      },
    ],
  ],
}

// The door is on the return of a low brick room. The end at No. 11
// has a small front light. The other pairs share a flat fascia and
// have a single side light towards the path.
// https://www.rightmove.co.uk/house-prices/details/6c839bee-73b9-4cf7-bf74-492132c5d243
// https://www.rightmove.co.uk/house-prices/details/2d83abf4-44ff-46b4-b4aa-63f444ff9ba0
// https://www.rightmove.co.uk/house-prices/details/99380637-a66e-4ecc-8e2c-ff51cafc0b98
// https://www.rightmove.co.uk/house-prices/details/89a2c959-7017-49b4-9faf-ba36f566cc82
function room(end: number, side: 'left' | 'right', light = false, deep = 2.27): Part {
  const opposite = side === 'left' ? 'right' : 'left'
  const wing: Wing = {
    eaves: 2.48,
    roof: 'flat',
    wall: buff,
    trim: white,
    walls: {
      front: light ? { lower: [[0.491, 0.52, 1, 2.09, 0.87]] } : {},
      [opposite]: { door: 0.478 },
      [side]: {},
    },
  }
  return { at: side === 'left' ? [0.025, 2.088, -deep, 0] : [end - 2.068, end - 0.025, -deep, 0], wing }
}
const front: HomeChange = {
  ...common,
  edge: 2,
  eaves: 5.23,
  ridge: 7.36,
  wall: 'brick:#b9946e',
  sides: 'brick:#a77a57',
  split: 2.27,
  upper: tile,
  patches: [[0.947, 0.58, 2.25, 5.23, buff]],
  lower: [[0.679, 2.19, 3, 2.22, 1.24]],
  upperWindows: [
    [0.234, 1.24, 2, 4.93, 1.12],
    [0.731, 1.74, 2, 4.94, 1.2],
  ],
}
const east: HomeRow = {
  type: 'lowSemi',
  ...front,
  depth: 8.5,
  homes: [
    [
      'w163129722',
      'L',
      {
        stack: 'right',
        pots: 1,
        wall: 'brick:#c09a7a',
        upper: 'tile:#684239',
        lower: [[0.68, 2.38, 3, 2.23, 1.28]],
        add: [
          room(5.2, 'left', true, 2.07),
          {
            at: [2.56, 4.84, 8.56, 10.69],
            wing: {
              eaves: 2.46,
              roof: 'flat',
              wall: buff,
              walls: {
                rear: { lower: [[0.52, 1.33, 2, 2.13, 0.97]] },
                left: {},
                right: {},
              },
            },
          },
        ],
        patches: [
          [0.944, 0.57, 2.23, 5.19, buff],
          [0.064, 0.65, 2.23, 5.18, buff],
        ],
      },
    ],
    [
      'w430114030',
      'R',
      {
        lower: [[0.679, 2.24, 2, 2.21, 1.29]],
        add: [room(5.2, 'right', false, 2.24)],
      },
    ],
    ['w430114032', 'L', { stack: 'right', add: [room(5.2, 'left', false, 2.24)] }],
    [
      'w430114035',
      'R',
      {
        cover: 'concrete:#6c5c45',
        add: [room(5.2, 'right')],
      },
    ],
    [
      'w430114037',
      'L',
      {
        stack: 'right',
        stackWall: 'brick:#9a794d',
        cover: 'concrete:#695e49',
        lower: [[0.658, 2.16, 3, 2.23, 1.26]],
        add: [room(5.3, 'left')],
      },
    ],
  ],
}

// Across the alley beside No. 15 the tiled frontage gives way to
// the white horizontal boarding also seen in the No. 22 study on
// Warwick Road. This row still faces the green.
const next: HomeRow = {
  type: 'lowSemi',
  ...front,
  depth: 8.43,
  upper: 'board:#dcded7',
  split: 2.45,
  eaves: 5.34,
  ridge: 7.43,
  cover: 'concrete:#5e5345',
  patches: [[0.957, 0.51, 2.42, 5.33, buff]],
  homes: [
    ['w163129715', 'R', { stack: 'left', add: [room(5.5, 'right')] }],
    [
      'w430114040',
      'L',
      {
        add: [
          room(5.5, 'left'),
          {
            at: [0.35, 4.69, 8.5, 11.79],
            wing: {
              eaves: 2.53,
              ridge: 3.33,
              roof: 'gable',
              wall: buff,
              walls: {
                rear: {
                  lower: [
                    [0.34, 2.29, 2, 2.19, 2.09],
                    [0.794, 0.99, 2, 2.16, 1.01],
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
    ['w430114042', 'R', { stack: 'left', add: [room(5.5, 'right', false, 2.17)] }],
    ['w430114044', 'L', { doorStyle: 'half', porch: 'hood', porchSize: [1.89, 0.92] }],
  ],
}

// Nos. 24 to 27 face north, the reverse of the four houses on
// Warwick Road to their east. Leave the intervening passage open.
const south: HomeRow = {
  type: 'lowSemi',
  ...front,
  edge: 1,
  depth: 8.27,
  cover: 'concrete:#6e5c4b',
  eaves: 5.31,
  ridge: 7.34,
  upper: 'tile:#754833',
  homes: [
    [
      'w162923890',
      'R',
      {
        stack: 'left',
        add: [
          room(5.22, 'right', false, 2.14),
          {
            at: [0.22, 5.06, 8.22, 9.81],
            wing: {
              eaves: 2.44,
              ridge: 3.18,
              roof: 'lean',
              wall: buff,
              walls: {
                rear: {
                  lower: [
                    [0.34, 2.25, 2, 2.22, 2.12],
                    [0.794, 1.48, 2, 2.16, 1.12],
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
    ['w430114069', 'L', { stack: 'right', add: [room(5.31, 'left', false, 2.14)] }],
    [
      'w430114071',
      'R',
      {
        upper: 'tile:#794f44',
        add: [room(5.32, 'right', false, 2.26)],
        lower: [[0.693, 2.31, 3, 2.23, 1.34]],
      },
    ],
    ['w430114074', 'L', { stack: 'right', add: [room(5.32, 'left', false, 2.26)] }],
  ],
}
export const belmore = [along, gables, east, next, south]
