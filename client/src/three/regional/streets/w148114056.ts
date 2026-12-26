import type { StreetStudy } from '../streetStudies'

// Ibberson, w1054171495. See the site record. The EA 2022 composite
// gives 7.8–12.2 m. Set the roof of the 2002 metal-clad range across
// the original tiled hall. The west door lines up with w148114046.
export default {
  blocks: [
    [
      'w1054171495',
      'gardenCourt',
      {
        front: 11,
        floors: 2,
        eaves: 7.8,
        ridge: 12.2,
        roof: 'gable',
        wall: 'brick:#934f46',
        cover: 'plain:#7b4836',
        frame: '#dfdacd',
        trim: '#56443c',
        gutter: '#393638',
        overhang: 0.25,
        head: 3.1,
        canopy: 'none',
        glazing: 'bars',
        bands: [
          [0.44, 0.16, 'brick:#704441'],
          [3.81, 0.22, 'brick:#874c47'],
        ],
        sizes: { W: [2.48, 2.41, 4], w: [1.56, 2.12, 3], n: [0.97, 1.67, 2] },
        bars: [
          { edge: 2, deep: 12.6, more: [0.25, 0.3] },
          { edge: 11, deep: 13.2, cover: 'zinc:#87888a', more: [0.23, 0.35] },
          { edge: 0, deep: 8.95, more: [0.3, 0.3], ridge: 10.94 },
          { edge: 5, deep: 8.85, more: [0.25, 6.67], ridge: 10.82 },
        ],
        walls: {
          0: ['nwnw', 'wwDw'],
          1: ['wWw'],
          2: ['WWWWW', 'WWDWW'],
          4: ['wn'],
          5: ['wW'],
          6: ['.'],
          7: ['www'],
          10: ['nwwn'],
          11: ['WWWW', 'wwww'],
          13: ['wnnw'],
          14: ['Ww'],
        },
        usual: ['n'],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
