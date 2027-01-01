import type { StreetStudy } from '../streetStudies'
import { casements } from '../galfridRoad'
import { slab, utility } from '../stanesfieldRoad'
import { chalk, paving, red, store } from '../whitehillRoad'

// Galfrid Road. The grass on the western side is deep by the corner
// with Thorleye Road. The shorter opposite frontages back onto the
// school site. School and residential access remain private.
// https://www.cambridge.gov.uk/media/wptjq1k2/schedule-2569-cambridge-city-council.pdf#page=155
// John Sutton, 26 June 2020, looking south from the east footway.
// https://www.geograph.org.uk/photo/6518384
// The short verge in front of 3 ends before the entrance. Both
// sides widen into flat crossings at the driveways.
export default {
  surface: 'asphalt:#888781',
  tarmac: true,
  footway: 2.55,
  verges: [
    [0, -1, 43.12, 51.41],
    [0, 1, 18.6, 30.96],
    [0, 1, 49.93, 53.37],
    [0, 1, 69.29, 72.28],
    [0, -1, 77.81, 84.47],
    [0, 1, 103.63, 106.83],
  ],
  posts: [[0, 1, 51.53, 'lamp', 0.29, 4.78]],
  homes: [
    // The 2004 report describes two doors facing Galfrid Road. A later
    // site plan shows 1a and 1b, and the scan records one shallow ridge.
    // Use the visible plot widths. Openings, colour and division estimated.
    // https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20041125/Agenda/Item%206.4%20-%20Land%20adjacent%20to%2044%20Thorleye%20Road%2C%20Cambridge%2C%20CB5%208NF.pdf
    // https://democracy.cambridge.gov.uk/documents/s2658/10-0763-FUL%20report.pdf#page=6
    {
      ...slab,
      edge: 3,
      depth: 5.36,
      eaves: 4.87,
      ridge: 6.55,
      stack: 'none',
      wall: 'brick:#bf9165:#9d7450:0.35',
      cover: 'concrete:#5a5048',
      porch: 'lean',
      hood: 'plain:#735544',
      porchSize: [1.89, 0.62],
      bins: false,
      door: 2.78,
      lower: [
        [0.104, 1.14, 2],
        [0.57, 1.76, 3],
        [0.822, 1.38, 2],
      ],
      upperWindows: [
        [0.114, 1.23, 2],
        [0.311, 1.06, 2],
        [0.57, 1.68, 3],
        [0.822, 1.37, 2],
      ],
      homes: [['w168712157', 'LR', { each: { 0: { paint: '#41604d' }, 1: { paint: '#354859' } } }]],
    },
    // The garage and the upper side window at 6 are visible beyond 4.
    // The photograph in the October 2025 advert dates to 15 June 2023.
    // The report at 2 identifies an existing L-shaped rear extension.
    // https://www.rightmove.co.uk/house-prices/details/053d6015-59bb-43cd-bd7d-8de5d6795e43
    // https://democracy.cambridge.gov.uk/documents/s62407/21-00526-FUL%202%20Galfrid%20Road.pdf
    {
      ...slab,
      edge: 1,
      depth: 8.24,
      eaves: 5.06,
      ridge: 7.43,
      door: 2.99,
      wall: 'brick:#c68960:#ddb48d:0.39',
      cover: 'concrete:#686053',
      heads: [2.24, 4.89],
      tall: [1.37, 1.02],
      upperWindows: [
        [0.366, 1.11, 2],
        [0.642, 1.02, 2],
        [0.883, 1.06, 2],
      ],
      lower: [[0.772, 2.04, 3]],
      bins: false,
      homes: [
        [
          'w430080363',
          'L',
          {
            main: [1.34, 9],
            side: false,
            doorStyle: 'sunburst',
            paint: '#8fbcd6',
            porch: 'lean',
            porchSize: [2.24, 0.84],
            hood: 'concrete:#857361',
            drive: 'front',
            paving: 'concrete',
            add: [
              {
                at: [-1.18, 1.35, 0.52, 5.92],
                wing: {
                  eaves: 2.57,
                  roof: 'flat',
                  garage: true,
                  paint: chalk,
                  trim: '#dcd8ce',
                  walls: { left: {}, right: {} },
                },
              },
              { at: [1.23, 3.59, 8.23, 12.15], wing: { roof: 'flat', eaves: 2.59 } },
            ],
          },
        ],
        [
          'w168714069',
          'R',
          {
            main: [0, 6.87],
            side: false,
            wall: 'render:#ede2c9',
            frame: '#3a3c3e',
            upperWindows: [
              [0.377, 0.61, 1],
              [0.674, 0.57, 1],
              [0.881, 0.59, 1],
            ],
            porch: 'none',
            doorStyle: 'none',
            paint: '#3d4b53',
            garden: 'open',
            add: [
              {
                at: [4.09, 6.88, -1.32, 0.02],
                wing: {
                  roof: 'lean',
                  eaves: 2.37,
                  ridge: 3.27,
                  wall: red,
                  walls: { front: { door: 0.435 }, left: {}, right: {} },
                },
              },
              { at: [6.86, 9.76, 2.86, 10.44], wing: { eaves: 2.61, roof: 'flat', wall: 'render:#e1d4bf' } },
              { at: [2.85, 6.86, 8.23, 10.44], wing: { eaves: 2.61, roof: 'flat', wall: 'render:#e1d4bf' } },
            ],
          },
        ],
      ],
    },
    // The survey shows low roofs in the gaps. At 12 the subsequent
    // garage conversion was approved in 2025. The 2026 storage proposal
    // provides no evidence that the new frontage is complete.
    // https://plota.co.uk/application/iaw1x6iw
    // https://planindex.co.uk/planning-applications/cambridge/26-02709-ful
    {
      ...casements,
      edge: 1,
      depth: 8.24,
      homes: [
        // 8 has a white glazed porch, with a low broken wall beside
        // the front path. The hood at 6 is tiled and the door white.
        [
          'w430080533',
          'L',
          { paint: chalk, porch: 'glazed', drive: 'front', paving: 'concrete', add: store(-2.73, 0.02, 0.67) },
        ],
        [
          'w168714085',
          'R',
          {
            paint: chalk,
            doorStyle: 'sunburst',
            drive: 'front',
            paving: 'concrete',
            add: utility(6.12, 10.16, 0.32, 0.74, '#6c4738'),
          },
        ],
        [
          'w430080054',
          'L',
          {
            depth: 8.31,
            paint: '#50473f',
            drive: 'front',
            paving: 'block',
            add: [
              {
                at: [-3.06, 0.02, 0.37, 6.68],
                wing: { roof: 'flat', eaves: 2.76, garage: true, paint: '#dddcd3' },
              },
            ],
          },
        ],
        [
          'w168714080',
          'R',
          { depth: 8.31, paint: chalk, porch: 'glazed', garden: 'hedge', add: store(6.02, 8.28, 0.97) },
        ],
      ],
    },
    // Two slim ground-floor lights, a side landing window and a tiled
    // hood over a green door at 16. Advert dated January 2025.
    // https://www.rightmove.co.uk/house-prices/details/492772fd-549a-4e73-bef3-e0bf8b695ee4
    {
      ...casements,
      edge: 1,
      depth: 8.14,
      homes: [
        [
          'w430080130',
          'L',
          {
            ...paving,
            paint: '#a6b59a',
            stepColour: '#867866',
            add: [
              {
                at: [-3.01, -1.19, 0.48, 4.93],
                wing: { roof: 'flat', eaves: 2.53, wall: red, walls: { front: {}, left: {}, right: {} } },
              },
              {
                at: [-1.19, 0.02, 1.13, 3.72],
                wing: {
                  roof: 'flat',
                  eaves: 2.43,
                  paint: '#824838',
                  wall: red,
                  walls: { front: { door: 0.49 }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
        ['w168714089', 'R', { paint: chalk, porch: 'hood', hood: '#b6ad9b', add: store(6.22, 8.45, 0.77) }],
        [
          'w430080180',
          'L',
          { depth: 8.47, paint: chalk, garden: 'hedge', drive: 'front', add: utility(-2.52, 0.02, 0.68, 0.31) },
        ],
        [
          'w168714087',
          'R',
          { depth: 8.47, paint: '#374753', drive: 'front', paving: 'gravel', add: store(6.21, 8.42, 0.62) },
        ],
      ],
    },
    // Narrower pairs opposite. Follow the change in depth, the
    // recurring single-storey links and the reduced front garden.
    {
      ...slab,
      edge: 3,
      depth: 7.81,
      ridge: 7.38,
      eaves: 5.04,
      homes: [
        ['w168712152', 'L', { paint: chalk, drive: 'front' }],
        ['w430080270', 'R', { paint: '#455246' }],
        [
          'w168712160',
          'L',
          { depth: 7.62, wall: 'render:#e0d8c9', paint: '#724231', garden: 'wall', drive: 'front' },
        ],
        ['w430080487', 'R', { depth: 7.62, paint: chalk, garden: 'picket', add: store(6.82, 9.56, 0.91) }],
        [
          'w168712155',
          'L',
          { depth: 7.57, paint: chalk, garden: 'hedge', add: utility(-2.48, 0.02, 0.68, 0.27) },
        ],
        [
          'w430080026',
          'R',
          { depth: 7.57, drive: 'front', paving: 'gravel', paint: '#344b69', add: store(6.92, 9.23, 0.83) },
        ],
        [
          'w168712159',
          'L',
          { depth: 7.74, drive: 'front', paint: '#58624d', garden: 'picket', add: store(-2.54, 0.02, 0.16) },
        ],
        ['w430080113', 'R', { depth: 7.74, paint: chalk, garden: 'wall' }],
        ['w168712154', 'L', { depth: 8.01, paint: '#513d34', garden: 'hedge', plot: 3.96 }],
        ['w430080160', 'R', { depth: 8.01, paint: chalk, garden: 'open', plot: 2.51 }],
        ['w168712158', 'L', { depth: 7.92, paint: '#305e6b', porch: 'lean', garden: 'picket' }],
        ['w430080208', 'R', { depth: 7.92, paint: chalk, garden: 'open' }],
      ],
    },
  ],
} satisfies StreetStudy
