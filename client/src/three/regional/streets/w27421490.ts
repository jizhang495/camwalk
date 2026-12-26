import type { StreetStudy } from '../streetStudies'

// South side of Chesterton Road at Mitcham's Corner. Glazed lower
// front and blue and white fascia in the view of 11 July 2014
// https://www.geograph.org.uk/photo/4068641 . The dark blue board
// continues around the corner but the present occupier isn't known.
// OSM outlines, EA regional 1 m heights at 774e0cc2a, 26 Dec 2026.
// Infer missing heights on two small plots from their adjoining roof ranges.
// Rear extensions, display widths and door sides are estimates.
// Preserve the existing paving on w1416242908 and w1068307408.
export default {
  homes: [
    {
      type: 'shopRow',
      edge: 4,
      eaves: 6.41,
      ridge: 8.18,
      depth: 8.75,
      wall: 'gault:#baaa88',
      stack: 'far',
      upperWindows: [
        [0.26, 1.24, 1],
        [0.71, 1.3, 1],
      ],
      heads: [2.84, 5.73],
      panes: [2, 1],
      garden: 'paved',
      outrigger: false,
      rear: [4.17, 5.37, 'gable'],
      homes: [
        [
          'w175094994',
          'R',
          { paint: '#263942', shop: { paint: '#314753', fascia: '#ebebdf', stall: 0.42, door: 'left' } },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 5,
      eaves: 6.9,
      ridge: 9,
      depth: 8.05,
      wall: 'gault:#c2af8c',
      heads: [2.82, 5.95],
      tall: [1.81, 1.78],
      lintel: 'render:#ded3c1',
      panes: [2, 1],
      porch: 'round',
      outrigger: false,
      garden: 'wall',
      footway: 9.1,
      stack: 'door',
      stackWall: 'gault:#a6906b',
      rear: [5.04, 6.44, 'gable'],
      homes: [
        [
          'w175094995',
          'RL',
          { paint: '#364544', each: { 1: { paint: '#2e3342', loft: ['light'], paving: 'flags' } } },
        ],
        [
          'w175094996',
          'L',
          {
            edge: 4,
            eaves: 6.55,
            ridge: 8.78,
            depth: 8.99,
            paint: '#78443d',
            porch: 'none',
            rear: [4.61, 5.85, 'lean'],
            garden: 'rail',
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w175094992',
      'store',
      {
        front: 9,
        floors: 2,
        eaves: 6.6,
        ridge: 7.4,
        ground: 3.27,
        roof: 'hip',
        cover: 'slate:#615e59',
        wall: 'brick:#9c614e',
        frame: '#e5e4dc',
        door: '#2c3e57',
        head: 2.53,
        sizes: { w: [1.55, 1.53, 2], X: [2.89, 2.17, 3] },
        bands: [
          [2.93, 0.47, 'board:#29476d'],
          [3.18, 0.12, 'board:#ebe9d9'],
        ],
        bars: [
          { edge: 9, deep: 9.19 },
          { edge: 10, deep: 4.12 },
          { edge: 4, deep: 5.86 },
        ],
        walls: {
          9: ['wwwwwww', 'XXXDXXX'],
          10: ['.'],
          8: ['wwn', 'FFw'],
          0: ['w'],
          2: ['sw', 'ds'],
          4: ['ws', 'Ld'],
        },
      },
    ],
    [
      'w26987566',
      'store',
      {
        front: 4,
        floors: 2,
        eaves: 7.7,
        ridge: 9.6,
        ground: 3.94,
        roof: 'hip',
        crown: 5.42,
        bars: [
          { edge: 4, deep: 19.22, more: [0, 3.28] },
          { edge: 3, deep: 7.14, ridge: 9.21 },
          { edge: 0, deep: 17.05, more: [0, 3.8] },
        ],
        cover: 'zinc:#646463',
        wall: 'brick:#a8644f',
        base: 'brick:#96563f',
        frame: '#414d50',
        sill: '#d0c9bc',
        door: '#35424a',
        piers: 0.13,
        bands: [
          [3.86, 0.23, 'render:#d4c9b9'],
          [7.39, 0.19, 'render:#d4c9b9'],
        ],
        head: 2.91,
        sizes: { W: [2.61, 1.85, 3], F: [2.22, 2.52, 2] },
        walls: {
          4: ['WWWgWWWW', 'XFFDXXXW'],
          3: ['WWWWwWWW', 'WFFFWFFW'],
          5: ['WWngW', 'wnndw'],
          0: ['wnWWWw', 'wsdWWw'],
          1: ['ww'],
          2: ['Wn', 'wL'],
        },
      },
    ],
  ],
} satisfies StreetStudy
