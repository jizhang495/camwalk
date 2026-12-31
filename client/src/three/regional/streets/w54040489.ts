import type { StreetStudy } from '../streetStudies'

// South Mill Road, Cockburn Street to Hope Street. Walk east from the
// raised shop line to the narrow way into the yard. Front edges retain
// the two steps towards the street. Plots and levels at 774e0cc2a, EA
// 2022 composite. Heights beside each passage inferred at w133151961
// and w133144750. Shop colours and stock are illustrative, see also
// https://capturingcambridge.org/wp-content/uploads/2015/09/186_Mill_Road_2nd_edn.pdf#page=8
// (2015, traditional narrow shopfront). The facing historic shop on
// the west side of the yard entrance has its own Mill Road painter.
export default {
  parade: [
    ['w133151961', { edge: 1, wall: 'stock:#b4a581', heights: [5.86, 7.8], shops: ['charcoal'] }],
    ['w133151984', { edge: 3, wall: 'stock:#bba681', heights: [6.2, 7.7], shops: ['charcoal'] }],
    [
      'w133151951',
      { edge: 3, wall: 'plaster:#e1daca', heights: [6, 7.7], shops: ['tangerine'], casements: true },
    ],
    ['w133151979', { edge: 3, wall: 'stock:#b49f7b', heights: [6.2, 7.7], shops: ['gallery'] }],
    ['w133151953', { edge: 1, wall: 'brick:#ad7961', heights: [5.7, 8.4], shops: ['ink'] }],
    ['w133151958', { edge: 3, wall: 'stock:#b4a07d', heights: [5.7, 8.2], shops: ['ink'] }],
    ['w133146406', { edge: 3, wall: 'stock:#b5a47d', heights: [5.6, 7.8], shops: ['damson'] }],
    ['w133146407', { edge: 1, wall: 'stock:#b19d77', heights: [6, 8], shops: ['bottle'] }],
    ['w133146409', { edge: 5, wall: 'plaster:#e6e1d5', heights: [5.5, 7.6], shops: ['ink', 'ink'] }],
    // The corner grocery spans both numbers with one central pair of doors.
    ['w133146410', { edge: 1, wall: 'plaster:#e3e0d8', heights: [6.3, 7.6], shops: ['pine'], casements: true }],
  ],
  homes: [
    {
      type: 'shopRow',
      road: 'w143755556',
      outrigger: false,
      doorStyle: 'none',
      homes: [
        [
          'w133144750',
          'L',
          {
            edge: 2,
            eaves: 5.8,
            ridge: 8.07,
            depth: 10.8,
            wall: 'gault:#b7a481',
            shop: { paint: '#4b4745', door: 'middle', stall: 0.53 },
            panes: [2, 1],
            rear: [
              [6.7, [4.75, 6.02, 'gable']],
              [9, 3.02],
            ],
            walls: {
              right: {
                upper: [
                  [0.27, 0.92, 1],
                  [0.73, 0.92, 1],
                ],
              },
            },
          },
        ],
        [
          'w133144746',
          'R',
          {
            edge: 5,
            eaves: 6,
            ridge: 7.7,
            depth: 9.02,
            coat: 'painted:#ded8ce',
            // John Sutton, 20 December 2023. https://www.geograph.org.uk/photo/7673927
            shop: {
              paint: '#e0e0d8',
              fascia: '#e9e8e1',
              ink: '#292b30',
              text: 'Arthur Rank Hospice Charity',
              door: 'right',
              round: 2.68,
              awning: '#687355',
            },
            upperWindows: [
              [0.26, 1.28, 2],
              [0.73, 1.28, 2],
            ],
            walls: {
              right: {
                lower: [[0.76, 1.15, 1]],
                upper: [
                  [0.28, 0.91, 1],
                  [0.71, 1.08, 1],
                ],
              },
            },
            rear: [
              [
                10,
                {
                  eaves: 5.12,
                  ridge: 6.54,
                  roof: 'gable',
                  walls: {
                    right: {
                      upper: [
                        [0.26, 0.96, 1],
                        [0.72, 0.96, 1],
                      ],
                      lower: [[0.72, 0.96, 1]],
                      door: 0.25,
                    },
                  },
                },
              ],
              [11, 2.95],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
