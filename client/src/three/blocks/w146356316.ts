import { coat } from '../regional/homeFinish'
import { both, lights, slope, stage, type P2 } from '../regional/laneStage'
import { column, porch } from '../regional/poundHillPlan'
import type { BuildingDetail } from './types'

// Pound Hill House, offices beside the car park of Westminster College. A long dark
// slope comes down over a recessed glass front with one bright red column, between
// gables of buff brick.
// https://www.geograph.org.uk/photo/4434751 (18 April 2015), front from the north
// An agent's aerial view of August 2025, looked at only: gable to the south-east
//
// Heights follow the Environment Agency 1 m survey. The back and the wall to the
// north-west were not seen, so their openings are estimates.
//
// The frame runs along the glass front, with z towards the car park.
const brick = coat('gault:#a8926a').tint,
  slate = coat('slate:#54575c').tint,
  dark = '#2c2f33',
  red = '#c4232b',
  stone = 'portland:#b3ac9b'

const w = 9.81,
  deep = -9.44,
  front = 3,
  rear = 3.9,
  peak = 6.85,
  axis = -6.4

const model: BuildingDetail = {
  id: 'w146356316',
  name: 'Pound Hill House',
  view: [-361.5, -792.5, -373.6, -783.7, 3],
  wall: brick,
  roof: slate,
  eaves: front,
  mass(k, site) {
    stage(k, site, 1, 5, (s) => {
      const rake: P2[] = [
        [0, rear],
        [axis - deep, peak],
        [-deep, front],
      ]
      const back = -porch.deep,
        c = porch.ceiling
      // Gables rise a hand above the slates under a stone coping
      s.wall({ a: [0, deep], b: [0, 0], top: rake.map(([u, y]) => [u, y + 0.22]), tint: brick })
      s.wall({ a: [w, 0], b: [w, deep], top: rake.map(([u, y]): P2 => [-deep - u, y + 0.22]).reverse(), tint: brick, holes: [{ x: 5.6, y: 1.1, w: 1.5, h: 1.2 }] }, (l) =>
        lights(k, { x: 5.6 - l / 2, y: 1.1, w: 1.5, h: 1.2 }, 2, dark, { z: -0.06 })
      )
      const windows = [1.9, 4.9, 7.9].map((x) => ({ x, y: 1, w: 1.5, h: 1.3 }))
      s.wall({ a: [w, deep], b: [0, deep], top: rear, tint: brick, holes: windows }, (l) => {
        windows.forEach((h) => {
          lights(k, { ...h, x: h.x - l / 2 }, 2, dark, { z: -0.06 })
          k.box(h.x - l / 2, h.y - 0.04, 0.03, h.w + 0.16, 0.08, 0.18, stone)
        })
        k.rod(-l / 2, rear - 0.05, 0.16, l / 2, rear - 0.05, 0.16, 0.05, dark, 6)
      })
      for (const x of [0, w]) {
        const t = x ? -1 : 1
        // Inner face of the upstand, and the coping
        for (const [z0, y0, z1, y1] of [
          [deep, rear, axis, peak],
          [axis, peak, 0, front],
        ]) {
          const long = Math.hypot(z1 - z0, y1 - y0)
          k.box(x + t * 0.14, (y0 + y1) / 2 + 0.1, (z0 + z1) / 2, 0.26, 0.26, long, brick, -Math.atan2(y1 - y0, z1 - z0))
          k.box(x + t * 0.14, (y0 + y1) / 2 + 0.26, (z0 + z1) / 2, 0.38, 0.07, long + 0.1, stone, -Math.atan2(y1 - y0, z1 - z0))
        }
      }
      // Cheeks and lintel of the recess
      s.wall({ a: [0, 0], b: [porch.from, 0], top: front + 0.15, tint: brick })
      s.wall({ a: [porch.to, 0], b: [w, 0], top: front + 0.15, tint: brick })
      s.wall({ a: [porch.from, 0], b: [porch.from, back], top: c + 0.1, tint: 'plaster:' + red })
      s.wall({ a: [porch.to, back], b: [porch.to, 0], top: c + 0.1, tint: brick })
      const mid = (porch.from + porch.to) / 2,
        wide = porch.to - porch.from
      k.box(mid, c + 0.03, back / 2, wide, 0.06, -back, '#d5d5cf')
      k.box(mid, (c + front) / 2 + 0.035, -0.12, wide, front - c + 0.13, 0.22, dark)
      k.rod(0.28, front - 0.03, 0.17, w - 0.28, front - 0.03, 0.17, 0.065, dark, 8)
      const g = s.ground(column.at, column.out)
      k.cyl(column.at, (g + c) / 2 - 0.05, -column.out - column.r, column.r, column.r, c - g + 0.1, red, 16)
      // Glass wall: door left of the middle, tall panes under a row of top lights
      const n = 8,
        step = wide / n,
        base = s.ground(5, -0.6)
      k.box(mid, c / 2 - 0.35, back - 0.06, wide, c + 0.7, 0.02, 'glass:#3c4850')
      for (let i = 0; i <= n; i++) k.box(porch.from + i * step + (i ? (i === n ? -0.035 : 0) : 0.035), c / 2, back, 0.07, c, 0.1, dark)
      for (const [y, h] of [
        [0.08, 0.16],
        [2.08, 0.07],
        [c - 0.05, 0.1],
      ])
        k.box(mid, y, back, wide, h, 0.09, dark)
      const d = porch.from + 2.5 * step
      for (const t of both) k.box(d + t * (step / 2 - 0.08), 1.1, back + 0.02, 0.09, 2, 0.08, dark)
      k.box(d, 0.98, back + 0.02, step - 0.2, 0.09, 0.08, dark)
      k.rod(d + step / 2 - 0.2, 0.8, back + 0.12, d + step / 2 - 0.2, 1.35, back + 0.12, 0.016, 'metal:#b9bdbf', 6)
      k.box(mid, base - 0.12, back / 2, wide, 0.24, -back, 'pavement:#aaa59b')
      // Blinds and desks are only a paler band behind the glass
      k.box(mid + step, 1.75, back - 0.045, wide - 3 * step, 0.5, 0.006, '#6d7579')

      // Slates
      const e = 0.2,
        tilt = (peak - front) / -axis,
        fall = (peak - rear) / (axis - deep)
      const l = 0.24,
        r = w - 0.24
      slope(k, [[l, front - e * tilt, e], [r, front - e * tilt, e], [r, peak, axis], [l, peak, axis]], slate)
      slope(k, [[r, rear - e * fall, deep - e], [l, rear - e * fall, deep - e], [l, peak, axis], [r, peak, axis]], slate)
      k.rod(l, peak + 0.01, axis, r, peak + 0.01, axis, 0.08, 'slate:#77777a', 6)
      const z = -4.1,
        y = front - z * tilt
      const angle = Math.atan(tilt)
      k.box(6.3, y + 0.04, z, 1.15, 0.12, 0.95, '#3c4044', angle)
      k.box(6.3, y + 0.07, z, 0.98, 0.12, 0.78, 'glass:#9aa9b2', angle)
    })
    return true
  },
}
export default model
