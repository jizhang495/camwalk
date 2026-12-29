import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Cambridge Museum of Technology. See the three matching blocks for the
// evidence on the masonry. OSM 16 Dec 2026 and the 2022 EA ranges read
// from east to west across the yard. w115606611 combines the 1909 and
// 1937 additions under a single outline. Divide it at the last bay on
// the west, with a slightly lower felt cap over the later end.
const works = {
  wall: 'gault:#c5ae83',
  trim: '#544e47',
  cover: 'slate:#535558',
  overhang: 0.115,
  street: ['.'],
} satisfies BlockOptions
export default {
  blocks: [
    ['w115606599', 'store', { ...works, front: 3, eaves: 7.2, ridge: 11.1, roof: 'gable', ridges: 'across' }],
    [
      'w115606607',
      'store',
      {
        ...works,
        front: 4,
        eaves: 6.42,
        ridge: 8.91,
        roof: 'hip',
        // The roof lantern supplies the last 89 cm of the measured ridge.
        bars: [{ at: [-0.1, 8.77, -0.09, 16.85], ridges: 'across' }],
      },
    ],
    [
      'w115606611',
      'store',
      {
        ...works,
        front: 2,
        // Quieter buff stocks with dark pointing on the flat-roofed range.
        wall: 'gault:#95866e:#544a41:0.78',
        cover: 'felt:#66645e',
        eaves: 5.2,
        parapet: 0.15,
        bars: [
          { at: [-0.2, 10.47, -0.16, 9.75], eaves: 5.88, roof: 'flat' },
          { at: [10.47, 14.57, -0.16, 9.75], eaves: 5.2, roof: 'flat' },
        ],
      },
    ],
    // Small freestanding counter opposite the main doors. No height fit.
    // Estimated low timber cladding, serving opening and shutters. No lettering.
    [
      'w115606609',
      'store',
      {
        front: 1,
        eaves: 2.86,
        ridge: 3.23,
        roof: 'lean',
        cover: 'zinc:#515356',
        wall: 'plank:#66594c',
        frame: '#363b38',
        trim: '#383b35',
        door: '#526058',
        gutter: '#343636',
        walls: { 1: ['dWW.'], 0: ['.s'], 3: ['L..'], 2: ['w.'] },
        widths: { 1: [1, 1.6, 1.6, 0.55] },
        sizes: { W: [2.7, 1.3, 3] },
        head: 2.32,
        overhang: 0.28,
      },
    ],
  ],
} satisfies StreetStudy
