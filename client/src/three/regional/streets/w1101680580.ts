import type { StreetStudy } from '../streetStudies'

// Newmarket Road west of Cheddars Lane, and the unit across the road.
// Cambridge City Council (2011), Newmarket Road, pp 24-25: the row of
// late C19 cottages east of the take-away and hire office, and the
// conversions west of them. Current traders left unnamed.
// https://www.greatercambridgeplanning.org/media/zexlm0tk/suburbs-and-approaches-newmarket-road.pdf
// EA 2022 and OSM Dec 2026. Door positions, paint, subdivisions and
// rear windows inferred. Flat roof height over the takeaway from next door.
export default {
  homes: [
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.6,
      ridge: 7.3,
      road: 'w834716414',
      garden: 'none',
      homes: [
        [
          'w137328261',
          'RLRLRLRLRLR',
          {
            wall: 'gault:#b4a17c',
            each: {
              0: { coat: 'painted:#e5e0d1', paint: '#344252' },
              1: { paint: '#42594f' },
              3: { coat: 'render:#d5c4a7', paint: '#633839' },
              4: { panes: [2, 1] },
              5: { paint: '#804e37' },
              7: { paint: '#2a5046', coat: 'painted:#ede5d7' },
              9: { paint: '#54574c', panes: [2, 1] },
              10: { paint: '#4e332f' },
            },
          },
        ],
      ],
    },
    // A kink in the facade after the third house. Keep one ridge
    // and let the doors follow the two individual mapped wall lines.
    {
      type: 'lintelRow',
      edge: [0, 1],
      eaves: 5.6,
      ridge: 7.8,
      road: 'w1103790606',
      garden: 'none',
      homes: [
        [
          'w137328262',
          'RLRLL',
          {
            at: [4.35, 8.7, 13.05, 16.87],
            each: {
              0: { shop: { paint: '#3d564f', awning: '#e4dcc6' }, coat: 'painted:#e2dfd0' },
              1: { paint: '#6b3831' },
              2: { paint: '#47625f', shop: { paint: '#3f4f5e', door: 'left', stall: 0.6 } },
              3: { coat: 'render:#ded1b9' },
              4: { paint: '#363b3f' },
            },
          },
        ],
      ],
    },
    {
      type: 'shopRow',
      edge: 0,
      road: 'w1103790606',
      garden: 'none',
      eaves: 6.5,
      ridge: 8.6,
      homes: [
        [
          'w137326141',
          'RL',
          {
            depth: 6.32,
            at: [7.91],
            wall: 'brick:#925c43',
            each: {
              0: { shop: { paint: '#384555', door: 'middle', stall: 0.54, round: 2.1 } },
              1: { shop: { paint: '#374454', door: 'right', stall: 0.54 }, paint: '#4a413c' },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w137328259',
      'store',
      {
        front: 0,
        eaves: 3.35,
        parapet: 0.2,
        wall: 'painted:#ebe1ce',
        frame: '#713933',
        door: '#62312b',
        bands: [[2.87, 0.51, 'board:#853d35']],
        walls: { 0: ['XXd'], 2: ['sd'], 3: ['.s.L'] },
        plant: [[2.5, 9, 1, 1.2, 0.9]],
        paths: undefined,
      },
    ],
    [
      'w137328257',
      'store',
      {
        front: 0,
        eaves: 3.1,
        parapet: 0.24,
        wall: 'brick:#9a624b',
        frame: '#dce4df',
        door: '#244360',
        bands: [[2.72, 0.42, 'board:#385a78']],
        walls: { 0: ['dXX'], 2: ['.ww.'], 3: ['ds.'] },
        paths: undefined,
      },
    ],
    [
      'w171931876',
      'store',
      {
        front: 2,
        eaves: 4.4,
        ridge: 7.8,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#95624b',
        cover: 'zinc:#737b7b',
        frame: '#3f4d53',
        door: '#38525d',
        garageDoor: '#687578',
        walls: { 2: ['XXXDXXX'], 1: ['..s...ss..'], 0: ['.GLs.G'], 3: ['XXW.s..dL'] },
        bands: [
          [3.52, 0.66, 'zinc:#d1d1c9'],
          [4.05, 0.18, 'zinc:#445861'],
        ],
        roofLights: 5,
        canopy: 'slab',
        paths: undefined,
      },
    ],
    // The Wrestlers. The sign, mouldings, lanterns and baskets
    // are drawn separately in blocks/w137328263.ts.
    [
      'w137328263',
      'store',
      {
        front: 2,
        floors: 2,
        eaves: 6.2,
        ridge: 8.7,
        roof: 'hip',
        bars: [
          { edge: 2, deep: 7.2, more: [0.45, 0] },
          { edge: 5, deep: 14.85, ridges: 'across', more: [2.88, 1.86] },
        ],
        wall: 'brick:#98503b',
        cover: 'plain:#734632',
        frame: '#f5efde',
        door: '#542c25',
        glazing: 'bars',
        sill: '#ddd0b7',
        walls: {
          1: ['ww', 'Ww'],
          2: ['wwwww', 'WWDWW'],
          3: ['w.', 'W.'],
          4: ['w.ws', 'w.ws'],
          5: ['.ws', 'ds.'],
          6: ['sw.', '.ws'],
        },
        widths: { 2: [1, 1, 0.92, 1, 1] },
        sizes: { W: [2.19, 1.62, 4], w: [1.48, 1.48, 3] },
        bands: [[5.89, 0.15, 'render:#e5ddcf']],
        stacks: [
          [2.6, 5.8, 4],
          [9.7, 5, 4],
        ],
        stackWall: 'brick:#924a36',
        paths: undefined,
      },
    ],
  ],
} satisfies StreetStudy
