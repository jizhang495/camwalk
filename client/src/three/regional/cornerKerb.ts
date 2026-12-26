import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import type { Corner } from './cornerPlan'
import { tiled } from './stationRoadParts'

/** Feet stay on the ground there, so everything lies within 2 cm of it. */
export function cornerKerb(k: Kit, { kerb, back, finish, yaw }: Corner) {
  const ring = [...kerb, ...back]
  const turn = ring.reduce((sum, [x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return sum + x * v - z * u
  }, 0)
  const inner = kerb.map((p, i): Vec2 => {
    const a = kerb[Math.max(0, i - 1)],
      b = kerb[Math.min(kerb.length - 1, i + 1)],
      by = (Math.sign(turn) * 0.13) / Math.hypot(b[0] - a[0], b[1] - a[1])
    return [p[0] - (b[1] - a[1]) * by, p[1] + (b[0] - a[0]) * by]
  })
  tiled(k, ring, 0.014, finish, yaw)
  tiled(k, [...kerb, ...inner.reverse()], 0.02, 'stone:#b2ada3')
  terrain(k, () => {
    kerb.slice(1).forEach((b, i) => {
      const [p, q] = turn > 0 ? [kerb[i], b] : [b, kerb[i]]
      k.groundWall(
        [p[0], -0.02, p[1]],
        [p[0], 0.02, p[1]],
        [q[0], 0.02, q[1]],
        [q[0], -0.02, q[1]],
        'stone:#807a6f'
      )
    })
  })
}
