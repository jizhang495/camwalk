import type { StreetStudy } from '../streetStudies'

// Summerfield, north of the playing field. West Cambridge appraisal,
// 2011, pp.43–44, describes the red gabled pair with canted bays, then
// ten slate-roofed Cambridge white brick cottages.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
// No. 2 stands west of No. 1. On the long wall read 12 to 4 from left to
// right, with bays at 9–7 and painted brick at 6–4. No. 3 turns back onto
// the short eastern run. EA 2022 roof heights, OSM line against the lane.
// Door handing, chimney groups and window divisions are estimated.
// Sebastian Ballard, 14 Apr 2008, https://www.geograph.org.uk/photo/783100
// shows the wide splayed bay of No. 2 and the lower slate eaves of the
// east return of No. 3. The paired house is largely outside the frame.
// Keep the short bays at 9–7 shallow beside the path along the row.
export default {
  blocks: [
    [
      'w161910751',
      'gardenCourt',
      {
        front: 7,
        eaves: 6.9,
        ridge: 9.7,
        glazing: 'top',
        ground: 3.15,
        frame: '#ece8da',
        trim: '#674d3e',
        sill: '#c7b691',
        lintel: 'render:#e1d8c2',
        sizes: { w: [1.19, 1.59, 2], W: [1.83, 1.62, 3] },
        head: 2.47,
        wall: 'brick:#985941:#ada087:0.9',
        roof: 'gable',
        ridges: 'across',
        cover: 'plain:#a04d3c',
        floors: 2,
        bay: [3.13, 0.59],
        usual: ['wn', 'ww'],
        pitch: 3.56,
        door: '#673839',
        canopy: 'hood',
        paths: false,
        walls: { 1: ['n', 'd'], 2: ['wwwn', 'wwnw'], 7: ['w', 'C', 'C'] },
        stacks: [[2.01, 8.2, 4]],
      },
    ],
    [
      'w193487649',
      'gardenCourt',
      {
        front: 1,
        eaves: 6.9,
        ridge: 9.8,
        glazing: 'top',
        ground: 3.15,
        frame: '#ece8da',
        trim: '#674d3e',
        sill: '#c7b691',
        lintel: 'render:#e1d8c2',
        sizes: { w: [1.19, 1.59, 2], W: [1.83, 1.62, 3] },
        head: 2.47,
        wall: 'brick:#965641:#ad9d85:0.9',
        roof: 'gable',
        ridges: 'across',
        cover: 'plain:#a04d3c',
        floors: 2,
        bay: [3.13, 0.59],
        usual: ['wn', 'ww'],
        pitch: 3.56,
        door: '#355047',
        canopy: 'hood',
        paths: false,
        walls: { 1: ['w', 'C', 'C'], 6: ['nwww', 'wnww'], 7: ['n', 'd'] },
        stacks: [[1.91, 8.3, 4]],
      },
    ],
    [
      'w161910754',
      'courtFlats',
      {
        front: 7,
        eaves: 5.6,
        ridge: 7.9,
        floors: 2,
        wall: 'gault:#d2c5a6',
        cover: 'slate:#535c66',
        roof: 'gable',
        glazing: 'bars',
        sill: '#eee5d5',
        lintel: 'render:#e4dac6',
        usual: ['wsw', 'www'],
        pitch: 2.66,
        door: '#323b4b',
        bay: [2.18, 0.23],
        bars: [
          { edge: 7, deep: 8.12, more: [0.38, 3.34] },
          // EA 11 Dec 2019, 1 m last returns. About 6.5 m on the
          // short return at X −433 Z 630.5. The long range is higher.
          { edge: 1, deep: 9.58, more: [0.33, 1.53], ridges: 'across', ridge: 6.55 },
        ],
        bands: [[5.3, 0.12, 'gault:#bfb9a4']],
        canopy: 'none',
        overhang: 0.16,
        walls: { 1: ['wnw', 'wdw'], 2: ['nwn', 'sww'], 7: ['wwwwwwCwwCCwwwwwww', 'wddwwdCddCCdwddwwd'] },
        widths: {
          2: [1, 1, 0.78],
          7: [
            1.21, 0.79, 0.79, 1.21, 1.21, 0.79, 1.24, 0.76, 0.76, 1.24, 1.24, 0.76, 1.21, 0.79, 0.79, 1.21,
            1.21, 0.79,
          ],
        },
        clad: { 7: ['............aaaaaa'] },
        finishes: { a: 'painted:#eae7dc' },
        sizes: { w: [1.14, 1.46, 1], d: [1.01, 2.24, 1] },
        stacks: [
          [0.71, 3.76, 2],
          [10.18, 3.76, 4],
          [20.25, 3.76, 4],
          [30.2, 3.76, 3],
          [40.42, 3.76, 4],
          [50.4, 4.1, 2],
        ],
        stackWall: 'gault:#c7b899',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
