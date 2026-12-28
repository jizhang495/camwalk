import type { HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Belvoir Terrace, Trumpington Road, Nos 1 to 5, about 1825, Grade II.
// Grey gault brick, sashes of six over six panes, a white round-headed door case
// and white shutters: photograph by Jo Edkins, 2019. The 1 m survey flown by the
// Environment Agency on 11 December 2019 gives the eaves, the ridge, the lower
// house at the south end, and a front about 3 m behind the mapped outline. It is
// drawn on the outline, which is what stops a walker.
// N Chadwick, Geograph 7780740, 16 July 2023. At No 3 the top lights are
// about half the height of the first-floor sashes. The shuttered ground
// pair sits between the upper axes. The party lines, colours and rear
// windows are estimates. Keep the temporary works out of the street.
// Grey buff faces with lighter lime joints. Keep more surface variation
// on the open wall than in the closely gauged heads.
const gault = 'gault:#b6a781:#d2c3a4:0.95',
  slate = 'slate:#66686c'

// The street rises along the row under one roof datum. Stop each pair of
// white jambs under its own imposts, 2 m above the local threshold.
type Panels = NonNullable<HomeOptions['patches']>
const jambs = (step: number, width = 11): Panels => [
  [0.95 / width, 1.48, step - 0.16, step + 1.96, 'render:#f3f0e8'],
]
// The opening cuts two folded-back leaves out of the panel. The head
// board runs over the opening and both leaves.
const shutters = (at: number): Panels => [
  [at, 2.22, 1.6, 3.58, 'board:#f5f4ed'],
  [at, 2.28, 3.58, 3.7, 'board:#fdfbf3'],
]

export default {
  homes: [
    {
      type: 'tallTownRow',
      wall: gault,
      cover: slate,
      trim: '#42413e',
      eaves: 10.3,
      ridge: 13.1,
      raise: 0.3,
      rails: false,
      cellar: [],
      heads: [3.58, 7.1],
      tall: [1.98, 2],
      topSashHeight: 1,
      panes: [3, 2],
      frame: '#faf9f3',
      sill: '#f5f3eb',
      arch: 'gauged',
      lintel: 'gault:#bdaf92:#b1a689:0.56',
      porch: 'round',
      ring: 'render:#f7f5ed',
      imposts: '#f6f4ed',
      lower: [
        [0.5, 1.15, 1],
        [0.82, 1.15, 1],
      ],
      upperWindows: [
        [0.17, 1.1, 1],
        [0.5, 1.1, 1],
        [0.83, 1.1, 1],
      ],
      depth: 11,
      rear: 6.4,
      outrigger: false,
      garden: 'hedge',
      homes: [
        [
          'w33167277',
          'LLLLL',
          {
            edge: 15,
            at: [10.6, 21.6, 32.6, 43.6],
            each: {
              0: {
                eaves: 8.8,
                ridge: 9.9,
                heads: [2.6, 5.4],
                tall: [1.6, 1.4],
                paint: '#2c463c',
                patches: jambs(0.27, 10.6),
              },
              1: { paint: '#26282a', patches: jambs(0.46) },
              2: {
                paint: '#24344a',
                raise: 0.6,
                stepColour: '#d3c3a6',
                garden: 'beds',
                cellar: [[0.52, 0.84]],
                lower: [
                  [0.38, 1.15, 1],
                  [0.65, 1.15, 1],
                ],
                patches: [...jambs(0.93), ...shutters(0.38), ...shutters(0.65)],
              },
              3: { paint: '#6b2a2c', patches: jambs(0.69) },
              4: { paint: '#26282a', patches: jambs(0.85, 10.73) },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
