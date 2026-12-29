import { planBlock } from './homeBlockPlan'
import type { BlockRow } from './homeBlocks'
import { east, pair, rail } from './places/plans/fitzwilliamHomes'

// North side of w4040829. See the Brooklands Avenue appraisal and
// Geograph 7162011 in streets/w4040829.ts. Keep the mapped perimeter,
// extensions, side and rear openings. Edge 0 sets the frame for each.
const rows: BlockRow[] = [
  [
    'w171045220',
    'courtFlats',
    {
      front: 0,
      floors: 3,
      eaves: 10.6,
      ridge: 13.7,
      roof: 'gable',
      cover: 'slate:#545963',
      wall: 'gault:#af976b:#867859:0.86',
      lintel: 'render:#dccbaa',
      frame: '#eeeae0',
      trim: '#363433',
      sheetFrames: true,
      openProfiles: true,
      bands: [],
      bay: east.bay,
      canopy: 'none',
      door: '#33433d',
      glazing: 'bars',
      walls: {
        0: ['CwwCCwwC', east.row],
        1: ['.n.'],
        2: ['wwnwwnwwnwwn', 'wWnwwnwwnWwn'],
        3: ['.n.'],
      },
      widths: { 0: east.shares },
      sizes: { w: [1.33, 2.08, 2], n: [0.82, 1.56, 1], W: [1.93, 1.8, 2] },
      stacks: [
        [7.1, 3.25, 7],
        [21.4, 3.25, 8],
      ],
    },
  ],
  [
    'w171046410',
    'courtFlats',
    {
      front: 0,
      floors: 3,
      eaves: 10.2,
      ridge: 12.9,
      wall: 'gault:#a99870:#857756:0.9',
      cover: 'slate:#5f6064',
      trim: '#353535',
      gablePosts: false,
      sheetFrames: true,
      openProfiles: true,
      bands: [],
      lintel: 'render:#e5d5b7',
      glazing: 'bars',
      canopy: 'none',
      door: '#32434a',
      // The high front gable starts inside the mapped west end. Keep the
      // low extension beyond it and the principal 10.2 / 12.9 m roof.
      bars: [
        { at: [0, 9.8, 0, 14.6], eaves: 6.8, ridge: 9.2, ridges: 'across' },
        { at: [2.8, 8.6, 0, 10], eaves: 9.72, ridge: 11.08, ridges: 'across' },
        { at: [6.9, 22.7, -0.2, 10], ridge: 12.9, ridges: 'along', roof: 'hip', gableEnd: 'right' },
      ],
      walls: { 0: ['.WwCCw', pair.row], 1: ['.n.'], 2: ['wwnw'], 4: ['wn'], 5: ['wwn.'] },
      widths: { 0: pair.shares },
      bay: pair.bay,
      fences: [['rail', ...rail]],
      sizes: { w: [1.31, 1.92, 2], n: [0.75, 1.39, 1], W: [2.1, 1.65, 3] },
      stacks: [[14.6, 4.12, 8]],
    },
  ],
]

export const ranges = new Map(rows.map((row) => [row[0], planBlock(row, [])]))
