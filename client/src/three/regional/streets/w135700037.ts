import type { StreetStudy } from '../streetStudies'

// 36–39 Pearl Close. The path along the four houses meets the drive
// just before it passes under w135700039 and reaches w135700037.
// The photograph shows a rendered wall and tall first-floor lights
// at no. 36. Behind it, two projections share the middle of the row.
export default {
  homes: [
    {
      type: 'flushRow',
      edge: 1,
      road: 'w135700040',
      floors: 3,
      eaves: 8.371,
      ridge: 11.779,
      wall: 'render:#ede5d9',
      cover: 'slate:#696a69',
      trim: '#e6dfd0',
      gutter: '#37383c',
      frame: '#f3f0ec',
      glazing: 'top',
      door: 1.344,
      porch: 'none',
      paint: '#302e30',
      doorStyle: 'panel',
      doorLintel: true,
      sill: '#d5bb91',
      lintel: 'portland:#d6b98c',
      tall: [1.318, 1.531],
      heads: [2.316, 5.082],
      lower: [[0.674, 1.658, 3]],
      upperWindows: [
        [0.242, 1.047, 2],
        [0.674, 1.653, 3],
      ],
      front: {
        eaves: 8.377,
        ridge: 9.493,
        roof: 'hip',
        wall: 'gault:#d0aa79',
        walls: { front: { lower: [[0.5, 1.613, 3]], upper: [[0.5, 1.614, 3]] } },
      },
      garden: 'none',
      yard: false,
      homes: [
        ['w885704657', 'L'],
        ['w885704658', 'R', { edge: [1, 3], paint: '#27323b' }],
        ['w885704659', 'L', { edge: [1, 3], paint: '#36383c' }],
        ['w135700036', 'R'],
      ],
    },
  ],
} satisfies StreetStudy
