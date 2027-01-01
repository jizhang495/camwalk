import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { forecourt, hoops, yaw } from './plans/novoDental'

const metal = 'metal:#999d9c'
export default {
  *paint(k) {
    yield* paintYard(k, forecourt)
    for (const [x, z] of hoops) {
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, yaw, () => {
          for (const s of [-1, 1]) {
            k.cyl(s * 0.54, 0.316, 0, 0.027, 0.027, 0.774, metal, 7)
            k.rod(s * 0.54, 0.703, 0, s * 0.464, 0.767, 0, 0.027, metal, 7)
          }
          k.rod(-0.467, 0.767, 0, 0.467, 0.767, 0, 0.027, metal, 7)
        })
      )
    }
    yield
  },
} satisfies Place
