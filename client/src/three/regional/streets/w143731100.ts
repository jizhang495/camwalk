import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Rustat Close, northern court. Cambridge 2000, 19 April 2007, Baily
// Garner's small blocks and lower entrance on the former Leica works.
// https://cambridge2000.com/cambridge2000/html/2007/P41919861e.html
// Continue the two shallow pitches used to suggest a curved roof on
// w1136302720, immediately west (w143731097). OSM at 774e0cc2a, EA 1 m
// composite (2022). The window modules, partitions and exact paths within
// the court are inferred. No sign or public entrance marker.
const wing = {
  floors: 2,
  eaves: 5.9,
  ridge: 7.1,
  roof: 'gable',
  ridges: 'along',
  wall: 'gault:#c5a778',
  panel: 'board:#936c50',
  cover: 'zinc:#777f85',
  frame: '#e3e3da',
  trim: '#83888b',
  door: '#465459',
  overhang: 0.26,
  sizes: { W: [1.93, 1.41, 3], w: [1.23, 1.32, 2] },
  usual: ['.'],
} satisfies BlockOptions

export default {
  blocks: [
    // The bridge sees one uninterrupted north face. No side windows
    // in either party wall. Doors face south into the court.
    [
      'w1136302719',
      'slopeFlats',
      {
        ...wing,
        front: 3,
        walls: { 1: ['WwwW'], 3: ['PnwW', 'wdwW'] },
        paths: [
          [
            [3.61, -0.32],
            [3.61, -1.54],
          ],
        ],
      },
    ],
    // At the return to the close only the first 4.9 m of edge 4
    // reaches the court. Edge 3 touches the neighbouring wing. Carry
    // the return below both doors to the walk from w1136302720.
    [
      'w1136302718',
      'slopeFlats',
      {
        ...wing,
        front: 2,
        ridge: 7.3,
        walls: { 1: ['swn', 'swn'], 2: ['wWwwW'], 4: ['nPwwW', 'dw...'] },
        widths: { 4: [2.23, 2.52, 2.23, 2.15, 2.37] },
        mitrePaths: true,
        paths: [
          [
            [11.75, 8.5],
            [11.75, 10.4],
            [19.56, 10.03],
          ],
        ],
      },
    ],
    // Single storey hall. The roof of the short arm falls across
    // the long one. Keep the short front return clear for the turn.
    [
      'w1136302717',
      'slopeFlats',
      {
        ...wing,
        front: 2,
        floors: 1,
        eaves: 3.1,
        ridge: 4.8,
        bars: [
          { edge: 2, deep: 6.7, more: [0.2, 0.18] },
          { edge: 7, deep: 9.05, more: [0.12, 0.16] },
        ],
        canopy: 'slab',
        walls: { 0: ['n'], 1: ['s'], 2: ['gDgwwW'], 4: ['wwnW'], 5: ['w'], 6: ['Wwn'], 7: ['WnW'] },
        widths: { 2: [1.75, 2.38, 1.75, 3.42, 3.38, 4.03] },
      },
    ],
    // Three-storey block across the street. A glazed stair faces
    // the entrance hall. Upper French windows face Rustat Road.
    [
      'w143731170',
      'slopeFlats',
      {
        ...wing,
        front: 2,
        floors: 3,
        eaves: 8.5,
        ridge: 9.9,
        walls: { 0: ['wJPwwJw', 'wWwwwWw'], 1: ['nWn'], 2: ['WwngnwW', 'WwnDnwW'], 3: ['Wnw', 'Wsw'] },
        clad: { 2: ['..bbb..', '.......'] },
        finishes: { b: 'board:#966e52' },
      },
    ],
  ],
} satisfies StreetStudy
