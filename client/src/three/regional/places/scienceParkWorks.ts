import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../roadPlan'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { x010, x011 } from './plans/scienceParkWorks'

// Operator reports a rolling change to the Park's wayfinding. Use only
// the unit numbers. The replacement colours and sizes are estimates.
// https://cambridgesciencepark.co.uk/small-changes-big-difference-what-should-we-do-next/
function marker(k: Kit, [a, b]: Vec2[], number: string, double = false) {
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2,
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      const navy = 'metal:#243548',
        ivory = '#e3e5df'
      k.box(0, 0.72, 0, w, 2.012, 0.117, ivory)
      k.box(0, 1.471, 0, w + 0.009, 0.491, 0.126, navy)
      k.box(0, 0.124, 0, w + 0.007, 0.198, 0.122, 'metal:#525965')
      for (const angle of double ? [0, Math.PI] : [0])
        k.at(0, 0, 0, angle, () => {
          const letters = { font: 'Arial,sans-serif', weight: 700, height: 0.926 }
          k.sign(0, 1.47, 0.069, 0.471, 0.319, number, 'transparent', '#f8f8f5', 0, letters)
          k.sign(0, 0.989, 0.067, 0.898, 0.088, 'Cambridge Science Park', 'transparent', '#243548', 0, letters)
        })
    })
  )
}

function verge(k: Kit) {
  // First long bay of unit 28. Retain the path w1254005617 at the
  // junction with w237378904 and keep the planted bed on the wall side.
  k.at(1784.1, 0, -3122.4, Math.atan2(12.7, -22.9), () => {
    pave(
      k,
      [
        [2.16, 0.025],
        [4.664, 0.025],
        [4.677, 2.805],
        [2.145, 2.802],
      ],
      0.015,
      'flags:#aba89f'
    )
    pave(
      k,
      [
        [4.721, 0.19],
        [26.212, 0.198],
        [26.207, 3.894],
        [9.682, 2.68],
        [4.703, 2.58],
      ],
      0.016,
      'aggregate:#92806c',
      gravelUV
    )
    for (let j = 0; j < 21; j++) {
      const x = 5.13 + j * 1.029,
        z = 0.792 + 0.037 * Math.cos(j)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.024, z], 1.047, 0.638 + (j % 3) * 0.043, foliage(j % 2 ? '#bdc648' : '#a4af3c'), {
          seed: x,
          size: 0.241,
          cards: 45,
        })
      )
    }
    for (let j = 0; j < 15; j++) {
      const x = 8.66 + 1.202 * j,
        z = 1.923 + 0.051 * j
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.029, z], 1.382, 0.814 + 0.126 * Math.sin(x), foliage('#597641'), {
          seed: x,
          size: 0.264,
          cards: 62,
        })
      )
    }
    for (let i = 0; i < 4; i++) {
      const x = 4.973 + i * 0.355
      rigid(k, k.ground(x, 2.078), () =>
        clump(k, [x, 0.019, 2.078], 0.815, 0.565, '#7f9263', { seed: i, cards: 53 })
      )
    }
  })
}

export default {
  *paint(k) {
    marker(k, x010, '28', true)
    marker(k, x011, '34')
    yield
    verge(k)
  },
} satisfies Place
