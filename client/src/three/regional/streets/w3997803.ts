import type { StreetStudy } from '../streetStudies'

// Real Tennis Court, Historic England 1422000 (2015). Six parallel
// gables to Grange Road. The older court turns east behind them.
// https://historicengland.org.uk/listing/the-list/list-entry/1422000
// Custom diaper bricks and high lights in blocks/w117934924. Roof heights
// from the EA composite, returns and clubhouse detail inferred.
export const courtWall = 'gault:#d8c59d:#c9b99e:0.64'

export default {
  blocks: [
    [
      'w117934924',
      'gardenCourt',
      {
        front: 16,
        floors: 3,
        eaves: 9.4,
        ridge: 12,
        roof: 'hip',
        cover: 'slate:#626269',
        bars: [
          { at: [-0.1, 37.86, -0.15, 13.3], roof: 'zigzag', gables: 6 },
          { at: [-4.4, 23.4, 10.2, 35.8], roof: 'hip', eaves: 9.25, ridge: 11.93, crown: 6 },
          { at: [-8.9, 14.5, 28.2, 52.8], roof: 'hip', ridge: 11.85, crown: 5.5 },
          { at: [-0.3, 5.3, 46, 55.3], roof: 'gable', eaves: 5.95, ridge: 8.15 },
          { at: [-3.4, 1.8, 2.5, 11.4], roof: 'hip', eaves: 6.5, ridge: 8.45 },
        ],
        // Pale, close-toned joints and dark verges in the 2018 west view (Geograph 6437838).
        wall: courtWall,
        trim: '#786758',
        usual: ['.'],
        street: ['.'],
        walls: { 4: ['wwww', 'wwDw'], 7: ['w'], 9: ['ww'], 14: ['ww', 'dw'] },
        lintel: 'brick:#b95537',
        canopy: 'hood',
        door: '#414936',
        glazing: 'bars',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
