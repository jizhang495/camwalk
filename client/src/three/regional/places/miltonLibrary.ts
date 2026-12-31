import { terrain, type Kit } from '../../kit'
import { railings } from '../causewayParts'
import { sheet } from '../homeFinish'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { bench } from '../wychfieldParts'
import { paintYard, stand } from '../yardParts'
import { angle, at, garden, iron, lamp, piers, seats } from './plans/miltonLibrary'

function approach(k: Kit) {
  // Ascham Road w4072524. The through path is outside the fence.
  // Flare it out to the existing kerbside walk at the smaller gate.
  pave(
    k,
    [
      at(1, -2.34),
      at(15.7, -2.2),
      at(24.42, -2.2),
      at(32, -1.83),
      at(42, -1.66),
      at(42, -3.56),
      at(32, -3.73),
      at(24.42, -4.1),
      at(18.61, -4.1),
      at(18.12, -4.32),
      at(17.46, -5.38),
      at(12.88, -5.42),
      at(12.44, -4.3),
      at(11.97, -4.1),
      at(1, -4.24),
    ],
    0.009,
    'asphalt:#917f6c'
  )
  // Keep a continuous route to the doors and around the corner on the
  // library side of the clipped hedges. Leave the reading lawn w969942577.
  const c = Math.cos(angle),
    s = Math.sin(angle)
  pave(
    k,
    [
      at(13.85, -2.25),
      at(24.42, -2.25),
      at(32.15, -1.86),
      at(32.65, -0.74),
      at(33.14, 0.22),
      at(33.14, 7.05),
      at(42, 7.05),
      at(42, 8.09),
      at(33.14, 8.09),
      at(33.14, 10),
      at(42, 10),
      at(42, 12.87),
      at(34.46, 12.87),
      at(34.46, 14.43),
      at(31.24, 14.43),
      at(31.24, 1.43),
      at(14.88, 1.43),
      at(14.87, 2.83),
      at(9.41, 2.83),
      at(9.41, 2.24),
      at(4.94, 2.24),
      at(4.94, 0.28),
      at(5.24, -2.31),
      at(7.04, -2.3),
      at(7.24, 0.28),
      at(13.85, 0.28),
    ],
    0.021,
    'herringbone:#daecfc',
    ([x, z]) => [x * c - z * s, x * s + z * c]
  )
}

// Blue frame and pinboard beside the smaller gate in the October 2021
// photograph. The sheets suggest notices without fixing event dates.
function notice(k: Kit) {
  const blue = 'enamel:#264788'
  k.box(0, 1.016, 0, 1.34, 0.921, 0.062, blue)
  sheet(k, -0.634, 0.634, 0.59, 1.44, 0.033, '#4d8253')
  for (const [x, y, w, h] of [
    [-0.064, 1.101, 0.271, 0.378],
    [0.449, 1.258, 0.181, 0.262],
    [0.444, 0.893, 0.181, 0.266],
  ]) {
    sheet(k, x - w / 2, x + w / 2, y - h / 2, y + h / 2, 0.037, '#f3eee2')
    for (let i = 0; i < 4; i++)
      sheet(k, x - w * 0.36, x + w * 0.34, y + i * 0.027, y + i * 0.027 + 0.009, 0.041, '#788378')
  }
}

export default {
  *paint(k) {
    approach(k)
    yield
    for (const line of iron) {
      terrain(k, () => railings(k, line, { high: 1.48, step: 0.122, spears: false, paint: 'enamel:#212322' }))
      yield
    }
    for (const pt of piers)
      stand(k, pt, angle, () => {
        k.box(0, 0.798, 0, 0.44, 1.713, 0.44, 'brick:#fff1e4:#d0bba3:1')
        k.box(0, 1.68, 0, 0.525, 0.052, 0.525, 'honedStone:#e2d6c1')
      })
    stand(k, at(17.22, -2.26), angle, () => notice(k))
    lampColumn(k, ...lamp, angle, 4.76)
    for (const { point, yaw } of seats) stand(k, point, yaw, () => bench(k, 1.6, 'matte:#51493b'))
    yield* paintYard(k, garden)
  },
} satisfies Place
