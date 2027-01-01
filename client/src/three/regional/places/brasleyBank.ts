import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'

// Ruth Sharville, 20 August 2021. The west pavement passes the brick
// end wall with a narrow wedge of nettles on its exposed bank.
// https://www.geograph.org.uk/photo/6939300
function* paint(k: Kit) {
  const rand = rng(6939300)
  absolute(k, () => {
    const leaves = foliage('#607e41')
    for (const [x, z, w, h] of [
      [-1101.61, 3307.11, 0.87, 0.75],
      [-1101.97, 3306.76, 1.02, 0.81],
      [-1102.51, 3306.28, 0.96, 0.68],
      [-1103.07, 3305.74, 0.81, 0.4],
      [-1107.74, 3316.03, 0.88, 0.44],
    ]) {
      leafyShrub(k, [x, k.ground(x, z) - 0.08, z], w, h, leaves, { seed: rand(6.28), cards: 56 })
    }
    for (let i = 0; i < 115; i++) {
      const t = rand(6)
      const x = -1101.72 - 0.73 * t + rand(0.37)
      const z = 3307.3 - 0.68 * t - rand(0.86)
      clump(k, [x, k.ground(x, z) - 0.085, z], 0.16 + rand(0.35), 0.23, i % 3 ? '#879449' : '#bed087', {
        seed: rand(6.28),
        cards: 2,
        spikes: i % 4 === 0,
      })
    }
  })
  yield
  absolute(k, () => {
    const scrub = foliage('#56723d')
    for (const [x, z] of [
      [-1101.3, 3302.8],
      [-1099.6, 3303.6],
      [-1098.8, 3305.4],
      [-1090.9, 3308.4],
    ]) {
      leafyShrub(k, [x, k.ground(x, z) - 0.24, z], 3 + rand(), 2.8 + rand(1.2), scrub, {
        size: 0.76,
        seed: rand(6.28),
        cards: 72,
      })
    }
  })
}

export default { paint } satisfies Place
