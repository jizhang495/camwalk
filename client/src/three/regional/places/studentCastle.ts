import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { panel } from '../../wallPanel'
import { cycleStand } from '../placeParts'
import type { Place } from '../placePainters'
import { lightBicycle } from '../stEdmundsCycles'
import { paintYard } from '../yardParts'
import { banners, board, court, planters, stands, yaw } from './plans/studentCastle'

const steel = 'metal:#383737'
const parchment = '#ece9df'
const brown = '#4e392d'

function banner(k: Kit, h: number) {
  k.box(0, h / 2 - 0.012, 0, 0.587, h + 0.046, 0.093, parchment)
  for (const side of [0, Math.PI])
    k.at(0, 0, 0, side, () => {
      k.sign(0, h * 0.426, 0.056, h * 0.739, 0.421, 'StudentCastle', 'transparent', brown, 0, {
        vertical: true,
        border: false,
      })
      panel(k, 0, h * 0.877, 0.054, 0.349, h * 0.102, brown)
      for (let j = -1; j < 2; j++) panel(k, j * 0.138, h * 0.93, 0.054, 0.07, 0.139, brown)
    })
}

function boardFace(k: Kit) {
  for (const side of [0, Math.PI])
    k.at(0, 0, 0, side, () => {
      for (const x of [-0.345, 0.345]) k.box(x, 0.531, 0.112, 0.049, 1.172, 0.042, brown, -0.179)
      k.box(0, 0.614, 0.094, 0.666, 0.891, 0.049, '#393d3c', -0.18)
      for (const y of [0.214, 1.027]) k.box(0, y, 0.239 - y * 0.18, 0.646, 0.036, 0.034, brown)
    })
}

function planter(k: Kit, seed: number) {
  k.box(0, 0.338, 0, 1.089, 0.737, 0.823, steel)
  k.box(0, 0.707, 0, 1.021, 0.021, 0.759, '#53483e')
  for (const x of [-0.253, 0.253])
    leafyShrub(k, [x, 0.693, 0], 0.831, 0.451, foliage(x < 0 ? '#4e6534' : '#5e773d'), {
      cards: 66,
      seed: seed * 7 + (x < 0 ? 1 : 3),
    })
}

export default {
  *paint(k) {
    yield* paintYard(k, court)
    const stand = ([x, z]: Vec2, angle: number, draw: () => void) =>
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, draw))
    for (const { anchor, angle, height } of banners) stand(anchor, angle, () => banner(k, height))
    stand(board, yaw + 0.3, () => boardFace(k))
    for (const [i, at] of planters.entries()) {
      stand(at, yaw, () => planter(k, i))
      yield
    }
    for (const [i, at] of stands.entries()) {
      stand(at, yaw, () => {
        cycleStand(k, 0, 0)
        if (i !== 2) k.at(i % 2 ? 0.151 : -0.151, 0, 0.036, i % 2 ? 1.466 : -1.53, () => lightBicycle(k, i + 3))
      })
      yield
    }
  },
} satisfies Place
