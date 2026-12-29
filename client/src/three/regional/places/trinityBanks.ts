import { rng } from '../../../art/pixel'
import { rigid } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'

// John Sutton, 30 March 2026, https://www.geograph.org.uk/photo/8282533.
// The dry grass on w779329620 sits back from the short blades at the water.
// Follow the two straight reaches of w148187173, clear of path w218221812.
function westBank(z: number) {
  return z < -245.05 ? -253.52 + (z + 245.05) * (4.42 / 36.07) : -251.31 + (z + 222.35) * (2.21 / 22.7)
}

const place: Place = {
  *paint(k) {
    const rand = rng(8282533)
    const grass = (z: number, inset: number, height: number, width: number, dry: number) => {
      const x = westBank(z) - inset
      const tint = rand() > dry ? '#708343' : rand() < 0.5 ? '#a48b56' : '#b7a369'
      rigid(k, k.ground(x, z), () => {
        clump(k, [x, -0.05, z], height, width, tint, { seed: rand(6.28), cards: 3 })
        if (rand() < 0.24)
          clump(k, [x, -0.04, z], height + rand(0.26), width * 0.65, '#ad9f6d', {
            seed: rand(6.28),
            spikes: true,
            cards: 2,
          })
      })
    }
    // The drift opposite the landing fades out into short green grass.
    for (let i = 0; i < 250; i++) {
      const r = Math.sqrt((i + rand()) / 250)
      const a = i * 2.39996 + rand(0.52)
      const z = -246.5 + 7.4 * Math.sin(a) * r
      const inset = 2.56 + 1.79 * Math.cos(a) * r
      grass(z, inset, 0.29 - 0.2 * r ** 2 + rand(0.1), 0.39 + rand(0.23), 0.96 - 0.86 * r ** 3)
      if (i === 125) yield
    }
    yield
    // Short broken patches nearer the viewer, with isolated older stems.
    for (let i = 0; i < 17; i++) {
      const z = -223.5 - i * 2.96 - rand(1.7)
      for (let j = 0; j < 8; j++)
        grass(z + rand(2.2) - 1.1, 0.83 + rand(1.55), 0.12 + rand(0.14), 0.26 + rand(0.25), 0.39)
    }
    yield
    // Break the flat clipped top of the Brewhouse hedge. Keep the mapped
    // body and stop inside its ends, before the landing and the path bend.
    for (let i = 0; i < 25; i++) {
      const z = -245.24 - i * 0.56
      const x = -228.1 + (z + 244.72) * (0.29 / 14.52)
      const height = 0.73 + 0.17 * Math.sin(i * 0.75) + 0.28 * rand()
      const leaves = foliage(rand() < 0.5 ? '#385625' : '#435f30')
      rigid(k, k.ground(x, z), () => {
        leafyShrub(k, [x, 1.02, z], 0.82, height, leaves, { seed: i, cards: 28 })
      })
    }
  },
}
export default place
