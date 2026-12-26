import type { StreetStudy } from '../streetStudies'

// Compass House on the corner, approached from East Road. The long wing
// points north towards Newmarket Road. The 28 July 2000 Cambridge 2000
// photograph identifies the office block at no. 80:
// https://www.cambridge2000.com/cambridge2000/html/0007/P7281910.html
// ARU describes a third floor while the footprint is tagged three levels.
// Use an occupied roof above the three full wall levels, matching the
// 11.1 m eaves and 15.9 m peak. The cross ridges and the window grid
// around the curved shoulders are approximations.
// https://www.aru.ac.uk/community-engagement/exercise-performance-and-rehabilitation-consultancy/sport-and-exercise-therapy-clinic/find-us
export default {
  blocks: [
    [
      'w54563630',
      'councilFlats',
      {
        front: 11,
        floors: 3,
        eaves: 11.1,
        ridge: 15.88,
        ground: 3.86,
        overhang: 0.16,
        wall: 'brick:#a0715d',
        base: 'brick:#885d50',
        cover: 'slate:#5b5c61',
        sill: '#cec5af',
        gutter: '#424142',
        trim: '#57575a',
        frame: '#42484b',
        door: '#3c444c',
        bands: [
          [3.91, 0.22, 'render:#d4c8b1'],
          [7.4, 0.22, 'render:#d4c8b1'],
        ],
        bars: [
          { at: [-1.97, 13.12, -0.12, 44.75], ridges: 'across' },
          { edge: 16, deep: 13.95, more: [31.42, 0.13], ridges: 'along', ridge: 15.64 },
          { at: [-5.89, 17.17, 7.9, 27], roof: 'hip', ridge: 15.3 },
        ],
        dormers: [6.31, 1.68, 1.28],
        dormerWall: 'zinc:#555b5d',
        walls: {
          0: ['WwWwWw'],
          2: ['g'],
          3: ['g'],
          4: ['g'],
          5: ['WXW', 'WDX'],
          6: ['XX'],
          7: ['g'],
          8: ['g'],
          9: ['g'],
          10: ['W'],
          11: ['.W..', 'WwwW', 'WwwW', 'WwwW'],
          16: ['WWwnWWwnWW'],
          17: ['.ww.', 'WwwW', 'WwwW', 'WWWW'],
          18: ['WWwnWWwnWW'],
          24: ['.ww.', 'WwwW', 'WwwW', 'WWWW'],
        },
        head: 2.61,
        sizes: { W: [2.24, 1.87, 3], w: [1.59, 1.87, 2] },
        usual: ['W'],
        pitch: 3.13,
        canopy: 'slab',
      },
    ],
  ],
} satisfies StreetStudy
