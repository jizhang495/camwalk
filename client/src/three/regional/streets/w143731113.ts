import type { StreetStudy } from '../streetStudies'

// Unit 2, Clifton Way. The loading face looks south-west to the end of
// w143731113. Pickfords lists the unit, self-store and customer parking
// (April 2026 offer), https://www.pickfords.co.uk/self-storage/self-storage-cambridge.
// The EA range is 11.6–12.7 m. The light roof, shutter count, office lights,
// vent rhythm, paint and internal floor divisions are estimates.
export default {
  blocks: [
    [
      'w143731090',
      'store',
      {
        front: 3,
        floors: 3,
        ground: 4.34,
        eaves: 11.6,
        ridge: 12.7,
        roof: 'gable',
        ridges: 'across',
        cover: 'zinc:#989e9f',
        trim: '#4b5761',
        wall: 'board:#acb3b3',
        base: 'brick:#a67659',
        frame: '#394d5a',
        door: '#3c5367',
        garageDoor: '#596c7e',
        head: 3.53,
        overhang: 0.18,
        bands: [
          [4.21, 0.31, 'zinc:#354e69'],
          [10.93, 0.34, 'zinc:#516981'],
        ],
        sizes: { G: [4.34, 3.57, 0], s: [1.23, 0.58, 3], W: [1.96, 1.44, 3] },
        walls: {
          3: ['.......', 'WW.....', 'WDG.G.G'],
          0: ['..s...s...', '..........', 'sL.....L..'],
          1: ['.s..s.', '......', '..L...'],
          2: ['...s...s.', '.........', '........s'],
        },
        widths: { 3: [3.5, 3.4, 5.66, 3.36, 5.66, 3.36, 5.66] },
        roofLights: 6.2,
      },
    ],
  ],
} satisfies StreetStudy
