import type { StreetStudy } from '../streetStudies'

// The Cass Centre and separate pitch pavilion within the private grounds.
// https://www.cambridge.org/casscentre
// https://www.cambridge.org/casscentre/contact-us
// OSM b4224293. The north-east walk and short southern flight of steps
// set the doors. EA 2022 composite 6.5–8.4 m on the main building. The
// hip, glazing and finishes are estimates, as is the small pavilion height.
export default {
  blocks: [
    [
      'w151542103',
      'store',
      {
        front: 1,
        eaves: 6.5,
        ridge: 8.4,
        roof: 'hip',
        floors: 2,
        wall: 'brick:#bd8265',
        cover: 'zinc:#737e81',
        frame: '#48585b',
        canopy: 'slab',
        trim: '#637578',
        piers: 0.115,
        walls: {
          0: ['XXXXX', 'XXDXX'],
          1: ['WWWWWWgg', 'WWWWWWDw'],
          2: ['WwWwW', 'wswsw'],
          3: ['WWWWWWWW', 'wWWWwWWW'],
        },
        sizes: { W: [2.45, 1.86, 3] },
        bands: [[3.05, 0.2, 'render:#cccbc0']],
      },
    ],
    [
      'w160916865',
      'store',
      {
        front: 3,
        roof: 'gable',
        ridges: 'along',
        eaves: 2.52,
        ridge: 3.41,
        cover: 'felt:#58625a',
        wall: 'plank:#807665',
        door: '#486455',
        frame: '#e4e4db',
        walls: { 3: ['wdw'], 2: ['w'] },
        overhang: 0.32,
      },
    ],
  ],
} satisfies StreetStudy
