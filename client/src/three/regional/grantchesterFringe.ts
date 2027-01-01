import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'
import { clump } from '../plants'
import { length } from '../roadPlan'
import type { P3 } from './placeParts'
import { camLevel } from './upperCam'

/** A broken turf lip with dark hanging roots. Vary the exposed earth
 * below it, keeping the reeds rooted close to the waterline. Dry ground
 * lies to the right along each line of mapped Cam bank vertices. */
export function* fringe(k: Kit, points: Vec2[], reeds: boolean) {
  const rand = rng(Math.round(points[0][0] * 47 + points[0][1] * 83))
  let last: P3[] | undefined
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      d = length(a, b),
      steps = Math.ceil(d / 0.53)
    const nx = (a[1] - b[1]) / d,
      nz = (b[0] - a[0]) / d
    absolute(k, () => {
      for (let j = i === 1 ? 0 : 1; j <= steps; j++) {
        const t = j / steps,
          x = a[0] + t * (b[0] - a[0]),
          z = a[1] + t * (b[1] - a[1])
        const soil = k.ground(x, z),
          water = camLevel(z)
        const root = (r: number, h: number): P3 => [x + r * nx, h, z + r * nz]
        const density = 0.67 + 0.27 * Math.cos(z * 0.81) + 0.23 * Math.sin(x * 1.4)
        const bank = [
          root(0.42 + rand(0.2), soil - 0.085),
          root(-rand(0.1), soil + 0.1 * density),
          root(-0.1 - rand(0.16), soil - 0.16),
          root(-0.06 - rand(0.09), water + 0.05 + (soil - water) * (1 - density) * 0.42),
        ]
        if (last) {
          // Planar grass continues over the lip. Project the hanging roots
          // down the bank instead so that the texture keeps its scale.
          k.tri(last[0], bank[0], bank[1], 'grass:#849552')
          k.tri(last[0], bank[1], last[1], 'grass:#849552')
          for (let m = 2; m < bank.length; m++) {
            const u = last[m - 1],
              v = last[m],
              p = bank[m - 1],
              q = bank[m]
            const finish = m === 2 ? 'foliage:#648043' : 'foliage:#455c34'
            const s = (j * d) / steps,
              l = s - d / steps
            k.tri(
              u,
              p,
              q,
              finish,
              [
                [l, u[1]],
                [s, p[1]],
                [s, q[1]],
              ],
              [1, 1, 0.73]
            )
            k.tri(
              u,
              q,
              v,
              finish,
              [
                [l, u[1]],
                [s, q[1]],
                [l, v[1]],
              ],
              [1, 0.73, 0.73]
            )
          }
        }
        last = bank
        if (rand() > density) continue
        // Stagger the stems along the tangent as well as across the bank.
        for (let n = 0; n < (reeds ? 5 : 3); n++) {
          const wet = reeds && n >= 2
          const p = wet ? root(-0.13 - rand(0.37), water - 0.08) : root(0.03 + rand(0.51), soil - 0.068)
          const shift = rand(0.6) - 0.3
          p[0] += nz * shift
          p[2] -= nx * shift
          const spikes = !wet && rand() < 0.15
          const height = wet ? 0.64 + rand(0.94) : 0.12 + rand(spikes ? 0.39 : 0.24)
          clump(k, p, height, wet ? 0.23 : 0.098, wet ? '#789142' : spikes ? '#b6ad76' : '#89a054', {
            seed: rand(6.28),
            cards: wet ? 3 : 2,
            spikes,
          })
        }
      }
    })
    yield
  }
}
