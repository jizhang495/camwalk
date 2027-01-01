import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// At the junction the two railed doors and the short horizontal
// light repeat behind the white corner panels of w869928380.
// Geograph 7579630. The other side of the junction is an estimate.
const tall = {
  edge: 0,
  floors: 3,
  eaves: 8.274,
  ridge: 11.336,
  overhang: 0.089,
  wall: 'gault:#d7bb89',
  cover: 'slate:#494950',
  crest: '#58595a',
  frame: '#262727',
  sill: '#353735',
  gutter: '#242523',
  trim: '#2e2e2b',
  pipe: '#302f2b',
  door: 1.073,
  paint: '#282a28',
  porch: 'hood',
  porchSize: [2.107, 0.86],
  hood: '#beb4a3',
  porchPaint: '#e0dacb',
  doorStyle: 'plank',
  glazing: 'plain',
  lower: [[0.678, 1.28, 2, 2.229, 1.203]],
  upperWindows: [
    [0.194, 0.762, 1, 4.757, 0.318],
    [0.678, 1.428, 2, 5.083, 2.042],
  ],
  juliet: 'bars',
  stack: 'right',
  pots: 2,
  potColour: '#99583f',
  stackHigh: 0.793,
  stackLong: 0.964,
  stackWall: 'gault:#d1b681',
  stackBand: 'gault:#ae8b56',
  garden: 'hedge',
  leaves: '#878647',
  divider: 'rail',
  screen: false,
  paving: 'flags',
  bins: false,
} satisfies HomeChange

export default {
  // Park between the paths to 50, 48 and 46. Leave the drive at 21.9 m clear.
  parking: [
    [2, 16.43, -1.93, 2],
    [2, 28.48, -1.93, 3],
    [2, 34, -1.93, 0],
  ],
  homes: [
    {
      type: 'flushRow',
      ...tall,
      homes: [
        // At 50 the path also turns towards the service drive. Leave
        // the end of the hedge open beside the return of the railing.
        [
          'w205900159',
          'L',
          {
            stack: 'both',
            leaves: '#788048',
            garden: 'open',
            fences: [
              ['hedge', [1.975, -3.584], [5.402, -3.579], 1.27],
              ['rail', [-0.23, -2.963], [-0.23, -0.9], 0.92],
            ],
          },
        ],
        ['w869928383', 'L', { wall: 'gault:#d5b783', leaves: '#8e914b' }],
        ['w869928382', 'L', { paint: '#393d37', leaves: '#708046' }],
        ['w869928381', 'L', { wall: 'gault:#d9be8b' }],
      ],
    },
    {
      type: 'flushRow',
      ...tall,
      eaves: 8.134,
      ridge: 11.128,
      garden: 'rail',
      stack: 'none',
      upperWindows: [
        [0.203, 0.738, 1, 4.879, 0.689],
        [0.671, 1.461, 2, 4.974, 2.042],
      ],
      homes: [
        ['w869928379', 'R', { paint: '#413c33' }],
        ['w869928378', 'L', { wall: 'gault:#d3ba8b', paint: '#3b484a' }],
        ['w869928377', 'R', { garden: 'hedge', ridge: 11.81, stack: 'right' }],
        ['w869928376', 'L', { garden: 'hedge', ridge: 11.91, paint: '#56423e' }],
        ['w869928375', 'L', { ridge: 11.86, wall: 'gault:#d0b27b' }],
      ],
    },
  ],
} satisfies StreetStudy
