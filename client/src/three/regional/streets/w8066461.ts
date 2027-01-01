import type { HomeChange } from '../homeTypes'
import { courtGarage } from '../orchardCourtStores'
import type { StreetStudy } from '../streetStudies'

// The lower red-brick group and its short gables are behind the street
// trees on the left of the Cheffins cover. Roof profiles from TL4060.
// The 3-storey end houses face the avenue but turn the roofs to meet
// the ridge lines of Chieftain Way.
const common = {
  edge: 3,
  wall: 'brick:#af6347',
  frame: '#eeeae0',
  sill: '#d5c09e',
  trim: '#eae5d9',
  cover: 'plain:#645345',
  crest: '#705d4e',
  gutter: '#3c3029',
  pipe: '#392f29',
  paint: '#f0ece4',
  porch: 'hood',
  porchSize: [1.816, 0.823],
  hood: '#bfa78a',
  porchPaint: '#f1ede3',
  glazing: 'top',
  door: 1.071,
  doorStyle: 'plank',
  garden: 'hedge',
  paving: 'block',
  screen: false,
  stack: 'none',
  eaves: 5.278,
  ridge: 8.384,
  lower: [[0.671, 1.429, 2, 2.163, 1.284]],
  upperWindows: [
    [0.21, 0.908, 1, 4.933, 1.108],
    [0.671, 1.425, 2, 4.921, 1.194],
  ],
  leaves: '#758147',
} satisfies HomeChange
const gable = {
  ...common,
  ridges: 'each',
  floors: 3,
  eaves: 8.097,
  ridge: 11.106,
  porchSize: [2.091, 0.873],
  door: 1.518,
  lower: [
    [0.463, 1.652, 2],
    [0.791, 1.301, 2],
  ],
  upperWindows: [
    [0.139, 0.884, 1],
    [0.463, 1.55, 2, 5.068, 2.042],
    [0.791, 1.365, 2],
  ],
  juliet: 'bars',
  garden: 'rail',
  walls: { left: { upper: [[0.517, 1.31, 2]], lower: [[0.516, 1.292, 2]] } },
} satisfies HomeChange
const west = {
  ...common,
  edge: 1,
  cover: 'slate:#5d5650',
  wall: 'brick:#ab674c',
  porch: 'hood',
  eaves: 5.34,
  ridge: 8.213,
  door: 0.982,
} satisfies HomeChange

export default {
  blocks: [
    ['w205900161', 'store', courtGarage(3, 4, 4.634, { wall: 'brick:#af6347', cover: 'plain:#685040' })],
  ],
  homes: [
    {
      type: 'flushRow',
      ...gable,
      homes: [
        ['w869928334', 'L', { wall: 'gault:#ceb384', ridge: 11.533 }],
        ['w869928340', 'R', { edge: 1, wall: 'brick:#9f563e', ridge: 10.987 }],
      ],
    },
    {
      type: 'flushRow',
      ...common,
      homes: [
        ['w205900160', 'L', { garden: 'open', paint: '#596367' }],
        ['w869928307', 'R', { paint: '#f0e9dc', ridge: 8.405 }],
        ['w869928306', 'L', { garden: 'beds', wall: 'brick:#a96245' }],
      ],
    },
    {
      type: 'flushRow',
      ...common,
      eaves: 5.194,
      ridge: 8.204,
      door: 1.367,
      lower: [[0.692, 1.621, 2]],
      upperWindows: [
        [0.237, 1.236, 2],
        [0.691, 1.582, 2],
      ],
      homes: [
        ['w869928304', 'L', { wall: 'brick:#b47250', paint: '#e7e1d9' }],
        ['w869928305', 'R', { leaves: '#65733b' }],
        [
          'w205900163',
          'R',
          {
            wall: 'brick:#a45b3f',
            ridge: 8.968,
            stack: 'left',
            pots: 1,
            stackHigh: 0.53,
            walls: {
              right: {
                lower: [
                  [0.37, 0.613, 1, 2.072, 0.809],
                  [0.744, 1.484, 2],
                ],
                upper: [
                  [0.241, 1.346, 2],
                  [0.732, 1.251, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'flushRow',
      ...west,
      ridge: 8.422,
      homes: [
        ['w869928308', 'L', { garden: 'open', paint: '#553e31' }],
        ['w869928309', 'R', { garden: 'beds', paint: '#385357' }],
        ['w205900165', 'L', { wall: 'brick:#a96041' }],
      ],
    },
    {
      type: 'flushRow',
      ...west,
      wall: 'gault:#c8ac7f',
      lower: [[0.669, 1.585, 2]],
      upperWindows: [
        [0.203, 0.871, 1],
        [0.664, 1.396, 2],
      ],
      homes: [
        ['w205900158', 'R', { garden: 'beds', paint: '#f3efe6' }],
        ['w869928312', 'L', { paint: '#595757' }],
        ['w869928311', 'R', { paint: '#415156', wall: 'gault:#ceb387' }],
        ['w869928310', 'L', { garden: 'open', paint: '#f6f1e3' }],
      ],
    },
    {
      type: 'flushRow',
      ...west,
      ridge: 8.185,
      homes: [
        ['w205900162', 'L', { wall: 'brick:#a7593c', garden: 'beds' }],
        ['w869928314', 'R', { paint: '#425155', stack: 'left', pots: 1, stackHigh: 0.598 }],
        ['w869928313', 'L', { paint: '#ede7e0', garden: 'open' }],
      ],
    },
  ],
} satisfies StreetStudy
