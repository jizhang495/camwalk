import type { StreetStudy } from '../streetStudies'

// Selwyn, Cripps Court. The zinc-clad floor added over the 1968
// accommodation sits back from the parapet. Roof survey 13.8 m for both
// wings. Glazed circulation strips and the inset are estimates. The panel
// groups are representative of the 2024 addition, positions unverified.
// https://democracy.cambridge.gov.uk/documents/s9248/11-1494-FUL%20Cripps%20Court.pdf
// https://www.sel.cam.ac.uk/alumni/supportselwyn/donation-impact/buildings/cripps-court
export default {
  blocks: [
    [
      'w112682564',
      'studentRooms',
      {
        front: 0,
        floors: 3,
        eaves: 10.48,
        top: { back: 0.92, high: 3.32, wall: 'zinc:#747b79', usual: ['F'] },
        wall: 'gault:#b39a78',
        panel: 'zinc:#545856',
        frame: '#4b423b',
        pitch: 3.1,
        piers: 0.14,
        walls: { 0: ['PPPgPPPPPgPPP', 'XXXDXXXXXDXXX'], 4: ['wWwgwwwwgWw', 'wWwDwwwwDWw'], 5: ['.ww.'] },
        bands: [
          [3.41, 0.26, 'render:#bbb6a8'],
          [6.86, 0.23, 'render:#bbb6a8'],
          [10.21, 0.24, 'render:#b8b1a3'],
        ],
        canopy: 'none',
        solar: 15,
        paths: false,
      },
    ],
    [
      'w138996684',
      'studentRooms',
      {
        front: 0,
        floors: 3,
        eaves: 10.48,
        top: { back: 0.92, high: 3.32, wall: 'zinc:#747b79', usual: ['F'] },
        wall: 'gault:#b39a78',
        panel: 'zinc:#545856',
        frame: '#4b423b',
        pitch: 3.1,
        piers: 0.14,
        walls: {
          0: ['PPPgPPPPPPPPgPPP', 'XXXDXXXXXXXXDXXX'],
          1: ['PPgP', 'XXDX'],
          4: ['PPPP'],
          6: ['PPgP', 'XXDX'],
          7: ['PPPPP', 'XXXXX'],
          8: ['PPgPPP', 'XXDXXX'],
          11: ['wWwgWw'],
          13: ['wWwgwwwwgWWw', 'wWwDwwwwDWWw'],
          15: ['wWwgww'],
          16: ['PPPP', 'XXXX'],
        },
        bands: [
          [3.41, 0.26, 'render:#bbb6a8'],
          [6.86, 0.23, 'render:#bbb6a8'],
          [10.21, 0.24, 'render:#b8b1a3'],
        ],
        canopy: 'none',
        solar: 32,
        paths: false,
      },
    ],
    // The Diamond turns diagonally to the two wings. Treat the lower volume
    // and the lights in its roof separately. Roof form inferred from EA.
    [
      'w120124328',
      'gardenCourt',
      {
        front: 0,
        floors: 1,
        eaves: 3.6,
        ridge: 7.3,
        crown: 8.5,
        cover: 'zinc:#62655f',
        wall: 'gault:#b39474',
        frame: '#494337',
        canopy: 'slab',
        piers: 0.16,
        usual: ['w'],
        walls: { 0: ['XXDXXX'], 3: ['XwwX'], 4: ['wXXw'], 7: ['XXXDXX'] },
        roofLights: 4.9,
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
