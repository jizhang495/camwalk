import type { StreetStudy } from '../streetStudies'

// The three small service enclosures on the inside of Kendrew Place.
// OSM footprints, levels and the western lean-to at b4224293. No EA
// regional height fits. Estimate the clearances, louvres and finishes,
// and leave the use of the individual buildings unspecified.
export default {
  blocks: [
    [
      'w1218117013',
      'store',
      {
        front: 3,
        roof: 'mono',
        eaves: 2.41,
        ridge: 3.04,
        wall: 'brick:#aa9479',
        cover: 'zinc:#75736a',
        door: '#535550',
        walls: { 3: ['LL'], 0: ['..L'] },
      },
    ],
    [
      'w1218117014',
      'store',
      {
        front: 2,
        eaves: 2.56,
        wall: 'brick:#a58b6e',
        cover: 'felt:#635f56',
        parapet: 0.12,
        door: '#434441',
        walls: { 2: ['L.'] },
      },
    ],
    [
      'w1218117015',
      'store',
      {
        front: 3,
        eaves: 2.63,
        wall: 'plank:#8c7966',
        cover: 'felt:#585952',
        door: '#4e504f',
        walls: { 3: ['.LL'] },
      },
    ],
  ],
} satisfies StreetStudy
