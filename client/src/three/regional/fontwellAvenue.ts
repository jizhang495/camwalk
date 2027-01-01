import type { HomeChange, HomeRow } from './homeTypes'

// Fontwell Avenue, D13 B196. Environment Agency 2022 composite TL4060,
// 1 m last returns over terrain. A second survey covers the junction
// with Tavistock Road, including the first two homes on this street.
// See the individual site records for views, estimates and setbacks.
// Numbers follow the run around the cul-de-sac where the evidence agrees.
const brick = 'brick:#a0654a'
const pale = 'brick:#af8666'
const brown = 'concrete:#665546'
const cream = '#efece2'
const ivory = 'render:#e3dfd6'

const estate: HomeChange = {
  wall: brick,
  sides: brick,
  cover: brown,
  roof: 'gable',
  eaves: 2.63,
  ridge: 4.74,
  overhang: 0.18,
  trim: cream,
  gutter: '#dddcd2',
  crest: '#8a765c',
  doorStyle: 'half',
  porch: 'none',
  glazing: 'top',
  frame: cream,
  paint: cream,
  garden: 'open',
  drive: 'side',
  paving: 'concrete',
  stack: 'none',
  stackHigh: 0.81,
  stackWall: 'brick:#975f42',
  pots: 1,
}

// The taller pair shares a projecting living room wall. Last returns
// rise to about 7.2 m and fall to the lower front extension.
// The 2026 consent for a front extension and rooflight at No. 4
// does not establish whether either has been built.
// https://planindex.co.uk/planning-applications/cambridge/26-01810-hful
const chalets: HomeRow = {
  type: 'lowBungalow',
  ...estate,
  edge: [0, 2],
  ridge: 7.24,
  ridgeAt: 3.52,
  eaves: 3.81,
  rearEaves: 4.74,
  wall: ivory,
  split: 3.51,
  upper: 'board:#765f4c',
  gutter: '#504840',
  glazing: 'mixed',
  front: {
    eaves: 2.74,
    ridge: 3.91,
    roof: 'lean',
    wall: ivory,
    walls: { front: { lower: [[0.5, 2.34, 3, 2.19, 1.38]] } },
  },
  door: 1.07,
  patches: [[0.217, 3.02, 0.1, 3.63, 'plank:#674537']],
  lower: [[0.329, 0.87, 1, 3.55, 0.78]],
  dormers: [[0.716, 3.09, 3, 5.12, 1.22]],
  dormerWall: 'board:#e8e5d9',
  homes: [
    [
      'w163036891',
      'L',
      {
        stack: 'right',
        walls: { left: { lower: [[0.449, 1.11, 2, 2.13, 1.08]], gable: [[0.46, 1.19, 2, 5.1, 1.03]] } },
        garden: 'beds',
        paint: '#515848',
      },
    ],
    [
      'w190444612',
      'R',
      {
        walls: { right: { lower: [[0.55, 0.99, 2, 2.17, 1.12]], gable: [[0.58, 1.13, 2, 5.11, 1.08]] } },
        paving: 'block',
        dormerWall: 'board:#6c5146',
      },
    ],
  ],
}

// From the street, the short casement is on the drive side.
// Where the doorway is hidden, its position down the gable is an
// estimate from the adjoining run on Tavistock Road.
const left: HomeChange = {
  door: -0.51,
  stack: 'right',
  walls: { left: { door: 0.617, lower: [[0.338, 0.64, 1, 2.16, 0.96]] } },
}
const right: HomeChange = {
  door: -0.48,
  walls: { right: { door: 0.38, lower: [[0.65, 0.68, 1, 2.15, 0.95]] } },
}
const semis: HomeRow = {
  ...estate,
  type: 'lowBungalow',
  edge: 0,
  doorStyle: 'none',
  lower: [
    [0.283, 1.47, 2, 2.2, 1.11],
    [0.706, 2.02, 3, 2.21, 1.34],
  ],
  homes: [
    // The map flattens the front of this half into a full-width wall.
    // Only a strip by the passage comes forward of the shared slope.
    [
      'w163036895',
      'L',
      {
        ...left,
        setBack: 3.78,
        depth: 9.96,
        lower: [[0.753, 1.84, 3, 2.17, 1.29]],
        wall: pale,
        add: [
          {
            at: [0, 3.56, -3.78, 0],
            wing: {
              eaves: 2.54,
              ridge: 3.85,
              roof: 'gable',
              wall: pale,
              cover: brown,
              walls: { front: { lower: [[0.498, 1.81, 2, 2.17, 1.24]] } },
            },
          },
        ],
        paving: 'block',
      },
    ],
    ['w190444619', 'R', { ...right, wall: 'painted:#dedbd2', screen: true }],
    [
      'w163036873',
      'L',
      {
        ...left,
        wall: pale,
        cover: 'concrete:#6d6157',
        garden: 'beds',
        paving: 'block',
        lower: [
          [0.234, 1.64, 2, 2.2, 1.12],
          [0.714, 2.33, 3, 2.19, 1.39],
        ],
      },
    ],
    ['w190444618', 'R', { ...right, cover: 'concrete:#6d6157', wall: 'brick:#ac795b', paving: 'gravel' }],
    ['w163036876', 'L', { ...left, ridge: 4.78, wall: ivory, screen: true }],
    ['w190444622', 'R', { ...right, ridge: 4.78, wall: brick, paving: 'block' }],
    // The opposite side steps in at the hammerhead. A second room
    // projects onto the garden at the rear of the first property.
    [
      'w163036882',
      'L',
      {
        ...left,
        edge: [4, 6],
        front: {
          eaves: 2.58,
          ridge: 3.71,
          roof: 'gable',
          wall: brick,
          walls: { front: { lower: [[0.483, 1.96, 3, 2.16, 1.19]] } },
        },
        rear: { eaves: 2.49, ridge: 3.32, roof: 'lean', wall: brick },
        lower: [[0.75, 2.16, 3, 2.21, 1.39]],
        screen: true,
      },
    ],
    ['w190444615', 'R', { ...right, edge: 2, screen: true, garden: 'beds', wall: 'brick:#a57454' }],
    ['w190444620', 'L', { ...left, edge: 2, wall: pale, cover: 'concrete:#6d6055' }],
    [
      'w163036850',
      'R',
      { ...right, edge: 2, wall: 'painted:#d3c9ae', paving: 'block', cover: 'concrete:#6d6055' },
    ],
    ['w190444613', 'L', { ...left, edge: 2, wall: brick, paving: 'gravel', screen: true }],
    [
      'w163036888',
      'R',
      {
        ...right,
        edge: 2,
        wall: ivory,
        lower: [
          [0.278, 1.46, 2, 2.16, 1.15],
          [0.698, 2.28, 3, 2.18, 1.34],
        ],
      },
    ],
  ],
}

// The grey and pink render meet beneath a single stack. The gable on
// the left masks the sitting room light but not the dining room window.
// On the right the ramp goes to the door beside the former garage.
// https://www.onthemarket.com/details/15384991/
// https://www.onthemarket.com/details/16590677/
const endPair: HomeRow = {
  type: 'lowBungalow',
  ...estate,
  cover: 'concrete:#6f604c',
  crest: '#746353',
  overhang: 0.207,
  ridge: 4.8,
  eaves: 2.66,
  gutter: '#eceae0',
  trim: '#ebe9df',
  depth: 9.31,
  doorStyle: 'none',
  homes: [
    [
      'w190444617',
      'L',
      {
        ...left,
        edge: [0, 2],
        stackHigh: 1.18,
        stackWall: 'brick:#805e46',
        glazing: 'plain',
        lintel: 'brick:#b49f8b',
        wall: 'render:#dcaa9c',
        sides: 'brick:#9d694f',
        paint: '#735038',
        frame: '#875b3a',
        lower: [[0.731, 2.01, 3, 2.18, 1.37]],
        front: {
          eaves: 2.48,
          ridge: 3.47,
          roof: 'gable',
          wall: 'brick:#945c45',
          cover: brown,
          trim: '#8c603e',
          paint: '#805238',
          walls: {
            front: { lower: [[0.492, 1.34, 2, 2.15, 1.24]] },
            left: { lower: [[0.482, 1.04, 2, 2.14, 1.18]] },
          },
        },
        add: [
          {
            at: [-2.28, 0, -3.41, 3.77],
            wing: { eaves: 2.36, roof: 'flat', open: 2.23, posts: true, trim: cream },
          },
          {
            // The listing identifies a glazed garden room. The first returns
            // fall from 2.55 m to about 2.3 m behind the main slope.
            at: [3.47, 6.49, 9.31, 11.29],
            wing: { eaves: 2.29, ridge: 2.68, roof: 'lean', glazed: true, trim: cream },
          },
        ],
        paving: 'concrete',
      },
    ],
    [
      'w190444621',
      'R',
      {
        edge: 2,
        door: 3.99,
        main: [0, 6.71],
        side: false,
        rear: false,
        wall: 'dash:#b4afa9',
        sides: 'brick:#a97654',
        glazing: 'plain',
        lower: [
          [0.549, 1.52, 2, 2.31, 0.99],
          [0.829, 2.37, 2, 2.33, 1.39],
        ],
        drive: 'full',
        paving: 'concrete',
        add: [
          {
            at: [6.71, 11.26, 1.21, 8.11],
            wing: {
              eaves: 3.18,
              ridge: 4.8,
              roof: 'gable',
              wall: 'brick:#ad7954',
              cover: 'concrete:#6f604c',
              trim: cream,
              paint: '#e5e2da',
              walls: { front: { door: 0.143, lower: [[0.577, 2.26, 0, 2.29, 2.29]] } },
            },
          },
          {
            at: [7.41, 11.26, 8.11, 13.89],
            wing: { eaves: 2.61, ridge: 3.55, roof: 'cross', glazed: true, trim: cream },
          },
        ],
        fences: [['fence', [11.72, 0.21], [11.72, -5.52], 1.42, '#876951']],
      },
    ],
  ],
}

// Three surviving gable ends turn towards the splayed footpath at
// the end of the street. The 2018 officer report §8.2 describes the
// brick and boarded gables before the replacement of the fourth house.
// https://democracy.cambridge.gov.uk/documents/s41971/171518FUL%20-%20Report.pdf#page=5
const gables: HomeRow = {
  type: 'lowBungalow',
  ...estate,
  ridges: 'across',
  ridge: 5.06,
  split: 2.43,
  upper: 'plank:#704e39',
  lower: [[0.655, 2.79, 3, 2.22, 1.42]],
  patches: [[0.66, 3.25, 0.12, 2.36, ivory]],
  door: 1.37,
  porch: 'hood',
  homes: [
    [
      'w163036881',
      'L',
      {
        edge: 5,
        main: [4.62, 11.27],
        side: {
          eaves: 2.99,
          roof: 'flat',
          wall: pale,
          trim: '#624739',
          walls: { front: { lower: [[0.49, 1.92, 3, 2.13, 1.18]] } },
        },
        lower: [[0.802, 2.63, 3, 2.17, 1.36]],
        patches: [[0.797, 3.58, 0.09, 2.38, 'board:#dbd7cc']],
        door: 5.7,
        paint: '#5d4233',
        plot: 5.2,
        drive: 'front',
        paving: 'block',
      },
    ],
    [
      'w163036869',
      'R',
      {
        edge: 3,
        depth: 9.78,
        rear: { eaves: 2.75, roof: 'flat', wall: brick },
        upper: 'board:#684940',
        plot: 6.1,
        // §8.9 describes No. 14's boundary garage. The low rectangle in
        // the 2022 composite is separate from the flat rear extension.
        add: [
          {
            at: [11.08, 13.72, 8.33, 13.78],
            wing: { eaves: 2.46, roof: 'flat', wall: brick, garage: true, paint: cream },
          },
        ],
        walls: {
          right: {
            lower: [
              [0.429, 1.36, 2, 2.17, 1.21],
              [0.771, 1.14, 2, 2.11, 0.87],
            ],
          },
        },
      },
    ],
    [
      'w163036861',
      'L',
      {
        edge: 2,
        wall: pale,
        upper: 'board:#55453f',
        // The side opposite No. 15 was recorded as blind in 2018.
        walls: { left: {} },
        plot: 5.05,
        ridge: 4.98,
        patches: [[0.638, 3.94, 0.13, 2.4, 'render:#e1dfd2']],
        paint: '#785244',
        paving: 'gravel',
      },
    ],
  ],
}

// No. 15. The 2018 drawings turn the long entrance wall to face
// north-west across the drive. The 2022 composite shows the new hip
// and the short projection at the back. Its eaves are about 2.5 m.
// https://democracy.cambridge.gov.uk/documents/s41993/Drawing%20Pack%20March%202018%20pdf.pdf#page=42
const replacement: HomeRow = {
  ...estate,
  type: 'lowBungalow',
  edge: 6,
  stretch: [0, -1.08, -0.82, 0],
  depth: 8.98,
  eaves: 2.56,
  ridge: 5.89,
  roof: 'hip',
  cover: 'concrete:#5e5751',
  wall: 'brick:#ab7653',
  sides: 'brick:#ab7653',
  upper: 'board:#865d42',
  split: 1.81,
  paint: '#63564c',
  trim: '#ddd6ca',
  porch: 'gable',
  porchSize: [2.04, 1.15],
  porchFoot: 'posts',
  porchFace: 'board:#825a42',
  lower: [
    [0.087, 1.89, 3, 2.16, 1.18],
    [0.243, 1.65, 2, 2.16, 1.12],
    [0.389, 1.62, 2, 2.16, 1.21],
    [0.622, 1.31, 2, 2.16, 1.03],
    [0.769, 1.71, 2, 2.16, 1.19],
    [0.902, 1.47, 2, 2.16, 1.22],
  ],
  walls: {
    left: {
      lower: [
        [0.33, 1.76, 2, 2.11, 1.15],
        [0.74, 1.63, 2, 2.11, 1.16],
      ],
    },
    right: {
      lower: [
        [0.265, 1.72, 2, 2.15, 1.21],
        [0.671, 2.31, 3, 2.15, 1.21],
      ],
    },
  },
  rear: { eaves: 2.65, ridge: 4.62, roof: 'gable', wall: 'board:#956f51' },
  loft: ['lights'],
  roofLights: [0.344, 0.679],
  drive: 'none',
  garden: 'none',
  homes: [['w163036859', 'C']],
}

export const fontwell: HomeRow[] = [chalets, semis, endPair, gables, replacement]
