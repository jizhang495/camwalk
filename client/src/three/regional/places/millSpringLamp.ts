import { rigid } from '../../kit'
import { lamp } from '../millStreet'
import type { Place } from '../placePainters'
import { column, yaw } from './plans/millSpringLamp'

// Use the heavy painted Mill Road column, with a kerb-facing service hatch.
// The head is above the photograph. The 2019 loading notices may have changed.
export default {
  paint(k) {
    const [x, z] = column
    rigid(k, k.ground(x, z) - 0.037, () => {
      k.at(x, 0, z, yaw, () => {
        lamp(k)
        k.box(0, 0.526, -0.114, 0.117, 0.346, 0.025, 'metal:#232526')
        k.box(0, 0.526, -0.129, 0.094, 0.304, 0.014, 'metal:#474645')
        for (const y of [0.403, 0.649])
          k.cyl(0, y, -0.136, 0.009, 0.009, 0.012, 'metal:#aaa496', 6, Math.PI / 2)
      })
    })
  },
} satisfies Place
