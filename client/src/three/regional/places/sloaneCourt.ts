import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { fortyA } from '../cookeCurtis'
import { cottages } from '../highStreetStock'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { strip } from '../ruralParts'
import { sloane } from '../sloaneCourt'
import { noWaiting, wheeledBin } from '../yardParts'
import { bins, court, display, house, palings, rails, shop, stock, street } from './plans/sloaneCourt'

const p = street.at
const flags = 'flags:#c6bcb0'

function forecourt(k: Kit) {
  const [l, r, , f] = court
  pave(k, [p(l, f), p(r, f), p(r, 6.395), p(1.713, 6.234), p(1.205, f)], 0.006, 'asphalt:#9d968c')
  // The concrete panels stop short of the kerb. The central, buff-paved path
  // lies between two painted rails, with the existing High Street walk beyond.
  for (let i = 0; i < 7; i++) {
    const x = l + i * 2.564
    pave(
      k,
      [p(x + 0.055, f), p(x + 2.556, f), p(x + 2.556, 5.066), p(x + 0.061, 5.066)],
      0.011,
      i % 2 ? flags : 'flags:#b8afa2'
    )
  }
  pave(k, [rails[0][0], rails[1][0], rails[1][1], rails[0][1]], 0.018, 'pavers:#dbcdaf')
  for (const line of rails)
    along(k, line, 1.169, (d, _, last) => {
      const white = 'enamel:#e6e4df'
      for (const x of last ? [-d / 2, d / 2] : [-d / 2]) {
        k.box(x, 0.275, 0, 0.064, 0.641, 0.066, white)
        k.box(x, 0.469, 0, 0.094, 0.074, 0.091, white)
      }
      for (const y of [0.196, 0.486]) k.box(0, y, 0, d, 0.045, 0.039, white)
    })
}

function gardens(k: Kit) {
  const [l, r, , f] = stock
  pave(k, [p(l, 4.424), p(r, 4.424), p(r, 6.808), p(l, 7.03)], 0.011, 'asphalt:#8c877d')
  for (const x of [-29.591, -24.042, -18.622])
    pave(k, [p(x - 0.49, f), p(x + 0.49, f), p(x + 0.49, 4.55), p(x - 0.49, 4.55)], 0.018, flags)
  // Open-spaced vertical boards with rails behind. Only the garden side
  // receives the heavier posts, leaving the pavement clear.
  along(k, palings, 1.716, (w, i, last) => {
    for (const y of [0.216, 0.782]) k.box(0, y, 0.024, w, 0.062, 0.04, 'weatheredOak:#493928')
    for (const x of last ? [-w / 2, w / 2] : [-w / 2])
      k.box(x, 0.454, 0.016, 0.098, 1.153, 0.095, 'weatheredOak:#665948')
    const n = Math.round(w / 0.161)
    for (let j = 0; j < n; j++) {
      const h = 0.923 + ((i * 7 + j * 3) % 5) * 0.009
      k.box(
        w * ((j + 0.5) / n - 0.5),
        h / 2 + 0.031,
        -0.027,
        0.089,
        h,
        0.049,
        j % 3 === 0 ? 'weatheredOak:#94816b' : 'weatheredOak:#847761'
      )
    }
  })
  for (const [i, [x, z, w, h]] of [
    [-32.982, 2.307, 1.538, 1.484],
    [-28.692, 2.916, 0.953, 0.923],
    [-25.077, 1.293, 0.926, 1.781],
    [-20.772, 3.411, 1.607, 1.177],
    [-31.419, 1.224, 1.981, 2.107],
    [-27.743, 2.331, 1.173, 1.554],
  ].entries()) {
    const [u, v] = p(x, z)
    rigid(k, k.ground(u, v), () =>
      leafyShrub(k, [u, 0.02, v], w, h, foliage(i === 1 ? '#647836' : '#476235'), {
        seed: 951 + i,
        size: 0.227,
        cards: 62,
      })
    )
  }
}

export default {
  homes: {
    w150898911(k) {
      k.at(street.origin[0], 0, street.origin[1], street.yaw, () => sloane(k))
    },
    w150898910(k) {
      k.at(street.origin[0], 0.007, street.origin[1], street.yaw, () => fortyA(k))
    },
    w150899278(k) {
      k.at(street.origin[0], 0, street.origin[1], street.yaw, () => cottages(k))
    },
  },
  ribbon(k, way, _i, s) {
    // Trumpington Mews has a flush mouth between the two brick gables.
    // Keep the whole mapped carriageway, including its junction apron.
    strip(k, s, -2.95, 2.95, 'asphalt:#92877f', -0.013)
    for (const r of [-2.95, 2.95]) noWaiting(k, way.points, [4.226, s.d], r)
  },
  *paint(k) {
    forecourt(k)
    yield
    pave(
      k,
      [
        p(stock[1], stock[3]),
        p(shop[0], stock[3]),
        p(shop[0], display[0][2]),
        p(shop[1], display[0][2]),
        p(shop[1], shop[3]),
        p(house[1], house[3]),
        p(house[1], -5.209),
        p(-4.977, -5.209),
        p(-4.148, 6.424),
        p(stock[1], 6.748),
      ],
      0.013,
      'asphalt:#a09586'
    )
    for (const [i, [x, z]] of bins.entries())
      wheeledBin(k, x, z, street.yaw + Math.PI / 2, i ? '#383632' : '#17335b')
    yield
    gardens(k)
  },
} satisfies Place
