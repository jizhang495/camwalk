import { rigid } from '../../kit'
import { hedgerow } from '../cotonHedge'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { pubPoint } from '../redLionPlan'
import { paintYard } from '../yardParts'
import { angle, beds, bollards, cars, verge } from './plans/redLionYard'

export default {
  *paint(k) {
    // Close the two triangular patches between the mapped street and
    // the edges of the yard. The narrower brick apron belongs to the pub.
    pave(
      k,
      [...verge, pubPoint(10.5, 1.22), pubPoint(10.5, 3.22), pubPoint(1, 5.77), pubPoint(-6.2, 8.77)],
      -0.021,
      'asphalt:#aeaca8'
    )
    pave(
      k,
      [
        [-1511.7, 2641.29],
        [-1493, 2639.94],
        [-1480, 2640.1],
        [-1479.78, 2648.73],
        [-1508.74, 2648.87],
        [-1511.64, 2645.6],
      ],
      -0.021,
      'asphalt:#a9a59e'
    )
    hedgerow(
      k,
      verge.map(([x, z]) => [x, z, 1.49, 1.13])
    )
    yield
    const iron = 'enamel:#212323'
    for (const [x, z] of bollards)
      rigid(k, k.ground(x, z), () => {
        k.cyl(x, 0.45, z, 0.061, 0.079, 0.96, iron, 7)
        for (const h of [0.11, 0.74, 0.85]) k.cyl(x, h, z, 0.084, 0.084, 0.038, iron, 7)
        k.ball(x, 0.926, z, 0.076, 0.068, 0.076, iron)
      })
    for (const [x, z] of beds) {
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, angle, () => {
          k.box(0, 0.088, 0, 2.45, 0.39, 1.08, 'stock:#b7a581')
          k.box(0, 0.31, 0, 2.51, 0.068, 1.12, 'stock:#d0bea4')
          k.box(0, 0.35, 0, 2.21, 0.034, 0.83, '#44392d')
        })
      )
      for (const s of [-0.73, 0, 0.73])
        shrub(k, x + s * Math.cos(angle), z - s * Math.sin(angle), s ? 0.86 : 1.15)
    }
    yield* paintYard(k, { cars })
  },
} satisfies Place
