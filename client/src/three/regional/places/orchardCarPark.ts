import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { cycleStand, gravelUV, pave } from '../placeParts'
import { disc } from '../shopProps'
import { lightBicycle } from '../stEdmundsCycles'
import { paintYard } from '../yardParts'
import {
  blueBadges,
  bollards,
  cycles,
  gravel,
  payment,
  sign,
  speedPosts,
  yard,
  yaw,
} from './plans/orchardCarPark'

// AccessAble, August 2022. No tariffs or opening times on the
// boards as they can change independently of the roadside signs.
const cream = '#efe8d2',
  green = '#263f35',
  post = 'weatheredOak:#847057',
  steel = 'metal:#acafad'

function entrance(k: Kit) {
  for (const s of [-1, 1]) k.box(s * 0.896, 0.872, 0, 0.137, 1.918, 0.137, post)
  k.box(0, 1.348, 0.019, 2.227, 0.976, 0.147, green)
  k.sign(0, 1.523, 0.096, 1.947, 0.302, 'THE ORCHARD', green, cream, 0, {
    font: 'Georgia,serif',
    height: 0.878,
  })
  k.sign(0, 1.22, 0.096, 1.368, 0.212, 'Tea Garden', green, cream, 0, { font: 'Georgia,serif' })
  for (const y of [0.933, 1.763]) panel(k, 0, y, 0.094, 2.071, 0.018, cream)
}

function payStation(k: Kit) {
  k.box(0.612, 0.85, 0, 0.097, 1.863, 0.097, steel)
  k.box(0.612, 1.298, 0.051, 0.872, 1.168, 0.059, green)
  k.sign(0.612, 1.747, 0.084, 0.728, 0.124, 'CAR PARK', green, cream, 0, {})
  panel(k, 0.612, 1.204, 0.083, 0.708, 0.791, cream)
  for (let i = 0; i < 8; i++)
    panel(k, 0.612, 1.476 - 0.073 * i, 0.087, i % 3 ? 0.486 : 0.554, i % 3 ? 0.017 : 0.032, green)
  k.box(-0.439, 0.811, 0, 0.531, 1.682, 0.437, '#27292c')
  k.box(-0.439, 1.672, 0, 0.572, 0.062, 0.482, '#42444a')
  panel(k, -0.439, 1.367, 0.221, 0.363, 0.194, '#91a6a0')
  panel(k, -0.439, 1.111, 0.222, 0.236, 0.171, steel)
  k.box(-0.439, 0.903, 0.225, 0.311, 0.089, 0.063, '#1b1c21')
}

function blueBadge(k: Kit) {
  const blue = '#355e8e'
  k.cyl(0, 0.72, 0, 0.027, 0.027, 1.62, steel, 7)
  k.box(0, 1.33, 0.034, 0.4, 0.408, 0.024, blue)
  k.sign(-0.08, 1.385, 0.049, 0.174, 0.206, 'P', blue, cream, 0, { height: 0.906 })
  disc(k, 0.074, 1.288, 0.048, 0.077, cream, 12)
  disc(k, 0.074, 1.288, 0.05, 0.061, blue, 12)
  disc(k, 0.053, 1.431, 0.049, 0.029, cream)
  panel(k, 0.053, 1.36, 0.051, 0.023, 0.082, cream)
  panel(k, 0.097, 1.322, 0.051, 0.111, 0.024, cream)
}

export default {
  *paint(k) {
    pave(k, gravel, 0.011, 'looseGravel:#b6a68e', gravelUV)
    yield
    yield* paintYard(k, yard)
    const fit = ([x, z]: Vec2, turn: number, paint: (kit: Kit) => void) =>
      rigid(k, k.ground(x, z) + 0.01, () => k.at(x, 0, z, yaw + turn, () => paint(k)))
    fit(sign, 0, entrance)
    fit(payment, Math.PI / 2, payStation)
    for (const pt of blueBadges) fit(pt, -Math.PI / 2, blueBadge)
    for (const pt of speedPosts)
      fit(pt, 0, () => {
        k.box(0, 0.607, 0, 0.156, 1.424, 0.156, post)
        disc(k, 0, 1.064, 0.081, 0.211, '#ac3e32', 18)
        disc(k, 0, 1.064, 0.083, 0.175, cream, 18)
        k.sign(0, 1.064, 0.087, 0.175, 0.212, '5', cream, '#2d2825', 0, { height: 0.926 })
      })
    for (const pt of bollards)
      fit(pt, 0, () => {
        k.box(0, 0.342, 0, 0.156, 0.893, 0.156, post)
        k.box(0, 0.677, 0, 0.162, 0.049, 0.162, cream)
      })
    yield
    fit(cycles, 0, () => {
      for (let i = -1; i <= 1; i++) {
        cycleStand(k, i * 1.33, 0, steel)
        if (i) k.at(1.172 * i, 0, 0, (i * Math.PI) / 2, () => lightBicycle(k, i + 3))
      }
    })
  },
} satisfies Place
