import type { WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Beagle Road junction, south-west side of Falmouth Avenue. Match the deep
// BDW1 gables to w1389871934 on the next plot. The EA 1 m composite (2022)
// gives both ranges on the north-west side of Beagle Road. The third gable
// uses the mapped three levels. Upper rooms sit between the slopes.
// 17 March 2021 BDW1 photographs and drawings pp 8–10 show slender stair
// lights, set-back garages and contemporary brick gables. Individual colours,
// door hands, landing widths and the low link height are estimates.
// https://www.cambridge.gov.uk/media/9161/north-west-and-west-community-forum-2021-03-17-darwin-green-update-1.pdf#page=9
const returnWall = {
  lower: [
    [0.24, 1.28, 2],
    [0.73, 1.12, 2],
  ],
  upper: [
    [0.24, 1.31, 2],
    [0.51, 0.66, 1],
    [0.73, 1.1, 2],
  ],
} satisfies WallPlan

export default {
  homes: [
    {
      type: 'ownGable',
      edge: 1,
      depth: 12.4,
      eaves: 7,
      ridge: 9.8,
      trim: '#484949',
      frame: '#434946',
      cover: 'slate:#55585c',
      wall: 'brick:#995e4a',
      porch: 'recess',
      doorStyle: 'tall',
      door: 1.07,
      lower: [[0.7, 1.31, 2, 2.29, 1.78]],
      upperWindows: [
        [0.26, 0.76, 1],
        [0.7, 1.34, 2, 5.09, 1.86],
      ],
      gableWindows: [[0.5, 1.21, 2, 8.23, 1.95]],
      garden: 'beds',
      drive: 'none',
      paving: 'block',
      homes: [
        [
          'w1389871933',
          'L',
          {
            edge: 5,
            paint: '#43544f',
            side: {
              eaves: 5.57,
              wall: 'brick:#895443',
              cover: 'felt',
              paint: '#484c51',
              walls: { front: { lower: [[0.5, 2.43, 0]], upper: [[0.5, 1.18, 2]] }, left: {}, right: {} },
            },
          },
        ],
        [
          'w1193870069',
          'R',
          { eaves: 7.6, ridge: 10.2, depth: 12.29, paint: '#634940', walls: { left: returnWall } },
        ],
        [
          'w1193870070',
          'L',
          {
            eaves: 7.18,
            ridge: 9.91,
            depth: 12.5,
            wall: 'brick:#ab6f53',
            paint: '#47565c',
            walls: { right: returnWall },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
