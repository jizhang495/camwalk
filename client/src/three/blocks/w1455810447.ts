import type { Vec2 } from '../../geo'
import { length, yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// Low timber shelter at the end of the hotel garden path. The summer
// refreshment carts are movable. Use low timber rails to show the limit
// of the existing solid footprint until collision can follow the posts.
// https://www.geograph.org.uk/photo/7561304
// https://www.geograph.org.uk/photo/8329031
const timber = '#a38463',
  beam = '#755338',
  slate = 'slate:#797b82'
const h = 2.326,
  rise = 0.583
type Point = [number, number, number]

export default {
  id: 'w1455810447',
  name: 'Graduate Cambridge riverside gazebo',
  partOf: 'w761701363',
  view: [-93.19, 423.647, -100.306, 420.979, 1.532],
  wall: timber,
  roof: slate,
  eaves: h,
  roofRise: rise,
  mass(k, site) {
    const p = site.points
    // Two short hips meet the ridge, along the longer pair of walls.
    const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const left = mid(p[3], p[0]),
      right = mid(p[1], p[2]),
      centre = mid(left, right)
    const ridge = (end: Vec2): Point => [
      centre[0] + 0.29 * (end[0] - centre[0]),
      h + rise,
      centre[1] + 0.29 * (end[1] - centre[1]),
    ]
    const l = ridge(left),
      r = ridge(right),
      top = [l, r, r, l]
    const eave = p.map(([x, z]): Point => [x + 0.085 * (x - centre[0]), h, z + 0.085 * (z - centre[1])])
    const base = p.map(([x, z]): Point => [x, 0.093, z])
    k.tri(base[0], base[1], base[2], 'flags:#d1c5ad')
    k.tri(base[0], base[2], base[3], 'flags:#d1c5ad')
    for (const [i, a] of p.entries()) {
      const j = (i + 1) % 4,
        b = p[j],
        w = length(a, b),
        [x, z] = mid(a, b)
      k.tri(eave[i], eave[j], top[j], slate)
      if (top[j] !== top[i]) k.tri(eave[i], top[j], top[i], slate)
      k.at(x, 0, z, yawOf(a, b), () => {
        k.box(0, h - 0.084, 0, w - 0.12, 0.189, 0.167, beam)
        k.box(0, h - (i % 2 ? 0.018 : 0.031), 0.091, w + 0.28, 0.081, 0.162, '#514739')
        k.box(0, -0.046, -0.018, w - 0.108, 0.272, 0.095, 'stone:#ab9e86')
        const spans = i % 2 === 0 ? 2 : 1,
          bay = w / spans
        for (let n = 0; n < spans; n++) {
          const u = n * bay - w / 2
          k.box(u, 1.065, 0, 0.139, 2.428, 0.139, timber)
          k.box(u, 0.144, 0, 0.162, 0.19, 0.162, 'metal:#60584f')
          for (const s of [-1, 1]) {
            const v = u + bay / 2 + s * (bay / 2 - 0.244)
            k.box(v, 1.952, 0, 0.097, 0.653, 0.11, timber, 0, 0, s * 0.741)
          }
          const m = u + bay / 2
          for (const y of [0.229, 0.714]) k.box(m, y, 0, bay - 0.115, 0.071, 0.076, beam)
          const diagonal = Math.hypot(bay - 0.145, 0.481)
          for (const s of [-1, 1])
            k.box(m, 0.47, s * 0.023, diagonal, 0.042, 0.041, timber, 0, 0, s * Math.asin(0.481 / diagonal))
        }
      })
    }
    return true
  },
} satisfies BuildingDetail
