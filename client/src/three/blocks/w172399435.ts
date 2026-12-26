import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { front, planes, sides } from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { rect } from '../regional/mitreParts'
import { ink } from '../regional/portugalRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe, leaf, paveWay } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// 8 Portugal Place, a low white cottage under a big roof of old tiles, listed
// Grade II. The office at 5–7 hides the last 2.7 m of its mapped front, so the
// door and the windows stand in the first 5.8 m.
// https://commons.wikimedia.org/wiki/File:8_Portugal_Place,_Cambridge.jpg
// https://www.geograph.org.uk/photo/7373041 (28 December 2022)
// Eaves and ridge follow the 2022 lidar surface. The rear is an estimate.
const white = 'render:#f1efe8',
  tile = 'slate:#b67a54',
  eaves = 4.65,
  ridge = 7.3,
  seen = 5.76

const model: BuildingDetail = {
  id: 'w172399435',
  name: '8 Portugal Place',
  view: [62.8, -578.6, 70.3, -581.8, 3.6],
  wall: white,
  roof: tile,
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      F = axes(p[3], p[0]),
      w = F.w,
      deep = 5.73,
      mid = 2.8,
      level = foundationLevel(site)
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    const wall = (a: Vec2, b: Vec2, draw: (v: number) => void) => along(k, F.map(a), F.map(b), draw)
    wall([0, 0], [w, 0], () => {
      paveWay(k, 0, seen, 0, 'flags:#b7ae9e', 0.8)
      const g = inStreet ? walkHeight(...F.map([4.5, -0.4])) - level : 0
      const door = { x: 4.52, w: 0.82, h: 2 }
      const holes = [
        ...[2.44, 4.55].map((x) => rect(x - 0.45, 3.3, x + 0.45, 4.24)),
        rect(1.92, g + 0.92, 2.82, g + 1.94),
        rect(door.x - door.w / 2, g, door.x + door.w / 2, g + door.h),
      ]
      plate(k, rect(0, base, w, eaves), holes, white)
      // Raised render along the foot, left and right of the door.
      for (const [l, r] of [
        [0, door.x - 0.52],
        [door.x + 0.52, seen],
      ])
        k.box((l + r) / 2, (base + g + 0.42) / 2, 0.015, r - l, g + 0.42 - base, 0.05, white)
      holes.slice(0, 3).forEach(([[l, b], , [r, t]], i) => {
        const [x, y] = [(l + r) / 2, (b + t) / 2]
        k.box(x, y, -0.07, r - l, t - b, 0.02, '#2b2f35')
        for (const s of sides) {
          leaf(k, x + s * 0.225, y, -0.045, 0.45, t - b, 2, 3, '#f0eee7', 0.035)
          k.box(x + s * 0.5, y, 0.02, 0.1, t - b + 0.2, 0.1, ink)
          k.box(x, y + s * ((t - b) / 2 + 0.05), 0.02, r - l, 0.1, 0.1, ink)
        }
        k.box(x, b - 0.12, 0.05, r - l + 0.32, 0.05, 0.16, ink)
        if (i < 2) return
        k.box(x, t + 0.13, 0.06, r - l + 0.3, 0.06, 0.18, ink)
        // Boarded shutters, folded back.
        for (const s of sides) {
          const u = x + s * 0.8
          k.box(u, y, 0.045, 0.48, t - b + 0.12, 0.05, ink)
          for (const v of sides) k.box(u, y + v * 0.27, 0.075, 0.36, 0.42, 0.015, 'enamel:#2a2e30')
        }
      })
      // Panelled door with two small lights and a brass knocker.
      const { x } = door
      k.box(x, g + 1, -0.06, door.w, door.h, 0.05, ink)
      for (const s of sides) {
        k.box(x + s * 0.18, g + 0.48, -0.028, 0.29, 0.62, 0.02, 'enamel:#2a2e30')
        k.box(x + s * 0.18, g + 1.22, -0.028, 0.29, 0.66, 0.02, 'enamel:#2a2e30')
        k.box(x + s * 0.18, g + 1.74, -0.03, 0.27, 0.17, 0.02, 'glass:#59626a')
        k.box(x + s * 0.46, g + 1.02, 0.01, 0.11, door.h + 0.06, 0.12, ink)
      }
      k.box(x, g + door.h + 0.04, 0.03, door.w + 0.32, 0.09, 0.16, ink)
      k.box(x, g + 1.6, -0.01, 0.06, 0.13, 0.04, 'metal:#c09a4e')
      k.ball(x + 0.3, g + 1.18, -0.01, 0.03, 0.03, 0.03, 'metal:#c09a4e')
      k.box(x, g + 0.03, 0.06, 1, 0.08, 0.24, 'stone:#8b867b')
      k.box(5.4, g + 0.2, 0.045, 0.22, 0.2, 0.02, '#d9d7d0')
      // Black gutter and pipes.
      k.box(seen / 2, eaves - 0.12, 0.03, seen, 0.16, 0.06, ink)
      k.box(seen / 2, eaves + 0.01, 0.15, seen, 0.11, 0.15, ink)
      for (const u of [0.07, seen - 0.08]) downpipe(k, u, g, eaves, ink, 0.08)
    })
    wall([w, deep], [0, deep], (v) =>
      front(k, v, base, eaves, white, [
        { x: 2.2, sill: 3, w: 0.9, h: 1.1, plain: true },
        { x: 5.8, sill: 3, w: 0.9, h: 1.1, plain: true },
        { x: 5.8, sill: 0.9, w: 0.9, h: 1.2, plain: true },
      ])
    )
    for (const s of [0, w])
      wall(s ? [w, 0] : [0, deep], s ? [w, deep] : [0, 0], (v) =>
        plate(
          k,
          [
            [0, base],
            [v, base],
            [v, eaves],
            [s ? mid : v - mid, ridge],
            [0, eaves],
          ],
          [],
          white
        )
      )
    planes(
      k,
      [
        [pt(w, eaves, -0.2), pt(-0.05, eaves, -0.2), pt(-0.05, ridge, mid), pt(w, ridge, mid)],
        [
          pt(-0.05, eaves - 0.03, deep + 0.15),
          pt(w, eaves - 0.03, deep + 0.15),
          pt(w, ridge, mid),
          pt(-0.05, ridge, mid),
        ],
      ],
      tile
    )
    strip(k, pt(-0.05, ridge + 0.03, mid), pt(w, ridge + 0.03, mid), 0.1, 0.24, 'slate:#c5714c')
    k.at(...pt(0, 0, 0), Math.atan2(p[3][1] - p[0][1], p[0][0] - p[3][0]), () => {
      stack(k, 0.5, -mid - 0.05, 0.66, 0.62, 6.5, 8.75, 'stock:#c9b893', 0)
      k.box(0.5, 7.33, -mid - 0.05, 0.78, 0.22, 0.74, 'render:#c8c2b2')
      k.cyl(0.5, 9.2, -mid - 0.05, 0.12, 0.15, 0.85, '#b2583a', 12)
      k.cyl(0.5, 9.6, -mid - 0.05, 0.15, 0.15, 0.08, '#b2583a', 12)
    })
    return true
  },
}
export default model
