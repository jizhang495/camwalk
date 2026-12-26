import type { StreetStudy } from '../streetStudies'

// East side of the tracks, behind Great Eastern Street. OpenStreetMap
// in the 26 Dec 2026 checkout (774e0cc2a) provides the three footprints
// on the private service road and the long gabled roof. No accepted EA
// fits or confirmed occupiers. Heights, openings, cladding, roof lights
// and the smaller roof forms are estimates from the widths and setting.
// Keep the working doors towards the access and the railway backs quiet.
// No generated paths onto private land.

export default {
  blocks: [
    [
      'w1183464761',
      'store',
      {
        front: 0,
        eaves: 4.05,
        ridge: 5.73,
        roof: 'gable',
        ridges: 'along',
        wall: 'brick:#906c56',
        cover: 'zinc:#787e80',
        trim: '#646c6e',
        gutter: '#43494c',
        door: '#4d5a5c',
        garageDoor: '#68716f',
        head: 3.04,
        roofLights: 6.8,
        overhang: 0.22,
        bands: [
          [0.48, 0.19, 'brick:#715447'],
          [3.65, 0.24, 'brick:#775643'],
        ],
        sizes: { G: [3.11, 3.27, 0], s: [1.27, 0.77, 2], L: [1.58, 2.25, 0] },
        walls: { 0: ['LssGssGssd'], 1: ['sLs'], 2: ['.ss.ss.ss.'], 3: ['.s.'] },
        widths: { 0: [1, 0.9, 0.9, 1.42, 0.9, 0.9, 1.42, 0.9, 0.9, 1] },
      },
    ],
    [
      'w1337808032',
      'store',
      {
        front: 0,
        eaves: 2.93,
        ridge: 3.68,
        roof: 'mono',
        ridges: 'along',
        wall: 'zinc:#8b8f87',
        cover: 'zinc:#737b7b',
        frame: '#dedbd1',
        trim: '#535d60',
        door: '#506355',
        glazing: 'top',
        overhang: 0.17,
        bands: [[0.16, 0.27, 'render:#757571']],
        head: 2.33,
        sizes: { w: [1.57, 1.04, 2], L: [1.64, 2.13, 0] },
        walls: { 0: ['LwwdwwL'], 1: ['s'], 2: ['.s..s.'], 3: ['.'] },
      },
    ],
    [
      'w1337816008',
      'store',
      {
        front: 0,
        eaves: 2.49,
        ridge: 2.72,
        roof: 'lean',
        overhang: 0.08,
        wall: 'board:#70776e',
        cover: 'felt:#525759',
        door: '#484e4a',
        trim: '#555c55',
        walls: { 0: ['L'] },
        sizes: { L: [1.35, 2.01, 0] },
      },
    ],
  ],
} satisfies StreetStudy
