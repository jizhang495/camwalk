import type { StreetStudy } from '../streetStudies'

// Auckland Cottages beside this footpath and 1 to 8 Auckland Road, two rows of gault brick.
//
// Seen: https://www.geograph.org.uk/photo/4469273 (3 May 2015), the whole row of Auckland Road from
// the north, with the pale house at its far end. https://www.geograph.org.uk/photo/5643591
// (5 January 2018), No 8 with its arched door, side light and broad sash.
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: eaves, ridges,
// stacks and the rooms behind. The house lines follow the steps of the roofs and the doors.
//
// Estimates: no photograph shows the fronts of Auckland Cottages, so their doors and sashes are
// those of a plain row of this height. Door colours, Nos 1 to 3 in detail and all rear walls are
// estimates as well.
const dark = 'gault:#b8a987',
  stone = 'render:#e6e1d3',
  white = '#eceae2'

export default {
  homes: [
    {
      type: 'plainRow',
      edge: [29, 1],
      road: 'w3986931',
      wall: 'gault:#cbbb95',
      sides: 'gault:#c3b28c',
      cover: 'slate:#5d636a',
      lintel: stone,
      reveals: white,
      depth: 8.6,
      roof: 'gable',
      porch: 'round',
      ring: stone,
      heads: [2.35, 4.75],
      tall: [1.6, 1.5],
      lower: [[0.7, 1, 1]],
      upperWindows: [[0.24, 0.9, 1], [0.74, 0.9, 1]], // prettier-ignore
      stackWall: 'gault:#b5a47e',
      potColour: '#d6c08e',
      stack: 'none',
      outrigger: false,
      garden: 'paved',
      pipes: 'corner',
      homes: [
        [
          'w172138734',
          'LRRLRLLRL',
          {
            at: [8.3, 16.3, 20.6, 25, 30.3, 35.5, 41, 50.2],
            each: {
              // No 8: narrow sash over the door, triple sashes beside it.
              0: {
                eaves: 6.2,
                ridge: 8.3,
                heads: [2.55, 5.55],
                tall: [1.9, 1.75],
                lower: [[0.66, 2, 3]],
                upperWindows: [[0.12, 0.75, 1], [0.66, 2, 3]], // prettier-ignore
                paint: '#26303c',
                stack: 'both',
                stackIn: 0.4,
                pots: 4,
                loft: ['lights'],
                rear: [[6.4, [5.6, 6.8, 'gable']], [6, 2.9]], // prettier-ignore
              },
              // No 7, in greyer brick.
              1: {
                eaves: 6.2,
                ridge: 8.3,
                wall: dark,
                heads: [2.55, 5.5],
                tall: [1.8, 1.7],
                lower: [[0.62, 2, 3]],
                upperWindows: [[0.3, 1, 1], [0.7, 1, 1]], // prettier-ignore
                paint: '#5a2d2b',
                loft: ['light'],
                rear: [[4.8, [4.4, 6, 'shed']], [4.2, 2.7]], // prettier-ignore
              },
              2: { eaves: 5.15, ridge: 7.05, wall: dark, paint: white, rear: [[3.2, [3.2, 4.9, 'lean']]] },
              3: { eaves: 5.15, ridge: 7.05, wall: dark, paint: white, rear: [[3.2, [3.2, 4.9, 'lean']]] },
              4: { eaves: 5.9, ridge: 7.8, paint: white, heads: [2.4, 5.3], stack: 'door', pots: 4, rear: [[3.4, [5.2, 6.4, 'lean']]] }, // prettier-ignore
              5: { eaves: 5.15, ridge: 6.95, paint: white, rear: [[3.4, [4, 5, 'lean']]] },
              6: { eaves: 5.6, ridge: 7.4, wall: dark, paint: '#2f4438', depth: 8, stack: 'far', pots: 4, rear: [[3.9, 2.8]] }, // prettier-ignore
              7: {
                eaves: 5.9,
                ridge: 7.5,
                depth: 7.6,
                heads: [2.45, 5.3],
                paint: '#2f3338',
                lower: [[0.3, 1, 1], [0.62, 1, 1]], // prettier-ignore
                upperWindows: [[0.2, 0.9, 1], [0.5, 0.9, 1], [0.8, 0.9, 1]], // prettier-ignore
                rear: [[4.6, [2.7, 3.2, 'lean']]],
              },
              // The pale house at the south end.
              8: {
                eaves: 6.1,
                ridge: 7.9,
                depth: 7,
                wall: 'painted:#ddd3bb',
                sides: 'painted:#d6ccb5',
                heads: [2.5, 5.4],
                paint: '#3a4150',
                stack: 'door',
                pots: 4,
                rear: [[3.8, 2.8]],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 0,
      wall: 'gault:#bba982',
      sides: 'gault:#b1a07b',
      cover: 'slate:#61666c',
      eaves: 5.2,
      ridge: 7.1,
      depth: 8.1,
      outrigger: false,
      garden: 'none',
      stack: 'none',
      stackWall: 'gault:#b1a07b',
      homes: [
        [
          'w171887765',
          'LRLRL',
          {
            at: [3.96, 7.92, 11.88, 15.84],
            each: {
              0: { paint: '#2f4438', stack: 'right', pots: 4, rear: [[3.4, [3.4, 4.9, 'lean']]] },
              1: { paint: '#33302d' },
              2: { paint: '#5a2d2b', stack: 'right', pots: 4, rear: [[3.2, [3, 4.8, 'lean']]] },
              3: { paint: '#31455c', rear: [[3.2, [4.4, 5.3, 'lean']]] },
              4: { paint: '#4c4a42', rear: [[3.2, [4.4, 5.3, 'lean']]] },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
