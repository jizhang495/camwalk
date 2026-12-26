import type { StreetStudy } from '../streetStudies'

// Coldhams Lane at the Newmarket Road junction. The Stockwool scheme has
// brick elevations and steps from four to six floors. Approximate the varied
// parapet as a set-back top storey above the main EA 15.4 m roof datum.
// Bay count, service windows and finishes estimated. The public front turns
// the corner, with the service wing behind it to the north.
// https://www.stockwool.co.uk/our-projects/hotels-student-living/premier-inn-cambridge/
// https://democracy.cambridge.gov.uk/documents/s35647/161088S73%20-%20Report.pdf
export default {
  blocks: [
    [
      'w194616028',
      'studentRooms',
      {
        front: 0,
        floors: 5,
        eaves: 15.4,
        ridge: 15.4,
        ground: 3.65,
        parapet: 0.45,
        overhang: 0.04,
        paths: false,
        wall: 'brick:#ac7052',
        base: 'brick:#724a3f',
        panel: 'zinc:#726d67',
        frame: '#444345',
        door: '#563763',
        slab: '#533863',
        trim: '#726d65',
        sizes: { P: [1.1, 1.66, 1], w: [1.31, 1.62, 2] },
        pitch: 3.27,
        bands: [
          [3.56, 0.19, 'zinc:#544c49'],
          [15.25, 0.18, 'brick:#855b48'],
        ],
        walls: {
          0: ['PPPPwPPPPwPPPP', 'XXDX.XXWW.WWLL'],
          1: ['wn', 'LL'],
          3: ['wwwgww', 'w..g.d'],
          5: ['Pww', 'www'],
          6: ['Pw', 'XX'],
          7: ['PwwPPwwPPww', 'XXXX.XXXW.W'],
        },
        clad: { 0: ['....a....a....', '..b...........'], 7: ['...a...a...', '...........'] },
        finishes: { a: 'brick:#8b5943', b: 'zinc:#604576' },
        usual: ['w', 's'],
        top: { back: 1.35, high: 3.85, wall: 'zinc:#767578', usual: ['w'] },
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
