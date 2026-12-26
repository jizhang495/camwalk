import type { StreetStudy } from '../streetStudies'

// The two detached footprints on the private track beyond Harrison Drive,
// OSM at b4224293. Retain the separate gables on both sides of each
// central range. EA 2022 composite has a 5.9–7.7 m range only on the
// northern house. Heights on the south, all pitches, finishes, lights and
// positions of the private doors are estimates. No extension of the track.
export default {
  blocks: [
    [
      'w172138997',
      'gardenCourt',
      {
        front: 2,
        eaves: 5.9,
        ridge: 7.7,
        floors: 2,
        wall: 'gault:#c9af8a',
        frame: '#f0ebe0',
        door: '#505e5a',
        cover: 'slate:#5e6165',
        usual: ['ws'],
        walls: { 2: ['sw', 'dW'], 3: ['wWsWw', 'wWwWw'], 8: ['W'], 0: ['wWw'] },
        bars: [
          { edge: 3, deep: 6.55, more: [0.35, 0.35] },
          { edge: 0, deep: 5.7, more: [0.5, 1] },
          { edge: 8, deep: 11.2, more: [1.62, 0.4], roof: 'gable' },
        ],
        paths: false,
      },
    ],
    [
      'w172138949',
      'gardenCourt',
      {
        front: 7,
        eaves: 5.65,
        ridge: 8.04,
        floors: 2,
        wall: 'brick:#a77356',
        frame: '#e1dfd6',
        door: '#6a4232',
        cover: 'plain:#805d4d',
        usual: ['sw'],
        walls: { 5: ['WWs', 'Wws'], 7: ['sWwW', 'sWdW'], 13: ['sww'], 12: ['w'], 8: ['W'] },
        bars: [
          { edge: 5, deep: 6.65, more: [0.3, 0.3] },
          { edge: 7, deep: 6.4, more: [4.2, 0.5] },
          { edge: 13, deep: 4.15, more: [0.3, 0.3] },
          { edge: 0, deep: 6.04, more: [0.4, 3.8], roof: 'gable' },
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
