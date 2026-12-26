import type { StreetStudy } from '../streetStudies'

// Napier Street, east side. Willers Cottages, five early cottages of sooty gault
// brick with flared white lintels, straight on the pavement.
//
// Seen on photographs, all of 2017: https://www.geograph.org.uk/photo/5659204 (the whole
// row, 1 October), https://www.geograph.org.uk/photo/5630971 (doors and the name stone,
// 29 August), https://www.geograph.org.uk/photo/5600197 (30 June).
// Measured: eaves, ridge and rear slope in the Environment Agency 1 m height survey flown
// on 11 December 2019. Estimated: the party lines, the first window on the left, all backs.
const soot = 'gault:#8d7c5e',
  white = '#efede6'
export default {
  homes: [
    {
      type: 'lintelRow',
      edge: 9,
      eaves: 5.35,
      ridge: 7.1,
      ridgeAt: 3.4,
      rearEaves: 5,
      depth: 7.2,
      wall: soot,
      stackWall: soot,
      cover: 'slate:#6f6d6d',
      arch: 'flared',
      lintel: 'render:#f0eee8',
      sill: white,
      frame: white,
      glazing: 'sash',
      panes: [3, 2],
      heads: [2.35, 4.85],
      tall: [1.5, 1.5],
      door: 0.2,
      lower: [[0.68, 0.92, 1]],
      upperWindows: [[0.68, 0.92, 1]],
      stack: 'none',
      stackRows: 1,
      pots: 4,
      potColour: '#a4543c',
      gutter: '#2b2d2f',
      rear: { eaves: 2.4 },
      outrigger: false,
      homes: [
        [
          'w172137381',
          'RLLRL',
          {
            each: {
              0: { paint: '#1f2747' },
              1: { paint: '#c22a22', doorStyle: 'half' },
              2: {
                paint: '#eceae6',
                glazing: 'top',
                stack: 'right',
                plaque: [0.24, 4.35, 0.95, 0.42, 'WILLERS’ COTTAGES'],
              },
              3: { paint: '#1d1f22', stack: 'right' },
              4: { paint: '#6a3320', frame: '#7b4c2b', lintel: 'render:#b59f79', glazing: 'top' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
