import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { panel } from '../../wallPanel'
import { cycleStand } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { beds, board, court, racks, rackYaw, yaw } from './plans/fellowsHouse'

// A polished black hotel directory on a low brick plinth. Use the
// restaurant's name in place of the temporary opening offer.
// https://www.headforpoints.com/2021/08/17/review-fellows-house-hotel-cambridge/
function directory(k: Kit) {
  const gold = '#f1c293'
  k.box(0, 0.174, 0, 1.357, 0.416, 0.464, 'brick:#504e4e')
  k.box(0, 0.408, 0, 1.387, 0.064, 0.501, '#383b3c')
  k.box(0, 1.869, 0, 1.137, 2.87, 0.236, 'glass:#24282f')
  for (const angle of [0, Math.PI])
    k.at(0, 0, 0, angle, () => {
      for (const [i, text] of ['THE', 'FELLOWS', 'HOUSE'].entries()) {
        k.sign(0, 2.69 - i * 0.201, 0.122, [0.334, 0.986, 0.727][i], 0.147, text, 'transparent', gold, 0, {
          font: 'Georgia, serif',
          border: false,
        })
      }
      for (const x of [-0.104, 0, 0.104]) {
        const h = x === 0 ? 0.272 : 0.208
        k.box(x, 2.899 + h / 2, 0.127, 0.013, h, 0.013, gold)
        k.box(x, 2.899 + h, 0.127, 0.084, 0.015, 0.014, gold)
      }
      panel(k, 0, 1.371, 0.123, 0.835, 1.333, '#4a4e54')
      panel(k, 0, 1.371, 0.125, 0.772, 1.261, '#151d21')
      k.sign(0, 1.851, 0.132, 0.67, 0.124, 'THE FOLIO', 'transparent', '#fcf7e5', 0, { border: false })
      k.sign(0, 0.907, 0.132, 0.625, 0.091, 'BAR & KITCHEN', 'transparent', '#fcf7e5', 0, { border: false })
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.168
        panel(k, x, 1.353, 0.129, 0.139, 0.553, i % 2 ? '#915237' : '#b47841')
        panel(k, x, 1.478, 0.131, 0.047, 0.134, '#f1cb82')
      }
    })
}

function bed(k: Kit, w: number) {
  const iron = 'metal:#ac542f'
  const end = w / 2 - 0.458
  k.box(0, 0.224, 0, end * 2, 0.51, 0.921, iron)
  k.box(0, 0.481, 0, end * 2, 0.019, 0.881, '#53493a')
  for (const x of [-end, end]) {
    k.cyl(x, 0.224, 0, 0.461, 0.461, 0.51, iron, 14)
    k.cyl(x, 0.48, 0, 0.44, 0.44, 0.018, '#53493a', 14)
  }
  const count = Math.ceil(w / 0.62)
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) * w) / count - w / 2
    leafyShrub(k, [x, 0.453, 0], 0.819, 0.309 + (i % 3) * 0.054, foliage(i % 3 === 0 ? '#97a064' : '#709041'), {
      cards: 38,
      seed: i * 7 + 3,
    })
  }
}
export default {
  *paint(k) {
    yield* paintYard(k, court)
    const stand = ([x, z]: Vec2, angle: number, draw: () => void) =>
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, draw))
    stand(board, yaw, () => directory(k))
    for (const { at, angle, width } of beds) {
      stand(at, angle, () => bed(k, width))
      yield
    }
    for (const at of racks) stand(at, rackYaw, () => cycleStand(k, 0, 0))
  },
} satisfies Place
