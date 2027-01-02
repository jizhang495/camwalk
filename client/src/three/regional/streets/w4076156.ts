import type { StreetStudy } from '../streetStudies'

// At the Brownlow Road stop. Richard Vince's February 2018 view shows
// long rows of pale horizontal boarding, interrupted by red end walls.
// https://www.geograph.org.uk/photo/5695017
// EA TL4060, 2022 composite. No. 1a has a deeper and higher roof.
// The north range, private gardens and door colours are estimates.
const brick = 'brick:#985b46'
const white = '#e2e2d6'
export default {
  tarmac: true,
  verges: [
    [0, -1, 7.62, 14.87],
    [0, 1, 7.62, 15.84],
  ],
  posts: [[0, -1, 9.52, 'limit', 0.36, 6.32]],
  homes: [
    {
      type: 'lowSemi',
      edge: 1,
      eaves: 5.26,
      ridge: 7.19,
      overhang: 0.25,
      wall: brick,
      sides: brick,
      upper: 'board:#e6e4d9',
      split: 2.54,
      trim: white,
      gutter: white,
      cover: 'concrete:#56483f',
      crest: '#635146',
      doorStyle: 'tall',
      sideLight: true,
      door: 1.1,
      porch: 'canopy',
      porchSize: [2.04, 0.72],
      frame: '#eeeae0',
      heads: [2.32, 4.97],
      tall: [1.46, 1.2],
      glazing: 'mixed',
      lower: [[0.67, 2.6, 3]],
      upperWindows: [
        [0.23, 1, 2],
        [0.68, 2.22, 3],
      ],
      drive: 'front',
      paving: 'concrete',
      homes: [
        [
          'w176167758',
          'R',
          {
            eaves: 5.42,
            ridge: 7.91,
            door: 1.42,
            paint: '#433d32',
            garden: 'hedge',
            drive: 'side',
            upperWindows: [
              [0.18, 1.32, 2],
              [0.47, 1.54, 2],
              [0.8, 2.16, 3],
            ],
            lower: [
              [0.46, 1.38, 2],
              [0.8, 2.38, 3],
            ],
          },
        ],
        ['w176167757', 'L', { paint: '#354849', garden: 'beds' }],
        ['w170091699', 'R', { paint: '#675041', paving: 'block', garden: 'privet' }],
        ['w176167759', 'L', { paint: '#665753', drive: 'full', upper: 'board:#e3dfd4' }],
        ['w170091658', 'R', { paint: '#37423b', drive: 'full', upper: 'board:#e3dfd4' }],
        ['w176167764', 'L', { paint: '#453633', garden: 'beds', ridge: 7.28 }],
        ['w170091665', 'R', { edge: 3, paint: '#494f53', garden: 'hedge', ridge: 7.28 }],
        ['w176167765', 'L', { paint: '#414333', drive: 'front', garden: 'open', upper: 'board:#dddcd1' }],
        [
          'w170091670',
          'R',
          {
            paint: '#415159',
            drive: 'front',
            garden: 'open',
            upper: 'board:#dddcd1',
            depth: 8.54,
            rear: [2.41, 2.62, 'lean'],
          },
        ],
        ['w176167844', 'R', { edge: 3, garden: 'beds', paint: '#594536', cover: 'concrete:#514943' }],
        ['w170091644', 'L', { edge: 3, garden: 'open', paint: '#454a48', cover: 'concrete:#514943' }],
        ['w176167842', 'R', { edge: 3, drive: 'side', paving: 'block', paint: '#e2e0d1', garden: 'beds' }],
        ['w170091700', 'L', { edge: 3, garden: 'open', paint: '#314448' }],
      ],
    },
  ],
} satisfies StreetStudy
