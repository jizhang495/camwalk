import { bicycle } from '../../furniture'
import type { Kit } from '../../kit'
import { edge, steel } from '../mathsCentreParts'
import type { Place } from '../placePainters'
import { along, cycleStand, gardenWall, pave } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { institute, newtonYaw } from './plans/mathsCentre'
import {
  bike,
  borders,
  call,
  fence,
  gate,
  gateYaw,
  posts,
  rack,
  rackYaw,
  tabletWall,
} from './plans/newtonEdges'

// AccessAble, 5 September 2024. The north door opens onto a service
// court. Pale bars close the bins off from the private path to the gate.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/isaac-newton-institute-for-mathematical-science
function court(k: Kit) {
  pave(
    k,
    [institute(-13.61, -13.48), institute(13.22, -13.48), institute(13.22, -17.45), institute(-13.61, -17.45)],
    -0.026,
    'pavement:#b7ac99'
  )
  along(k, fence, 2.4, (width, _, last) => {
    for (const x of last ? [-width / 2, width / 2] : [-width / 2]) k.box(x, 1.064, 0, 0.069, 2.197, 0.079, edge)
    for (const y of [0.171, 1.885]) k.box(0, y, 0, width, 0.044, 0.036, steel)
    const n = Math.round(width / 0.122)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * width, 1.102, 0.036, 0.031, 2.072, 0.036, edge)
  })
  const brick = 'stock:#b7a688:#847659:0.68'
  gardenWall(k, tabletWall, 1.36, brick, brick, 0.25)
  stand(k, institute(2.891, 21.66), newtonYaw, () => {
    k.box(0, 1.074, 0.129, 3.627, 0.287, 0.027, 'honedStone:#d1c5b3')
    k.sign(
      0,
      1.074,
      0.149,
      3.349,
      0.133,
      'Isaac Newton Institute for Mathematical Sciences',
      'transparent',
      '#5b5444',
      0,
      { border: false, weight: 500 }
    )
  })
}

// The cycle stands, two map-side trees and the low slotted lights come
// from the east approach photograph of 15 August 2024. Keep the mapped
// path above the flags. Its centre drifts a metre south of the actual gate.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/centre-for-mathematical-sciences-faulkes-gatehouse
function forecourt(k: Kit) {
  pave(
    k,
    [
      gate(7.22, 3.81),
      gate(15.94, 4.07),
      gate(16.54, -11.22),
      gate(5.34, -11.27),
      gate(4.09, -8.29),
      gate(5.9, -4.39),
    ],
    -0.031,
    'aggregate:#d3b994'
  )
  pave(
    k,
    [gate(6.92, -0.112), gate(15.04, 0.26), gate(15.17, -3.29), gate(6.78, -3.16)],
    -0.02,
    'flags:#c6bbaa'
  )
  pave(
    k,
    [gate(-10.52, -4.57), gate(-6.717, -4.57), gate(-6.717, 0.911), gate(-10.52, 0.911)],
    -0.026,
    'flags:#d0c1a8'
  )
  for (const u of [7.813, 14.938]) {
    pave(
      k,
      [gate(u - 0.068, 0.522), gate(u + 0.068, 0.522), gate(u + 0.068, -3.661), gate(u - 0.068, -3.661)],
      0.012,
      'metal:#554b3f'
    )
  }
  stand(k, call, gateYaw + Math.PI / 2, () => {
    k.cyl(0, 1.618, 0, 0.057, 0.097, 3.355, steel, 9)
    k.cyl(0, 3.297, 0.148, 0.203, 0.29, 0.094, steel, 10)
    k.cyl(0, 3.231, 0.148, 0.274, 0.18, 0.056, 'light:#f4e4c1', 10)
    k.box(0, 1.283, 0.092, 0.212, 0.511, 0.114, 'enamel:#41454a')
    k.sign(0, 1.443, 0.154, 0.184, 0.051, 'HELP', 'transparent', '#dedfd9')
    k.sign(0, 1.389, 0.154, 0.184, 0.052, 'POINT', 'transparent', '#dedfd9')
    k.box(0, 1.177, 0.159, 0.051, 0.051, 0.023, edge)
    k.ball(0, 2.739, 0.1, 0.061, 0.061, 0.062, 'enamel:#943b34')
  })
  for (const p of posts)
    stand(k, p, gateYaw, () => {
      k.cyl(0, 0.366, 0, 0.107, 0.107, 0.779, edge, 10)
      k.cyl(0, 0.818, 0, 0.096, 0.096, 0.143, steel, 10)
      for (let i = 0; i < 4; i++) k.cyl(0, 0.782 + i * 0.031, 0, 0.109, 0.109, 0.013, edge, 10)
      k.cyl(0, 0.925, 0, 0.046, 0.108, 0.085, edge, 10)
    })
  for (const p of rack) stand(k, p, rackYaw, () => cycleStand(k, 0, 0))
}

export default {
  *paint(k) {
    court(k)
    yield
    yield* paintYard(k, borders)
    forecourt(k)
    yield
    stand(k, bike, rackYaw, () => bicycle(k, '#37585e', true))
  },
} satisfies Place
