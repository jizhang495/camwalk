import type { StreetStudy } from '../streetStudies'

// The last pair west of Shaftesbury Road. Use the local footpath and
// long east elevations of the b4224293 OSM outlines. The EA 2022 fit of
// w171043447 informs the second roof too. The door positions, secondary
// windows, covering and brick colours are estimates. No public stops.
export default {
  blocks: [
    [
      'w171043449',
      'store',
      {
        front: 1,
        roof: 'hip',
        eaves: 5.68,
        ridge: 6.94,
        floors: 2,
        wall: 'gault:#ceb797',
        cover: 'slate:#757b80',
        door: '#3e544e',
        trim: '#dddbca',
        walls: { 0: ['ww', 'Ww'], 1: ['wWw', 'Wdw'], 2: ['ww', 'sw'], 3: ['wWw', 'wwW'] },
        canopy: 'hood',
      },
    ],
    [
      'w171043447',
      'store',
      {
        front: 1,
        roof: 'hip',
        eaves: 5.7,
        ridge: 6.8,
        floors: 2,
        wall: 'gault:#cfbfa4',
        cover: 'slate:#646869',
        door: '#354a5b',
        trim: '#ede9dc',
        walls: { 0: ['ww', 'Ww'], 1: ['wWw', 'wdW'], 2: ['ww', 'ws'], 3: ['wwW', 'wWw'] },
        canopy: 'hood',
      },
    ],
  ],
} satisfies StreetStudy
