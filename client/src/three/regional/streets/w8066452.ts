import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// West of Stanley Avenue. The short row between 65 and 79 drops
// a full floor. The verge and most of the roofline beyond this are
// outside the available photographs. The change of height, deep plans
// and plain slopes are from TL4060 and the mapped party walls.
const brick = {
  edge: 2,
  wall: 'gault:#d0b080',
  cover: 'slate:#675b51',
  crest: '#66584c',
  frame: '#393836',
  trim: '#e4decd',
  sill: '#bfa97e',
  gutter: '#353330',
  pipe: '#36322e',
  glazing: 'plain',
  porch: 'hood',
  porchSize: [1.724, 0.786],
  hood: '#a28f76',
  porchPaint: '#eee6d6',
  paint: '#473d33',
  door: 1.022,
  doorStyle: 'plank',
  stack: 'none',
  overhang: 0.117,
  garden: 'hedge',
  leaves: '#73804a',
  paving: 'flags',
  screen: false,
} satisfies HomeChange
const low = {
  ...brick,
  eaves: 5.267,
  ridge: 8.548,
  lower: [[0.69, 1.418, 2, 2.194, 1.238]],
  upperWindows: [
    [0.219, 0.878, 1, 4.918, 1.08],
    [0.689, 1.361, 2, 4.924, 1.295],
  ],
} satisfies HomeChange
const high = {
  ...brick,
  floors: 3,
  eaves: 8.162,
  ridge: 11.047,
  porchSize: [1.864, 0.831],
  lower: [[0.664, 1.434, 2, 2.152, 1.316]],
  upperWindows: [
    [0.216, 0.828, 1, 4.912, 1.135],
    [0.666, 1.443, 2, 5.016, 2.034],
  ],
  juliet: 'bars',
  divider: 'rail',
} satisfies HomeChange

export default {
  tarmac: true,
  homes: [
    {
      type: 'flushRow',
      ...high,
      homes: [
        [
          'w869928341',
          'L',
          {
            eaves: 8.097,
            ridge: 10.987,
            wall: 'brick:#a95e43',
            paint: '#eee7dd',
            frame: '#ece7dc',
            garden: 'rail',
          },
        ],
      ],
    },
    {
      type: 'flushRow',
      ...low,
      homes: [
        ['w869928342', 'R', { wall: 'gault:#ceb082', garden: 'beds', paint: '#475452' }],
        ['w869928343', 'L', { wall: 'gault:#cbac81', paint: '#55554e' }],
        ['w869928344', 'R', { paint: '#534438', leaves: '#687b43' }],
        ['w869928345', 'L', { wall: 'gault:#ceb083', garden: 'beds', paint: '#3f454e' }],
        ['w869928346', 'R', { paint: '#485152', leaves: '#697b43' }],
        ['w205900164', 'L', { garden: 'open', paint: '#4b3831' }],
      ],
    },
    {
      type: 'flushRow',
      ...high,
      wall: 'gault:#d5b789',
      upper: 'plank:#7f6854',
      split: 5.347,
      homes: [
        ['w205959034', 'R', { paint: '#514339', garden: 'rail' }],
        ['w869928397', 'L', { paint: '#47413c', leaves: '#62783f' }],
        [
          'w869928396',
          'R',
          {
            paint: '#4f4339',
            walls: {
              right: {
                lower: [
                  [0.237, 1.144, 2],
                  [0.72, 1.051, 2],
                ],
                upper: [
                  [0.246, 1.21, 2],
                  [0.719, 0.912, 1],
                ],
              },
            },
          },
        ],
      ],
    },
    // The next four fronts bend round the junction. Their sloping
    // party walls and roofs are in chieftainWay. The last house here
    // shares the row from 93 with the study on w938235805.
    {
      type: 'flushRow',
      ...brick,
      road: 'w938235805',
      edge: 6,
      floors: 3,
      wall: 'gault:#d1af88',
      eaves: 8.218,
      ridge: 10.967,
      lower: [[0.703, 1.142, 2]],
      upperWindows: [
        [0.261, 0.877, 1, 4.919, 1.281],
        [0.701, 1.216, 2, 4.954, 1.177],
      ],
      trim: '#363532',
      frame: '#302d2a',
      garden: 'open',
      cover: 'slate:#716f69',
      door: 1.296,
      depth: 7.021,
      rear: 3.114,
      homes: [
        [
          'w206161543',
          'R',
          { paint: '#423e39', walls: { left: { lower: [[0.284, 1.202, 2]], upper: [[0.291, 0.761, 1]] } } },
        ],
      ],
    },
  ],
} satisfies StreetStudy
