import type { StreetStudy } from '../streetStudies'

// Selwyn, Cripps Court. The zinc-clad floor added over the 1968
// accommodation sits back from the parapet. Roof survey 13.8 m for both
// wings. Glazed circulation strips and the inset are estimates. The panel
// groups are representative of the 2014 addition, positions unverified.
// https://democracy.cambridge.gov.uk/documents/s9248/11-1494-FUL%20Cripps%20Court.pdf
// https://www.sel.cam.ac.uk/alumni/supportselwyn/donation-impact/buildings/cripps-court
// Woollatt's flint and brick walls are described in Country Life, July 2026.
// https://www.countrylife.co.uk/architecture/the-architectural-evolution-of-selwyn-college-cambridge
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
    // Lawn corner, JThomas, 10 June 2017. The small lights sit in a pale
    // base below the flint end wall. Trees obscure several bays and much
    // of the return. Window count, sizes and the extent of the red brick are estimates.
    // https://www.geograph.org.uk/photo/5426554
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
        sizes: { n: [1.52, 1.53, 2], s: [1.8, 1.55, 2] },
        // The pale floor bands turn the corner in front of the flush panels.
        recesses: {
          7: { deep: 0.14, sill: 0.085 },
          8: { deep: 0.14, sill: 0.085 },
        },
        finishes: { f: 'flint:#858582', r: 'render:#e4e1d7', b: 'brick:#976653' },
        clad: { 7: ['f', 'r'], 8: ['bb....', 'ff....'] },
        walls: {
          0: ['PPPgPPPPPPPPgPPP', 'XXXDXXXXXXXXDXXX'],
          1: ['PPgP', 'XXDX'],
          4: ['PPPP'],
          6: ['PPgP', 'XXDX'],
          7: ['.sss.', '.nnn.'],
          8: ['ssgPPP', 'ssDXXX'],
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
    // The Diamond from Cranmer Road, HelenK, 3 April 2016. Narrow lights
    // between broad flecked panels. Bay spacing and finish are estimates.
    // The photo leaves the door location unclear. Keep its position and the EA roof profile.
    // https://www.geograph.org.uk/photo/4893521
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
        // Each 2.95 m module has a single tall light and pale kick panel.
        // The third module keeps the full entrance and canopy.
        widths: { 0: [0.8, 1.35, 1.6, 1.35, 0.8, 2.95, 0.8, 1.35, 1.6, 1.35, 1.6, 1.35, 0.8] },
        recesses: {
          0: {
            deep: 0.14,
            sill: 0.065,
            screen: { deep: 0.14, frame: 'enamel:#bdbcb1', glass: 'glass:#465251' },
          },
        },
        finishes: { f: 'flint:#797975' },
        clad: { 0: ['fffff.fffffff'] },
        walls: { 0: ['.X.X.D.X.X.X.'], 3: ['XwwX'], 4: ['wXXw'], 7: ['XXXDXX'] },
        roofLights: 4.9,
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
