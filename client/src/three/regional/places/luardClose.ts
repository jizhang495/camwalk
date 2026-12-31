import type { Place } from '../placePainters'
import { boardFence, gravelUV, pave } from '../placeParts'
import { frameAt } from '../solidSpans'
import { at, gates, lights, tubs } from './plans/luardClose'

// No. 5. The small lights mark the edges of the two lawns. Set them
// in a little where the foreground of the photo reaches the footway.
// https://www.herts-construction.co.uk/luard-close
// The end houses stand past the two tips of the public way. These
// short gravel approaches are estimates inside the private plots.
const west = frameAt([1186.5, 2355.3], Math.atan2(-2.3, -10.6))
const east = frameAt([1293.4, 2340.3], Math.atan2(-7.1, 1.6))
export default {
  *paint(k) {
    pave(
      k,
      [
        west(-7.28, 7.35),
        west(-7.23, 10.09),
        west(1.17, 7.69),
        west(5.53, 4.92),
        west(5.53, 0.12),
        west(3.26, 0.12),
        west(3.26, 1.21),
        west(0.29, 1.21),
        west(-0.7, 4.6),
      ],
      -0.022,
      'gravel:#bcab8a',
      gravelUV
    )
    pave(
      k,
      [
        east(-10.42, 9.15),
        east(-6.56, 8.57),
        east(-2.65, 4.65),
        east(3.3, 3.4),
        east(3.3, 0.12),
        east(0.07, 0.12),
        east(0.07, 1.36),
        east(-3.69, 2.21),
        east(-6.62, 4.64),
        east(-7.34, -11.41),
        east(-11.78, -11.41),
        east(-10.8, 3.7),
        east(-10.06, 5.97),
      ],
      -0.022,
      'gravel:#b0a082',
      gravelUV
    )
    yield
    pave(
      k,
      [at(-1.44, -1.04), at(-0.03, -1.04), at(-0.03, 0.02), at(12.42, 0.02), at(12.42, 2.64), at(-1.44, 2.64)],
      -0.021,
      'flags:#b9b9b2'
    )
    pave(k, [at(6.93, 2.64), at(8.25, 2.64), at(8.42, 10.07), at(7.17, 10.02)], -0.021, 'flags:#b9b9b2')
    pave(
      k,
      [
        at(12.42, 0.02),
        at(17.36, 0.02),
        at(17.36, -0.94),
        at(18.33, -0.94),
        at(18.33, 10.08),
        at(12.63, 10.05),
        at(12.42, 2.64),
      ],
      -0.024,
      'gravel:#d6bc98',
      gravelUV
    )
    for (const line of gates) boardFence(k, line, 1.72, '#a87845')
    yield
    for (const [x, z] of tubs) {
      const y = k.ground(x, z)
      k.cyl(x, y + 0.21, z, 0.246, 0.203, 0.49, '#bbb4a6', 9)
      k.cyl(x, y + 0.47, z, 0.229, 0.229, 0.025, '#544330', 9)
      k.cyl(x, y + 0.94, z, 0.024, 0.036, 1.01, '#604737', 6)
      k.ball(x, y + 1.51, z, 0.439, 0.463, 0.444, '#456932')
      k.ball(x + 0.043, y + 1.57, z - 0.05, 0.419, 0.423, 0.382, '#5e7b34')
    }
    for (const [x, z] of lights) {
      const y = k.ground(x, z)
      k.box(x, y + 0.126, z, 0.201, 0.297, 0.172, 'metal:#303a3d', 0, -0.201)
      k.box(x, y + 0.118, z - 0.083, 0.118, 0.066, 0.037, '#d6ac6b', 0, -0.201)
    }
  },
} satisfies Place
