import type { StreetStudy } from '../streetStudies'

// Homes beside the service court behind Scotland Road. The front of No. 22
// aligns with Nos. 24–28. The EA composite shows the slope rising to the
// back garden. Door and window details follow the neighbouring house.
// https://www.rightmove.co.uk/house-prices/details/7f47219f-fc8f-4fa2-a949-e5ccebda5795
export default {
  blocks: [
    // Wesley Court. The return at the entrance sits over the parking
    // approach. The iron gate closes the private end of the passage.
    // The mapped chamfer simplifies the rounded corner and stacked balconies.
    // https://www.rightmove.co.uk/house-prices/details/f5751de3-9c21-4ca4-8e29-694cb4108aad
    // https://www.rightmove.co.uk/house-prices/details/4efe42ec-d478-4134-a487-9b9e53ea7158
    [
      'w108259578',
      'councilFlats',
      {
        front: 4,
        floors: 3,
        ground: 2.91,
        eaves: 8.57,
        ridge: 8.57,
        roof: 'flat',
        overhang: 0.47,
        wall: 'gault:#ccb18b',
        cover: 'felt:#8c8a84',
        trim: '#e7e3da',
        frame: '#ecece5',
        gutter: '#3d3e41',
        door: '#454a4d',
        glazing: 'plain',
        canopy: 'none',
        rail: 'bars',
        slab: '#b2b2ae',
        balcony: [0.94, false],
        bars: [
          { at: [-0.35, 5.24, -0.04, 7.26], eaves: 5.68, ridge: 5.68 },
          { at: [4.88, 25.48, -0.53, 11.28] },
          { at: [25.31, 34.83, -0.5, 10.86] },
        ],
        walls: {
          0: ['wWBwBwWwB', 'wWFwFwWwF'],
          1: ['.'],
          2: ['.w', '..'],
          3: ['.'],
          4: ['.wwwww', 'wwwwww', 'TDwwww'],
          5: ['.n.', '.n.', '.n.'],
          6: ['B.', 'B.', 'F.'],
          7: ['.'],
        },
        widths: { 4: [5.22, 1.94, 2.83, 2.77, 2.59, 3.17], 6: [3.2, 6.6] },
        sizes: { w: [1.49, 1.2, 2], n: [0.95, 1.71, 1], B: [1.83, 2.1, 2], T: [3.91, 2.57, 1] },
        finishes: { z: 'board:#707b89' },
        clad: { 4: ['.zzzzz', '...zz.', '...zz.'], 5: ['zzz', '.z.', '.z.'] },
        paths: false,
        fences: [
          ['rail', [0.63, 6.55], [4.62, 6.86], 2.02],
          ['hedge', [7.38, -2.61], [33.58, -2.26], 1.09, '#556039'],
        ],
      },
    ],
    [
      'w880925895',
      'slopeFlats',
      {
        front: 2,
        floors: 2,
        eaves: 5.47,
        ridge: 7.56,
        roof: 'mono',
        ridges: 'along',
        wall: 'gault:#b99b75',
        cover: 'concrete:#5e5650',
        frame: '#eeebe3',
        trim: '#ebe4d9',
        gutter: '#383636',
        door: '#315187',
        glazing: 'top',
        canopy: 'none',
        walls: { 0: ['wW', 'wX'], 1: ['.'], 2: ['W.', 'Wd'], 3: ['.s.'] },
        widths: { 2: [3.21, 1.54] },
        sizes: { W: [2.11, 1.12, 2] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
