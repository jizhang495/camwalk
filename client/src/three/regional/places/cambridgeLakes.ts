import { rng } from '../../../art/pixel'
import { rigid } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { thicket } from '../ruralParts'
import { border, margins, rail } from './plans/cambridgeLakes'

// https://www.geograph.org.uk/photo/1045583 shows a deep fringe of
// ochre reeds and a lower tuft at the corner nearest the green.
// https://www.geograph.org.uk/photo/1805340 shows the short boundary
// returning behind the low bushes. Retain the way to the entrance.
export default {
  *paint(k) {
    const rand = rng(1045583)
    const wood = 'weatheredOak:#74634b'
    along(k, rail, 2.41, (w, _, last) => {
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.312, 0, 0.111, 0.763, 0.111, wood)
      k.box(0, 0.553, 0.046, w, 0.099, 0.042, wood)
      k.box(0, 0.265, 0.046, w, 0.091, 0.042, wood)
    })
    yield
    thicket(k, border, 2.41, 3.17, { rough: 0.276, sprays: 3.5, size: 1.172 })
    yield
    for (const [i, line] of margins.entries()) {
      for (const [j, [x, z]] of line.slice(1).entries()) {
        const [a, b] = line[j]
        const steps = Math.ceil(Math.hypot(x - a, z - b) / 0.237)
        for (let n = 0; n < steps; n++) {
          const t = (n + rand()) / steps
          const u = a + (x - a) * t + rand() * 0.974 - 0.479,
            v = b + (z - b) * t + rand() * 0.966 - 0.462
          const h = (i ? 0.85 : 1.32) * (0.644 + rand() * 0.718)
          rigid(k, k.ground(u, v), () =>
            clump(k, [u, -0.069, v], h, 1.013 + rand() * 0.463, n % 3 ? '#a79b56' : '#738747', {
              seed: rand() * 6,
              cards: 12,
              spikes: n % 2 === 0,
            })
          )
        }
        yield
      }
    }
    for (const [x, z, w, h] of [
      [3.65, 1918.79, 3.75, 5.375],
      [13.4, 1921.26, 4.9, 4.45],
      [29.72, 1925.34, 4.79, 3.91],
      [38.61, 1927.08, 6.47, 4.51],
      [52.17, 1927.76, 5.18, 3.95],
      [56.51, 1928.43, 4.41, 3.46],
      [61.324, 1957.33, 1.23, 0.718],
      [61.654, 1956.042, 1.544, 0.757],
      [61.961, 1954.88, 1.57, 0.84],
      [62.314, 1953.63, 1.381, 0.724],
    ]) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.029, z], w, h, foliage(x > 61 ? '#647242' : '#667c41'), {
          seed: rand() * 6,
          cards: 53,
          size: w * 0.237,
        })
      )
      yield
    }
  },
} satisfies Place
