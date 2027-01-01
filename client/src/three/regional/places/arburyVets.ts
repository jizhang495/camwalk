import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { cycleStand } from '../placeParts'
import { along, strip } from '../wallFrame'
import { paintYard } from '../yardParts'
import { at, board, front, stands, yard } from './plans/arburyVets'

const steel = 'metal:#333637'
const timber = 'matte:#765644'

// Short open gates face the surgery. An inclined cap rises from the
// low part with the ironwork to the high boards on the eastern side.
function boards(k: Kit, w: number) {
  const low = 2.336,
    high = 3.052
  const slope = (x: number) => 0.725 + 0.689 * Math.min(1, Math.max(0, (x - low) / (high - low)))
  const count = Math.ceil(w / 0.181)
  for (let i = 0; i < count; i++) {
    const x = (w * (i + 0.5)) / count,
      h = slope(x)
    k.box(x, (h - 0.231) / 2, 0, w / count - 0.009, h + 0.231, 0.084, i % 5 === 0 ? 'matte:#684d41' : timber)
  }
  for (const [a, b] of [
    [0, low],
    [low, high],
    [high, w],
  ])
    strip(k, [a, slope(a), 0], [b, slope(b), 0], 0.058, 0.125, timber)
  k.box(w / 2, 0.093, 0.052, w, 0.155, 0.053, 'matte:#583c33')
  k.box(0.064, 0.57, 0, 0.127, 1.757, 0.14, steel)
  k.box(low / 2, 1.137, 0.021, low, 0.039, 0.043, steel)
  for (const x of [0, low]) strip(k, [x, 1.323, 0.02], [low / 2, 0.793, 0.019], 0.026, 0.029, steel)
  k.box(low / 2, 1.324, 0.021, low, 0.048, 0.05, steel)
  k.sign(0.226, 0.519, 0.077, 0.136, 0.096, '32', 'transparent', '#cebca1', 0, {
    border: false,
    pixelsPerMetre: 450,
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    rigid(k, k.ground(...board[0]), () => along(k, board[0], board[1], (w) => boards(k, w)))
    yield
    for (const u of stands) {
      const [x, z] = at(u, 0.838)
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, Math.atan2(-8.6, 6.3), () => cycleStand(k, 0, 0, steel)))
    }
    rigid(k, k.ground(...at(-5.59, -8.047)), () =>
      along(k, front[0], front[1], () => {
        for (const x of [-5.921, -5.259]) k.box(x, 1.132, 8.039, 0.052, 2.671, 0.064, steel)
        k.box(-5.59, 2.058, 8.051, 0.786, 0.967, 0.12, steel)
        k.box(-5.59, 2.058, 8.111, 0.756, 0.925, 0.023, 'enamel:#ede9d6')
        k.sign(-5.59, 2.387, 8.133, 0.692, 0.135, 'ARBURY ROAD', 'transparent', '#343933', 0, {
          border: false,
          height: 0.894,
          weight: 700,
        })
        k.sign(-5.59, 1.799, 8.133, 0.461, 0.161, 'VETS', 'transparent', '#343933', 0, {
          border: false,
          height: 0.839,
          weight: 700,
        })
        k.cyl(-5.59, 2.047, 8.143, 0.092, 0.092, 0.034, steel, 8, Math.PI / 2)
        for (const s of [-1, 1])
          for (const i of [1, 2])
            k.cyl(
              -5.59 + s * (i === 1 ? 0.13 : 0.052),
              i === 1 ? 2.141 : 2.196,
              8.143,
              0.036,
              0.036,
              0.03,
              steel,
              7,
              Math.PI / 2
            )
      })
    )
  },
} satisfies Place
