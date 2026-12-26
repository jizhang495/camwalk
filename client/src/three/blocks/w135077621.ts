import type { Vec2 } from '../../geo'
import {
  along,
  banner,
  bays,
  buff,
  deck,
  headers,
  onWall,
  pipe,
  plant,
  render,
  roofRail,
  tallRows,
  walling,
  box,
} from '../regional/helmoreParts'
import { setBack } from '../regional/helmorePlan'
import type { BuildingDetail } from './types'

// Helmore Building, the part south of the corner. It stands 2.2 m further out to
// East Road, is one metre taller and has close groups of three window columns.
// N Chadwick, 12 March 2016: https://www.geograph.org.uk/photo/4982749
// Bill Boaden, 2 February 2015: https://www.geograph.org.uk/photo/4353180
// The first five columns are measured in the photograph of 2016. The others repeat
// them, and the side to the yard is an estimate. Heights are from the 2019 survey.
// The south-west end is plain, as the rest of the building joins on there.
const brickTop = 13.1,
  crown = 14.15

const model: BuildingDetail = {
  id: 'w135077621',
  name: 'Helmore Building, south part',
  partOf: 'w135077623',
  view: [1054.6, -31.4, 1071.6, -12.1, 6.2],
  wall: 'stock:#b8956c',
  roof: 'matte:#6b6d6f',
  eaves: crown,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const walls: [Vec2, Vec2][] = p.map((a, i) => [a, p[(i + 1) % 4]])
    onWall(k, site, ...walls[2], (w, base) => {
      const plain = [1.4, 3, 4.8, 8.5, 10.1, 11.9, 15.6, 17.1]
      bays(k, w, base, brickTop, { plain, wide: 0.84, rows: tallRows })
      headers(k, 0.4, w - 0.3)
      pipe(k, 0.45, 2.4, brickTop - 0.5)
      banner(k, 6.65, 7.3)
      // Pale panels below the windows, in line with the low wall beside them.
      k.box(w / 2, (base + 2.42) / 2, 0.02, w, 2.42 - base, 0.06, render)
      k.box(w / 2, 2.45, 0.05, w, 0.08, 0.14, 'metal:#8b9296')
      for (let i = 1; i < 9; i++)
        k.box((w * i) / 9, (base + 2.4) / 2, 0.052, 0.02, 2.38 - base, 0.008, '#8f8b80')
    })
    onWall(k, site, ...walls[0], (w, base) => {
      const plain = [1.6, 3.3, 5, 8.2, 9.9, 11.6, 14.8, 16.4]
      bays(k, w, base, brickTop, { plain, wide: 0.84, rows: tallRows, sunk: plain })
      headers(k, 0.4, w - 0.4)
      pipe(k, 6.6, base, brickTop - 0.5)
    })
    // The end that stands out before the corner part, and the strip above its roof.
    onWall(k, site, ...walls[1], (w, base) => {
      walling(k, box(w - setBack - 0.02, base, w, brickTop), buff)
      walling(k, box(0, 12.4, w - setBack - 0.02, brickTop), buff)
    })
    onWall(k, site, ...walls[3], (w, base) => walling(k, box(0, base, w, brickTop), buff))
    // Steep dark roof edge, a level roof and a rail.
    const slope = 0.62,
      inner = p.map((q, i): Vec2 => {
        const [a, b] = [p[(i + 3) % 4], p[(i + 1) % 4]],
          l = Math.hypot(a[0] - q[0], a[1] - q[1]),
          m = Math.hypot(b[0] - q[0], b[1] - q[1])
        return [
          q[0] + ((a[0] - q[0]) / l + (b[0] - q[0]) / m) * slope,
          q[1] + ((a[1] - q[1]) / l + (b[1] - q[1]) / m) * slope,
        ]
      })
    p.forEach((a, i) => {
      const [b, c, d] = [p[(i + 1) % 4], inner[(i + 1) % 4], inner[i]],
        lead = 'metal:#4a4d50'
      k.tri([a[0], brickTop, a[1]], [b[0], brickTop, b[1]], [c[0], crown, c[1]], lead)
      k.tri([a[0], brickTop, a[1]], [c[0], crown, c[1]], [d[0], crown, d[1]], lead)
      along(k, a, b, (w) => k.box(w / 2, brickTop, 0.02, w + 0.1, 0.12, 0.12, 'metal:#3d3f41'))
      along(k, d, c, (w) => {
        k.box(w / 2, crown, -0.02, w, 0.08, 0.12, 'metal:#3d3f41')
        if (i > 0) roofRail(k, w, crown, -0.3)
      })
    })
    deck(k, inner, crown - 0.02, 'matte:#6b6d6f')
    along(k, ...walls[2], (w) => plant(k, w - 2.6, -9.6, 4.6, 4.6, crown - 0.02, 16.3))
    return true
  },
}
export default model
