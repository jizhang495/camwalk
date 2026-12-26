import type { StreetStudy } from '../streetStudies'

// East side of David Street ending at w37667020. The David Street
// elevation at 20 (Redmayne Arnold & Harris, consulted Dec 2026) gives
// cream brick and red trim, pale frames and the white/navy door pair.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/FAn1mkNhII8ntQx_mkIGzzOI-Ik/Brochure/%5B0%5D/BUKiirue-0i2oFF_T2gh2A.pdf
// Compare the slates and gauged heads across the street in argyleCurve.
// EA 1 m composite (2022) for the low roof over this OSM ring at 774e0cc2a.
// Six divisions, exact order of colours and scullery extents estimated.
// Keep the pavement and footway junction clear right up to the end wall.
export default {
  homes: [
    {
      type: 'bandedRow',
      road: 'w4196782',
      edge: 2,
      depth: 7.02,
      eaves: 5.3,
      ridge: 7.7,
      wall: 'gault:#c6b58f',
      lintel: 'brick:#925b47',
      arch: 'gauged',
      bandAt: [2.78],
      heads: [2.33, 4.8],
      tall: [1.54, 1.41],
      cover: 'slate:#55595c',
      stackWall: 'gault:#938063',
      pots: 6,
      outrigger: { two: 2.12, one: 2.26 },
      garden: 'paved',
      homes: [
        [
          'w133171378',
          'RLRLRL',
          {
            each: {
              0: { paint: '#425a54', wall: 'gault:#b39f7d', panes: [2, 1] },
              1: { paint: '#f0ede3', outrigger: { one: 3.45 } },
              2: { paint: '#ece9df', doorStyle: 'half', wall: 'gault:#cfbf9b' },
              3: { paint: '#253c58', panes: [1, 1], doorStyle: 'panel' },
              4: { paint: '#663938', lintel: 'render:#dfd8c7' },
              5: { paint: '#363b3d', wall: 'gault:#b29f79', walls: { right: { upper: [[0.65, 0.78, 1]] } } },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
