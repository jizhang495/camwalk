import { rng } from '../../../art/pixel'
import { rigid, type Kit } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { front } from '../frontIvy'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { garden as f, leaves, left, right } from './plans/miltonCottage'

function gate(k: Kit) {
  for (const line of leaves)
    along(k, line, Infinity, (w) => {
      const grey = '#646055'
      k.box(-w / 2, 0.566, 0, 0.144, 1.314, 0.146, '#756c5e')
      const n = Math.round(w / 0.133)
      for (let j = 0; j < n; j++) k.box(w * ((j + 0.5) / n - 0.5), 0.604, 0, w / n - 0.024, 1.069, 0.035, grey)
      for (const y of [0.134, 0.778, 1.121]) k.box(0, y, 0, w, 0.079, 0.096, '#57544e')
      k.rod(-w / 2, 0.124, 0.029, w / 2, 0.769, 0.029, 0.036, grey, 4)
    })
}

function porch(k: Kit) {
  front(k, 'w104927157', 0, () => {
    k.box(6.589, 4.959, 0.074, 0.184, 0.325, 0.147, '#e7e4d5')
    // Small painted panels below the porch lights.
    for (const u of [5.748, 7.722]) {
      k.box(u, 0.499, 1.538, 0.831, 0.753, 0.031, '#e0dfd8')
      for (const h of [0.182, 0.846]) k.box(u, h, 1.567, 0.819, 0.048, 0.043, '#f1ede2')
    }
    for (let i = -3; i <= 3; i++) {
      const h = 0.851 - Math.abs(i) * 0.152
      k.box(6.735 + i * 0.312, 2.352 + h / 2, 1.53, 0.022, h, 0.037, '#e4e0d8')
    }
  })
  const [x, z] = f(8.188, -1.884)
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.141, z, 0.18, 0.118, 0.347, '#ab6346', 10)
    k.cyl(x, 0.305, z, 0.192, 0.187, 0.059, '#ba795e', 10)
    leafSprays(k, [x, 0.431, z], 0.232, foliage('#567032'), rng(104927157), 34)
  })
}

export default {
  *paint(k) {
    pave(
      k,
      [
        f(2.085, -0.051),
        f(4.324, -3.678),
        left[2],
        f(5.371, -8.048),
        f(10.824, -7.209),
        right[0],
        f(11.521, -0.024),
      ],
      0.006,
      'asphalt:#948c80'
    )
    clippedHedge(k, left, 2.086, 1.137, '#607343')
    clippedHedge(k, right, 2.755, 1.312, '#4e673b')
    yield
    gate(k)
    porch(k)
  },
} satisfies Place
