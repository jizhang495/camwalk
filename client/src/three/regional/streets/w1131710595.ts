import type { StreetStudy } from '../streetStudies'

// Newmarket Road, north side of the junction. The short commercial
// building sits directly against the footway and the larger former office
// stands back at the bend of the access drive. Retain the survey shapes
// as at 774e0cc2a. The operation of the forecourt and tenants may have
// changed. Roof subdivisions, office piers and workshop doors estimated.
// Cambridge Planning Committee 7 December 2022, Kingsley Walk junction:
// https://democracy.cambridge.gov.uk/documents/s61962/Minutes%20Public%20Pack%2007122022%20Planning.pdf#page=6
export default {
  blocks: [
    [
      'w204544434',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 6.1,
        ridge: 9,
        ground: 3.22,
        overhang: 0.16,
        wall: 'gault:#bca67a',
        base: 'painted:#e4ded2',
        lintel: 'render:#dfd9ca',
        cover: 'slate:#5a5a60',
        walls: { 0: ['wwww', 'WXDW'], 1: ['nw', 'ww'], 3: ['wn', 'wn'] },
        usual: ['w'],
        glazing: 'bars',
        gutter: '#313639',
        door: '#36494c',
        canopy: 'none',
        stacks: [
          [1.07, 3.7, 3],
          [9.24, 3.7, 3],
        ],
      },
    ],
    [
      'w204544433',
      'councilFlats',
      {
        front: 0,
        floors: 3,
        eaves: 9.86,
        ridge: 12.58,
        roof: 'hip',
        crown: 5.35,
        overhang: 0.21,
        wall: 'brick:#9b6450',
        cover: 'slate:#58585d',
        piers: 0.09,
        bands: [
          [3.32, 0.14, 'render:#c9bca5'],
          [6.53, 0.14, 'render:#c9bca5'],
        ],
        frame: '#48494b',
        trim: '#ddd8c9',
        gutter: '#3a3736',
        door: '#3d434a',
        canopy: 'slab',
        pitch: 3.12,
        usual: ['Ww'],
        walls: { 0: ['WWwwgwwWW', 'WWwwDwwWW'], 1: ['wWgWw', 'wWDWw'], 2: ['WwnWWnwW'] },
        sizes: { W: [2.03, 1.66, 3] },
      },
    ],
    [
      'w137011890',
      'store',
      {
        front: 0,
        // Allow the fascia and cap within the surveyed 4.6 m shoulder.
        eaves: 4.46,
        ridge: 6.9,
        roof: 'gable',
        cover: 'zinc:#767979',
        wall: 'brick:#9b765d',
        upper: 'zinc:#8a8e8e',
        gutter: '#343a3d',
        garageDoor: '#4e5659',
        trim: '#434b50',
        frame: '#363b3f',
        bars: [
          { at: [-0.1, 16.54, -0.18, 8.1] },
          { at: [15.49, 32.79, 9.91, 24.41], ridge: 6.91 },
          { at: [14.32, 26.76, -7.76, 15.58], ridges: 'across', ridge: 6.43 },
        ],
        walls: { 0: ['WDXGG'], 2: ['GGGG'], 3: ['L.'], 5: ['.ww.'], 6: ['.ss.'], 8: ['.ww.'] },
        sizes: { G: [3.1, 3.25, 1] },
        bands: [[3.81, 0.37, 'board:#424d54']],
      },
    ],
  ],
} satisfies StreetStudy
