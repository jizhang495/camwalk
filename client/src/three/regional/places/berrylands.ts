import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { bin, speed, street, yard, yaw } from './plans/berrylands'

const white = 'enamel:#eeeae1'
const iron = 'metal:#696c69'
function names(k: Kit) {
  for (const x of [-0.622, 0.622]) k.box(x, 0.721, -0.017, 0.073, 1.76, 0.073, iron)
  k.box(0, 1.214, 0.009, 1.631, 0.656, 0.056, white)
  const write = (y: number, w: number, h: number, name: string) =>
    k.sign(0, y, 0.045, w, h, name, 'transparent', '#252729', 0, { height: 0.792, border: false, weight: 700 })
  k.box(0.682, 1.436, 0.041, 0.185, 0.183, 0.018, 'enamel:#264d85')
  k.box(0.682, 1.426, 0.054, 0.034, 0.122, 0.009, white)
  k.box(0.682, 1.485, 0.054, 0.081, 0.029, 0.009, 'enamel:#c83c32')
  k.sign(-0.104, 1.434, 0.045, 1.281, 0.173, 'BIRCH CLOSE', 'transparent', '#252729', 0, {
    height: 0.83,
    border: false,
    weight: 700,
  })
  write(1.283, 0.987, 0.105, 'LEADING TO')
  write(1.151, 1.301, 0.151, 'KIRKBY CLOSE')
  write(1.015, 1.233, 0.143, 'BERRYLANDS')
}

function limit(k: Kit) {
  k.cyl(0, 1.328, 0, 0.035, 0.036, 3.033, iron, 7)
  k.cyl(0, 2.702, 0.061, 0.305, 0.305, 0.066, 'enamel:#b72d26', 24, Math.PI / 2)
  k.cyl(0, 2.702, 0.093, 0.248, 0.248, 0.028, white, 24, Math.PI / 2)
  k.sign(0, 2.696, 0.118, 0.367, 0.311, '20', 'transparent', '#242727', 0, {
    height: 0.814,
    border: false,
    weight: 800,
  })
}

function litter(k: Kit) {
  const green = 'enamel:#345e46'
  k.cyl(0, 0.421, 0, 0.057, 0.057, 1.19, iron, 7)
  k.box(0, 0.681, 0, 0.443, 0.651, 0.379, green)
  k.box(0, 1.026, 0, 0.502, 0.087, 0.448, green)
  k.box(0, 0.906, 0.191, 0.339, 0.118, 0.01, 'matte:#29312a')
}

export default {
  *paint(k) {
    const { edges, ...grounds } = yard
    yield* paintYard(k, grounds)
    const [privet] = edges
    clippedHedge(k, privet.line, privet.height, privet.depth, privet.tint)
    yield
    for (const [point, paint] of [
      [street, names],
      [speed, limit],
      [bin, litter],
    ] as const) {
      const [x, z] = point
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, point === speed ? yaw - 0.413 : yaw, () => paint(k)))
      yield
    }
  },
} satisfies Place
