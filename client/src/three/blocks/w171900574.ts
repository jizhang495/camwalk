import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { over, plot, profile, side, sides } from '../regional/fitzroyParts'
import { pitch } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { pierced, type Hole } from '../regional/quaysideParts'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// 11 and 12 Fair Street, the former Hopbine public house.
// https://www.geograph.org.uk/photo/5630960 (29 August 2017, north-west corner)
// Roughcast painted orange-red, a gault side to Salmon Lane and a timber bar
// front round the corner. Roof heights follow the 2022 lidar surface. The south
// half of the front, Willow Place and the back are estimates. The pub has
// closed since, so its present colour is unknown and no sign is drawn.
const cast = 'plaster:#eca48a',
  paint = 'enamel:#cf6650',
  sill = 'enamel:#c25a45',
  gault = 'stock:#dcd6bd',
  slate = 'slate:#a6a8aa',
  plinth = 'matte:#26282b',
  black = 'metal:#2b2d2e'
const join = 8.1,
  tall = 6.35,
  low = 5.35

const window = (k: Kit, o: Hole) => {
  sashWindow(k, o.x, o.sill + o.h / 2, -0.17, o.w, o.h, 3, paint)
  k.box(o.x, o.sill - 0.05, 0.03, o.w + 0.2, 0.1, 0.2, sill)
}

/** Bar window between the plinth and the board, three panes wide. */
function bar(k: Kit, l: number, r: number, foot: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, foot + 0.72, 0.1, w, 0.44, 0.2, paint)
  k.box(x, foot + 0.96, 0.14, w + 0.06, 0.08, 0.3, sill)
  k.box(x, foot + 1.95, 0.05, w, 1.95, 0.06, 'glass:#39424a')
  const n = Math.max(1, Math.round(w / 1.15))
  for (let i = 0; i <= n; i++) k.box(l + (w * i) / n, foot + 1.95, 0.12, 0.11, 1.95, 0.16, paint)
  for (let i = 0; i < n; i++) {
    const c = l + (w * (i + 0.5)) / n
    for (const t of [-1, 1]) k.box(c + (t * w) / n / 6, foot + 2.42, 0.1, 0.025, 0.95, 0.04, paint)
    for (const y of [2.18, 2.66]) k.box(c, foot + y, 0.1, w / n - 0.1, 0.025, 0.04, paint)
    k.box(c, foot + 1.93, 0.11, w / n - 0.1, 0.07, 0.07, paint)
  }
}

const model: BuildingDetail = {
  id: 'w171900574',
  name: '11–12 Fair Street',
  aliases: ['The Hopbine'],
  tenantUnverified: true,
  view: [799.2, -389.2, 805.4, -379.6, 3.6],
  wall: cast,
  roof: slate,
  eaves: tall,
  mass(k, site) {
    if (site.points.length !== 6) return false
    plot(k, site, 5, ({ w, ring, base, grade }) => {
      const len = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
      const g = (x: number) => grade(x)
      // Fair Street: the taller pub to the left, the lower house to the right.
      const holes: Hole[] = [
        { x: 2.2, sill: 4.15, w: 1.02, h: 1.6 },
        { x: 5.9, sill: 4.15, w: 1.02, h: 1.6 },
        { x: 4.6, sill: g(4.6) + 0.95, w: 0.98, h: 1.55 },
        { x: 7.25, sill: g(7) + 0.95, w: 0.98, h: 1.55 },
        { x: 5.95, sill: g(6) + 0.08, w: 0.98, h: 2.2 },
        { x: 10.1, sill: 3.35, w: 0.98, h: 1.45 },
        { x: 13.4, sill: 3.35, w: 0.98, h: 1.45 },
        { x: 10.1, sill: g(10) + 0.9, w: 0.98, h: 1.5 },
        { x: 13.4, sill: g(13.4) + 0.9, w: 0.98, h: 1.5 },
      ]
      pierced(k, [[0, base], [w, base], [w, low], [join, low], [join, tall], [0, tall]], holes, cast, 0.18)
      holes.forEach((o, i) => {
        if (i !== 4) return window(k, o)
        k.box(o.x, o.sill + o.h / 2, -0.15, o.w, o.h, 0.06, 'enamel:#6b2a20')
        for (const s of sides) for (const [y, h] of [[0.45, 0.6], [1.45, 0.9]]) k.box(o.x + s * 0.22, o.sill + y, -0.11, 0.3, h, 0.03, 'enamel:#7c3226')
        k.box(o.x, o.sill - 0.05, 0, o.w + 0.1, 0.12, 0.4, 'stone:#a39c8f')
        k.box(o.x, o.sill + o.h + 0.2, 0.18, o.w + 0.5, 0.14, 0.44, paint)
        k.box(o.x, o.sill + o.h + 0.31, 0.2, o.w + 0.6, 0.07, 0.5, black)
      })
      for (let x = 0.5; x < w; x += 1) k.box(x, (g(x) + 0.5 + base) / 2, 0.02, 1.02, g(x) + 0.5 - base, 0.07, plinth)
      // The bar front turns the corner under one board.
      const foot = Math.min(g(0), g(2.6))
      bar(k, 0.12, 2.7, foot)
      k.box(1.42, foot + 3.12, 0.16, 2.9, 0.42, 0.34, paint)
      k.box(1.42, foot + 3.37, 0.2, 3, 0.09, 0.46, black)
      k.box(0.06, foot + 1.75, 0.1, 0.24, 2.6, 0.26, paint)
      k.box(join / 2, tall - 0.05, 0.12, join + 0.1, 0.12, 0.16, black)
      k.box((join + w) / 2, low - 0.05, 0.12, w - join, 0.12, 0.16, black)
      for (const x of [join - 0.2, w - 0.25]) k.cyl(x, (g(x) + low) / 2, 0.1, 0.045, 0.045, low - g(x), black, 7)
      // Lantern at the corner.
      k.rod(1.1, 4.35, 0, 1.1, 4.35, 0.5, 0.02, black, 5)
      k.cyl(1.1, 4.1, 0.5, 0.17, 0.1, 0.42, 'glass:#d9d2bd', 4, 0, Math.PI / 4)
      k.cyl(1.1, 4.38, 0.5, 0.05, 0.2, 0.14, 'metal:#a06a45', 4, 0, Math.PI / 4)

      // Salmon Lane: gault above the bar front, seen from the corner.
      const n = len(ring[5], ring[0]),
        ridge: Vec2 = [4.4, 7.85],
        rear: Vec2 = [9.6, 5.75]
      profile(k, ring[5], ring[0], base, [[0, 3], [n - rear[0], 3], [n - rear[0], rear[1]], [n - ridge[0], ridge[1]], [n, tall]], gault)
      side(k, ring[5], ring[0], (l) => {
        bar(k, l - 3.3, l - 0.12, foot)
        k.box(l - 1.68, foot + 3.12, 0.16, 3.4, 0.42, 0.34, paint)
        k.box(l - 1.68, foot + 3.37, 0.2, 3.5, 0.09, 0.46, black)
        k.box(l - 1.68, foot + 0.2, 0.06, 3.36, 0.7, 0.14, plinth)
        k.box(3.1, base + 1.3, 0.03, 1, 2.2, 0.07, paint)
        const o = { x: 6.2, sill: 1.15, w: 0.95, h: 1.4 }
        k.at(0, 0, 0.19, 0, () => window(k, o))
      })
      // Roof of the pub, then the range along Willow Place behind the lower house.
      pitch(k, [over([-0.12, -0.18], tall - 0.03), over([join, -0.18], tall - 0.03), over([join, ridge[0]], ridge[1]), over([-0.12, ridge[0]], ridge[1])], slate)
      pitch(k, [over([join, rear[0]], rear[1]), over([-0.12, rear[0]], rear[1]), over([-0.12, ridge[0]], ridge[1]), over([join, ridge[0]], ridge[1])], slate)
      k.box(join / 2, ridge[1] + 0.03, -ridge[0], join + 0.2, 0.1, 0.24, 'metal:#7b8186')
      profile(k, [join, 0], [join, rear[0]], low - 1.5, [[0, tall], ridge, rear], gault)
      profile(k, [join, rear[0]], [0, rear[0]], base, [[0, rear[1]], [join, rear[1]]], gault)
      const deep = Math.min(ring[2][1], ring[3][1]),
        top = 6.8,
        mid = (join + w) / 2
      pitch(k, [over([w + 0.12, -0.18], low), over([w + 0.12, deep], low), over([mid, deep], top), over([mid, 4], top)], slate)
      pitch(k, [over([join, deep], low), over([join, -0.18], low), over([mid, 4], top), over([mid, deep], top)], slate)
      pitch(k, [over([join, -0.18], low), over([w + 0.12, -0.18], low), over([mid, 4], top)], slate)
      k.box(mid, top + 0.03, -(4 + deep) / 2, 0.24, 0.1, deep - 4, 'metal:#7b8186')
      const s = len(ring[1], ring[2])
      profile(k, ring[1], ring[2], base, [[0, low], [s, low]], gault)
      side(k, ring[1], ring[2], (l) => {
        for (let i = 0; i < 5; i++) {
          const x = 3 + (i * (l - 5)) / 4
          k.at(0, 0, 0.19, 0, () => {
            window(k, { x, sill: 3.4, w: 0.92, h: 1.35 })
            if (i % 2 === 0) window(k, { x, sill: 0.95, w: 0.92, h: 1.4 })
          })
          if (i % 2) k.box(x, base + 1.35, 0.03, 0.95, 2.2, 0.07, i === 1 ? 'enamel:#5b3a2c' : 'enamel:#2c3b3a')
        }
        k.box(l / 2, low - 0.05, 0.1, l, 0.12, 0.16, black)
      })
      // Lean-to over the yard side, down to one storey at Salmon Lane.
      const edge = 2.75
      const e = len(ring[2], ring[3])
      profile(k, ring[2], ring[3], base, [[0, low], [w - mid, top], [w - join, low], [e, edge]], gault)
      profile(k, ring[3], ring[4], base, [[0, edge], [len(ring[3], ring[4]), edge]], gault)
      profile(k, ring[4], ring[5], base, [[0, edge], [len(ring[4], ring[5]), 3]], gault)
      pitch(k, [over([ring[4][0], rear[0]], edge), over([ring[4][0], ring[3][1]], edge), over([join, ring[3][1]], low), over([join, rear[0]], low)], slate)
      pitch(k, [over([-0.05, rear[0]], 3), over([ring[4][0], rear[0]], 3), over(ring[4], 2.95), over(ring[5], 2.95)], 'metal:#83888a')
      stack(k, join, -ridge[0], 0.7, 0.95, tall, 9, gault, 4)
      stack(k, mid, -deep + 0.5, 0.9, 0.55, low, 7.9, gault, 3)
      stack(k, mid, -7.5, 0.55, 0.9, low, 7.9, gault, 3)
    })
    return true
  },
}
export default model
