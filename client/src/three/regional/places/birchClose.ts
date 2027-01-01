import { rigid, type Kit } from '../../kit'
import { bench } from '../girtonGarden'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { bed, benchAt, screen, yard, yaw } from './plans/birchClose'

function slats(k: Kit) {
  const oak = 'matte:#9c643c'
  for (const x of [-0.452, 0.452]) {
    k.box(x, 0.584, 0, 0.068, 1.469, 0.069, oak)
    k.box(x / 2, 1.376, 0, 0.496, 0.062, 0.091, oak, 0, 0, -Math.sign(x) * 0.219)
  }
  for (let i = 0; i < 12; i++) k.box(0, 0.032 + 0.111 * i, 0.026, 0.891, 0.083, 0.044, oak)
}

function planter(k: Kit) {
  const timber = 'matte:#7d6b57'
  k.box(0, 0.057, 0, 0.965, 0.354, 0.903, timber)
  k.box(0, 0.234, 0, 0.93, 0.024, 0.876, 'matte:#433729')
  for (const side of [-1, 1]) {
    k.box(0.484 * side, 0.254, 0, 0.061, 0.058, 0.953, timber)
    k.box(0, 0.254, 0.443 * side, 0.909, 0.058, 0.062, timber)
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const [point, paint] of [
      [bed, planter],
      [screen, slats],
      [benchAt, bench],
    ] as const) {
      const [x, z] = point
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => paint(k, 'matte:#865d3b')))
      yield
    }
  },
} satisfies Place
