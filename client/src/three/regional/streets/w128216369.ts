import type { StreetStudy } from '../streetStudies'

// Milton Road, D12 B245. The one-way service drive also serves
// w95211356. Keep the church porch, paving, gable and canopy separate.
// The red-brown tiles and pale brick of the parish buildings are visible
// from the entrance, 11 June 2025:
// https://www.cambridge2000.com/cambridge2000/html/2025/P61110385o.html
// https://taking-stock.org.uk/building/cambridge-st-laurence/ places
// the parish room behind the link to the presbytery. EA TL4555, 1 m
// composite, shows its ridge parallel to edge 0 and the flat roof of
// w27117958 at 7.93–8.06 m. Both heights are above local terrain.
// David Howard, 2 May 2021, across the Hurst Park Avenue entrance.
// https://www.geograph.org.uk/photo/6835260
// A dark fascia, upper tile hanging and a slim stair window on the
// Milton Road block. Retain the estimated door on the service drive.

export default {
  blocks: [
    [
      'w166075649',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.34,
        ridge: 8.74,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#b69c6b',
        cover: 'concrete:#614d42',
        trim: '#ded2b5',
        gutter: '#423b36',
        walls: { 0: ['wWw', 'wDw'], 1: ['Wnw', 'Wnw'], 2: ['wWw', 'wwW'], 3: ['sws', 'sws'] },
        glazing: 'top',
        door: '#654333',
        canopy: 'hood',
        head: 2.28,
        sizes: { w: [1.22, 1.31, 2], W: [1.9, 1.36, 3], n: [0.73, 1.09, 1] },
        paths: false,
      },
    ],
    [
      'w27117958',
      'councilFlats',
      {
        front: 0,
        floors: 3,
        roof: 'flat',
        eaves: 7.89,
        ridge: 7.89,
        parapet: 0.14,
        overhang: 0.08,
        wall: 'gault:#b39c7f:#917964:0.43',
        cover: 'felt:#6f716f',
        frame: '#e9e8df',
        trim: '#302f31',
        gutter: '#383739',
        finishes: { t: 'tile:#423a38', p: 'board:#7b9795' },
        clad: { 0: ['.ttttttt.', '.........'], 1: ['.p.'] },
        walls: { 0: ['.W.w.w.W.', '.F.w.w.F.'], 1: ['.n.'], 2: ['wWggWw', 'wWgDWw'], 3: ['sw.', 'sw.'] },
        widths: { 0: [0.55, 3.38, 1.08, 2.81, 2.66, 2.81, 1.08, 3.38, 0.55], 1: [4.95, 1.08, 3.67] },
        sizes: {
          W: [2.65, 1.49, 3],
          F: [2.65, 1.96, 3],
          w: [2.14, 1.49, 3],
          n: [0.86, 1.64, 1],
          s: [0.94, 0.93, 1],
        },
        glazing: 'top',
        sheetFrames: true,
        bands: [
          [0.16, 0.22, 'brick:#735646'],
          [7.59, 0.28, 'board:#25282a'],
        ],
        fences: [
          ['hedge', [3.68, -1.13], [17.56, -1.13], 1.53, '#59403f'],
          ['hedge', [20.14, 4.62], [20.14, 8.25], 1.33, '#475934'],
        ],
        head: 2.19,
        canopy: 'slab',
        door: '#424e55',
        recesses: { 0: { deep: 0.108, sill: 0.072 }, 2: { deep: 0.105, sill: 0.064 } },
      },
    ],
  ],
} satisfies StreetStudy
