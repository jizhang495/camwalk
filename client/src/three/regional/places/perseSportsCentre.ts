import type { Place } from '../placePainters'
import { cycleStand, lampColumn, pave } from '../placeParts'
import { at, lamp, racks, rail, tubs, yaw } from './plans/perseSportsCentre'

// The east square is flush with the approach. The black steel
// over the step belongs only to the climbing hall's side door.
// https://www.saundersboston.co.uk/our-work/view%2Cthe-perse-school-sports-centre_365.htm
export default {
  *paint(k) {
    pave(
      k,
      [
        at(-3.58, 3.13),
        at(-1.3, 3.63),
        at(0.03, 0.02),
        at(13.57, 0.02),
        at(13.45, 5.88),
        at(29.17, 5.56),
        at(29.17, 8.89),
        at(16.21, 9.46),
        at(3.2, 9.75),
        at(-3.58, 9.44),
      ],
      -0.021,
      'flags:#c8bfae'
    )
    lampColumn(k, lamp[0], lamp[1], yaw, 5.86, 'metal:#272d37')
    for (const [u, v] of racks) {
      const [x, z] = at(u, v)
      k.at(x, k.ground(x, z), z, yaw, () => cycleStand(k, 0, 0))
    }
    yield
    const [a, b] = at(16.43, 6.57)
    k.box(a, k.ground(a, b) + 0.12, b, 3.48, 0.45, 1.51, '#b4b0a8', 0, yaw + 0.021)
    for (const [i, [x, z]] of rail.entries()) {
      const h = k.ground(x, z) + (i === 2 ? 0.86 : 1.17)
      k.rod(x, h - 1.22, z, x, h, z, 0.039, 'metal:#343c42', 7)
      if (i === 0) continue
      const [u, v] = rail[i - 1]
      k.rod(u, k.ground(u, v) + 1.17, v, x, h, z, 0.041, 'metal:#343c42', 7)
    }
    for (const [u, v] of tubs) {
      const [x, z] = at(u, v)
      k.at(x, k.ground(x, z), z, yaw, () => {
        k.box(0, 0.38, 0, 1.69, 0.94, 1.23, 'weatheredOak:#c2844b')
        for (const face of [-1, 1])
          for (let j = -5; j <= 5; j++) k.box(j * 0.15, 0.42, 0.619 * face, 0.008, 0.84, 0.023, '#704624')
        k.box(0, 0.854, 0, 1.55, 0.038, 1.13, '#463a2d')
      })
      yield
    }
  },
} satisfies Place
