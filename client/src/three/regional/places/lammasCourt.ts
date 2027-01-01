import { onFront } from '../gwydirParts'
import { wing } from '../lammasWing'
import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, north, path, screen, south } from './plans/lammasCourt'

// The wall steps down by the entrance. Green screening sits on its
// taller section, with a clipped hedge across the southern garden.
// https://www.greatercambridgeplanning.org/media/qmdhk1wj/south-newnham-evidence-base-for-development-policies.pdf#page=36
export default {
  homes: {
    w193307903(k, site) {
      onFront(k, site, 2, (s) => {
        const [c, d, a, b] = s.ring
        const { house } = wing(k, s, a, b, c, d, -6.536)
        house(a, b, true)
        house(c, d, false)
      })
    },
  },
  *paint(k) {
    gardenWall(k, north, 1.012, 'stock:#b3a28b', 'stone:#a99983', 0.32)
    gardenWall(k, south, 0.579, 'stock:#d5bf9b', 'stone:#bba48e', 0.239)
    pave(k, path, 0.021, 'pavers:#b6a292')
    // The right end of a nameplate shows against the low brickwork
    // on the near side of Lammas Field. Its exact length is uncertain.
    // https://www.geograph.org.uk/photo/5054749
    along(k, [south[1], south[2]], 14, () => {
      k.box(0.634, 0.34, 0.13, 1.547, 0.181, 0.023, '#6c6459')
      k.sign(0.634, 0.34, 0.145, 1.522, 0.164, 'GRANTCHESTER STREET', '#f0ede5', '#242527', 0, {
        height: 0.722,
        pixelsPerMetre: 420,
      })
    })
    along(k, screen, 1.748, (w, i, last) => {
      const post = 'metal:#455647'
      k.box(-w / 2, 1.609, 0, 0.065, 1.149, 0.074, post)
      if (last) k.box(w / 2, 1.609, 0, 0.065, 1.149, 0.074, post)
      for (const y of [1.163, 2.099]) k.box(0, y, 0.019, w, 0.049, 0.054, post)
      for (let j = 0; j < 9; j++)
        k.box(0, 1.151 + j * 0.114, -0.021, w, 0.095, 0.052, (i + j) % 3 === 1 ? '#586956' : '#4e614d')
    })
    yield
    thicket(k, [at(-3.124, 1.381), at(-3.511, 4.709), at(-0.962, 4.726)], 0.7, 1.263, {
      core: ['#788642', '#7c8b4c'],
      tints: ['#b4c06d', '#9aaa5c', '#7a8e47'],
      rough: 0.149,
      size: 0.246,
      sprays: 36,
    })
    thicket(k, [at(-0.642, 4.675), at(8.739, 4.701), at(12.827, -1.404)], 0.947, 1.925, {
      core: ['#4e6638', '#607345'],
      rough: 0.075,
      size: 0.236,
      sprays: 39,
    })
    yield
    thicket(k, [at(-10.26, 2.47), at(-8.183, 2.861)], 1.57, 2.817, {
      core: ['#7f8e46', '#9d9e5b'],
      tints: ['#acb462', '#bfc974', '#818f4a'],
      rough: 0.169,
      size: 0.322,
      sprays: 49,
    })
  },
} satisfies Place
