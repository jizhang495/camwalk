import { rigid, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { bays, collection, depot, front, gate, giveWay, left, right, sign, stops } from './plans/johnLewisDepot'

const p = depot.at
const steel = 'metal:#8e9291',
  ink = '#232b2a',
  cream = '#e3e7dd'

function apron(k: Kit) {
  const flags = 'flags:#b5ad9b'
  pave(
    k,
    [p(left, front - 0.12), p(right + 0.366, front - 0.132), p(right + 0.366, -1.573), p(left, -1.573)],
    0.015,
    flags
  )
  const tarmac = 'asphalt:#736f69'
  pave(
    k,
    [p(0.268, -1.573), p(71.532, -1.573), p(71.531, 6.17), p(65.95, 6.17), p(25.082, 4.794), p(0.268, 4.783)],
    0.013,
    tarmac
  )
  pave(k, [p(71.532, -10.011), p(77.714, -10.011), p(77.638, 5.861), p(71.532, 6.17)], 0.014, tarmac)
  pave(
    k,
    [p(51.613, 9.639), p(59.441, 9.95), p(59.493, 12.124), p(51.566, 12.267)],
    0.015,
    'aggregate:#a68d6e',
    gravelUV
  )
  for (const x of bays) {
    const u = x + 1.327
    pave(
      k,
      [p(u - 0.043, -1.57), p(u + 0.043, -1.57), p(u + 0.043, 3.362), p(u - 0.043, 3.362)],
      0.022,
      '#e2ded1'
    )
  }
}

function directory(k: Kit) {
  const [x, z] = sign
  rigid(k, k.ground(x, z) + 0.015, () =>
    k.at(x, 0, z, depot.yaw + 0.785, () => {
      k.box(0, 1.609, 0, 1.338, 3.31, 0.264, 'enamel:#1c2423')
      k.box(0, 0.088, 0, 1.421, 0.207, 0.379, 'castConcrete:#b7b6ae')
      for (const [i, line] of ['JOHN', 'LEWIS', '& PARTNERS'].entries()) {
        k.sign(0, 2.922 - 0.314 * i, 0.136, 1.098, i === 2 ? 0.09 : 0.18, line, ink, cream, 0, {
          tracking: 0.14,
        })
      }
      panel(k, 0, 2.147, 0.135, 0.954, 0.018, cream)
      k.sign(0, 1.892, 0.136, 1.098, 0.13, 'CUSTOMER', ink, cream)
      k.sign(0, 1.681, 0.136, 1.098, 0.13, 'COLLECTIONS', ink, cream)
    })
  )
}

export default {
  *paint(k) {
    apron(k)
    yield
    yield* paintYard(k, collection)
    directory(k)
    for (const x of stops)
      stand(k, p(x, -2.696), depot.yaw, () => {
        k.cyl(0, 0.451, 0, 0.083, 0.083, 1.009, steel, 7)
        k.cyl(0, 0.949, 0, 0.078, 0.088, 0.041, 'metal:#babebc', 7)
      })
    stand(k, giveWay, depot.yaw, () => {
      k.cyl(0, 1.69, 0, 0.042, 0.049, 3.561, steel, 7)
      k.cyl(0, 2.938, 0, 0.578, 0.578, 0.048, steel, 3, Math.PI / 2, Math.PI)
    })
    // The 2020 arm crosses the entrance in the photograph. Raise it so
    // the pedestrian route along w778224748 remains unobstructed.
    stand(k, gate, depot.yaw, () => {
      k.box(0, 0.636, 0, 0.849, 1.436, 0.403, 'enamel:#c3302e')
      k.box(0, 1.372, 0, 0.881, 0.17, 0.451, cream)
      k.box(0.214, 2.911, 0.176, 0.134, 3.973, 0.094, cream)
      for (let i = 0; i < 4; i++) k.box(0.214, 1.616 + i * 0.89, 0.176, 0.144, 0.369, 0.108, 'enamel:#cd3430')
    })
  },
} satisfies Place
