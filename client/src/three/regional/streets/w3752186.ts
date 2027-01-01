import type { StreetStudy } from '../streetStudies'
import { rendered } from '../galfridRoad'
import { chalkPair, garage, store } from '../raysonWay'
import { chalk } from '../whitehillRoad'

// Rawlyn Close, D07 B415 and B423. A run of transverse end walls on
// the north, hipped pairs across the road. Heights and positions of
// low extensions use the 11 December 2019 EA 1 m survey, P_10771.
// The numbered views describe the photographed side. The colours of
// unseen doors, garden edges and rear joinery are group estimates.
export default {
  surface: 'asphalt:#8a8681',
  tarmac: true,
  footway: 3.02,
  // The verge in the 2015 view is interrupted at drives and gates.
  verges: [
    [0, -1, 9.96, 16.05],
    [0, -1, 27.08, 34.66],
    [0, -1, 39.25, 42.12],
    [0, -1, 46.08, 51.33],
    [0, -1, 54.15, 56.01],
    [0, -1, 64.59, 69.03],
    [0, -1, 79.43, 87.71],
    [0, 1, 9.61, 15.04],
    [0, 1, 28.04, 40.17],
    [0, 1, 49.38, 52.11],
    [0, 1, 54.89, 57.64],
    [0, 1, 63.31, 67.12],
    [0, 1, 72.01, 76.87],
    [0, 1, 80.44, 84.12],
  ],
  parking: [[0, 43.37, -1.85, 3]],
  homes: [
    // 1–15. The ends, upper pairs of lights and the narrow drives
    // correspond to the April 2016, November 2022 and October 2009
    // views of 1, 5 and 15. The old end garden at 15 abuts works to
    // the east. Do not assume the new buildings are complete.
    // https://www.rightmove.co.uk/house-prices/details/0268fadb-8c81-4546-9fa2-89b02b0679ed
    // https://www.rightmove.co.uk/house-prices/details/b7899d8c-a015-43d7-a2ec-04d2cdb724f2
    // https://www.rightmove.co.uk/house-prices/details/712e7311-7e30-44dd-9a31-c1263ffda4eb
    // https://www.ip-cambridge.co.uk/development/east-barnwell/
    // The later approval at 1 covers rear work, not a side extension.
    // https://planindex.co.uk/planning-applications/cambridge/20-03284-hful
    {
      ...rendered,
      edge: 0,
      depth: 8.54,
      eaves: 5.21,
      ridge: 7.54,
      roof: 'gable',
      cover: 'concrete:#716454',
      trim: '#dfdace',
      gutter: '#3b3530',
      pipe: '#4a4439',
      porchSize: [1.86, 0.72],
      hood: '#c9c1af',
      drive: 'front',
      paving: 'concrete',
      lower: [[0.688, 2.13, 3, 2.25, 1.63]],
      upperWindows: [
        [0.257, 1.1, 2, 4.8, 1.22],
        [0.687, 2.01, 3, 4.8, 1.18],
      ],
      stackWall: 'render:#beb5a5',
      stackLong: 0.78,
      stackHigh: 0.91,
      pots: 2,
      homes: [
        [
          'w169584662',
          'L',
          { wall: 'dash:#f2f1ec', pipe: '#8c4631', road: 'w3752187', drive: 'none', paint: '#47616c' },
        ],
        ['w430080278', 'R', { drive: 'none', paint: chalk, plot: 5.54 }],
        // The entrance at 5 turns in under the common garage slab.
        // The low projecting room has a broad two-pane window.
        [
          'w169584631',
          'L',
          {
            depth: 8.74,
            wall: 'render:#eae5d5',
            paint: chalk,
            doorStyle: 'none',
            porch: 'none',
            drive: 'side',
            add: [
              {
                at: [-2.64, 0.27, -0.29, 6.72],
                wing: {
                  roof: 'flat',
                  eaves: 2.56,
                  garage: true,
                  paint: '#8d422a',
                  trim: '#cfc8b9',
                  walls: { left: {}, right: {} },
                },
              },
              {
                at: [0.26, 2.63, -1.69, 0.04],
                wing: {
                  roof: 'flat',
                  eaves: 2.57,
                  wall: 'render:#e9e6dd',
                  trim: '#cbc5b4',
                  paint: chalk,
                  walls: { left: { door: 0.51 }, right: {}, front: { lower: [[0.61, 1.05, 1, 2.19, 1.64]] } },
                },
              },
            ],
          },
        ],
        [
          'w430080493',
          'R',
          { depth: 8.74, wall: 'render:#efebdb', garden: 'hedge', paint: '#687961', drive: 'none' },
        ],
        [
          'w169584646',
          'L',
          { depth: 8.57, paint: '#354e6a', garden: 'wall', ...store(-2.54, 0.02, '#435663') },
        ],
        ['w430080031', 'R', { depth: 8.57, paint: chalk, drive: 'side', ...garage(6.08, 8.86, '#605745') }],
        [
          'w169584621',
          'L',
          {
            depth: 8.33,
            garden: 'hedge',
            drive: 'none',
            paint: chalk,
            upperWindows: [
              [0.256, 0.94, 1],
              [0.674, 1.74, 2],
            ],
          },
        ],
        [
          'w430080118',
          'R',
          {
            depth: 8.33,
            wall: 'render:#efece5',
            paint: '#70412a',
            garden: 'privet',
            leaves: '#739049',
            lower: [[0.684, 2.15, 3, 2.23, 1.73]],
            porchFoot: 'both',
            porchPaint: chalk,
            ...store(6.17, 8.54, '#853231'),
          },
        ],
      ],
    },
    // 2–16. Number 4 is visible on the brown door. The black double
    // garage, side light and flat slab are shown before any proposed
    // single-storey extension in application 26/00546/HFUL.
    // https://www.onthemarket.com/details/16306114/
    // https://plota.co.uk/application/28eihqiy
    // The June 2015 view from near number 10 gives the spacing of
    // hipped pairs and verge trees. A September 2022 view supersedes
    // it for the porch and low entrance beside number 14.
    // https://www.rightmove.co.uk/house-prices/details/b16755a5-f39d-4e6b-9596-9137766ffed8
    // https://www.rightmove.co.uk/house-prices/details/6fd5df92-b6bb-4edd-973b-82d18b0781d4
    {
      ...chalkPair,
      edge: 2,
      depth: 8.03,
      eaves: 5.22,
      ridge: 7.41,
      porchSize: [1.96, 0.79],
      hood: '#ded1b5',
      pipe: '#4c4336',
      lower: [[0.69, 2.08, 3, 2.23, 1.73]],
      upperWindows: [
        [0.271, 1.07, 1, 4.84, 1.19],
        [0.69, 2.01, 3, 4.84, 1.23],
      ],
      stackWall: 'brick:#9d785e',
      stackHigh: 0.88,
      homes: [
        ['w169584651', 'R', { wall: 'render:#e0d4a6', paint: chalk, drive: 'none', door: 1.77 }],
        [
          'w430080372',
          'L',
          {
            wall: 'render:#ebdfb6',
            door: 1.86,
            paint: '#602e22',
            doorStyle: 'half',
            drive: 'side',
            paving: 'tarmac',
            ...garage(-2.71, 0.02, '#232625'),
          },
        ],
        [
          'w169584639',
          'R',
          {
            depth: 8.42,
            wall: 'render:#dfd2ae',
            garden: 'picket',
            pickets: '#75644e',
            drive: 'none',
            paint: chalk,
            ...store(6.1, 8.31, '#406452'),
          },
        ],
        [
          'w430080542',
          'L',
          {
            depth: 8.42,
            wall: 'render:#e9ddb9',
            garden: 'picket',
            pickets: '#85563b',
            drive: 'none',
            porch: 'lean',
            hood: 'concrete:#685e53',
            paint: chalk,
            doorStyle: 'tall',
            ...store(-2.52, 0.02, '#604338'),
          },
        ],
        [
          'w169584666',
          'R',
          {
            depth: 8.08,
            wall: 'render:#efeee6',
            paint: '#364b3a',
            drive: 'none',
            garden: 'picket',
            pickets: '#765646',
            ...store(6.17, 8.76, '#496c52'),
          },
        ],
        [
          'w430080059',
          'L',
          {
            depth: 8.08,
            wall: 'render:#e8e4d3',
            garden: 'hedge',
            paint: chalk,
            drive: 'none',
            ...store(-1.99, 0.03, '#3c5246'),
          },
        ],
        [
          'w169584654',
          'R',
          {
            depth: 8.34,
            wall: 'render:#eee6d3',
            paint: '#8a302c',
            porch: 'none',
            doorStyle: 'none',
            add: [
              {
                at: [3.56, 5.52, -1.47, 0.04],
                wing: {
                  roof: 'lean',
                  eaves: 2.48,
                  ridge: 3.22,
                  cover: 'concrete:#745743',
                  paint: '#872d29',
                  walls: { front: { lower: [[0.5, 1.25, 1, 2.12, 1.08]] }, left: {}, right: { door: 0.5 } },
                },
              },
              {
                at: [6.5, 9.26, 0.09, 7.25],
                wing: {
                  roof: 'flat',
                  eaves: 2.57,
                  paint: chalk,
                  trim: '#785541',
                  walls: { front: { door: 0.219, lower: [[0.697, 1.42, 2, 2.2, 1.21]] }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
        [
          'w430080135',
          'L',
          {
            depth: 8.34,
            wall: 'render:#ede4ce',
            drive: 'none',
            paint: '#486991',
            ...store(-2.42, 0.03, '#8b7959'),
          },
        ],
      ],
    },
    // 18 and 20 share a broader hipped roof and the 2019 surface
    // still shows the step back from the previous four pairs. Their
    // household divisions and brick appear less clearly beyond 14.
    {
      ...chalkPair,
      edge: 2,
      depth: 8.23,
      eaves: 5.24,
      ridge: 7.47,
      wall: 'brick:#bc7652:#cf9170:0.39',
      door: 2.11,
      lower: [[0.69, 2.76, 3, 2.26, 1.83]],
      upperWindows: [
        [0.25, 1.08, 2],
        [0.524, 1.3, 2],
        [0.789, 1.26, 2],
      ],
      road: 'w3752179',
      drive: 'none',
      homes: [
        ['w169584655', 'R', { paint: chalk, garden: 'hedge' }],
        ['w430080183', 'L', { paint: '#4e5947', garden: 'open' }],
      ],
    },
  ],
} satisfies StreetStudy
