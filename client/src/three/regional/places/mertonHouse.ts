import type { Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { along, alongParts, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { at, gate, high, left, right, turn } from './plans/mertonHouse'

// The front wall mixes old stone with the brick. Behind the lower
// section a clipped hedge leaves a narrow arched opening at the gate.
const brick = 'stock:#91815f'
const stone = 'stone:#84765e'
function section(k: Kit, w: number, h: number) {
  k.box(0, h / 2 - 0.117, 0, w + 0.012, h + 0.232, 0.354, brick)
  k.box(0, h + 0.019, 0, w + 0.029, 0.081, 0.389, stone)
  for (const s of [-1, 1]) {
    k.box(0.244 * s * w, h * (0.42 + s * 0.163), 0.168, 0.218, 0.131, 0.031, 'stone:#85785a')
  }
}
export default {
  *paint(k) {
    for (const run of [high, turn])
      yield* alongParts(k, run, 2.633, (w) => section(k, w, run === turn ? 1.472 : 1.586))
    for (const run of [left, right]) {
      yield* alongParts(k, run, 2.497, (w) => section(k, w, 0.852))
    }
    clippedHedge(k, [at(0.121, 7.932), at(5.599, 8.181)], 1.83, 0.951, '#384931')
    clippedHedge(k, [at(6.719, 8.265), at(17.588, 8.891), at(28.12, 9.409)], 1.844, 0.977, '#405039')
    along(k, gate, 2, (w) => {
      for (const s of [-1, 1]) k.box((s * w) / 2, 0.501, 0, 0.186, 1.482, 0.373, brick)
      for (let i = -4; i <= 4; i++) k.box(i * 0.117, 0.539, 0, 0.104, 1.082, 0.072, '#443f33')
      for (const y of [0.201, 0.899]) k.box(0, y, 0.038, w, 0.097, 0.054, '#373429')
      k.box(0, 1.887, -0.573, w + 0.281, 0.243, 0.731, '#384832')
      for (const s of [-1, 1]) k.box(0.54 * s, 1.722, -0.577, 0.592, 0.317, 0.689, '#3c4a34', 0, 0, -s * 0.597)
    })
    yield
    // Low scrub beneath the mature crowns behind the field boundary.
    for (const [x, z, h] of [
      [-1614.83, 2445.78, 2.737],
      [-1616.89, 2448.3, 2.567],
      [-1617.09, 2451.04, 2.439],
      [-1617.86, 2453.829, 2.249],
      [-1618.58, 2456.318, 2.162],
      [-1619.83, 2459.38, 1.697],
      [-1620.31, 2461.118, 1.454],
    ])
      shrub(k, x, z, h, '#435532')
    yield
    pave(k, [at(6.531, 1.367), at(7.756, 1.366), at(6.664, 9.739), at(5.434, 9.662)], 0.019, 'gravel:#b4a38a')
    for (const [u, v, h] of [
      [0.421, 1.818, 2.269],
      [1.978, 2.33, 1.193],
      [13.264, 1.562, 1.401],
      [18.975, 2.044, 2.916],
      [22.913, 3.439, 2.911],
      [21.203, 5.618, 3.669],
      [25.404, 6.721, 2.955],
      [27.871, 5.662, 3.844],
      [31.987, 5.731, 3.317],
      [33.946, 6.993, 2.771],
    ])
      shrub(k, ...at(u, v), h, '#51633a')
  },
} satisfies Place
