import type { StreetStudy } from '../streetStudies'

// Davy Road opposite Coleridge Recreation Ground. The street file holds the
// council terrace west of the flats. Brick, tiles, paired doors, windows and
// the end house with its gable to the street follow a photograph of
// 29 November 2023, https://www.geograph.org.uk/photo/7661017. Eaves, ridges,
// stacks and the rooms behind come from the height survey flown on 11 December
// 2019. The number of homes and where one ends are read from the pairs of doors,
// the pipes and the stacks. Backs and door colours are estimates.
const brick = 'brick:#90664a'
const tile = 'concrete:#6a5d50'
const white = '#e9e6dd'

export default {
  footway: 4.8,
  tarmac: true,
  verges: [
    [0, -1, 8, 66.5],
    [0, -1, 80.2, 97.8],
    [0, -1, 101.6, 107.8],
    [0, -1, 113.6, 131],
    [0, -1, 137, 142.7],
    [0, -1, 154.1, 172],
    [0, -1, 186, 264],
    [0, 1, 8, 70.5],
    [0, 1, 75.9, 109],
    [0, 1, 114, 264],
  ],
  parking: [
    [0, 91, 1.93, 0],
    [0, 121, -1.93, 4],
    [0, 159, 1.93, 2],
  ],
  homes: [
    {
      type: 'postWarSemi',
      edge: [11, 1],
      eaves: 5.3,
      ridge: 6.7,
      depth: 6.1,
      wall: brick,
      cover: tile,
      crest: '#5f5247',
      stackWall: 'brick:#8f7350',
      stack: 'none',
      pots: 1,
      stackLong: 0.75,
      stackHigh: 1,
      gutter: '#4b4540',
      pipe: '#6d5148',
      trim: '#dcd8cd',
      frame: '#eceae4',
      sill: '#d8d3c6',
      glazing: 'mixed',
      tall: [1.2, 1.1],
      porch: 'hood',
      hood: '#e2dfd5',
      doorStyle: 'half',
      paint: white,
      door: 0.62,
      lower: [
        [0.3, 0.95, 2],
        [0.8, 1.15, 2],
      ],
      upperWindows: [
        [0.27, 1.1, 2],
        [0.8, 0.95, 2],
      ],
      drive: 'none',
      garden: 'hedge',
      screen: false,
      homes: [
        [
          'w173049693',
          'RLRLLRLR',
          {
            at: [6.45, 12.9, 18.65, 26.7, 33.2, 39.7, 46.2],
            each: {
              0: { garden: 'beds' },
              1: {
                stack: 'far',
                add: [
                  {
                    at: [1.6, 6.3, 6, 9.6],
                    wing: { eaves: 2.3, ridge: 3.6, roof: 'gable', wall: brick, cover: tile },
                  },
                ],
              },
              2: {
                garden: 'open',
                drive: 'front',
                paving: 'concrete',
                add: [{ at: [0, 2.4, 6, 9.4], wing: 2.9 }],
                walls: {
                  rear: {
                    lower: [[0.27, 1.6, 2]],
                    upper: [
                      [0.28, 1.1, 2],
                      [0.76, 0.9, 2],
                    ],
                  },
                },
              },
              // Two gabled wings of two floors stand behind this one.
              3: {
                stack: 'far',
                paint: '#6b7f5c',
                rear: false,
                add: [0, 4.02].map((u) => ({
                  at: [u + 0.02, u + 4, 6, 9.9] as [number, number, number, number],
                  wing: { eaves: 5.3, ridge: 6, roof: 'gable' as const, wall: brick, cover: tile },
                })),
              },
              4: { paint: '#5a3a31', garden: 'open' },
              5: { stack: 'far', garden: 'hedge' },
              6: {
                stack: 'far',
                paint: '#d9b45c',
                garden: 'wall',
                gardenWall: 'brick:#8f5a47',
                drive: 'front',
                paving: 'tarmac',
              },
              7: {
                front: { eaves: 5.3, ridge: 6.9, roof: 'gable', wall: brick, cover: tile },
                rear: { eaves: 5.3, ridge: 6.9, roof: 'gable', wall: brick, cover: tile },
                doorStyle: 'none',
                garden: 'fence',
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
