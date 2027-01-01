import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { length } from '../../streetPlan'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard, stripe } from '../yardParts'
import { at, shrubs } from './plans/abbeyClinic'

// Hugh Venables, 1 November 2015. The driveway for the animal clinic
// meets a bend of w3752155. Keep the lane clear on the other side.
// https://www.geograph.org.uk/photo/4829837
function line(k: Kit, points: Vec2[], wide: number, finish: string, y: number) {
  for (let i = 1; i < points.length; i++) {
    const a = at(...points[i - 1]),
      b = at(...points[i])
    stripe(k, [a, b], [0, length(a, b)], 0, { wide, finish, y })
  }
}

function parking(k: Kit) {
  const corner: Vec2[] = [
    [-3.26, 5.99],
    [0.18, 6.31],
    [0.738, 6.189],
    [1.21, 5.91],
    [1.377, 5.348],
    [0.907, 3.376],
    [-0.37, 1.434],
  ]
  const apron: Vec2[] = [
    [0, -0.1],
    [12.05, -0.1],
    [12.57, 12.18],
    [5.72, 13.45],
    [2.195, 13.76],
    [0.92, 10.39],
    [-3.95, 7.827],
    ...corner,
  ]
  pave(
    k,
    apron.map((p) => at(...p)),
    -0.016,
    'asphalt:#ab9d92'
  )
  pave(
    k,
    [...corner, [-3.948, 0.59] as Vec2].map((p) => at(...p)),
    -0.012,
    'aggregate:#785e47'
  )
  line(k, corner, 0.129, 'marking:#b5a48a', 0.009)
  const paint = 'marking:#b7b4a9'
  // Compact staff-only marking before the broken line.
  const letter = (x: number, ...strokes: Vec2[][]) => {
    for (const stroke of strokes)
      line(
        k,
        stroke.map(([u, v]) => [x + u, 3.95 + v]),
        0.087,
        paint,
        -0.004
      )
  }
  letter(4.321, [
    [0.641, 0],
    [0, 0],
    [0, 0.48],
    [0.641, 0.48],
    [0.641, 0.96],
    [0, 0.96],
  ])
  letter(
    5.18,
    [
      [0, 0],
      [0.641, 0],
    ],
    [
      [0.319, 0],
      [0.319, 0.96],
    ]
  )
  letter(
    6.039,
    [
      [0, 0.96],
      [0.321, 0],
      [0.641, 0.96],
    ],
    [
      [0.147, 0.55],
      [0.5, 0.55],
    ]
  )
  for (const x of [6.898, 7.757])
    letter(
      x,
      [
        [0, 0.96],
        [0, 0],
        [0.641, 0],
      ],
      [
        [0, 0.48],
        [0.558, 0.48],
      ]
    )
  const road = [at(2.12, 5.766), at(11.68, 10.66)]
  stripe(k, road, [0, length(road[0], road[1])], 0, {
    wide: 0.102,
    dash: 0.944,
    gap: 0.823,
    y: -0.003,
    finish: paint,
  })
}

export default {
  *paint(k) {
    parking(k)
    yield
    yield* paintYard(k, { shrubs })
  },
} satisfies Place
