import { iron, shelter } from './downingCycleSheds'
import type { BuildingDetail } from './types'

// Plant Sciences side of the lane, behind the raised brick attic.
const roof = 'pantile:#756766'
const eaves = 2.271

export default {
  id: 'w131625131',
  name: 'Botany east cycle shelter',
  view: [322.735, 175.75, 314.13, 170.99, 1.876],
  wall: iron,
  roof,
  eaves,
  mass(k, site) {
    const [d, a, b, c] = site.points
    shelter(k, site, [a, b, c, d], eaves, 1.472, roof, 5, ['#715048', '#67453f', '#77544b'])
    // Pale diagonal brace beneath the hip and a darker one in the next
    // bay, on the inside of the north edge between existing posts.
    const run = Math.hypot(2.58, 1.059)
    k.at(318.918, 2.126, 164.808, Math.atan2(-1.059, -2.58), () => {
      for (let i = 0; i < 2; i++)
        k.box(
          (i + 0.5) * run,
          -0.653,
          0,
          Math.hypot(run, 1.306),
          0.157,
          0.075,
          i ? 'weatheredOak:#796652' : 'weatheredOak:#b6aa8f',
          0,
          0,
          -Math.atan2(1.306, run)
        )
    })
    // The downturned drain follows the south-east corner post.
    k.rod(320.31, 2.161, 168.203, 320.31, 1.91, 168.203, 0.06, iron)
    k.rod(320.31, 1.91, 168.203, 320.21, 1.782, 167.97, 0.057, iron)
    k.rod(320.21, 1.782, 167.97, 320.21, 0.096, 167.97, 0.057, iron)
    return true
  },
} satisfies BuildingDetail
