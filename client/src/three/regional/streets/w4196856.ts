import type { StreetStudy } from '../streetStudies'

// Clifton Court, east of Clifton Road at Cherry Hinton Road. Two floors,
// pitched tiled ranges, brick, dark glass at the corner and pale infill
// from the Savills particulars (2023, pp 1–2):
// https://assets.savills.com/properties/GB0405L61519/dcd251690cff74717b1f22ef129a035e-clifton-court-brochure.pdf
// OSM stepped wings and EA regional heights at b4224293, checked 26 Dec 2026.
// Estimate roof intersections, bays, recess colours and rear office entries.
// Opposite, w173297362 wraps the bend above the walk w176821640. Estimate
// the shopfront and upper cladding from the footprint and 7.6–8.7 m range.
// Leave the tenant unnamed. The service lane w1238227763 runs behind it.
export default {
  blocks: [
    [
      'w143731174',
      'store',
      {
        front: 35,
        floors: 2,
        eaves: 7.8,
        ridge: 9.8,
        roof: 'hip',
        cover: 'plain:#734c3e',
        bars: [
          { at: [-2.6, 23.5, -0.5, 76.2], ridges: 'across' },
          { at: [-38.2, 3.9, 56.4, 86], ridges: 'along' },
        ],
        wall: 'brick:#a8644e',
        frame: '#303537',
        door: '#376659',
        canopy: 'slab',
        piers: 0.17,
        pitch: 3.25,
        usual: ['W'],
        sizes: { W: [2.48, 1.85, 3], F: [1.9, 2.64, 2] },
        walls: {
          0: ['XXgX', 'XXDX'],
          1: ['XXgWW', 'XXgWW'],
          3: ['WWW'],
          7: ['WWWW'],
          9: ['WWWW'],
          13: ['gg', 'WD'],
          21: ['WW', 'DW'],
          26: ['FF', 'FD'],
          34: ['WWWW', 'WWDW'],
          35: ['WWgWW', 'WWgWW'],
          38: ['WWWW'],
          40: ['FF'],
          42: ['WWgWW'],
          44: ['XFFX'],
        },
        clad: { 3: ['a', '.'], 9: ['a', '.'], 35: ['aa.aa', '.....'], 38: ['a', '.'], 44: ['.aa.', '....'] },
        finishes: { a: 'render:#e6deca' },
        bands: [
          [3.47, 0.24, 'brick:#834838'],
          [7.3, 0.23, 'brick:#81483a'],
        ],
      },
    ],
    [
      'w173297362',
      'store',
      {
        front: 8,
        floors: 2,
        eaves: 7.9,
        ground: 4.08,
        parapet: 0.42,
        wall: 'brick:#a67956',
        upper: 'zinc:#acafa7',
        cover: 'zinc:#838685',
        frame: '#3b4348',
        canopy: 'slab',
        slab: '#585e62',
        door: '#32404a',
        bands: [
          [3.49, 0.48, 'board:#42494c'],
          [7.27, 0.21, 'zinc:#626f73'],
        ],
        walls: {
          0: ['X'],
          1: ['X'],
          2: ['X'],
          3: ['FF', 'DX'],
          4: ['X'],
          5: ['X'],
          6: ['X'],
          8: ['W.WWW.WW', 'XXDXXXXX'],
          10: ['gg', 'gD'],
          12: ['W.W.W', 'XXXXW'],
          13: ['..s.s.', 'L...Ls'],
          14: ['s..s....s...', '..L..ss...G.'],
          17: ['X'],
        },
      },
    ],
  ],
} satisfies StreetStudy
