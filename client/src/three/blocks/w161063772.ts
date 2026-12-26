import type { Vec2 } from '../../geo'
import { face, parapet, roofing, side } from '../regional/evansShalev'
import type { Hole } from '../regional/jesusWork'
import { length } from '../streetPlan'
import type { BuildingDetail } from './types'

// Garages and store at the east end of Library Court, Jesus College. The laser
// survey gives a flat roof at 3 m. The rounded south-east corner on the map
// follows the entrance from Jesus Lane. A view of 16 July 2023 shows both outer
// sides as a blank wall of pale brick. No photograph of the side towards the
// college was found, so its plank doors are an estimate.
// https://www.geograph.org.uk/photo/7807571
const brick = 'stock:#d2d3cf',
  timber = 'matte:#978b77',
  top = 3
export const doors: Hole[] = [1.75, 4.6, 7.45].map((x) => ({ x, w: 2.4, low: 0, high: 2.2 }))

export default {
  id: 'w161063772',
  name: 'Library Court Garages, Jesus College',
  partOf: 'w161063724',
  view: [541.5, -471, 535.5, -461, 1.7],
  wall: brick,
  roof: roofing,
  mass(k, site) {
    const p = site.points
    // The long straight sides are the north, with the doors, and the south.
    const longest = p
      .map((a, i): [number, number] => [length(a, p[(i + 1) % p.length]), i])
      .sort((a, b) => b[0] - a[0])
    const north = longest[0][1]
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length]
      side(k, site, a, b, (w, base, step) => {
        const list = i === north ? doors.map((o) => ({ ...o, low: step(o.x), high: step(o.x) + 2.2 })) : []
        face(k, 0, w, base, top - 0.1, list, brick)
        parapet(k, 0, w, top, top - 0.25, 0.28)
        k.box(w / 2, top - 0.42, 0.01, w + 0.02, 0.08, 0.06, 'stock:#b7ad9d')
        for (const o of list) {
          const n = 14,
            y = (o.low + o.high) / 2
          for (const s of [-1, 1]) {
            k.box(o.x + s * (o.w / 2 - 0.05), y, -0.1, 0.1, o.high - o.low, 0.16, timber)
          }
          k.box(o.x, o.high - 0.05, -0.1, o.w, 0.1, 0.16, timber)
          for (let j = 0; j < n; j++)
            k.box(
              o.x - o.w / 2 + 0.1 + ((j + 0.5) * (o.w - 0.2)) / n,
              y - 0.03,
              -0.12,
              (o.w - 0.2) / n - 0.012,
              o.high - o.low - 0.1,
              0.05,
              timber
            )
          k.box(o.x, y - 0.03, -0.15, o.w - 0.2, o.high - o.low - 0.1, 0.02, '#3d3831')
          k.box(o.x + 0.12, y, -0.075, 0.03, 0.22, 0.04, 'metal:#3b3d3e')
          k.box(o.x, o.high + 0.1, 0.005, o.w + 0.3, 0.2, 0.03, 'stock:#b7ad9d')
        }
      })
    })
    const c: Vec2 = [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length]
      k.tri([a[0], top - 0.25, a[1]], [b[0], top - 0.25, b[1]], [c[0], top - 0.25, c[1]], roofing)
    })
    return true
  },
} satisfies BuildingDetail
