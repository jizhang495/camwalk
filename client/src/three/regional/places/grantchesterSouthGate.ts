import { rigid } from '../../kit'
import { fieldGate, gridAndGate, stockFence } from '../grantchesterGates'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { beside, strip, thicket, tuft } from '../ruralParts'
import { bench, fence, field, grid, hedge, scrub, wire, yaw } from './plans/grantchesterSouthGate'

// N Chadwick, https://www.geograph.org.uk/photo/4063225 (28 May 2014).
// The later view, /photo/5394741 (17 February 2017), still shows the
// short wire return and the broad apron. Leave off the earlier notices.
const { at } = grid

export default {
  ribbon(k, _way, _i, section) {
    strip(k, section, -0.59, 0.59, 'asphalt:#ae9b8a', -0.019)
  },
  *paint(k) {
    pave(
      k,
      [
        at(-1.4, -1.1),
        at(-0.1, -2.45),
        at(1.3, -3.64),
        at(2.44, -2.2),
        at(2.67, 0.32),
        at(2.43, 1.16),
        at(3.82, 1.97),
        at(4.05, 2.69),
        at(2.12, 2.43),
        at(1.42, 2.58),
        at(1.24, 3.2),
        at(1.19, 3.75),
        at(-0.67, 3.78),
        at(-1.53, 1.61),
      ],
      -0.012,
      'asphalt:#9e9189'
    )
    gridAndGate(k, grid)
    fieldGate(k, field)
    yield
    yield* stockFence(k, wire)
    shrub(k, ...at(2.82, 1.1), 0.55)
    shrub(k, ...at(3.62, 0.72), 0.8, '#586e32')
    shrub(k, ...at(4.1, 0.74), 0.43, '#829344')
    for (let i = 0; i < 35; i++)
      tuft(k, ...at(2.49 + i * 0.057, 1.32 + Math.cos(i) * 0.31), 0.21 + (i % 4) * 0.083, '#799044')
    yield
    // Run the denser face of the hawthorn along the path side.
    thicket(k, [...hedge].reverse(), 1.82, 2.7, { rough: 0.18, sprays: 2.9, size: 0.82 })
    shrub(k, ...at(-1.97, 0.46), 1.84, '#416b2c')
    shrub(k, ...at(-1.63, 1.94), 1.43, '#62813e')
    shrub(k, ...at(-1.96, 4.72), 1.75, '#466d36')
    yield
    thicket(k, scrub, 3.1, 3.1, { sprays: 1.7 })
    yield
    // West of the path on the approach from the village, Geograph
    // 4299953. The wire sits in front of the mature trees.
    yield* stockFence(k, fence)
    const underwood = fence.map(([x, z]) => [x - 1.53, z] as [number, number])
    thicket(k, underwood.reverse(), 2.58, 2.1, { rough: 0.32, sprays: 2.4 })
    yield
    for (const s of [7, 10, 18, 29, 31, 45, 53, 57, 62, 66, 73, 77]) {
      const { x, z } = beside(fence, s, 1.5)
      shrub(k, x, z, 2.76 + 0.67 * Math.sin(s), '#5d793b')
      yield
    }
    rigid(k, k.ground(...bench), () =>
      k.at(bench[0], 0, bench[1], yaw, () => {
        for (const x of [-0.63, 0.63]) {
          k.box(x, 0.11, 0, 0.15, 0.59, 0.31, '#695539')
          k.box(x, 0.36, 0, 0.13, 0.09, 0.43, '#81684e')
        }
        for (let i = -1; i <= 1; i++) k.box(0, 0.43, i * 0.15, 1.82, 0.058, 0.137, i ? '#886d4c' : '#917558')
      })
    )
  },
} satisfies Place
