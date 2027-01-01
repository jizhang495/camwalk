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
// Window divisions, door positions and the flats' finishes are estimates.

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
        wall: 'gault:#b19871',
        cover: 'felt:#6f716f',
        frame: '#dededc',
        trim: '#625f5b',
        gutter: '#48413a',
        walls: { 0: ['WsWWsW', 'WsWWsW'], 1: ['.ns', '.ns'], 2: ['wWggWw', 'wWgDWw'], 3: ['sw.', 'sw.'] },
        sizes: { W: [2.12, 1.24, 3], w: [1.44, 1.26, 2], s: [0.94, 0.93, 1] },
        bands: [[0.16, 0.22, 'brick:#735646']],
        head: 2.19,
        canopy: 'slab',
        door: '#424e55',
        recesses: { 0: { deep: 0.108, sill: 0.072 }, 2: { deep: 0.105, sill: 0.064 } },
      },
    ],
  ],
} satisfies StreetStudy
