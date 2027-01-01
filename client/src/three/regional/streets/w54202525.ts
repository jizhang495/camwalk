import type { StreetStudy } from '../streetStudies'
import { rendered } from '../galfridRoad'
import { slab } from '../stanesfieldRoad'
import { chalk, paving, red } from '../whitehillRoad'

// North Rawlyn Road. The council works list identifies birches
// and cherries on the verge without giving precise locations.
// https://www.cambridge.gov.uk/media/wptjq1k2/schedule-2569-cambridge-city-council.pdf#page=181
export default {
  surface: 'asphalt:#8a8681',
  tarmac: true,
  homes: [
    // The April 2024 view and brochure at 41 supersede the 2009
    // advert at 43 on the dividing fence. Keep the corner entrance
    // on the short frontage facing Rawlyn Court.
    // https://www.rightmove.co.uk/house-prices/details/36c766a0-7309-46e5-8b57-9933c97f46a8
    // https://media.rightmove.co.uk/14k/13921/147028535/13921_32882423_DOC_00_0000.pdf
    // https://www.rightmove.co.uk/house-prices/details/2014da95-0d79-41f7-8b67-d3dc9e39ca71
    {
      ...rendered,
      edge: 1,
      depth: 8.2,
      homes: [
        [
          'w169584632',
          'L',
          { wall: 'render:#f2f2ed', doorStyle: 'sunburst', paint: '#33393c', drive: 'full', paving: 'gravel' },
        ],
        [
          'w430080393',
          'R',
          {
            wall: 'render:#ede8d9',
            door: 1.55,
            paint: '#455f82',
            plot: 1.47,
            add: [
              {
                at: [6.01, 7.3, 2.12, 5.48],
                wing: {
                  eaves: 2.32,
                  roof: 'flat',
                  paint: '#445d78',
                  walls: { front: { door: 0.5 }, left: {}, right: {} },
                },
              },
              {
                at: [7.3, 9.28, 4.69, 7.54],
                wing: { eaves: 2.43, roof: 'flat', walls: { front: {}, left: {}, right: {} } },
              },
            ],
          },
        ],
      ],
    },
    // The short window in the return is visible from the drive at 41.
    // The adjoining three pairs share their roof depth and eaves.
    {
      ...rendered,
      edge: 1,
      depth: 8.43,
      plinth: 'painted:#63544d',
      homes: [
        ['w169584660', 'L', { garden: 'wall', drive: 'front', paint: '#526349' }],
        [
          'w430080354',
          'R',
          {
            paint: chalk,
            garden: 'open',
            add: [
              {
                at: [6.11, 8.92, -0.17, 4.62],
                wing: {
                  eaves: 2.59,
                  roof: 'flat',
                  wall: 'render:#efede5',
                  walls: { front: { door: 0.255, lower: [[0.721, 0.61, 1, 2.21, 0.86]] }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
      ],
    },
    // In the May 2018 advert a brick ring frames the circular light at
    // 35. The smaller adjacent door has a separate return and pitch.
    // https://www.rightmove.co.uk/house-prices/details/d4167d0c-1240-467d-840b-7f05eba7d6d7
    {
      ...rendered,
      edge: 1,
      depth: 8.41,
      eaves: 5.01,
      ridge: 7.58,
      wall: 'render:#ead7af',
      plinth: 'painted:#554638',
      homes: [
        [
          'w169584642',
          'L',
          { door: 1.47, paint: '#663d29', lower: [[0.661, 2.02, 3, 2.23, 1.94]], drive: 'front' },
        ],
        [
          'w430080331',
          'R',
          {
            door: 2.04,
            doorStyle: 'none',
            porch: 'none',
            paint: chalk,
            lower: [[0.722, 1.15, 2]],
            drive: 'front',
            paving: 'block',
            add: [
              {
                at: [2.98, 5.7, -1.6, 0.04],
                wing: {
                  roof: 'hip',
                  eaves: 2.49,
                  ridge: 3.12,
                  trim: chalk,
                  cover: 'concrete:#675447',
                  walls: { front: { door: 0.339 }, left: {}, right: {} },
                },
              },
              {
                at: [5.69, 8.51, -0.93, 5.76],
                wing: {
                  roof: 'hip',
                  eaves: 2.43,
                  ridge: 3.05,
                  trim: chalk,
                  walls: { front: { door: 0.22, lower: [[0.639, 1.01, 2, 2.15, 1.14]] }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      ...rendered,
      edge: 1,
      depth: 8.25,
      homes: [
        ['w169584657', 'L', { drive: 'front', paint: '#8b4033', garden: 'wall' }],
        ['w430080299', 'R', { garden: 'hedge', paint: chalk }],
      ],
    },
    // 25 and 27. This March 2018 view predates the application for
    // another house in the end garden. A transaction in March 2025
    // supports a subsequent change. The final outline is unconfirmed.
    // https://www.rightmove.co.uk/house-prices/details/5393da83-b2a1-4239-88dd-7e0c38e4e904
    // https://democracy.cambridge.gov.uk/documents/s62788/22-05590-FUL%2025%20Rawlyn%20Road%20Report.pdf
    // https://www.plottr.co.uk/application/cambridge/23-04384-s73
    // https://housemetric.co.uk/30863482/CB5-8NL/25a%2BRawlyn%2BRoad
    {
      ...slab,
      edge: 1,
      depth: 8.27,
      eaves: 5.04,
      ridge: 7.43,
      wall: red,
      door: 1.46,
      doorStyle: 'fan',
      porch: 'lean',
      hood: 'plain:#734736',
      upperWindows: [
        [0.241, 1.08, 2],
        [0.536, 1.03, 2],
        [0.826, 1.04, 2],
      ],
      bins: false,
      homes: [
        ['w169584640', 'L', { door: 1.57, porchFoot: 'both', drive: 'front', paint: '#5b4738' }],
        [
          'w430080246',
          'R',
          {
            ...paving,
            paint: chalk,
            add: [
              {
                at: [6.21, 8.58, 0.81, 4.29],
                wing: {
                  roof: 'flat',
                  eaves: 2.47,
                  paint: '#35548b',
                  wall: 'board:#e4dfd9',
                  walls: { front: { door: 0.36 }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
      ],
    },
    // Across the road the July 2011 view shows one of two hipped
    // pairs. The end room at 32 projects over a red step.
    // https://www.rightmove.co.uk/house-prices/details/df26f4d0-9ebb-450b-aca3-95d9dcf22c50
    {
      ...rendered,
      edge: 3,
      roof: 'hip',
      depth: 8.2,
      ridge: 7.36,
      homes: [
        [
          'w430080318',
          'L',
          { wall: 'render:#e1d2ae', paint: '#5b3a31', garden: 'open', drive: 'full', paving: 'concrete' },
        ],
        [
          'w169584641',
          'R',
          {
            drive: 'full',
            paving: 'flags',
            paint: chalk,
            doorStyle: 'none',
            door: 1.37,
            porch: 'none',
            stepColour: '#9d4332',
            add: [
              {
                at: [4.02, 6.42, -1.7, 0.04],
                wing: {
                  roof: 'lean',
                  eaves: 2.42,
                  ridge: 3.29,
                  trim: chalk,
                  walls: { front: { door: 0.43 }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
        [
          'w430080292',
          'L',
          { depth: 8.32, drive: 'front', door: 1.45, paint: chalk, wall: 'render:#d7e3db', garden: 'wall' },
        ],
        ['w169584638', 'R', { depth: 8.32, drive: 'front', paint: '#586858', garden: 'picket' }],
      ],
    },
  ],
} satisfies StreetStudy
