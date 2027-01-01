import type { StreetStudy } from '../streetStudies'

// Scotland Road, two groups facing the same short drive. In the photograph
// of 18 the garage at the left belongs to the return of 20. The lower row
// runs across the head of the drive. EA TL4555 profiles rise towards the
// rear of all six homes. Use the central roof returns across each party wall.
// 18, 25 May 2022 https://www.rightmove.co.uk/house-prices/details/6847cdeb-0e7e-4599-a4f6-2ba8c47b176c
// 28 https://www.rightmove.co.uk/house-prices/details/a46dd219-97bd-420e-9d09-05c2ef548824
// 24 https://www.rightmove.co.uk/house-prices/details/7f47219f-fc8f-4fa2-a949-e5ccebda5795
const pale = '#eeeae0'
const stock = 'gault:#ad8867:#b7a38a:0.45'
export default {
  // The low block of Mordell Court faces Scotland Road beside the drive.
  // Keep its shared entrance and path on the end facing the street. The
  // 5.4 m eaves and short hip are estimated from EA TL4555. Preserve the
  // red-brown brick and dark leaf of the previous view along the lane.
  blocks: [
    [
      'w108259555',
      'gardenCourt',
      {
        front: 2,
        floors: 2,
        eaves: 5.384,
        ridge: 7.49,
        overhang: 0.25,
        ridges: 'across',
        canopy: 'slab',
        door: '#384f52',
        wall: 'brick:#a76752:#af9980:0.46',
        cover: 'concrete:#675748',
        bands: [[0.267, 0.14, 'brick:#815741']],
        frame: '#e4e2da',
        trim: '#574c3e',
        gutter: '#423f37',
        street: ['WgW', 'WDW'],
        walls: { 0: ['wWw'], 1: ['wnnW'], 3: ['WwwW'] },
        sizes: { W: [2.159, 1.346, 3], w: [1.65, 1.278, 2], n: [0.926, 1.223, 1] },
        recesses: { 2: { deep: 0.129, sill: 0.07 }, 3: { deep: 0.129, sill: 0.07 } },
        paths: [
          [
            [5.91, 0],
            [5.91, -4.492],
          ],
        ],
      },
    ],
  ],
  homes: [
    {
      type: 'infill',
      edge: 1,
      floors: 3,
      eaves: 8.35,
      ridge: 10.59,
      mono: 'rear',
      overhang: 0.16,
      wall: 'board:#e1ded5',
      sides: stock,
      patches: [
        [0.03, 0.283, 0, 8.35, stock],
        [0.97, 0.283, 0, 8.35, stock],
      ],
      cover: 'felt:#524b45',
      trim: '#4a443d',
      gutter: '#443e37',
      frame: pale,
      door: 0.846,
      doorStyle: 'half',
      paint: '#d6dbd9',
      lower: [
        [0.361, 0.58, 1, 2.09, 0.96],
        [0.694, 2.25, 0],
      ],
      upperWindows: [[0.5, 4.18, 4]],
      glazing: 'plain',
      heads: [2.1, 5.04],
      tall: [1.14, 1.12],
      garden: 'open',
      drive: 'full',
      paving: 'gravel',
      bins: false,
      flatBacks: true,
      homes: [
        ['w108259554', 'R', { paint: '#4c6775' }],
        ['w135793994', 'R', { paint: '#487190' }],
        [
          'w598544854',
          'R',
          {
            edge: 3,
            depth: 9.766,
            main: [0, 4.94],
            side: { eaves: 2.68, roof: 'flat', garage: true, wall: stock, paint: pale },
            rear: { eaves: 2.63, roof: 'flat', wall: stock },
            paint: '#294b73',
          },
        ],
      ],
    },
    {
      type: 'infill',
      edge: 2,
      eaves: 5.47,
      ridge: 7.56,
      mono: 'rear',
      wall: 'gault:#b5916b:#b6a389:0.36',
      cover: 'concrete:#544c45',
      trim: '#493c31',
      gutter: '#333331',
      overhang: 0.33,
      frame: pale,
      porch: 'recess',
      porchSize: [1.166, 0.54],
      door: 0.744,
      doorStyle: 'half',
      paint: '#244588',
      glazing: 'top',
      lower: [
        [0.392, 0.612, 1, 2.116, 0.81],
        [0.769, 1.148, 1, 2.134, 0.984],
      ],
      upperWindows: [[0.505, 3.12, 3, 4.962, 1.119]],
      garden: 'open',
      drive: 'none',
      paving: 'concrete',
      flatBacks: true,
      homes: [
        ['w108259570', 'L', { paint: '#edece5', drive: 'front', paving: 'gravel', bins: false }],
        ['w880925897', 'L', { bins: true }],
        ['w880925896', 'L', { paint: '#1b4295', garden: 'beds', bins: false }],
      ],
    },
  ],
} satisfies StreetStudy
