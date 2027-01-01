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
    // Keep the two long sheds. The brick office has five matching pairs
    // of windows and a flat roof. The door is at the end of w1321885376,
    // on the Henley Way side. See the matched photo and Cam Skate visit
    // details in the record for w171931910.
    [
      'w171931910',
      'store',
      {
        front: 3,
        eaves: 4.157,
        ridge: 5.587,
        roof: 'gable',
        cover: 'zinc:#797c7d',
        bars: [
          { at: [-0.15, 42.85, -0.16, 16], ridges: 'along' },
          { at: [0.05, 24.95, 13.9, 28.15], ridges: 'along' },
          { edge: 10, deep: 7.817, more: [0.3, 0.2], roof: 'flat', eaves: 5.574, parapet: 0.283 },
        ],
        wall: 'zinc:#bebfba',
        head: 3.25,
        trim: '#383c3b',
        gutter: '#323736',
        frame: '#344242',
        garageDoor: '#494e51',
        door: '#254966',

        widths: {
          0: [2.462, 4.114],
          2: [3.804, 3.23, 8.629],
          3: [6.73, 5.102, 13.12, 3.81, 13.87],
          7: [2.761, 3.861, 2.789, 2.804],
          10: [3.519, 3.01, 3.01, 3.01, 3.105],
        },
        sizes: { W: [1.536, 1.614, 1], G: [3.397, 3.418, 1] },
        walls: { 0: ['.D'], 2: ['.d.'], 3: ['.G.d.'], 4: ['.s.G'], 7: ['sGs.'], 10: ['WWWWW'] },
        clad: { 0: ['aa'], 9: ['a'], 10: ['aaaaa'] },
        finishes: { a: 'brick:#966b54' },
      },
    ],
  ],
} satisfies StreetStudy
