import { rng } from '../../../art/pixel'
import { rigid } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import { stockFence } from '../grantchesterGates'
import type { Place } from '../placePainters'
import { gravelUV, pave, shrub } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import { at, east, origin, scrub, stem, west, yaw } from './plans/grantchesterWillow'

// Looking northeast on foot, 11 August 2023.
// https://www.geograph.org.uk/photo/7565075
// The narrow wicket almost disappears between the wire and the thick
// bole of the willow. The bars and latch are estimates.
export default {
  *paint(k) {
    pave(
      k,
      [at(-0.49, -2.4), at(0.86, -1.16), at(1.31, 0.44), at(0.42, 2.42), at(-0.58, 1.45), at(-0.89, -0.24)],
      -0.031,
      'aggregate:#a68b70',
      gravelUV
    )
    yield* stockFence(k, west)
    yield* stockFence(k, east)
    rigid(k, k.ground(...origin), () =>
      k.at(origin[0], 0, origin[1], yaw, () => {
        const rail = 'metal:#afb6b7'
        for (const x of [-0.94, 0.94]) {
          k.box(x, 0.58, 0, 0.09, 1.38, 0.09, '#7a6c56')
          k.box(x, 1.27, 0, 0.101, 0.023, 0.101, rail)
        }
        for (const z of [-0.11, -1.71]) k.box(-0.94, 0.67, z, 0.043, 1.02, 0.043, rail)
        for (const h of [0.17, 0.38, 0.61, 0.86, 1.16]) k.box(-0.94, h, -0.91, 0.038, 0.036, 1.62, rail)
        for (const h of [0.28, 1.07]) k.box(-0.94, h, -0.08, 0.096, 0.045, 0.15, 'metal:#656661')
      })
    )
    yield
    thicket(k, scrub, 2.24, 2.3, { sprays: 3.5, rough: 0.24 })
    shrub(k, ...at(-3.87, -0.17), 1.43)
    shrub(k, ...at(-8.2, 0.23), 1.81, '#4b702d')
    shrub(k, ...at(3.7, 1.75), 1.56, '#607838')
    yield
    const rand = rng(7565075)
    // Supplement the mapped crown with the low fork arching over the
    // entrance. Keep branch tips well above the walker's eyeline.
    rigid(k, k.ground(...stem), () =>
      k.at(stem[0], 0, stem[1], yaw, () => {
        const bark = '#695b4d'
        const grey = foliage('#7c915d')
        k.rod(0, -0.2, 0, 0.39, 2.46, 0.16, 0.35, bark, 9)
        k.rod(0.39, 2.4, 0.16, -1.4, 4.61, 0.5, 0.225, bark, 8)
        k.rod(-1.4, 4.57, 0.5, -4.8, 5.51, 1.58, 0.125, bark, 7)
        k.rod(0.39, 2.4, 0.16, 3.2, 4.77, 2.4, 0.21, bark, 7)
        for (const [x, y, z, r] of [
          [-1.8, 5.2, 0.5, 1.6],
          [-3.6, 5.8, 1.2, 2.15],
          [-5, 5.5, 1.94, 2],
          [-0.2, 4.38, 1.4, 1.72],
          [2.1, 3.85, 2.8, 1.94],
          [3.2, 4.9, 2.7, 2.22],
        ])
          leafSprays(k, [x, y, z], r, grey, rand, 124)
      })
    )
    yield
    // Taller blades in small patches at the edge of the grazed strip.
    for (let i = 0; i < 34; i++) {
      const side = i % 2 ? -1 : 1,
        u = 0.93 + rand(1.95),
        v = 1.1 + 20 * rand() ** 2
      for (let j = 0; j < 4; j++)
        tuft(
          k,
          ...at(side * (u + rand(0.39)), v + rand(0.46)),
          0.09 + rand(0.113),
          i % 5 ? '#819652' : '#b5ab68'
        )
    }
  },
} satisfies Place
