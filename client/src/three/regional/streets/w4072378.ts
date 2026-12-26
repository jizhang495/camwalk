import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Gilbert Road. The 1974 pool and gym in places/chestertonCollege.ts have
// their own outlines west of the later sports hall. East entrance from
// the end of w4072383. Compare the 2000 and 2020 school photographs.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8312295.html
// https://www.cambridge2000.com/cambridge2000/html/2020/P62419373m.html
// OSM 16 Dec 2026, EA 2022 1 m roof ranges. The sports hall roof breaks,
// entrance screens, science roof, lights and red/white finishes are
// estimates. The Sixth Form occupies the cut-out in w1210944359 and
// must remain blind on edges 0, 1 and 5. No public route through school.
const wing = {
  wall: 'render:#e6e5de',
  frame: '#344a58',
  door: '#3f5467',
  trim: '#51575d',
  gutter: '#424c58',
  canopy: 'slab',
  glazing: 'top',
  slab: '#d7d4c8',
  piers: 0.096,
  overhang: 0.16,
  cover: 'zinc:#7b8284',
  sizes: { W: [2.74, 2.21, 4], w: [1.83, 1.83, 3], s: [2.45, 0.86, 3] },
  street: ['.'],
  usual: ['.'],
  paths: false,
} satisfies BlockOptions
export default {
  blocks: [
    // High span with a lower strip at each end. The west side of the
    // hall follows the whole run of the existing pool without an opening.
    [
      'w148825581',
      'store',
      {
        ...wing,
        front: 2,
        eaves: 6.3,
        ridge: 10,
        roof: 'gable',
        wall: 'brick:#a16a52',
        head: 4.78,
        parapet: 0.14,
        bars: [
          { at: [-15.85, 0.12, 9.67, 30.4], roof: 'flat', eaves: 4.73, cover: 'felt:#666864' },
          { at: [-0.1, 34.47, -0.12, 30.56], ridges: 'along' },
          { at: [34.32, 44.17, 2.2, 24.38], roof: 'flat', eaves: 5.59 },
          { at: [25.91, 37.52, 24, 32.24], roof: 'flat', eaves: 5.39 },
        ],
        bands: [
          [0.52, 0.22, 'brick:#794c42'],
          [4.94, 0.54, 'zinc:#828d8f'],
        ],
        walls: {
          0: ['L..ss'],
          1: ['s.s'],
          2: ['.sss.sss.sss.'],
          4: ['FwF'],
          5: ['ss.FDFF'],
          7: ['L.'],
          8: ['.ss'],
          11: ['..s.s.'],
        },
        widths: { 5: [1, 1, 0.8, 1.2, 1, 1.2, 1.2] },
        clad: { 5: ['...aaaa'], 4: ['aaa'] },
        finishes: { a: 'board:#41596a' },
        sizes: { F: [3.18, 4.26, 4], s: [1.95, 0.98, 3] },
      },
    ],
    [
      'w1210944357',
      'store',
      {
        ...wing,
        front: 0,
        eaves: 7.3,
        ridge: 8.7,
        floors: 2,
        roof: 'mono',
        base: 'brick:#995e48',
        head: 2.88,
        walls: { 0: ['WWWWWWW', 'WWWDWWW'], 1: ['ww', 'wL'] },
        bands: [[3.49, 0.22, 'zinc:#797f83']],
      },
    ],
    [
      'w1211055331',
      'store',
      {
        ...wing,
        front: 4,
        floors: 2,
        eaves: 7.7,
        roof: 'flat',
        parapet: 0.25,
        head: 3.04,
        plant: [
          [9, 5.8, 5.3, 3.1, 1.6],
          [17, 7, 4.3, 2.9, 1.15],
        ],
        walls: { 4: ['WWgWWW', 'WWDWWW'], 2: ['FF', 'Fw'] },
        bands: [
          [0.3, 0.24, 'brick:#99604a'],
          [3.73, 0.3, 'zinc:#636c72'],
        ],
        clad: { 4: ['..a...', '..a...'] },
        finishes: { a: 'zinc:#364863' },
      },
    ],
    [
      'w1210944362',
      'store',
      {
        ...wing,
        front: 1,
        eaves: 3.2,
        ridge: 6,
        roof: 'zigzag',
        gables: 3,
        bars: [{ at: [-0.18, 33.92, -0.18, 22.61] }],
        wall: 'brick:#a4674e',
        frame: '#d9ded9',
        head: 2.64,
        walls: { 0: ['.wwww.'], 1: ['WWWWWWWWW'], 2: ['WDWWW.'], 3: ['ss.WWW.ss'] },
        widths: { 2: [1.2, 1, 1.2, 1.2, 1.2, 0.8] },
        bands: [[2.79, 0.21, 'board:#475562']],
        sizes: { W: [2.82, 1.78, 4], w: [1.81, 1.73, 3], s: [2.41, 0.77, 3] },
      },
    ],
  ],
} satisfies StreetStudy
