import { backFront, plot, side, sides } from '../regional/fitzroyParts'
import { pier } from '../regional/fitzroySouthParts'
import { fronts, iron, pane, range, white } from '../regional/burleighParts'
import type { BuildingDetail } from './types'

// 23 Burleigh Street, 1960s: two brick piers with nothing but glass between them.
// Slim black struts stand before the dark panels under the roof, and a white
// band crosses the front over the shop.
// https://www.geograph.org.uk/photo/919198 (12 August 2008, nearly the whole front)
// https://www.geograph.org.uk/photo/1558146 (28 October 2009, right pier)
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, left end)
// Height follows the 2019 survey. The rear is an estimate, and so are the doors.
const brick = 'gault:#bd9058',
  top = 6.9,
  head = 2.98

const model: BuildingDetail = {
  id: 'w1037936458',
  name: '23 Burleigh Street',
  view: [1053, -211.5, 1057.9, -217.2, 4.2],
  wall: brick,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 3, (p) => {
      const { w, ring: r, base } = p,
        [l, q] = [0.6, w - 0.75]
      range(k, { ring: r, low: base, top, tint: brick, skip: [0] })
      pier(k, 0, l, head - 0.02, top - 0.12, 0, -0.5, brick)
      pier(k, q, w, head - 0.02, top - 0.12, 0, -0.5, brick)
      const x = (l + q) / 2,
        long = q - l
      // From the shop upwards: white band, glass, dark panels and a thin roof.
      k.box(x, 3.36, -0.06, long, 0.78, 0.2, white)
      k.box(x, 4.76, -0.2, long, 2.02, 0.04, pane)
      k.box(x, 4.76, -0.3, long, 2.02, 0.04, 'matte:#4a4d50')
      k.box(x, 6.26, -0.17, long, 1.02, 0.1, 'metal:#4d5257')
      const n = 5
      for (let i = 0; i <= n; i++) {
        const u = l + 0.05 + ((long - 0.1) * i) / n
        k.box(u, 4.76, -0.14, 0.09, 2.02, 0.11, white)
      }
      for (const [y, h] of [[3.79, 0.1], [4.14, 0.05], [5.74, 0.1]]) k.box(x, y, -0.13, long, h, 0.1, white)
      for (let i = 0; i < n; i++) {
        const u = l + 0.05 + ((long - 0.1) * (i + 0.5)) / n
        k.box(u, 3.96, -0.17, (long - 0.1) / n - 0.1, 0.26, 0.03, 'enamel:#b9d3dc')
        for (const s of sides) k.rod(u, 5.8, -0.05, u + s * 0.2, 6.72, 0.02, 0.022, iron, 5)
      }
      k.box(w / 2, top - 0.06, 0, w + 0.06, 0.14, 0.66, iron)
      fronts(
        k,
        p,
        [
          { l, r: 5.25, goods: 'home', trim: white, door: [4.55, 1.15], board: { low: 2.88, high: 2.97, tint: '#eceded' }, deep: 0.62 },
          { l: 5.25, r: q, goods: 'prints', trim: white, door: [6.2, 1.05], board: { low: 2.88, high: 2.97, tint: '#eceded' }, deep: 0.62 },
        ],
        head,
        brick
      )
      side(k, r[2], r[3], (long) => backFront(k, long, base, top - 0.3, { every: 2.8 }))
      k.box(5, top + 0.3, -9, 1.6, 1, 1.6, 'metal:#a4a8a8')
    })
    return true
  },
}
export default model
