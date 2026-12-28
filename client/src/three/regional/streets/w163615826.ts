import type { StreetStudy } from '../streetStudies'

// Detached hut beside the CURUFC entrance. Its use is an estimate.
// See places/grangeRugby.ts for the pavilion and the approach.
export default {
  blocks: [
    [
      'w1298162136',
      'store',
      {
        front: 1,
        eaves: 2.63,
        ridge: 3.29,
        roof: 'gable',
        cover: 'plain:#704f44',
        wall: 'brick:#91634f',
        walls: { 1: ['L'] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
