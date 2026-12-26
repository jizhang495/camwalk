import type { Vec2 } from '../../../geo'
import { paintFittings, zebra } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { masonry, paintYard, stripe } from '../yardParts'
import { beds, crossings, fittings, island, yard } from './plans/graftonEast'

// Forecourt of the Grafton Centre on East Road. The plan names the photographs.
const buff = masonry('brick:#b98a5e'),
  band = masonry('brick:#a0714f')
const close = (ring: Vec2[]) => [...ring, ring[0]]

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    // Low brick edge of the beds, with a darker course on top
    for (const ring of [...beds, ...island]) {
      along(k, close(ring), 2, (size) => {
        k.box(0, 0.05, 0, size + 0.1, 0.34, 0.22, buff)
        k.box(0, 0.24, 0, size + 0.12, 0.06, 0.24, band)
      })
      yield
    }
    yield* paintFittings(k, fittings)
    // The guard rail stands on a narrow island with stone kerbs. It is no wider than what the rail closes to walkers.
    for (const line of fittings.rails ?? [])
      along(k, line, 2, (size, i, last) => {
        const [from, to] = [-size / 2 - (i ? 0.01 : 0.35), size / 2 + (last ? 0.35 : 0.01)]
        k.box((from + to) / 2, 0.02, 0, to - from, 0.2, 0.68, 'stone:#a9a49a')
        k.box(0, 0.122, 0, size + 0.02, 0.008, 0.42, 'pavement:#a59c90')
      })
    yield
    for (const [a, b] of crossings) zebra(k, a, b, 2.6, -0.004)
    // Yellow lines along the outer kerb of the loop
    for (const r of [1.62, 1.78])
      stripe(k, [[1192.6, -232.4], [1195, -238.2], [1195.5, -243], [1195.2, -247.6], [1193.6, -258.2]], [1, 25], -r, { wide: 0.06, finish: 'marking:#d3b556' }) // prettier-ignore
    yield
  },
  homes: {
    // Store for bins: buff brick with darker bands under a thin black roof that stands out all round
    w921518305: (k, site) => {
      const ring = site.points
      ring.forEach((a, i) => {
        const b = ring[(i + 1) % ring.length]
        const d = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
          k.box(0, 0.95, 0, d, 2.3, 0.22, buff)
          for (const y of [0.35, 0.8, 1.25, 1.7]) k.box(0, y, 0, d + 0.02, 0.12, 0.245, band)
          k.box(0, 2.3, 0, d - 0.1, 0.4, 0.1, 'matte:#1d1f20')
          for (let s = -d / 2 + 0.3; s < d / 2; s += 1.6) k.box(s, 2.3, 0, 0.1, 0.42, 0.2, buff)
        })
      })
      const [a, b, c] = ring,
        w = Math.hypot(b[0] - a[0], b[1] - a[1]),
        e = Math.hypot(c[0] - b[0], c[1] - b[1])
      k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        k.box(0, 2.58, 0, w + 1.3, 0.12, e + 1.3, 'metal:#26292b')
        k.box(0, 2.68, 0, w + 1.1, 0.1, e + 1.1, 'metal:#33373a')
        // Boarded gates to the yard
        for (const x of [-2.6, 0.2]) k.box(x, 1.1, -e / 2 - 0.14, 2.5, 2.1, 0.06, 'matte:#4a3d33')
      })
    },
  },
} satisfies Place
