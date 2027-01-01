import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { column, paintYard, stand } from '../yardParts'
import { terrace } from '../winchmoreDrive'
import { five, green, steps, light, seat, corner, yards, type Row } from './plans/winchmoreDrive'

// Stop each drive at the pavement. Towards the turning head the garden
// strips get much longer as the photographed building line steps back.
function drives(k: Kit, row: Row, kerb: number[]) {
  const p = row.at
  row.houses.forEach(([l, r, , front], i) => {
    const a = kerb[i],
      b = kerb[i + 1],
      inner = front - 0.21
    const finish = i % 2 ? 'aggregate:#8e826f' : 'castConcrete:#a59d8c'
    const end = row === steps && i >= 3
    const offset = end ? 0.536 : 0.164
    const edge = end ? r - 1.026 : r - 0.226
    pave(k, [p(l + offset, inner), p(edge, inner), p(edge, b), p(l + offset, a)], 0.014, finish)
    if (row === green || (row === steps && i < 2)) {
      const x = l + 3.052
      pave(
        k,
        [p(x, inner), p(x + 0.873, inner), p(x + 0.873, b + 0.145), p(x, b + 0.203)],
        0.021,
        'flags:#ae9872'
      )
    }
  })
}
function speed(k: Kit) {
  k.at(0, 0, 0, 1.278, () => column(k, 4.631, 'metal:#a3a7a2'))
  k.cyl(0, 1.524, 0.064, 0.156, 0.156, 0.047, 'enamel:#b03126', 16, Math.PI / 2)
  k.cyl(0, 1.524, 0.096, 0.127, 0.127, 0.027, 'enamel:#eeeae4', 16, Math.PI / 2)
  k.sign(0, 1.524, 0.115, 0.178, 0.176, '20', 'transparent', '#26282b', 0, {
    height: 0.863,
    weight: 800,
    border: false,
  })
}
function bench(k: Kit) {
  const white = 'enamel:#e2e0d7'
  for (const x of [-0.621, 0.621]) {
    for (const z of [-0.213, 0.206]) k.box(x, 0.194, z, 0.061, 0.524, 0.066, white)
    k.box(x, 0.663, -0.211, 0.066, 0.536, 0.064, white)
  }
  for (const y of [0.451, 0.854]) k.box(0, y, y < 0.5 ? 0 : -0.215, 1.48, 0.071, y < 0.5 ? 0.541 : 0.066, white)
  for (let i = -2; i <= 2; i++)
    for (const s of [-1, 1])
      k.rod(
        i * 0.248 - 0.118,
        s === 1 ? 0.48 : 0.826,
        -0.219,
        i * 0.248 + 0.118,
        s === 1 ? 0.826 : 0.48,
        -0.219,
        0.023,
        white,
        4
      )
}

export default {
  homes: {
    w178831279(k) {
      terrace(k, green)
    },
    w178831281(k) {
      terrace(k, five)
    },
    w178831284(k) {
      terrace(k, steps)
    },
  },
  *paint(k) {
    drives(k, green, [17.09, 15.42, 13.14, 9.82, 7.69])
    drives(k, five, [5.664, 5.649, 5.62, 5.584, 5.566, 5.549])
    drives(k, steps, [7.094, 9.993, 10.255, 9.891, 9.643, 9.541, 9.364, 9.225])
    yield
    stand(k, light, green.yaw + 0.244, () => speed(k))
    stand(k, seat, steps.yaw, () => bench(k))
    rigid(k, k.ground(...corner), () =>
      leafyShrub(k, [corner[0], -0.03, corner[1]], 4.374, 4.955, foliage('#789649'))
    )
    yield* paintYard(k, yards)
  },
} satisfies Place
