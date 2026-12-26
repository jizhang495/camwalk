import type { StreetStudy } from '../streetStudies'

// Adrian House sits between the Grange Road gate and the pavilions.
// https://www.trin.cam.ac.uk/download/burrell-s-field-map/
// The outline shows three differently aligned ranges. EA 1 m composite for
// heights. Doors, light divisions, finishes and use of the small outbuildings
// are estimates. Keep both approaches between the pavilions clear.
export default {
  blocks: [
    [
      'w133762431',
      'gardenCourt',
      {
        front: 15,
        floors: 3,
        eaves: 10.4,
        ridge: 12.7,
        roof: 'hip',
        bars: [
          { edge: 4, deep: 13.5, more: [1.5, 12] },
          { edge: 25, deep: 13, more: [9, 1] },
          { at: [-4, 17, -0.3, 23] },
        ],
        wall: 'brick:#ac7058',
        cover: 'plain:#764d40',
        lintel: 'brick:#ba7852',
        frame: '#e9dfcc',
        glazing: 'bars',
        canopy: 'hood',
        door: '#334344',
        pitch: 3.35,
        usual: ['n'],
        walls: {
          3: ['ww'],
          4: ['wwww', 'wDww'],
          12: ['ww'],
          15: ['wwwww', 'wwDww'],
          25: ['wwww'],
          26: ['wWw'],
          27: ['ww'],
          30: ['nw'],
          34: ['wn'],
        },
        stacks: [
          [6.5, 9, 4],
          [-8, 16.2, 3],
          [15.3, 17.7, 4],
        ],
        paths: false,
      },
    ],
    [
      'w133762440',
      'store',
      { front: 2, eaves: 2.38, wall: 'board:#86765e', walls: { 2: ['L'] }, usual: ['.'], paths: false },
    ],
    [
      'w133762448',
      'store',
      { front: 0, eaves: 2.38, wall: 'board:#86765e', walls: { 0: ['L'] }, usual: ['.'], paths: false },
    ],
    [
      'w166233538',
      'store',
      {
        front: 0,
        eaves: 2.52,
        wall: 'gault:#b9956d',
        roof: 'mono',
        ridge: 2.95,
        cover: 'zinc:#636061',
        walls: { 0: ['LL'] },
        usual: ['.'],
        paths: false,
      },
    ],
    [
      'w166233539',
      'store',
      {
        front: 0,
        eaves: 2.52,
        wall: 'gault:#b9956d',
        roof: 'mono',
        ridge: 2.95,
        cover: 'zinc:#636061',
        walls: { 0: ['L'] },
        usual: ['.'],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
