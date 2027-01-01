import type { HomeChange } from '../homeTypes'
import { courtGarage } from '../orchardCourtStores'
import type { StreetStudy } from '../streetStudies'

// The boarded side of no. 5, all of no. 7, the lower room over the
// passage and the exposed brick corner of no. 9 show in the sales
// photograph at w206134439. TL4060 resolves the changes in height.
const brick = 'gault:#c7a07e'
const cedar = 'plank:#705f55'
const common = {
  edge: 3,
  wall: brick,
  cover: 'plain:#5c4c3f',
  crest: '#675345',
  frame: '#343638',
  gutter: '#323331',
  pipe: '#343435',
  sill: '#4b4841',
  trim: '#efeae0',
  overhang: 0.157,
  porch: 'hood',
  hood: '#ede9de',
  porchPaint: '#f5f0e3',
  glazing: 'plain',
  stack: 'none',
  screen: false,
  paving: 'block',
} satisfies HomeChange
const tall = {
  floors: 3,
  depth: 8.09,
  eaves: 7.61,
  ridge: 9.53,
  rear: 2.84,
  door: 1.039,
  upperWindows: [
    [0.19, 0.75, 1],
    [0.66, 1.527, 2, 4.868, 2.03],
  ],
  juliet: 'bars',
} satisfies HomeChange

export default {
  blocks: [
    // Rosehip Road and the drive through to the court behind 7.
    ['w205900157', 'store', courtGarage(1, 3, 4.222, { garageDoor: '#8a7766', wall: 'gault:#c7a378' })],
    ['w206161546', 'store', courtGarage(0, 2, 4.277, { wall: 'gault:#d6b48c' })],
    [
      'w206161550',
      'store',
      courtGarage(1, 1, 4.166, { ridges: 'along', wall: 'gault:#cfb385', garageDoor: '#514c48' }),
    ],
    ['w206161551', 'store', courtGarage(2, 2, 4.461, { ridges: 'along', wall: 'gault:#c7a07d' })],
    ['w206272728', 'store', courtGarage(2, 1, 3.47, { eaves: 2.397, ridges: 'across', garageDoor: '#565250' })],
  ],
  homes: [
    // The first pair of roofs stop either side of the shared drive.
    {
      type: 'flushRow',
      ...common,
      eaves: 5.34,
      ridge: 7.05,
      door: 3.51,
      lower: [
        [0.172, 1.441, 2],
        [0.531, 0.65, 1],
        [0.816, 1.763, 3],
      ],
      upperWindows: [
        [0.205, 1.581, 2],
        [0.49, 0.97, 2],
        [0.816, 1.742, 3],
      ],
      homes: [
        ['w206272731', 'R', { paint: '#4f5b5e', garden: 'beds', ridge: 6.98 }],
        ['w869928370', 'L', { paint: '#6c3b2e', garden: 'hedge', wall: 'gault:#bc926d', ridge: 7.46 }],
      ],
    },
    {
      type: 'flushRow',
      ...common,
      ...tall,
      ridges: 'each',
      upper: cedar,
      split: 2.47,
      garden: 'open',
      walls: {
        right: {
          lower: [[0.839, 1.257, 2]],
          upper: [[0.833, 1.302, 2, 4.96, 1.932]],
        },
      },
      homes: [['w869928369', 'L', { paint: '#435057' }]],
    },
    {
      type: 'flushRow',
      ...common,
      depth: 8.26,
      rear: 2.75,
      eaves: 5.148,
      ridge: 7.827,
      upper: 'board:#d0bfa7',
      split: 2.382,
      door: 2.148,
      doorStyle: 'plank',
      porchSize: [1.668, 0.57],
      tall: [1.293, 1.092],
      heads: [2.34, 4.986],
      lower: [
        [0.174, 0.499, 1, 2.09, 0.508],
        [0.706, 1.175, 2],
      ],
      upperWindows: [
        [0.261, 0.896, 2],
        [0.705, 1.157, 2],
      ],
      walls: { right: { lower: [], upper: [] } },
      garden: 'none',
      bins: false,
      yard: false,
      homes: [['w206134439', 'R', { paint: '#992a2a', cover: 'plain:#524739' }]],
    },
    // w206134441 stands above w206134448. See rosehipRoad.
    {
      type: 'flushRow',
      ...common,
      ...tall,
      walls: { left: { lower: [], upper: [] } },
      bins: false,
      garden: 'open',
      homes: [['w869928368', 'R', { wall: 'gault:#c19d7d', paint: '#364e5b' }]],
    },
    {
      type: 'flushRow',
      ...common,
      eaves: 5.297,
      ridge: 7.746,
      depth: 8.37,
      rear: 2.98,
      door: 1.117,
      upper: 'board:#d2c5b1',
      split: 2.461,
      garden: 'beds',
      homes: [['w869928367', 'L', { paint: '#57443d' }]],
    },
    {
      type: 'flushRow',
      ...common,
      eaves: 5.354,
      ridge: 7.286,
      door: 3.561,
      garden: 'hedge',
      lower: [
        [0.153, 1.648, 2],
        [0.52, 0.71, 1],
        [0.804, 1.957, 3],
      ],
      upperWindows: [
        [0.155, 1.432, 2],
        [0.515, 1.246, 2],
        [0.817, 1.523, 2],
      ],
      homes: [
        ['w869928366', 'R', { paint: '#605046', garden: 'beds' }],
        ['w869928365', 'L', { paint: '#d3caba', wall: 'gault:#c4a281', ridge: 7.533 }],
      ],
    },
    {
      type: 'flushRow',
      ...common,
      ...tall,
      eaves: 7.021,
      ridge: 9.076,
      upper: 'plank:#836d58',
      split: 5.32,
      garden: 'hedge',
      homes: [
        ['w869928364', 'R', { paint: '#44545d' }],
        ['w869928363', 'L', { paint: '#834734', garden: 'beds' }],
      ],
    },
  ],
} satisfies StreetStudy
