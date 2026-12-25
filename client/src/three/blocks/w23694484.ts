import type { Vec2 } from '../../geo'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { framedSash } from '../regional/magdaleneStreet'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// O Block of Magdalene College. No photograph of it was found. Its height and
// the shallow hip of its roof follow the 2022 lidar surface. The brick, the four
// storeys and every opening are estimates, kept plain on purpose.
const brick = 'stock:#cdc3a6',
  lead = 'metal:#8b9196',
  stone = 'stone:#cfc3a8'
const high = 11.6
const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]

const model: BuildingDetail = {
  id: 'w23694484',
  name: 'O Block, Magdalene College',
  view: [-99.25, -647.05, -105, -640.8, 5],
  wall: brick,
  roof: lead,
  eaves: high,
  mass(k, site) {
    const p = site.points,
      base = k.scope === 'building' ? -0.12 : -0.4
    if (p.length !== 10) return false
    p.forEach((a, i) =>
      along(k, a, p[(i + 1) % p.length], (w) => {
        plate(k, rect(0, base, w, high), [], brick)
        k.box(w / 2, high - 0.1, 0.06, w + 0.12, 0.26, 0.18, stone)
        k.box(w / 2, high + 0.05, 0, w + 0.2, 0.06, 0.36, lead)
        if (w < 2.5) return
        k.box(w / 2, 2.98, 0.02, w, 0.14, 0.07, stone)
        const n = Math.round(w / 2.6)
        for (let j = 0; j < n; j++) {
          const x = (w * (j + 0.5)) / n
          for (let storey = 0; storey < 4; storey++) {
            // One door, on the court side.
            if (i === 7 && !storey && j === 2) {
              k.box(x, 1.45, 0.03, 1.1, 2.3, 0.08, 'matte:#2f4a3c')
              k.box(x, 2.45, 0.06, 0.9, 0.3, 0.04, 'glass:#3d4a5a')
              k.box(x, 2.72, 0.1, 1.4, 0.12, 0.24, stone)
              continue
            }
            framedSash(k, x, 1.75 + storey * 2.78, 0.95, 1.45, '#dcd9d0', 2, 0.07)
          }
        }
      })
    )
    const [a, b, c, d] = [p[6], p[7], p[8], p[9]]
    const inner = [a, b, c, d].map(([x, z]): Point => {
      const [u, v] = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4]
      return [x + (u - x) * 0.45, high + 0.75, z + (v - z) * 0.45]
    })
    const rim = [a, b, c, d].map(([x, z]): Point => [x, high + 0.02, z])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      pitch(k, [rim[i], rim[j], inner[j], inner[i]], lead)
    }
    pitch(k, inner, lead)
    pitch(
      k,
      p.map(([x, z]): Point => [x, high, z]),
      lead
    )
    return true
  },
}
export default model
