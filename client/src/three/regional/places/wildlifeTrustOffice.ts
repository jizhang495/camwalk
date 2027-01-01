import { rng } from '../../../art/pixel'
import { absolute, terrain } from '../../kit'
import { clump } from '../../plants'
import type { Place } from '../placePainters'
import { boardFence, pave } from '../placeParts'
import { barn, end, fence, front, south, supports } from './plans/wildlifeTrustOffice'

const p = barn.at
export default {
  *paint(k) {
    // Return the pavers to the asphalt drive w1535787636, keeping
    // the grass beside the office. The workshop drains to a narrow grate.
    pave(
      k,
      [
        p(south, front - 0.253),
        p(end, front - 0.253),
        p(end, 10.74),
        p(14.618, 11.67),
        p(4.837, 12.51),
        p(4.171, 8.316),
        p(south, 7.067),
      ],
      0.013,
      'herringbone:#cebba3'
    )
    pave(k, [p(end, -5.008), p(26.384, -5.008), p(26.769, 10.418), p(end, 10.74)], 0.013, 'aggregate:#938976')
    pave(k, [p(11.898, 4.793), p(16.097, 4.793), p(16.097, 4.916), p(11.898, 4.916)], 0.023, 'metal:#6f6b60')
    yield
    terrain(k, () => {
      boardFence(k, fence, 1.907, '#947356')
      for (const [x, z] of supports) k.box(x, 1.314, z, 0.108, 2.981, 0.108, 'enamel:#292a2b')
    })
    yield
    const random = rng(459594298)
    absolute(k, () => {
      for (let i = 0; i < 71; i++) {
        const [x, z] =
          i < 34
            ? p(-1.287 + random(4.895), 8.581 + random(2.108))
            : p(31.483 + random(3.375), -4.117 + random(8.592))
        clump(
          k,
          [x, k.ground(x, z) - 0.052, z],
          0.293 + random(0.395),
          0.51 + random(0.322),
          i % 3 ? '#9da568' : '#c0b584',
          { cards: 6, seed: i }
        )
      }
    })
  },
} satisfies Place
