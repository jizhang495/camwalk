import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { arc, at, beds, benches, bin, circle, table, yaw } from './plans/perseArtsCourt'

// Keep the flagstone cross path and both end junctions. Only the
// private approach w648181531 widens to form this brick apron.
// https://www.rgcarter-construction.co.uk/project/perse-school-cambridge/
export default {
  *paint(k) {
    pave(k, [at(-4.51, 0), at(25.54, 0), at(25.54, 3.7), at(-4.51, 3.7)], -0.021, 'herringbone:#d0af93')
    const path = 'flags:#d5ccba'
    pave(
      k,
      [
        at(-4.51, 3.7),
        at(2.05, 3.7),
        at(0.58, 31.1),
        at(0.58, 56.61),
        at(-2.2, 56.61),
        at(-2.2, 51.12),
        at(-4.51, 49.59),
      ],
      -0.021,
      path
    )
    pave(
      k,
      [
        at(22.34, 3.7),
        at(25.54, 3.7),
        at(23.04, 34.68),
        at(23.04, 45.81),
        at(24.41, 57.04),
        at(21.73, 57.04),
        at(20.24, 45.81),
        at(20.24, 34.68),
      ],
      -0.021,
      path
    )
    pave(
      k,
      Array.from({ length: 18 }, (_, i) => circle((i * Math.PI) / 9, 4.13)),
      -0.021,
      'herringbone:#b59b84'
    )
    for (const t of arc) {
      const [x, z] = circle(t, 3.82),
        a = yaw + t,
        y = k.ground(x, z)
      k.box(x, y + 0.133, z, 1.319, 0.511, 0.495, 'brick:#be9b81', 0, a)
      k.box(x, y + 0.401, z, 1.34, 0.096, 0.553, 'castConcrete:#d1bba4', 0, a)
    }
    yield
    pave(
      k,
      [
        at(-15.13, -7.93),
        at(-0.134, -7.87),
        at(-0.31, -1.63),
        at(0, 0),
        at(-4.51, 0),
        at(-4.51, -0.82),
        at(-15.13, -0.82),
      ],
      -0.021,
      path
    )
    const steel = 'metal:#333439',
      oak = 'weatheredOak:#b18259'
    k.at(table[0], k.ground(...table), table[1], yaw, () => {
      for (const x of [-0.716, 0.716]) {
        k.box(x, 0.327, 0, 0.116, 0.781, 0.393, steel)
        k.box(x, 0.16, 0.807, 0.107, 0.484, 0.232, steel)
      }
      for (let i = -2; i <= 2; i++) k.box(0, 0.73, 0.166 * i, 2.08, 0.071, 0.154, oak)
      for (let i = -1; i <= 1; i++) k.box(0, 0.42, 0.807 + 0.131 * i, 2.08, 0.059, 0.119, oak)
    })
    k.at(bin[0], k.ground(...bin), bin[1], yaw, () => {
      k.box(0, 0.419, 0, 0.55, 0.823, 0.55, steel)
      k.box(0, 0.846, 0, 0.586, 0.037, 0.586, '#222125')
      for (let i = 0; i < 4; i++)
        k.at(0, 0, 0, (i * Math.PI) / 2, () => {
          for (let j = -2; j <= 2; j++) k.box(0.097 * j, 0.437, 0.275, 0.074, 0.714, 0.031, oak)
        })
    })
    yield
    for (const line of beds) hedge(k, line, 0.92, 0.89, '#50713a')
    for (const [x, z] of benches) {
      k.at(x, k.ground(x, z), z, yaw, () => {
        for (const v of [-0.862, 0.862]) k.box(0, 0.17, v, 0.515, 0.47, 0.104, 'metal:#333439')
        for (let i = -2; i <= 2; i++) k.box(i * 0.118, 0.426, 0, 0.109, 0.072, 2.47, 'weatheredOak:#ad8963')
      })
      yield
    }
  },
} satisfies Place
