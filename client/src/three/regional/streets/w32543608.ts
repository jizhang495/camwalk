import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Rivar Place: eight small cottages on a path behind Rivar House. Left is south, so the
// numbers rise from left to right.
//
// Seen on two undated pictures of an estate agent for number 4 (online on 25 December
// 2026): one cream paint over all the brickwork, curved heads over the doors and lower
// windows, the doors and windows of 4 to 6, and the low rooms along the back.
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridge, chimneys and the low rooms, 3.5 m deep. Estimated: the doors of 1 to 3,
// 7 and 8 and all rear windows. The doors stand in pairs between the chimneys.
const cream = 'painted:#efe9d8'
/** Low rooms behind one home, in line with those of its neighbours. */
const lean = (wide: number, deep: number): HomeOptions => ({
  add: [
    {
      at: [0, wide, deep, deep + 3.5],
      wing: {
        eaves: 2.45,
        ridge: 2.95,
        roof: 'lean',
        wall: cream,
        // White plastic door and a window with two lights, as behind number 4.
        walls: { rear: { door: 0.78, lower: [[0.34, 1.25, 2, 2.1, 1.05]] } },
      },
    },
  ],
})

export default {
  tarmac: true,
  homes: [
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.15,
      ridge: 7.1,
      depth: 7.5,
      wall: cream,
      sides: cream,
      lintel: cream,
      arch: 'segment',
      upperArch: 'flat',
      sill: '#e9e3d2',
      gutter: '#26282a',
      frame: '#f1f1ec',
      heads: [2.2, 4.8],
      tall: [1.1, 1.35],
      door: 0.62,
      lower: [[0.66, 0.92, 1]],
      upperWindows: [[0.66, 0.88, 1]],
      panes: [2, 1],
      stack: 'none',
      stackRows: 2,
      pots: 4,
      outrigger: false,
      garden: 'paved',
      homes: [
        // Its front turns a little from that of 2, so its low rooms run on past the party line.
        ['w50922520', 'R', { ...lean(4.88, 7.4), paint: '#dfe0da' }],
        ['w50922522', 'L', { ...lean(3.5, 7.4), paint: '#4a6a58', stack: 'right' }],
        ['w50922523', 'R', { ...lean(3.5, 7.4), paint: '#e6e4da' }],
        [
          'w50922525',
          'L',
          {
            ...lean(3.8, 7.5),
            paint: '#f1f2ef',
            doorStyle: 'half',
            stack: 'right',
            glazing: 'mixed',
            lower: [[0.66, 0.92, 2]],
          },
        ],
        ['w50922526', 'R', { ...lean(3.7, 7.6), paint: '#3b2f2a' }],
        ['w50922518', 'L', { ...lean(3.5, 7.6), paint: '#b0672c', stack: 'right' }],
        ['w50922535', 'R', { ...lean(3.5, 7.7), paint: '#5b6f86' }],
        // Two floors behind this one.
        ['w50922536', 'L', { paint: '#e4e2d8', outrigger: { two: 3.4, side: 'both', eaves: 5 } }],
      ],
    } satisfies HomeRow,
  ],
} satisfies StreetStudy
