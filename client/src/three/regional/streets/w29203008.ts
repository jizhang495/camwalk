import type { StreetStudy } from '../streetStudies'

// Western end of the Summerfield path to Clare Road. The service range
// faces the path. House doors turn west onto the last stretch of Clare Road.
// OSM footprints and EA 2022 heights. The range is treated as a single
// high service floor with tall vehicle doors. Estimated bay spacing, paired doors,
// front gardens and garage positions. Keep the north-south path clear.
export default {
  homes: [
    {
      type: 'postWarSemi',
      road: 'w3997876',
      garden: 'open',
      paving: 'concrete',
      drive: 'none',
      bins: false,
      screen: false,
      homes: [
        [
          'w161909711',
          'L',
          {
            edge: 2,
            eaves: 6.1,
            ridge: 7.3,
            roof: 'hip',
            wall: 'gault:#bea77e',
            paint: '#323b4b',
            cover: 'concrete:#726254',
            porch: 'hood',
          },
        ],
        [
          'w161909714',
          'R',
          {
            edge: 4,
            eaves: 6,
            ridge: 8.6,
            wall: 'brick:#ac684d',
            paint: '#355047',
            cover: 'plain:#8b5340',
            side: [5.34, 7.94, 'cross'],
          },
        ],
        [
          'w161909715',
          'RL',
          {
            edge: 2,
            eaves: 6.3,
            ridge: 8.5,
            wall: 'gault:#c5af87',
            paint: '#415768',
            cover: 'concrete:#6f6153',
            each: { 1: { paint: '#673839', porch: 'hood' } },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w206376767',
      'store',
      {
        front: 3,
        eaves: 4.7,
        ridge: 6.3,
        roof: 'gable',
        cover: 'slate:#727775',
        wall: 'brick:#aa8664',
        door: '#355047',
        garageDoor: '#646558',
        sizes: { G: [2.89, 3.26, 0], L: [1.73, 2.56, 0] },
        walls: { 2: ['wWL'], 3: ['sGGGdsLs'], 5: ['swssww'] },
        usual: ['s'],
        frame: '#eeeadd',
        roofLights: 6.82,
        head: 3.15,
      },
    ],
  ],
} satisfies StreetStudy
