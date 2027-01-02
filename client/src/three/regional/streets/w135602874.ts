import type { StreetStudy } from '../streetStudies'

// Madingley Road west from Conduit Head Road. The Redwoods and its
// two separate houses now belong to places/westRoadside.ts. Heights
// use the EA 1 m composite. Materials and entrances are estimates.
export default {
  blocks: [
    [
      'w176206725',
      'gardenCourt',
      {
        front: 3,
        floors: 3,
        eaves: 8.2,
        ridge: 10.9,
        wall: 'gault:#b29c7c',
        cover: 'concrete:#5e524a',
        frame: '#ece7da',
        glazing: 'top',
        walls: { 3: ['wWgwW', 'wWDwW'], 0: ['WwwwwW'], 2: ['wwwwww'], 1: ['wnww'] },
        usual: ['w'],
        door: '#37484e',
        canopy: 'slab',
        paths: false,
      },
    ],
    [
      'w176206696',
      'gardenCourt',
      {
        front: 3,
        floors: 2,
        eaves: 5.7,
        ridge: 8.4,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#a87051',
        cover: 'plain:#754c42',
        frame: '#ede9df',
        glazing: 'bars',
        walls: { 3: ['wwn', 'wwd'], 0: ['www..w'], 2: ['wn.ww'], 1: ['wWw'] },
        usual: ['.'],
        door: '#435949',
        stacks: [
          [3.49, 4.82, 3],
          [3.49, 13.62, 2],
        ],
        paths: false,
      },
    ],
    [
      'w1127528170',
      'store',
      { front: 1, eaves: 2.57, wall: 'brick:#8f624c', walls: { 1: ['L'] }, door: '#455545', paths: false },
    ],
  ],
} satisfies StreetStudy
