import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { stand } from '../yardParts'
import { containers, size, yards } from './plans/beehiveYard'

// Asphalt behind Next Home, Go Outdoors and B&M, with a few containers at the rear wall. Low things stand
// all along this wall in the height survey of 11 December 2019. What they are is an estimate, and so is the
// surface. No photograph of this side was found.
export default {
  *paint(k) {
    for (const ring of yards) pave(k, ring, -0.032, 'asphalt:#a9a59d')
    yield
    for (const [at, yaw, tint] of containers)
      stand(k, at, yaw, () => {
        const { wide, deep, high } = size
        k.box(0, 0.68, 0, wide, 0.98, deep, 'matte:' + tint)
        k.box(0, 1.2, 0, wide + 0.04, 0.07, deep + 0.04, 'matte:' + tint)
        k.box(0, high - 0.06, -0.12, wide - 0.06, 0.12, deep - 0.3, 'matte:' + tint)
        for (const s of [-1, 1]) {
          k.box(s * (wide / 2 + 0.03), 1.05, 0, 0.05, 0.06, 0.4, '#8b9092')
          for (const v of [-1, 1]) k.cyl(s * (wide / 2 - 0.15), 0.1, v * (deep / 2 - 0.15), 0.1, 0.1, 0.05, '#202224', 10, 0, 0, Math.PI / 2)
        }
      })
  },
} satisfies Place
