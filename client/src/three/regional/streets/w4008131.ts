import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Camside, the corner and two lines facing the pedestrian path. The
// conspicuous step between w135697410 and w135697404 is visible in
// https://www.onthemarket.com/details/16132401/. On the 1 m EA tile
// TL4555 the supposed flat roofs rise about 0.9 m over half the span.
// Keep the path clear of drives and face the houses into the green.
const stock = 'gault:#b19b74'
const chalk = '#eeede7'
const tiled = {
  eaves: 5.51,
  ridge: 6.39,
  overhang: 0.14,
  cover: 'concrete:#555047',
  crest: '#625e53',
  wall: stock,
  upper: 'tile:#504940',
  sides: stock,
  split: 2.72,
  band: 'board:#353433',
  bandAt: [2.61],
  bandHigh: 0.143,
  bandOn: 'front',
  trim: chalk,
  gutter: '#bfbeb7',
  pipe: '#d3cfbf',
  heads: [2.27, 5.11],
  tall: [1.34, 1.43],
  lower: [[0.62, 1.84, 2]],
  upperWindows: [
    [0.244, 1.25, 2],
    [0.73, 1.26, 2],
  ],
  glazing: 'top',
  door: 1.17,
  doorStyle: 'half',
  porch: 'glazed',
  porchBase: stock,
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  bins: false,
  divider: 'hedge',
  dividerHigh: 0.99,
} satisfies HomeChange

const garage = {
  at: [4.84, 7.48, -1.29, 0],
  wing: { eaves: 2.58, ridge: 3.31, roof: 'lean', garage: true, paint: '#4f3d36' },
} satisfies NonNullable<HomeChange['add']>[number]

export default {
  homes: [
    // The end plots have pitched gables across the shared drive, a
    // projecting garage and three dark framed upper windows. The step
    // at the rear of w135697394 matches the public letting plan.
    {
      type: 'lowSemi',
      edge: 2,
      eaves: 5.6,
      ridge: 8.24,
      depth: 7.76,
      setBack: 1.63,
      rear: false,
      wall: 'gault:#b08c63',
      cover: 'pantile:#5a4438',
      crest: '#654e43',
      trim: '#493936',
      gutter: '#323036',
      pipe: '#3c3637',
      heads: [2.22, 5.27],
      tall: [1.35, 1.28],
      frame: '#4b3029',
      paint: '#5d3a32',
      sill: '#57382f',
      glazing: 'plain',
      door: 3.75,
      porch: 'glazed',
      porchBase: 'gault:#af8b62',
      garden: 'open',
      drive: 'garage',
      paving: 'tarmac',
      bins: false,
      lower: [[0.197, 1.25, 2]],
      upperWindows: [
        [0.204, 1.19, 2],
        [0.486, 1.25, 2],
        [0.824, 1.17, 2],
      ],
      add: [garage],
      homes: [
        ['w135697408', 'L', { stretch: [0.48, -1.77], wall: 'gault:#b59a77' }],
        [
          'w135697414',
          'L',
          { stretch: [0.56, -1.17], setBack: 1.82, walls: { right: { lower: [[0.39, 0.69, 1]] } } },
        ],
        [
          'w135697394',
          'L',
          {
            stretch: [0.64, -1.07],
            setBack: 1.57,
            walls: { right: {} },
            add: [
              garage,
              {
                at: [0, 7.42, 7.76, 11.39],
                wing: {
                  eaves: 2.74,
                  ridge: 3.73,
                  roof: 'lean',
                  walls: {
                    rear: {
                      lower: [
                        [0.29, 2.93, 2, 2.22, 1.98],
                        [0.71, 2.93, 2, 2.22, 1.98],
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
      ],
    },
    // The first bend is tight. Keep both footprints back from the
    // pavement. The one-storey roof in TL4555 rises from 2.9 to 3.9 m
    // and spans about 6.5 m. The pair next door runs level at 2.4 m.
    {
      type: 'lowBungalow',
      edge: 1,
      eaves: 2.88,
      ridge: 3.94,
      setBack: 2.46,
      depth: 6.43,
      rear: false,
      overhang: 0.23,
      wall: stock,
      cover: 'concrete:#534e46',
      crest: '#695e4e',
      lower: [
        [0.193, 2.28, 3],
        [0.716, 1.69, 2],
        [0.889, 0.89, 1],
      ],
      heads: [2.29, 5.1],
      tall: [1.37, 1.2],
      door: 4.74,
      doorStyle: 'half',
      porch: 'canopy',
      porchSize: [1.83, 0.62],
      paint: '#465b53',
      glazing: 'top',
      trim: '#e6e3dd',
      drive: 'none',
      garden: 'open',
      paving: 'flags',
      bins: false,
      homes: [['w135697402', 'L']],
    },
    {
      type: 'garage',
      edge: 1,
      setBack: 1.95,
      depth: 5.46,
      rear: false,
      stretch: [1.2, -1.2],
      eaves: 2.39,
      ridge: 2.39,
      overhang: 0.07,
      cover: 'felt:#656361',
      wall: 'gault:#a68d68',
      paint: '#6f716d',
      garden: 'paved',
      homes: [['w1038236612', 'CC', { each: { 1: { paint: '#777c7d' } } }]],
    },
    {
      type: 'lowSemi',
      ...tiled,
      edge: 3,
      homes: [
        // TL4555 shows daylight at the west end of the mapped
        // rectangle. The actual roof begins about two metres in.
        // Stand the walls behind both arms of the pavement.
        [
          'w135697406',
          'R',
          {
            stretch: [-2.68, 0],
            setBack: 1.33,
            // The rear party corner coincides with w135697412.
            depth: 8.128,
            rear: false,
            door: 1.22,
            lower: [[0.666, 2.47, 3]],
            upperWindows: [
              [0.203, 1.23, 2],
              [0.51, 1.67, 2],
              [0.834, 1.22, 2],
            ],
            upper: 'tile:#675446',
            garden: 'open',
          },
        ],
        ['w135697412', 'L', { porch: 'hood', paint: '#284848', garden: 'beds' }],
        ['w135697395', 'R', { upper: 'tile:#574941', frame: '#e1e0d7' }],
        ['w135697407', 'L', { garden: 'beds', upper: 'tile:#694e3f', paint: '#3c4751' }],
      ],
    },
    {
      type: 'lowSemi',
      ...tiled,
      edge: 0,
      road: 'w135697409',
      homes: [
        ['w135697405', 'L', { upper: 'tile:#504c44', garden: 'beds' }],
        ['w1038236631', 'R', { porch: 'hood', paint: '#314744' }],
        ['w1038236630', 'L', { upper: 'tile:#604c3e' }],
        // The shrub at the shared boundary is in camsideGarden. Leave
        // the approach to the glazed porch open beside the low hedge.
        [
          'w135697410',
          'R',
          { upper: 'tile:#413a34', leaves: '#46542c', fences: [['hedge', [0.13, -3.61], [2.24, -3.65], 0.62]] },
        ],
        ['w135697404', 'L', { wall: 'gault:#b8a37c', paint: '#425144', leaves: '#606c33', flank: 'hedge' }],
      ],
    },
    {
      type: 'lowSemi',
      ...tiled,
      edge: 2,
      road: 'w135697409',
      homes: [
        ['w135697400', 'L', { upper: 'tile:#655448' }],
        ['w135697396', 'R', { paint: '#284642' }],
        ['w135697398', 'L', { upper: 'tile:#554a42', porch: 'canopy', garden: 'beds' }],
        ['w135697401', 'R', { upper: 'tile:#48423b', paint: '#433832' }],
        ['w135697397', 'L', { upper: 'tile:#6e5444', garden: 'beds' }],
      ],
    },
    // At the bend the five higher roofs run across the head of the
    // plots. The short ends face w1038236625, not the carriageway.
    {
      type: 'lowSemi',
      edge: 0,
      road: 'w1038236625',
      eaves: 5.57,
      ridge: 7.26,
      cover: 'pantile:#554941',
      crest: '#5e5144',
      wall: 'gault:#ad9776',
      trim: chalk,
      gutter: '#464543',
      glazing: 'top',
      porch: 'canopy',
      porchSize: [1.79, 0.83],
      doorStyle: 'panel',
      drive: 'none',
      garden: 'open',
      divider: 'beds',
      paving: 'flags',
      lower: [[0.684, 1.83, 2]],
      upperWindows: [
        [0.279, 1.24, 2],
        [0.72, 1.58, 2],
      ],
      homes: [
        ['w135697411', 'R', { paint: '#5d4435' }],
        ['w135697399', 'L', { garden: 'beds', paint: '#30463c' }],
        ['w135697403', 'R', { paint: '#3e464c', wall: 'gault:#b5a07b' }],
        ['w135697413', 'L', { garden: 'beds', paint: '#60473e' }],
        ['w135697415', 'R', { wall: 'gault:#a89375', paint: '#36564f' }],
      ],
    },
    {
      type: 'garage',
      edge: 3,
      eaves: 2.41,
      ridge: 2.41,
      wall: stock,
      cover: 'felt:#595757',
      paint: '#686e6d',
      garden: 'paved',
      homes: [['w1038236624', 'C']],
    },
  ],
} satisfies StreetStudy
