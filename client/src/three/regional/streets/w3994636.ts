import type { StreetStudy } from '../streetStudies'

// Trafalgar Street: 21 to 1 on the south side and 4 to 12 on the north side,
// each in one outline. All doors stand on the pavement.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019:
// eaves, ridges and the rooms at the back. The party lines follow the chimneys
// and the rear wings, good to about 0.3 m.
// Seen in photographs: 1 to 9 and 4 to 8 closely, the rest along the street.
//   https://www.geograph.org.uk/photo/6285433 (2 October 2019), looking east
//   https://www.geograph.org.uk/photo/6666987 (24 September 2019), looking east
//   https://www.geograph.org.uk/photo/5105996 (8 April 2016), looking east
//   https://www.geograph.org.uk/photo/4577970 (15 July 2015), the front of 21
//   and sale photographs of 1, 3, 6 and 7 without a date.
// Estimated: the doors and windows of 11 to 19, 10 and 12. The pairs of rear
// wings suggest doors side by side.
const dark = 'gault:#8d7d60',
  sooty = 'gault:#85765a',
  yellow = 'gault:#bda468'
const white = 'render:#ece9e1'
const flat = { porch: 'none', doorLintel: true } as const
/** Two windows upstairs, one of them over the door. */
const pair = [
  [0.2, 0.8, 1],
  [0.7, 0.9, 1],
] as [number, number, number][]

export default {
  footway: 1.1,
  tarmac: true,
  homes: [
    {
      type: 'roundDoorRow',
      edge: 14,
      eaves: 5.3,
      ridge: 7.2,
      depth: 7.5,
      wall: dark,
      lintel: 'gault:#a08f6b',
      panes: [2, 1],
      heads: [2.35, 4.8],
      tall: [1.5, 1.4],
      lower: [[0.7, 0.95, 1]],
      upperWindows: pair,
      stackRows: 1,
      pots: 4,
      garden: 'paved',
      outrigger: false,
      homes: [
        [
          'w166374900',
          'RLRLRLRLRLR',
          {
            at: [4.7, 9.4, 14.2, 19.5, 24.5, 29.5, 33.7, 38.3, 42.3, 46.4],
            each: {
              // The end house has a blank corner towards Trafalgar Road.
              0: {
                paint: '#26384d',
                lintel: white,
                lower: [[0.56, 0.9, 1]],
                upperWindows: [[0.56, 0.9, 1]],
                rear: [5.2, 6.4, 'gable'],
                walls: { left: {} },
              },
              1: { paint: '#e4e4df', rear: [5.2, 6.4, 'gable'] },
              2: {
                paint: '#5b3a28',
                rear: [
                  [3.6, [5.2, 6.2, 'gable']],
                  [9, 2.7],
                ],
              },
              3: { paint: '#5d7484', wall: sooty, rear: 2.9 },
              4: {
                paint: '#2b4537',
                wall: sooty,
                rear: [
                  [3, [4.8, 5.8, 'gable']],
                  [9, 2.5],
                ],
              },
              5: { paint: '#7c2528', rear: 2.8 },
              6: {
                ridge: 6.7,
                paint: '#1e2023',
                panes: [3, 2],
                rear: [
                  [5, [4.6, 5.4, 'shed']],
                  [9, 2.5],
                ],
              },
              // A black door on the left leads to a covered passage.
              7: {
                ridge: 6.7,
                wall: 'gault:#b5a883',
                lintel: white,
                paint: '#b4b3a5',
                door: 1.75,
                glazing: 'top',
                lower: [
                  [0.12, 0.92],
                  [0.7, 1.05, 1],
                ],
                upperWindows: [
                  [0.4, 0.95, 1],
                  [0.74, 0.95, 1],
                ],
                plaque: [0.57, 4.2, 0.16, 0.5],
                rear: 3.2,
              },
              8: {
                ...flat,
                ridge: 6.7,
                paint: '#c0252c',
                lower: [[0.68, 1.25, 3]],
                rear: [4.6, 5.2, 'lean'],
              },
              9: {
                ...flat,
                ridge: 6.7,
                paint: '#28508a',
                panes: [1, 1],
                lower: [[0.68, 1.15, 1]],
                rear: [4.6, 5.2, 'lean'],
              },
              10: {
                ...flat,
                ridge: 6.7,
                arch: 'segment',
                lintel: dark,
                paint: '#26308a',
                panes: [1, 1],
                lower: [
                  [0.42, 0.72, 1, 2.05, 1],
                  [0.74, 0.72, 1, 2.05, 1],
                ],
                upperWindows: [
                  [0.22, 0.85, 1],
                  [0.74, 0.85, 1],
                ],
                rear: [4.4, 5, 'lean'],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.2,
      ridge: 6.8,
      depth: 7,
      wall: 'gault:#a7946a',
      lintel: 'gault:#ab996f',
      panes: [2, 1],
      heads: [2.3, 4.7],
      tall: [1.45, 1.35],
      lower: [[0.68, 0.95, 1]],
      upperWindows: [[0.68, 0.9, 1]],
      stackRows: 1,
      pots: 2,
      garden: 'paved',
      outrigger: false,
      homes: [
        [
          'w166374931',
          'LLLRL',
          {
            at: [3.9, 7.8, 11.7, 17.5],
            each: {
              0: {
                sides: 'brick:#b9854f',
                paint: '#6a3a26',
                panes: [3, 2],
                rear: [
                  [4.6, [4.8, 5.6, 'gable']],
                  [9, 2.6],
                ],
              },
              1: {
                wall: yellow,
                lintel: 'gault:#c0a970',
                paint: '#27483a',
                panes: [1, 1],
                rear: [
                  [3.2, [4.6, 5.4, 'gable']],
                  [9, 2.5],
                ],
              },
              // A green door on the left leads to the yards.
              2: {
                paint: '#2c3a4a',
                doorStyle: 'half',
                door: 1.65,
                lower: [
                  [0.13, 0.8],
                  [0.75, 0.95, 1],
                ],
                upperWindows: [
                  [0.24, 0.8, 1],
                  [0.75, 0.8, 1],
                ],
              },
              3: {
                ridge: 7.7,
                wall: dark,
                paint: '#26384d',
                lintel: white,
                upperWindows: pair,
                pots: 5,
                rear: [
                  [2.6, [4.8, 5.6, 'shed']],
                  [9, 2.6],
                ],
              },
              4: {
                ridge: 7.7,
                wall: dark,
                paint: '#8fa3a0',
                lintel: white,
                upperWindows: pair,
                pots: 5,
                rear: [
                  [2.6, [4.8, 5.6, 'shed']],
                  [9, 2.6],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
