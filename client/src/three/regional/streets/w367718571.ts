import type { StreetStudy } from '../streetStudies'

// Stockwool's hotel falls by a storey along Coldhams Lane, then again
// behind the junction. The separate lift overrun is visible above the
// eastern return on Railpen's June 2024 consultation photographs.
// https://www.stockwool.co.uk/our-projects/hotels-student-living/premier-inn-cambridge/
// https://cambridgeretailpark-future.com/wp-content/uploads/2024/06/230-NMR-Banners-June-2024.pdf
export default {
  blocks: [
    [
      'w194616028',
      'studentRooms',
      {
        front: 7,
        floors: 6,
        eaves: 18.52,
        ridge: 18.52,
        ground: 3.92,
        head: 2.46,
        parapet: 0.13,
        overhang: 0.04,
        paths: false,
        wall: 'gault:#c9ac86',
        base: 'gault:#c3a681',
        upper: 'gault:#c9ac86',
        panel: 'gault:#b29775',
        frame: '#414346',
        door: '#4c2857',
        trim: '#797b7e',
        sill: '#686968',
        sizes: { P: [1.62, 2.15, 1], w: [1.31, 2.04, 1] },
        pitch: 3.27,
        bars: [
          { at: [-2, 38, -0.4, 47], eaves: 12.46, ridge: 12.46 },
          { at: [-2, 38, -0.4, 18.27], eaves: 15.43, ridge: 15.43 },
          { at: [-2, 13.34, -0.4, 18.27], eaves: 18.52, ridge: 18.52 },
          { at: [0.28, 4.42, 11.3, 17.64], eaves: 19.46, ridge: 19.46 },
        ],
        walls: {
          0: ['PPPPwPPPPwPPPP', 'XXDX.XXWW.WWLL'],
          1: ['PP', 'LL'],
          2: ['PP', '..'],
          3: ['wwwgww', 'w..g.d'],
          4: ['PPPg...', '.......'],
          5: ['PPP', '.XX'],
          6: ['PP', 'XX'],
          7: ['PPPPPPPPPPP', 'XDXXXXXXXXX'],
        },
        clad: { 3: ['.aaab.', '....b.'] },
        finishes: { a: 'render:#dadbd7', b: 'zinc:#696e74' },
        usual: ['w', 's'],
      },
    ],
    // Warehouse, 3–5 Coldhams Lane. Railpen's June 2024 consultation notes
    // the change of use. Keep the paired sheds and the small angled entrance
    // against the lane. Exact roof junctions and clerestories inferred.
    // https://cambridgeretailpark-future.com/wp-content/uploads/2024/06/230-NMR-Banners-June-2024.pdf
    [
      'w171931910',
      'store',
      {
        front: 3,
        eaves: 4.3,
        ridge: 5.6,
        roof: 'gable',
        cover: 'zinc:#797c7d',
        bars: [
          { at: [-0.15, 42.85, -0.16, 16], ridges: 'along' },
          { at: [0.05, 24.95, 13.9, 28.15], ridges: 'along' },
          { edge: 10, deep: 10, more: [0.3, 0.2], roof: 'flat', eaves: 4.15 },
        ],
        wall: 'brick:#89543e',
        bands: [[3.84, 0.76, 'zinc:#696c69']],
        head: 3.25,
        trim: '#383c3b',
        gutter: '#323736',
        frame: '#344242',
        garageDoor: '#494e51',
        door: '#43605a',
        canopy: 'slab',
        slab: '#394d4b',
        walls: { 0: ['.G'], 2: ['.ss.'], 3: ['.s.s.G...s.d'], 4: ['.s..'], 7: ['s.ss'], 10: ['XDXW.'] },
      },
    ],
  ],
} satisfies StreetStudy
