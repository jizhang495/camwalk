import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The Paddocks, unnamed north arm. The December 2026 map places the
// turning head tight to the long west-facing walls. Keep those fronts
// flush. Approximate the roof section from the EA fits across the green
// (w133035266, w430376284). Unsurveyed openings, finishes and divisions.
// The two terrace outlines are 23.4 and 31.2 m, the smaller houses to
// the west about 5 m wide. Keep the one mapped semi as one home.
const terrace: HomeChange = {
  edge: 3,
  thrift: true,
  garden: 'none',
  drive: 'none',
  glazing: 'plain',
  wall: 'brick:#a57961',
  panels: 'board:#e3ddd0',
  cover: 'concrete:#5b5048',
  porch: 'none',
  gutter: '#423e39',
  lower: [[0.66, 2.15, 3]],
  upperWindows: [
    [0.22, 1.04, 2],
    [0.68, 1.86, 3],
  ],
}
export default {
  homes: [
    {
      type: 'steppedRow',
      ...terrace,
      eaves: 6.1,
      ridge: 7.85,
      depth: 9,
      homes: [
        [
          'w133035254',
          'RLLR',
          {
            each: {
              0: { paint: '#3c5c5c' },
              1: { paint: '#e2ddd1', glazing: 'top' },
              2: { paint: '#324a59', doorStyle: 'panel' },
              3: { paint: '#784438', panels: 'board:#b3aaa0' },
            },
          },
        ],
      ],
    },
    {
      type: 'steppedRow',
      ...terrace,
      eaves: 6,
      ridge: 7.75,
      depth: 8.5,
      wall: 'brick:#9e745c',
      homes: [
        [
          'w133035251',
          'RLRLRL',
          {
            each: {
              0: { paint: '#415558' },
              1: { paint: '#eae3d6' },
              2: { paint: '#703f36', doorStyle: 'panel' },
              3: { paint: '#3f4a56', panels: 'board:#c7c1b6' },
              4: { paint: '#e6deca', glazing: 'top' },
              5: { paint: '#40645c', walls: { right: { upper: [[0.38, 1.03, 2]] } } },
            },
          },
        ],
      ],
    },
    {
      type: 'lowSemi',
      edge: 1,
      ridges: 'across',
      depth: 11.7,
      eaves: 6.2,
      ridge: 7.85,
      wall: 'gault:#baa17c',
      panels: 'board:#e5dece',
      cover: 'concrete:#675850',
      porch: 'none',
      drive: 'none',
      garden: 'open',
      paint: '#365054',
      homes: [
        [
          'w133035264',
          'R',
          {
            walls: {
              left: {
                upper: [
                  [0.27, 1.2, 2],
                  [0.68, 1.55, 3],
                ],
                lower: [
                  [0.27, 1.28, 2],
                  [0.68, 1.8, 3],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
