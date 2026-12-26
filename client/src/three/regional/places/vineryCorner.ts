import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { bollard, corner, sign, store, yard, yaw } from './plans/vineryCorner'

// Low walls, a black bin store and the overgrown verge at the corner of Vinery Road.
export default {
  *paint(k) {
    pave(k, [corner(1.8, 5.1), corner(13.4, 5.1), corner(13.4, 7.1), corner(1.8, 7.1)], -0.004, 'grass:#8d8f56')
    yield* paintYard(k, yard)
    stand(k, store, yaw, () => {
      k.box(0, 0.5, 0, 0.9, 1, 0.8, 'matte:#26272a')
      k.box(0, 1.03, 0, 0.96, 0.05, 0.86, 'matte:#1d1e20')
      for (const v of [-0.3, -0.1, 0.1, 0.3]) k.box(v, 0.5, 0.405, 0.012, 0.94, 0.012, 'matte:#17181a')
    })
    stand(k, sign, yaw, () => {
      k.cyl(0, 1.45, 0, 0.038, 0.038, 2.9, 'metal:#9ea3a4', 10)
      k.cyl(0, 2.55, 0.055, 0.3, 0.3, 0.02, '#c3202c', 28, Math.PI / 2)
      k.box(0, 2.55, 0.07, 0.42, 0.09, 0.008, '#f1f1ee')
      k.box(0, 2.08, 0.055, 0.42, 0.3, 0.015, '#f1f1ee')
      k.sign(0, 2.08, 0.066, 0.36, 0.2, 'Except cycles', '#f1f1ee', '#1c1d1f', 0, { border: false })
    })
    stand(k, bollard, 0, () => {
      k.cyl(0, 0.45, 0, 0.085, 0.095, 0.95, '#2b2d30', 12)
      k.cyl(0, 0.8, 0, 0.1, 0.1, 0.12, '#c8323a', 12)
      k.cyl(0, 0.94, 0, 0.06, 0.09, 0.06, '#2b2d30', 12)
    })
  },
} satisfies Place
