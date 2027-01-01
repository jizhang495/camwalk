import type { StreetStudy } from '../streetStudies'

// Alex Wood Road, Nos. 151–157. The left member of each pair is the
// lower number as seen from the northern path. Surveyed steps in plan
// put No. 155 over four metres behind the corner of No. 153.
// https://www.rightmove.co.uk/house-prices/cb4/alex-wood-road.html
export default {
  homes: [
    {
      type: 'postWarSemi',
      edge: 1,
      eaves: 4.95,
      ridge: 7.06,
      wall: 'gault:#c9a877',
      upper: 'render:#dedacb',
      split: 2.33,
      sides: 'gault:#b08e64',
      cover: 'concrete:#57534b',
      gutter: '#393934',
      trim: '#655f51',
      sill: '#9d543d',
      stack: 'door',
      stackIn: 3.25,
      stackWall: 'brick:#764437',
      pots: 1,
      door: 1.13,
      doorStyle: 'panel',
      sideLight: true,
      paint: '#eeeae1',
      porch: 'hood',
      porchSize: [2.17, 0.5],
      hood: '#8a8170',
      lower: [[0.667, 1.54, 2]],
      upperWindows: [
        [0.283, 1.03, 1],
        [0.704, 1.03, 1],
      ],
      glazing: 'plain',
      heads: [2.19, 4.69],
      tall: [1.38, 1.02],
      garden: 'open',
      drive: 'full',
      paving: 'block',
      bins: false,
      crossing: 3.25,
      screen: false,
      homes: [
        [
          'w136399576',
          'R',
          {
            footway: 7.61,
            gutter: '#dad8d0',
            upper: 'render:#e1e0dc',
            porch: 'none',
            doorStyle: 'none',
            door: 2.78,
            add: [
              {
                at: [4.26, 6.72, -1.21, 0],
                wing: {
                  eaves: 2.38,
                  paint: '#ebeae0',
                  wall: 'plank:#914032',
                  trim: '#f2efdc',
                  walls: { front: { door: 0.31, lower: [[0.735, 0.93, 1]] } },
                },
              },
            ],
          },
        ],
        [
          'w1350943632',
          'L',
          {
            footway: 7.69,
            fences: [['wall', [0, -3.57], [0, -0.26], 0.58, '#95523f']],
          },
        ],
        [
          'w136399577',
          'R',
          {
            footway: 7.66,
            wall: 'gault:#bc9b6c',
            upper: 'render:#d6c19e',
            porch: 'lean',
            porchSize: [2.18, 0.94],
            porchFoot: 'both',
            hood: 'concrete:#62574b',
            paving: 'tarmac',
            upperWindows: [
              [0.248, 1.24, 2],
              [0.751, 1.34, 2],
            ],
          },
        ],
        [
          'w1350943631',
          'L',
          {
            footway: 8.43,
            wall: 'gault:#b6966b',
            upper: 'render:#ddc7aa',
            drive: 'front',
            garden: 'open',
            paint: '#715044',
            paving: 'concrete',
            upperWindows: [
              [0.254, 1.24, 2],
              [0.754, 1.34, 2],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
