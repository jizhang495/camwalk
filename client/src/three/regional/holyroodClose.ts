import type { HomeChange, HomeRow, Wing } from './homeTypes'

// Holyrood Close off Tavistock Road. The 2003 officer report describes
// twelve original dwellings, all paired bungalows. The 2014 report
// confirms red brick. A 2025 letting shows the white front panel,
// enclosed porch, little side bay and red garage door. The exact house
// in the photograph is unconfirmed. Other openings and colours vary by
// estimate, with the larger projections checked against EA TL4060.
// https://democracy.cambridge.gov.uk/Data/Planning/20030122/Agenda/C021115FP%209%20Holyrood%20Close.pdf
// https://democracy.cambridge.gov.uk/documents/g2396/Public%20reports%20pack%2006th-Mar-2014%2019.00%20West%20Central%20Area%20Committee.pdf?T=10#page=31
// https://www.onthemarket.com/details/17484141/
const red = 'brick:#9c5942'
const warm = 'brick:#ac674a'
const cream = '#eae9e1'
const white = 'render:#e7e4d9'
const common: HomeChange = {
  roof: 'gable',
  eaves: 2.56,
  ridge: 4.66,
  sideLight: false,
  cover: 'concrete:#635b52',
  overhang: 0.18,
  trim: cream,
  frame: cream,
  wall: red,
  sides: red,
  glazing: 'mixed',
  gutter: '#464544',
  drive: 'side',
  garden: 'open',
  paving: 'concrete',
  paint: cream,
  door: 1.07,
  doorStyle: 'half',
  porch: 'none',
  stack: 'none',
  stackHigh: 0.88,
  stackWall: 'brick:#844b3c',
  pots: 1,
  lower: [[0.672, 2.06, 3, 2.23, 1.4]],
  patches: [[0.672, 3.84, 0.11, 2.52, white]],
}
const store: Wing = {
  eaves: 2.36,
  roof: 'flat',
  garage: true,
  wall: warm,
  trim: cream,
  paint: '#dddcd1',
  walls: { left: {}, right: {}, rear: {} },
}
const enclosed: Wing = {
  eaves: 2.46,
  roof: 'flat',
  wall: warm,
  trim: cream,
  paint: cream,
  walls: {
    front: { lower: [[0.51, 1.79, 2, 2.26, 1.25]] },
    left: {},
    right: { door: 0.46 },
  },
}

// Three pairs back onto Carisbrooke Road. The long addition under the
// first ridge and the deeper corner return are visible in the survey.
const east: HomeRow = {
  type: 'lowBungalow',
  ...common,
  edge: 2,
  homes: [
    ['w190442445', 'L', { stack: 'right', paint: '#404d4c', porch: 'hood', paving: 'block' }],
    [
      'w163036887',
      'R',
      {
        doorStyle: 'none',
        cover: 'concrete:#514d49',
        add: [
          { at: [3.53, 5.83, -1.57, 0], wing: enclosed },
          { at: [2.07, 6.61, 9.55, 14.47], wing: { eaves: 2.56, ridge: 3.88, roof: 'gable', wall: red } },
        ],
      },
    ],
    [
      'w190442444',
      'L',
      {
        stack: 'right',
        porch: 'recess',
        wall: warm,
        paint: '#653f32',
        garden: 'beds',
        add: [{ at: [-2.94, -0.21, 12.71, 18.58], wing: store }],
      },
    ],
    [
      'w163036893',
      'R',
      {
        wall: white,
        patches: [],
        drive: 'front',
        paint: '#5d6864',
        porch: 'hood',
        walls: { right: { lower: [[0.434, 0.84, 1, 2.16, 1.14]] } },
      },
    ],
    [
      'w190442443',
      'L',
      {
        stack: 'right',
        paint: '#d8ddde',
        wall: warm,
        porch: 'hood',
        paving: 'gravel',
        add: [{ at: [-3.07, -0.22, 12.62, 17.96], wing: store }],
      },
    ],
    [
      'w163036863',
      'R',
      {
        edge: 6,
        main: [-1, 7.07],
        depth: 9.61,
        side: false,
        wall: white,
        patches: [],
        rear: { eaves: 2.68, ridge: 3.64, roof: 'cross', wall: warm, walls: { right: {} } },
        // The unwindowed garage faces the shared hardstanding.
        // See section 8.10 of the 2014 officer report.
        add: [{ at: [7.07, 9.38, 6.81, 9.61], wing: { ...store, paint: '#6a655f', eaves: 2.53 } }],
        paint: '#545350',
        paving: 'block',
        porch: 'recess',
      },
    ],
  ],
}

// The pair at the turning head and the detached bungalow behind the
// shared approach. The committee approved its relocation in 2017.
// https://democracy.cambridge.gov.uk/ieDecisionDetails.aspx?AIId=18746
const turning: HomeRow = {
  type: 'lowBungalow',
  ...common,
  edge: 1,
  homes: [
    [
      'w190442442',
      'L',
      {
        stack: 'right',
        porch: 'hood',
        drive: 'front',
        paving: 'block',
        paint: '#57514e',
      },
    ],
    [
      'w163036865',
      'R',
      {
        wall: white,
        patches: [],
        paint: '#554231',
        add: [{ at: [6.58, 9.28, 10.48, 16.13], wing: { ...store, roof: 'gable', ridge: 3.17 } }],
      },
    ],
    [
      'w993665336',
      'C',
      {
        edge: 2,
        wall: warm,
        patches: [],
        eaves: 2.5,
        ridge: 5.02,
        drive: 'none',
        garden: 'none',
        paint: '#554a40',
        door: 5.67,
        porch: 'gable',
        porchSize: [1.92, 0.89],
        lower: [
          [0.128, 1.57, 2, 2.17, 1.23],
          [0.327, 1.15, 2, 2.17, 1.14],
          [0.678, 1.67, 2, 2.17, 1.23],
          [0.873, 1.73, 2, 2.17, 1.23],
        ],
        walls: {
          left: { lower: [[0.35, 1.45, 2, 2.14, 1.19]] },
          right: { lower: [[0.64, 0.84, 1, 2.16, 0.75]] },
        },
      },
    ],
  ],
}

// The large end bungalow lies behind the preserved trees. The
// original west pair keeps its broad open front. The 2003 report
// notes the absence of a garage at No. 9.
const west: HomeRow = {
  type: 'lowBungalow',
  ...common,
  edge: 0,
  homes: [
    [
      'w163036870',
      'L',
      { stack: 'right', wall: white, patches: [], paint: '#735036', paving: 'flags', drive: 'front' },
    ],
    [
      'w190442441',
      'R',
      {
        doorStyle: 'none',
        wall: white,
        patches: [],
        sides: red,
        cover: 'concrete:#515359',
        lower: [[0.669, 2.08, 3, 2.23, 1.35]],
        walls: {
          right: {
            lower: [
              [0.18, 1.21, 2, 2.17, 0.98],
              [0.521, 0.69, 1, 2.14, 0.79],
            ],
          },
        },
        add: [
          { at: [3.66, 6.09, -1.14, 0], wing: enclosed },
          {
            at: [7.14, 9.98, 9.82, 15.19],
            wing: { ...store, roof: 'gable', ridge: 3.29, wall: white, paint: '#954d43' },
          },
        ],
        fences: [
          ['picket', [0.06, -0.28], [0.06, -3.05], 0.83, '#916f4e'],
          ['fence', [10.04, -3.54], [10.04, 9.61], 1.57, '#684c36'],
        ],
      },
    ],
    [
      'w163036884',
      'C',
      {
        edge: 3,
        depth: 7.83,
        rear: { eaves: 2.59, ridge: 3.64, roof: 'hip', wall: warm },
        wall: warm,
        patches: [],
        roof: 'hip',
        ridge: 4.27,
        door: 7.41,
        porch: 'gable',
        drive: 'none',
        garden: 'none',
        paint: '#5a5049',
        lower: [
          [0.092, 1.83, 2, 2.17, 1.26],
          [0.24, 1.99, 3, 2.17, 1.26],
          [0.351, 0.71, 1, 2.17, 0.71],
          [0.566, 1.72, 2, 2.17, 1.23],
          [0.758, 2.16, 3, 2.17, 1.23],
          [0.92, 1.44, 2, 2.17, 1.23],
        ],
      },
    ],
    // One combined outline, two front doors and one shared stack.
    [
      'w163036892',
      'LR',
      {
        edge: [0, 2],
        depth: 10.26,
        at: [7.05],
        each: {
          0: {
            door: 3.83,
            paint: '#3c413a',
            stack: 'right',
            wall: warm,
            patches: [],
            front: {
              eaves: 2.53,
              ridge: 3.46,
              roof: 'gable',
              wall: warm,
              walls: { front: { lower: [[0.484, 1.73, 2, 2.13, 1.21]] } },
            },
            rear: { eaves: 2.62, ridge: 4.04, roof: 'gable', wall: red },
            lower: [[0.793, 1.89, 3, 2.17, 1.24]],
          },
          1: { paint: '#684038', porch: 'hood', paving: 'gravel', garden: 'beds' },
        },
      },
    ],
  ],
}

export const holyrood: HomeRow[] = [east, turning, west]
