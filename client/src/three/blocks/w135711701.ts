import type { Vec2 } from '../../geo'
import { slope } from '../regional/wesleyCourt'
import { elevation, panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Lean-to in the Fellows’ Garden of Sidney Sussex College, against the wall to
// Jesus Lane. No photograph was found. The Environment Agency survey of 2019
// sees through most of the roof at no more than 2.8 m, so this is an estimate of
// a glasshouse: a brick base, a glazed front and glass falling from the wall.
const brick = 'brick:#a7afbb',
  frame = '#dedbd0',
  glass = 'glass:#586461'
const sill = 0.7,
  front = 1.45,
  back = 2.2

const model: BuildingDetail = {
  id: 'w135711701',
  name: 'Sidney Sussex College garden lean-to',
  partOf: 'w135711702',
  view: [177, -465.6, 182.2, -460.4, 1.6],
  eaves: front,
  mass(k, site) {
    const p = site.points
    const depth = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1])
    const fall = Math.atan2(back - front, depth)
    elevation(k, site, p[0], p[1], (w, base, grade) => {
      k.box(0, (sill + base) / 2, -0.11, w, sill - base, 0.22, brick)
      k.box(0, sill + 0.03, -0.09, w + 0.02, 0.06, 0.3, 'stone:#a39b8c')
      const door = w / 2 - 1.05,
        low = grade(door) + 0.04
      panel(k, 0, (sill + front) / 2, -0.08, w - 0.1, front - sill, glass)
      const n = 10
      for (let i = 0; i <= n; i++)
        k.box((i / n - 0.5) * (w - 0.08), (sill + front) / 2, -0.07, 0.05, front - sill, 0.07, frame)
      k.box(0, front, -0.07, w + 0.04, 0.08, 0.11, frame)
      // Low boarded door through the base.
      k.box(door, (low + front) / 2, 0.01, 0.76, front - low, 0.05, 'matte:#5d6a58')
      // Glass and rafters rise to the garden wall.
      const [l, r] = [-w / 2, w / 2]
      const at = (x: number, z: number, y: number): Point => [x, y, z]
      slope(
        k,
        glass,
        at(l, 0.08, front),
        at(r, 0.08, front),
        at(r, 0.04 - depth, back),
        at(l, 0.04 - depth, back)
      )
      for (let i = 0; i <= n; i++)
        k.box(
          (i / n - 0.5) * (w - 0.06),
          (front + back) / 2 + 0.03,
          -depth / 2 + 0.04,
          0.05,
          0.06,
          depth / Math.cos(fall),
          frame,
          fall
        )
      k.box(0, back + 0.02, 0.05 - depth, w, 0.09, 0.09, frame)
      // Back wall, seen only over the coping of the garden wall.
      k.box(0, (back + base) / 2, 0.08 - depth, w, back - base, 0.12, brick)
    })
    for (const [a, b] of [
      [p[1], p[2]],
      [p[3], p[0]],
    ] as [Vec2, Vec2][])
      elevation(k, site, a, b, (w, base) => {
        const rear = a === p[1] ? 1 : -1
        k.box(0, (sill + base) / 2, -0.11, w, sill - base, 0.22, brick)
        const [h, H] = rear > 0 ? [front, back] : [back, front]
        const q: Point[] = [
          [-w / 2, sill, -0.05],
          [w / 2, sill, -0.05],
          [w / 2, H, -0.05],
          [-w / 2, h, -0.05],
        ]
        k.tri(q[0], q[1], q[2], glass)
        k.tri(q[0], q[2], q[3], glass)
        for (const x of [-w / 2 + 0.03, 0, w / 2 - 0.03]) {
          const top = (h + H) / 2 + ((H - h) * x) / w
          k.box(x, (sill + top) / 2, -0.04, 0.05, top - sill, 0.06, frame)
        }
      })
    return true
  },
}
export default model
