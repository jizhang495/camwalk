import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Gilbert Road. The sports hall is now in places/chestertonSportsEntry.ts
// with the parked approach. See also places/chestertonCollege.ts.
// https://www.cambridge2000.com/cambridge2000/html/2020/P62419373m.html
// OSM 16 Dec 2026, EA 2022 1 m roof ranges. The science roof, lights
// and finishes are estimates. The Sixth Form occupies the cut-out in
// w1210944359 and must remain blind on edges 0, 1 and 5. No public
// route through school.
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
