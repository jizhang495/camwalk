import type { StreetStudy } from '../streetStudies'

// 26–30 Pearl Close. The return of the court from no. 30 appears at the
// right of the photograph of w135700039. Top lights and stone heads below
// flat-topped dormers. The first-floor balconies are in the place plan.
export default {
  homes: [
    {
      type: 'flushRow',
      edge: 0,
      eaves: 6.014,
      ridge: 10.456,
      depth: 10.583,
      wall: 'gault:#d3aa79',
      cover: 'slate:#71706d',
      trim: '#f1ebde',
      gutter: '#26262a',
      frame: '#f4f1e9',
      glazing: 'top',
      sill: '#d7be9a',
      lintel: 'portland:#dfc6a2',
      door: 1.326,
      doorStyle: 'panel',
      porch: 'none',
      doorLintel: true,
      paint: '#242426',
      lower: [[0.729, 1.764, 3]],
      upperWindows: [
        [0.254, 1.302, 2, 5.016, 2.247],
        [0.734, 1.758, 3],
      ],
      dormers: [
        [0.254, 1.553, 3, 7.717, 1.371],
        [0.734, 1.555, 3, 7.717, 1.371],
      ],
      dormerWall: 'zinc:#757574',
      rearDormers: [[0.506, 1.761, 3, 7.727, 1.362]],
      heads: [2.283, 5.016],
      tall: [1.265, 1.417],
      garden: 'none',
      yard: false,
      homes: [
        ['w885704674', 'L'],
        ['w885704675', 'R', { paint: '#3b464e', juliet: 'bars' }],
        ['w885704676', 'L', { wall: 'gault:#d2a574', juliet: 'bars' }],
        ['w885704677', 'R', { paint: '#222e3b', juliet: 'bars' }],
        ['w885704678', 'L', { juliet: 'bars' }],
      ],
    },
  ],
} satisfies StreetStudy
