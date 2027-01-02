import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { drives, trellis } from './plans/whitehillBungalows'

export default {
  *paint(k) {
    yield* paintYard(k, drives)

    // Hanging basket between the two square bays at 587.
    rigid(k, k.ground(2814.29, -973.58), () =>
      k.at(2814.29, 0, -973.58, -0.267, () => {
        k.rod(0, 2.32, -0.23, 0, 2.32, 0.09, 0.017, '#433933', 5)
        for (const s of [-1, 1]) k.rod(0, 2.32, 0.07, 0.18 * s, 1.58, 0.07, 0.009, '#5a524a', 5)
        k.cyl(0, 1.48, 0.07, 0.24, 0.14, 0.18, '#674233', 10)
        leafyShrub(k, [0, 1.48, 0.07], 0.62, 0.26, foliage('#6e273b'), { size: 0.12, cards: 95 })
      })
    )

    // Narrow green metal arch in the planting at 589, open underneath.
    const [[x, z], [u, v]] = trellis
    const radius = Math.hypot(u - x, v - z) / 2
    stand(k, [(x + u) / 2, (z + v) / 2], -Math.atan2(v - z, u - x), () => {
      const wire = '#47493b'
      for (const depth of [-0.17, 0.17]) {
        for (const s of [-1, 1]) k.rod(s * radius, 0, depth, s * radius, 1.64, depth, 0.019, wire, 5)
        const arc = (i: number): [number, number, number] => {
          const t = (i * Math.PI) / 10
          return [radius * Math.cos(t), 1.64 + radius * Math.sin(t), depth]
        }
        for (let i = 0; i < 10; i++) k.rod(...arc(i), ...arc(i + 1), 0.018, wire, 5)
      }
      for (const s of [-1, 1])
        for (const y of [0.56, 1.12, 1.64]) k.rod(s * radius, y, -0.17, s * radius, y, 0.17, 0.014, wire, 5)
    })
  },
} satisfies Place
