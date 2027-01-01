import type { StreetStudy } from '../streetStudies'
import { slab } from '../stanesfieldRoad'
import { rendered } from '../galfridRoad'
import { chalk } from '../whitehillRoad'

// D07 B429 and B467. At the south end of Galfrid Road two short
// pairs meet beside w32708081. No usable photograph of this court
// was found. Positions and heights come from the 2019 EA surface.
// The short porches, brick and lights follow the neighbouring pairs.
// Retain the existing road surface, path, school boundary and gates.
// https://www.geograph.org.uk/photo/6518384
export default {
  homes: [
    {
      ...slab,
      edge: 3,
      road: 'w32708081',
      depth: 9.28,
      eaves: 5.28,
      ridge: 7.2,
      stack: 'none',
      drive: 'none',
      garden: 'open',
      porchSize: [1.46, 0.44],
      door: 1.55,
      homes: [
        ['w168714088', 'L', { plot: 0.47, paint: '#45605b' }],
        ['w430080172', 'R', { plot: 0.82, paint: '#534536' }],
      ],
    },
    {
      ...slab,
      edge: 2,
      depth: 8.83,
      eaves: 5.27,
      ridge: 7.13,
      stack: 'none',
      drive: 'none',
      garden: 'open',
      door: 1.54,
      homes: [
        ['w168714073', 'L', { plot: 4.67, paint: chalk }],
        ['w430080362', 'R', { plot: 5.08, paint: '#567075' }],
      ],
    },
    // North of the school, the gardens behind 44–48 border the two
    // houses facing Galfrid Road. The numbered views of 48 and 50
    // locate the short stores, the three narrow lights over each
    // door and paired central drainpipe. The western pair is inferred.
    // The older photographs predate the 2019 surface.
    // https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20041125/Agenda/Item%206.4%20-%20Land%20adjacent%20to%2044%20Thorleye%20Road%2C%20Cambridge%2C%20CB5%208NF.pdf#page=6
    // https://www.rightmove.co.uk/house-prices/details/be083264-e78c-4b42-9fe9-c602691ae59b
    // https://www.rightmove.co.uk/house-prices/details/44d1906d-c28a-402d-a6e4-b0fd088dd87e
    {
      ...rendered,
      road: 'w3752195',
      edge: 2,
      depth: 8.33,
      eaves: 5.11,
      ridge: 7.42,
      roof: 'gable',
      cover: 'concrete:#865f4a',
      wall: 'brick:#ae7357:#7c4338:0.36',
      plinth: 'brick:#693c2d',
      gutter: '#654837',
      pipe: '#674b3f',
      garden: 'open',
      drive: 'none',
      lower: [[0.718, 2.29, 3, 2.27, 1.37]],
      upperWindows: [
        [0.249, 1.06, 2, 4.83, 1.02],
        [0.583, 1.07, 2, 4.83, 1.03],
        [0.861, 1.04, 2, 4.83, 1.01],
      ],
      porchSize: [1.88, 0.67],
      door: 1.59,
      pots: 1,
      homes: [
        [
          'w169573073',
          'LR',
          {
            depth: 8.13,
            ridge: 7.38,
            plot: 9.45,
            each: { 0: { paint: '#55493e', garden: 'picket' }, 1: { paint: chalk } },
          },
        ],
        [
          'w169573080',
          'LR',
          {
            plot: 9.37,
            paint: chalk,
            each: {
              0: {
                doorStyle: 'sunburst',
                add: [
                  {
                    at: [-2.53, 0.03, 0.814, 5.34],
                    wing: {
                      roof: 'flat',
                      eaves: 2.46,
                      trim: chalk,
                      walls: {
                        left: {},
                        right: {},
                        front: { lower: [[0.42, 0.62, 2, 2.23, 0.52]], door: 0.774 },
                      },
                    },
                  },
                ],
              },
              1: {
                doorStyle: 'tall',
                add: [
                  {
                    at: [6.48, 8.83, 0.56, 5.14],
                    wing: {
                      roof: 'flat',
                      eaves: 2.49,
                      wall: 'painted:#e2e0d3',
                      trim: '#595046',
                      paint: chalk,
                      walls: { left: {}, right: {}, front: { door: 0.264 } },
                    },
                  },
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
