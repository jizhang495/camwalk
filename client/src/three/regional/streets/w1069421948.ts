import type { StreetStudy } from '../streetStudies'

// Warwick Road where w4076106 reaches the short eastern links. Continue
// its tarmac pavement to w1069421949 at the change of mapped width.
export default {
  tarmac: true,
  // Nos. 20 and 21 Belmore Close face Warwick Road. The archive view of
  // No. 22 shows the boarded upper frontage continuing across the pair.
  // https://www.rightmove.co.uk/house-prices/details/e65ae6e3-f079-4e47-9c2a-7bd08c74d59c
  // TL4060 returns put the ridge through all four houses at about 7.2 m.
  // The east-end projection follows the footprint. Its finish is estimated.
  homes: [
    {
      type: 'lowSemi',
      edge: 3,
      eaves: 5.41,
      ridge: 7.24,
      cover: 'concrete:#61594d',
      wall: 'brick:#9f7a56',
      gutter: '#d5d1c9',
      trim: '#dedcd4',
      patches: [[0.508, 5.32, 2.56, 5.37, 'board:#dcded8']],
      glazing: 'mixed',
      porch: 'hood',
      porchShared: true,
      porchSize: [4.64, 1.56],
      porchFoot: 'far',
      door: 1.01,
      lower: [[0.654, 2.64, 3, 2.26, 1.31]],
      upperWindows: [
        [0.202, 1.42, 2],
        [0.67, 2.07, 2],
      ],
      garden: 'picket',
      divider: 'hedge',
      drive: 'none',
      paving: 'concrete',
      homes: [
        ['w906588789', 'L', { paint: '#e3e2da', stack: 'far', pots: 2 }],
        [
          'w162923937',
          'R',
          {
            edge: [5, 1],
            porch: 'none',
            porchShared: false,
            front: {
              eaves: 2.59,
              roof: 'flat',
              wall: 'brick:#a4845e',
              walls: { front: { lower: [[0.44, 1.58, 2]] } },
            },
            upperWindows: [
              [0.203, 1.15, 2],
              [0.682, 2, 3],
            ],
            lower: [],
            garden: 'hedge',
            paint: '#453832',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
