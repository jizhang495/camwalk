import type { StreetStudy } from '../streetStudies'

// Titan House. Three tall storeys of yellow-brown brick with irregular
// windows in blue metal frames. The rounded lead cap is approximated
// with a shallow polygonal roof. The 2012 appraisal describes a tower
// either side of No. 102. Model only the Castle Park side of this block.
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=18
// OSM footprint and levels, EA 1 m main roof at 774e0cc2a. The tower
// height, window groupings, entrance and colours are visual estimates.
export default {
  blocks: [
    [
      'w48630013',
      'councilFlats',
      {
        front: 11,
        wall: 'gault:#b39971',
        roof: 'hip',
        eaves: 9.8,
        ridge: 11.9,
        cover: 'zinc:#697078',
        floors: 3,
        ground: 3.53,
        overhang: 0.11,
        head: 2.5,
        bars: [
          { at: [-0.18, 32.66, -0.06, 13.92], crown: 4.1 },
          { turret: [1.78, 7.24, 4.04], sides: 12, eaves: 11.6, ridge: 13.35 },
          { edge: 8, deep: 5.3, roof: 'flat' },
          { edge: 2, deep: 5.27, roof: 'flat' },
        ],
        bands: [
          [0.49, 0.27, 'gault:#998164'],
          [9.48, 0.18, 'gault:#d5bd8e'],
        ],
        frame: '#24445c',
        trim: '#3d5262',
        gutter: '#37464c',
        sill: '#5d707b',
        door: '#294257',
        canopy: 'slab',
        slab: '#375362',
        pitch: 2.8,
        sizes: { n: [0.75, 1.61, 1], w: [1.35, 1.63, 2], W: [2.09, 1.63, 3] },
        walls: {
          11: ['Wnww.WgW.wwnW', 'WnnW.wgw.WnnW', 'Wn.WnXDXnW.nW'],
          8: ['Wnw'],
          2: ['ggg'],
          5: ['wwWnwwWnwwWn', 'wwWnwwWnwwWn', 'wwWnwwDnw.Wn'],
          0: ['n'],
        },
        usual: ['n'],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
