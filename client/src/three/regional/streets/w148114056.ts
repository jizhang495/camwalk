import type { StreetStudy } from '../streetStudies'

// Ibberson, w1054171495. The EA 2022 sample puts the long hall crest
// 3.4–3.8 m behind edge 2, with a cross ridge near its eastern end.
// Keep the walls on the footprint. The block supplies the lawn openings
// on edges 1–4 and the long dormer. The west door lines up with w148114046.
export const hall = { eaves: 6.24, ridge: 12.88, ridgeAt: 3.6 }
export const lawnGable = { centre: 0.917, span: 3.34, rise: 5.45 }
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
        wall: 'brick:#865849:#b59e85:0.94',
        cover: 'plain:#675849',
        frame: '#dfdacd',
        trim: '#56443c',
        gutter: '#393638',
        overhang: 0.25,
        head: 3.1,
        canopy: 'none',
        glazing: 'bars',
        sizes: { W: [2.48, 2.41, 4], w: [1.56, 2.12, 3], n: [0.97, 1.67, 2] },
        bars: [
          { edge: 2, deep: 11.95, more: [0.25, 0.3], ...hall, rearEaves: 7.8 },
          { edge: 11, deep: 13.2, cover: 'zinc:#87888a', more: [0.23, 0.35], ridge: 12.2 },
          { edge: 0, deep: 8.95, more: [0.3, 0.3], ridge: 10.94 },
          { edge: 5, deep: 8.85, more: [0.25, 6.67], ridgeAt: 3.78, ridge: 12.2 },
        ],
        gablets: [[2, lawnGable.centre, lawnGable.span, lawnGable.rise]],
        walls: {
          0: ['nwnw', 'wwDw'],
          1: ['.'],
          2: ['.'],
          3: ['.'],
          4: ['.'],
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
