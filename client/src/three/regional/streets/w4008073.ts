import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Cannon Court and the adjoining return of New Court. The bright yellow
// bricks and staggered blocks on the east side of Church Street are
// described in the May 2022 Chesterton and Ferry Lane appraisal §4.4.28.
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=20
// Continue the finishes of New Court along the path. Two-storey blocks
// with the low EA composite ridges. Roof line on the north arm, window
// groups, intercom doors, stair glazing and the extent of paving inferred.
const court = {
  floors: 2,
  wall: 'gault:#d5b470',
  cover: 'concrete:#635748',
  gutter: '#61574a',
  trim: '#ebe3cf',
  frame: '#f0eee4',
  door: '#486263',
  pitch: 3.2,
  glazing: 'top',
  canopy: 'slab',
  overhang: 0.28,
  sizes: { W: [2.14, 1.26, 3], w: [1.49, 1.31, 2], n: [0.78, 1.13, 1] },
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w131311020',
      'councilFlats',
      {
        ...court,
        front: 0,
        eaves: 5.4,
        ridge: 6.4,
        bars: [
          { at: [-0.23, 9.47, 0, 12.03], ridges: 'across' },
          { at: [7.96, 15.7, 2.47, 9.34], ridges: 'along' },
        ],
        walls: {
          0: ['Wnw', 'WDw'],
          1: ['.'],
          2: ['Ww'],
          3: ['nw'],
          4: ['wW'],
          5: ['.'],
          6: ['WWw'],
          7: ['wwnW'],
        },
      },
    ],
    [
      'w131311027',
      'councilFlats',
      {
        ...court,
        front: 3,
        eaves: 5.92,
        ridge: 7.06,
        ridges: 'along',
        walls: { 3: ['WwgWW', 'WwDWW'], 2: ['w.'], 1: ['wWWww'], 0: ['sw'] },
      },
    ],
    [
      'w131311055',
      'councilFlats',
      {
        ...court,
        front: 4,
        eaves: 6.2,
        ridge: 7.2,
        ridges: 'along',
        door: '#485052',
        bars: [{ at: [-0.12, 25.67, 0, 8.34] }, { at: [-0.13, 16.52, 0, 9.93] }],
        walls: { 4: ['WgnWWwgW', 'WDnWWwDW'], 3: ['wnW'], 2: ['WwWwW'], 1: ['.'], 0: ['wWW'], 5: ['.w.'] },
        widths: { 4: [3.5, 2.63, 2.2, 3.9, 3.54, 3.22, 2.8, 3.61] },
      },
    ],
  ],
} satisfies StreetStudy
