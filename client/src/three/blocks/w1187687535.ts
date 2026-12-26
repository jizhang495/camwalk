import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { fill } from '../regional/timberWorks'
import type { BuildingDetail } from './types'

// The low store at the corner of the nursery garden behind the Mulberry Tree
// Building. It is known only from the air: a red-brown box under a pale grey
// roof. Its height of 3 m and the doors are estimates.
const brick = coat('brick:#8a675a')
const high = 2.95

export default {
  id: 'w1187687535',
  name: 'Store at the nursery garden',
  view: [1959.2, 38.4, 1963.2, 28.6, 1.6],
  mass(k: Kit, site) {
    const ring = site.points
    const area = ring.reduce((s, [x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length]
      return s + x * v - u * z
    }, 0)
    const loop = area > 0 ? [...ring].reverse() : ring
    const lengths = loop.map(([x, z], i) =>
      Math.hypot(loop[(i + 1) % loop.length][0] - x, loop[(i + 1) % loop.length][1] - z)
    )
    const longest = lengths.indexOf(Math.max(...lengths))
    loop.forEach(([x, z], i) => {
      const [u, v] = loop[(i + 1) % loop.length],
        w = lengths[i]
      k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
        panel(k, 0, w, -0.6, high, 0, brick, i)
        k.box(w / 2, high + 0.02, -0.12, w + 0.02, 0.1, 0.3, 'metal:#a4aaad')
        if (i !== longest) return
        // Slatted double doors to the street.
        for (const c of [w * 0.62]) {
          sheet(k, c - 0.95, c + 0.95, 0.03, 2.2, 0.02, '#2f3438')
          for (let y = 0.2; y < 2.1; y += 0.16) sheet(k, c - 0.88, c + 0.88, y, y + 0.09, 0.03, '#474e54')
          k.box(c, 1.1, 0.04, 0.03, 2.15, 0.03, '#1f2326')
        }
      })
    })
    fill(k, loop, high - 0.12, 'aggregate:#c3c4c0')
    return true
  },
} satisfies BuildingDetail
