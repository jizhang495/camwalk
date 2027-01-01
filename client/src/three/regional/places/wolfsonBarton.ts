import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { gravelUV, hedge, pave, shrub } from '../placeParts'
import { roadHouse } from '../wolfsonBartonParts'
import { chadwick, hedge40, wei } from './plans/wolfsonBarton'

// The private service road stops short of the garage at 42. Its gravel
// apron joins the path to the front door. At 40 it widens at the house,
// bends past the roses and passes the low hedge to the cycleway.
const aprons: Vec2[][] = [
  [
    chadwick(10.38, 1.07),
    chadwick(14.18, 0.96),
    chadwick(14.37, 0),
    chadwick(16.45, 0),
    chadwick(16.87, 2.74),
    chadwick(13.11, 4.5),
    chadwick(10.81, 2.59),
  ],
  [
    wei(-2.58, -0.61),
    wei(0, -0.61),
    wei(0.35, 1.24),
    wei(5.88, 1.15),
    wei(6.08, 0),
    wei(7.69, 0),
    wei(7.68, 1.36),
    wei(6.86, 2.17),
    wei(6.16, 2.48),
    wei(2.28, 3.36),
    wei(1.67, 3.75),
    wei(1.01, 4.92),
    wei(0.86, 10.53),
    wei(-2.28, 10.46),
  ],
]

const borders = [
  [chadwick(2.94, 0.65), 0.76],
  [chadwick(4.59, 0.56), 1.06],
  [chadwick(5.72, 0.62), 1.13],
  [chadwick(8.99, 0.48), 0.85],
  [chadwick(9.82, 0.51), 0.93],
  [chadwick(10.73, 0.46), 0.74],
  [chadwick(11.53, 0.49), 0.94],
  [chadwick(12.52, 0.51), 0.78],
  [chadwick(13.61, 0.49), 0.83],
  [wei(0.84, 0.64), 1.49],
  [wei(1.95, 0.64), 1.2],
  [wei(3.04, 0.56), 1.41],
  [wei(4.11, 0.57), 1.19],
  [wei(5.13, 0.51), 1.13],
  [wei(8.6, 0.58), 1.14],
  [wei(9.47, 0.61), 0.82],
  [wei(10.23, 0.57), 0.93],
  [wei(11.19, 0.5), 0.61],
  [wei(12.74, 0.54), 1.1],
] as const

export default {
  homes: { w117302165: roadHouse, w192972948: roadHouse },
  *paint(k) {
    for (const outline of aprons) pave(k, outline, -0.025, 'looseGravel:#cbb895', gravelUV)
    for (const [at, start, end] of [
      [wei, 0.12, 5.61],
      [wei, 8.21, 13.45],
      [chadwick, 8.45, 14.11],
      [chadwick, 2.43, 6.32],
    ] as const) {
      pave(
        k,
        [at(start, 0), at(end, 0), at(end, 0.89), at((start + end) / 2, 1.15), at(start, 0.99)],
        -0.022,
        'soil:#675142'
      )
    }
    hedge(k, hedge40, 0.82, 0.64)
    yield
    const tints = ['#59673a', '#426133', '#688346', '#475d39']
    for (const [i, [[x, z], size]] of borders.entries()) {
      shrub(k, x, z, size, tints[i % 4])
      if (i % 4 === 3) yield
    }
  },
} satisfies Place
