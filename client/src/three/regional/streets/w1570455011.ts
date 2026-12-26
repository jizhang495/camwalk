import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Cherry Hinton Road north side, east end of the row beyond Rustat Road.
// Independent Schools Inspectorate 2025 entry, 87-89 Cherry Hinton Road:
// https://www.isi.net/institutions/pfe/cambridge-seminars-college-8298
// OSM 774e0cc2a for the service fronts including the path w1570455013 to
// Hinton House. EA 2022 lidar composite for w172298795 and w861186943.
// Remaining heights, glazing patterns and finishes estimated. Model the
// street elevation and the low wings, leaving the uses of the other
// buildings open. No college or guest house signage assumed current.

const old: BlockOptions = {
  wall: 'gault:#baa880',
  cover: 'slate:#68656a',
  roof: 'gable',
  floors: 2,
  glazing: 'bars',
  lintel: 'render:#eadebf',
  canopy: 'hood',
  door: '#344948',
  trim: '#ebe6dc',
  frame: '#eee7da',
  sizes: { w: [1.23, 1.62, 2] },
  stackWall: 'gault:#aa9068',
}
export default {
  homes: [
    // This house turns its longer front west, towards Rustat Road.
    {
      type: 'redBayRow',
      edge: 6,
      road: 'w143731104',
      wall: 'brick:#995944',
      cover: 'slate:#58575c',
      eaves: 6.12,
      ridge: 8.51,
      depth: 5.97,
      rear: [5.25, 7.19, 'gable'],
      side: [5.29, 7.19, 'gable'],
      outrigger: false,
      flatBacks: true,
      panes: [2, 1],
      stack: 'both',
      stackIn: 1.13,
      pots: 3,
      bay: { shape: 'canted', storeys: 1, at: 0.76, wide: 3.18, out: 0.71, twin: true, top: 'hip' },
      upperWindows: [
        [0.22, 1.58, 2],
        [0.5, 1.02, 1],
        [0.78, 1.58, 2],
      ],
      garden: 'open',
      paving: 'gravel',
      drive: 'front',
      homes: [['w172507797', 'C', { paint: '#33514c' }]],
    },
  ],
  blocks: [
    [
      'w172298795',
      'store',
      {
        ...old,
        front: 5,
        eaves: 6.6,
        ridge: 9.1,
        ground: 3.43,
        bars: [
          { at: [0, 13.05, 0, 9.5], ridges: 'along' },
          { at: [2.26, 13.1, 9.43, 22.25], eaves: 5.76, ridge: 7.85, ridges: 'across' },
        ],
        stacks: [
          [0.82, 4.76, 4],
          [12.12, 4.76, 4],
        ],
        walls: { 5: ['wwnww', 'wwDww'], 0: ['ww.swws', 'Ww.wdsw'], 1: ['wwWw', 'wwdw'], 2: ['.wss', 's.w.'] },
        bands: [
          [3.18, 0.16, 'render:#e8dcc1'],
          [6.26, 0.12, 'brick:#985741'],
        ],
        canopy: 'slab',
        door: '#364856',
        paths: [
          [
            [6.54, 0],
            [6.54, -3.89],
          ],
        ],
      },
    ],
    [
      'w172298784',
      'store',
      {
        ...old,
        front: 5,
        eaves: 5.64,
        ridge: 7.48,
        roof: 'hip',
        wall: 'painted:#e0dfd5',
        bars: [
          { at: [0, 10.07, 0, 7.63], ridges: 'along' },
          { at: [4.89, 10, 7.56, 13.2], eaves: 3.15, ridge: 4.42 },
        ],
        walls: { 5: ['wwW', 'dWW'], 4: ['wn.s', 'ww.s'], 1: ['.s'] },
        frame: '#545451',
        glazing: 'top',
        door: '#495554',
        paths: [
          [
            [1.73, 0],
            [1.73, -3.28],
          ],
        ],
      },
    ],
    [
      'w861186943',
      'store',
      {
        ...old,
        front: 6,
        eaves: 6.2,
        ridge: 8.8,
        wall: 'brick:#a66f55',
        glazing: 'top',
        bars: [
          { at: [0, 18.83, 0, 8.44], ridges: 'along' },
          { at: [0.91, 8.03, 8.28, 13.95], roof: 'hip', eaves: 5.7, ridge: 7.54 },
        ],
        walls: {
          6: ['wWgwwW', 'wWDwwW'],
          7: ['Www'],
          0: ['wss', 'wsd'],
          2: ['Ww', 'ww'],
          3: ['ns'],
          5: ['w.w'],
        },
        gablets: [[6, 0.415, 3.67, 1.12]],
        bands: [[2.94, 0.17, 'gault:#e2c694']],
        paths: [
          [
            [7.88, 0],
            [7.88, -1.28],
          ],
        ],
        canopy: 'gable',
        door: '#363e43',
      },
    ],
    // The southern projection faces back down the yard. Keep loading
    // doors set in the wall, clear of the service way.
    [
      'w172298797',
      'store',
      {
        front: 7,
        eaves: 3.84,
        ridge: 5.23,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#a76e51',
        upper: 'zinc:#948f82',
        cover: 'zinc:#726d67',
        trim: '#4e5050',
        frame: '#d9d6ca',
        bars: [
          { at: [0, 15.34, 0, 17.17], ridges: 'across' },
          { at: [7.49, 11.36, -2.4, 0.17], roof: 'flat', eaves: 2.95, ridge: 2.95 },
        ],
        walls: { 7: ['GG'], 1: ['dW'], 3: ['L'], 6: ['.sss.'], 4: ['.w.wd'], 5: ['.s..'] },
        garageDoor: '#565d5d',
        door: '#344141',
        sizes: { G: [2.78, 3.13, 1], s: [1.64, 0.76, 2] },
      },
    ],
  ],
} satisfies StreetStudy
