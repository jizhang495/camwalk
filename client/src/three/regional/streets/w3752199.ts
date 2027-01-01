import type { StreetStudy } from '../streetStudies'
import { slab, utility } from '../stanesfieldRoad'
import { broad, chalk, paving, red, store } from '../whitehillRoad'

// The tree schedule also identifies established planting in the
// broad grass splays beside 25 and 27 Thorleye Road.
// https://www.cambridge.gov.uk/media/wptjq1k2/schedule-2569-cambridge-city-council.pdf
export default {
  surface: 'asphalt:#8b8985',
  tarmac: true,
  homes: [
    // The wide western pairs opposite the mouth of Gerard Close
    // share a central stack. The March 2007 photo of 1 shows the
    // roof over the garage and the taller part of No 3. Other doors
    // and the link between these houses are less certain.
    // https://www.rightmove.co.uk/house-prices/details/05747704-658d-4f03-a2a7-8c617225ec11
    {
      ...broad,
      edge: 1,
      depth: 8.31,
      eaves: 5.17,
      ridge: 7.39,
      drive: 'none',
      door: 3.66,
      upperWindows: [
        [0.224, 1.09, 2],
        [0.486, 0.98, 2],
        [0.787, 1.6, 2],
      ],
      homes: [
        [
          'w168707202',
          'L',
          {
            ...paving,
            paint: '#365493',
            doorStyle: 'none',
            porch: 'none',
            lower: [],
            add: [
              {
                at: [0.04, 7.69, -2.17, 0.03],
                wing: {
                  roof: 'lean',
                  eaves: 2.36,
                  ridge: 3.01,
                  trim: chalk,
                  paint: '#344d82',
                  wall: red,
                  walls: {
                    front: {
                      door: 0.456,
                      lower: [
                        [0.195, 2.31, 0],
                        [0.761, 2.12, 3, 2.21, 1.29],
                      ],
                    },
                    left: {},
                  },
                },
              },
            ],
          },
        ],
        ['w430080272', 'R', { paint: chalk, porchSize: [1.75, 0.88], garden: 'open', drive: 'front' }],
      ],
    },
    // The tall rear returns at No 2 and the lower room next to the
    // east wall are estimates from P_10771, 11 December 2019.
    {
      ...broad,
      edge: 3,
      depth: 8.65,
      eaves: 5.09,
      ridge: 7.36,
      homes: [
        ['w430080365', 'L', { garden: 'picket', drive: 'none', paint: '#53423d' }],
        [
          'w168707200',
          'R',
          {
            garden: 'open',
            drive: 'front',
            paint: chalk,
            add: [
              {
                at: [4.99, 8, 8.65, 10.82],
                wing: { roof: 'gable', eaves: 5.15, ridge: 6.56, walls: { right: {} } },
              },
            ],
          },
        ],
      ],
    },
    {
      ...broad,
      edge: 1,
      depth: 8.51,
      eaves: 5.12,
      ridge: 7.37,
      homes: [
        ['w168707205', 'L', { garden: 'hedge', drive: 'none', paint: '#504941' }],
        ['w430080488', 'R', { garden: 'open', drive: 'front', paving: 'gravel', paint: chalk }],
      ],
    },
    // The oblique photograph looking across the close places the
    // four homes and the link to 14 in relation to the junction.
    // The smaller photograph at No 8 gives the dark casements and
    // projecting porch. The precise party line at 10 is uncertain.
    // https://street.co.uk/platform/properties/bdc28b79-218c-400c-8e16-509c9fcd289b
    // https://www.rightmove.co.uk/house-prices/details/e4419026-f243-48fe-b4db-043fbcba4797
    // https://www.onthemarket.com/details/20153069/
    {
      ...slab,
      edge: 3,
      depth: 8.55,
      eaves: 5.04,
      ridge: 7.29,
      stackHigh: 0.94,
      wall: 'brick:#ad7256:#945f46:0.37',
      cover: 'concrete:#5f554c',
      homes: [
        [
          'w430080055',
          'L',
          {
            paint: chalk,
            garden: 'picket',
            drive: 'none',
            add: utility(-2.47, 0.02, 0.72, undefined, '#524339'),
          },
        ],
        [
          'w430080005',
          'R',
          {
            paint: '#563c2b',
            trim: '#533e30',
            frame: '#573828',
            drive: 'none',
            cover: 'concrete:#64554c',
            door: 4.21,
            upperWindows: [
              [0.28, 1.64, 3],
              [0.592, 0.61, 1],
              [0.81, 0.63, 1],
            ],
            bay: {
              shape: 'square',
              wide: 2.27,
              out: 0.74,
              lights: 3,
              at: 0.28,
              storeys: 1,
              top: 'hood',
              base: red,
            },
            lower: [],
            garden: 'hedge',
          },
        ],
        [
          'w430080535',
          'L',
          {
            ...paving,
            paving: 'concrete',
            paint: '#51332b',
            frame: '#5a3f30',
            upperWindows: [
              [0.161, 0.96, 2],
              [0.465, 1.04, 2],
              [0.826, 1.92, 3],
            ],
            door: 1.7,
            doorStyle: 'none',
            porch: 'none',
            lower: [
              [0.521, 0.82],
              [0.829, 1.87, 2],
            ],
            storePaint: '#654336',
            add: [
              {
                at: [0.27, 2.74, -1.11, 0.03],
                wing: {
                  roof: 'lean',
                  eaves: 2.39,
                  ridge: 2.87,
                  wall: 'brick:#774738',
                  trim: '#5a3529',
                  paint: '#57382f',
                  walls: {
                    front: {
                      door: 0.526,
                      lower: [
                        [0.186, 0.51, 1, 2.16, 1.27],
                        [0.842, 0.53, 1, 2.16, 1.28],
                      ],
                    },
                  },
                },
              },
            ],
          },
        ],
        [
          'w168707220',
          'R',
          { drive: 'front', paving: 'concrete', paint: '#433729', garden: 'open', add: store(6.54, 8.71) },
        ],
      ],
    },
    // The September 2026 sale supersedes the 2006 view for the door
    // colour and paving. Both show the low range and two brackets.
    // https://www.onthemarket.com/details/20153069/
    // https://www.rightmove.co.uk/house-prices/details/e5c20eee-104e-4f9b-a360-1cb55a4e9a11
    {
      ...slab,
      edge: 3,
      depth: 8.19,
      eaves: 5.07,
      ridge: 7.52,
      wall: 'brick:#af7050:#c89369:0.37',
      homes: [
        ['w430080131', 'L', { garden: 'hedge', door: 1.52, paint: '#60564c', porchPaint: chalk }],
        [
          'w168707213',
          'R',
          {
            ...paving,
            door: 1.51,
            doorStyle: 'fan',
            paint: '#ac3b2e',
            porch: 'lean',
            porchPaint: '#51372c',
            hood: 'concrete:#67463b',
            porchSize: [1.94, 0.68],
            lower: [[0.738, 2.09, 3]],
            glazing: 'top',
            add: utility(6.32, 9.06, 0.218, 0.735, '#67462e'),
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
