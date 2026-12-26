import type { StreetStudy } from '../streetStudies'

// Small academic building between the Castle Hill grounds and Magrath
// Avenue. OSM w139269853 at 774e0cc2a, EA 1 m eaves and ridge. The
// 12.3 m wall looks into the private yard on w139269901. Two floors,
// pale brick, casement proportions and doors are estimates. Leave
// the fenced access on the college side unnamed and undisturbed.
export default {
  blocks: [
    [
      'w139269853',
      'councilFlats',
      {
        front: 0,
        eaves: 5.6,
        ridge: 7.8,
        floors: 2,
        roof: 'gable',
        cover: 'slate:#626368',
        wall: 'gault:#bbad8c',
        door: '#384742',
        frame: '#eae7d9',
        glazing: 'top',
        sill: '#e0d8c6',
        gutter: '#31383c',
        lintel: 'gault:#b19e77',
        bands: [[2.76, 0.14, 'brick:#925942']],
        walls: { 0: ['wwnw', 'wwDw'], 1: ['n'], 2: ['wWwW'], 3: ['sw'] },
        head: 2.28,
        canopy: 'hood',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
