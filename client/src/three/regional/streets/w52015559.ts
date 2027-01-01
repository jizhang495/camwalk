import type { StreetStudy } from '../streetStudies'
import { green } from '../galfridRoad'

// East side of the green. The October 2021 listing at 26 shows the
// nearer entrance. The November 2012 view includes both halves and
// the short carport beside 26. The doors to the other flats are less
// certain. No access to the interiors is implied.
// https://www.rightmove.co.uk/house-prices/details/8b1e0fa9-8682-491b-9a90-3d70dd1adfb1
// https://www.rightmove.co.uk/house-prices/details/433b8840-bfd3-4888-82b3-6f88d50c0900
export default {
  surface: 'asphalt:#8a8681',
  tarmac: true,
  homes: [
    {
      ...green,
      wall: 'brick:#bc8056:#d8a17a:0.42',
      cover: 'concrete:#615c56',
      depth: 8.23,
      footway: 9.58,
      homes: [
        [
          'w430080234',
          'L',
          {
            add: [
              {
                at: [-4.84, 0.02, 4.54, 5.36],
                wing: {
                  roof: 'flat',
                  eaves: 2.54,
                  wall: 'plank:#533527',
                  trim: '#464140',
                  walls: { front: {}, left: {}, right: {} },
                },
              },
            ],
          },
        ],
        [
          'w169584647',
          'R',
          {
            add: [
              {
                at: [10.23, 14.68, 4.19, 8.06],
                wing: {
                  roof: 'flat',
                  eaves: 2.5,
                  trim: '#564536',
                  walls: { front: { lower: [[0.603, 1.1, 2, 2.16, 0.72]] }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
