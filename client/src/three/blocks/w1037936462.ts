import type { Vec2 } from '../../geo'
import { panes, pipe, plot, rect, side, sides } from '../regional/fitzroyParts'
import { cornerCut, cornerShop } from '../regional/burleighPlan'
import { cover, facing, floor, level, light, masonry, outside, pier, Roof, wall, type Hole } from '../regional/fitzroySouthParts'
import { hanging, iron, letters, opening, pane, rail, slates, solid } from '../regional/burleighParts'
import { pitch } from '../regional/magdaleneRiver'
import { strip } from '../regional/wallFrame'
import { electrical, furniture } from './burleighCorners'
import { displayCase } from './shopDisplays'
import type { BuildingDetail } from './types'

// 46–47 Burleigh Street, 1980s, at the corner of Adam and Eve Street: buff brick
// with dark green joinery. The door stands in the cut corner under a green board
// and a balcony. Above it the walls turn inwards below one straight eave, and a
// glazed gable sits on the roof.
// https://www.geograph.org.uk/photo/7036314 (29 October 2021, both fronts)
// https://www.geograph.org.uk/photo/5337061 (27 October 2016, corner and balcony)
// https://www.geograph.org.uk/photo/6221764 (3 May 2019, shop window)
// Ridge and eaves follow the 2019 survey. The measures of the openings are read from
// the photographs. The flats behind stand against the rear wall.
const brick = 'gault:#bd9a70',
  course = solid('gault:#a5855f'),
  green = 'enamel:#235a4a',
  teal = 'enamel:#2d5a5c',
  cream = 'portland:#d8cfb8',
  pearl = 'enamel:#eceeee'
const eaves = 6.3,
  slope = 0.52,
  tray = 4.4,
  head = 2.72,
  /** End of the upper front, and the depth of the terrace beside it. */
  turn = 6.3,
  deep = 1.4

const toward = (a: Vec2, b: Vec2, d: number): Vec2 => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l]
}

const model: BuildingDetail = {
  id: cornerShop,
  name: '46–47 Burleigh Street',
  view: [1093.5, -183, 1085.4, -178.2, 4.2],
  wall: brick,
  eaves,
  roofRise: 2.4,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 1, (p) => {
      const { w, ring: r, base, grade } = p
      const c: Vec2 = [0, 0],
        a = toward(c, r[3], cornerCut[0]),
        b: Vec2 = [cornerCut[1], 0],
        inner: Vec2 = [a[0] + b[0], a[1]],
        f: Vec2 = [turn, 0],
        g: Vec2 = [turn, deep],
        h: Vec2 = [w - 0.07, deep]
      const front = { a: c, b: r[1], h: eaves, slope },
        rear = { a: r[2], b: r[3], h: 6.6, slope: 0.46, out: 0.03 },
        gable = { a: r[3], b: c, out: 0.14 }
      const roofs = [
        new Roof([{ ...front, out: 0.5 }, { a: [turn + 0.15, 0], b: [turn + 0.15, 9], out: 0, bare: true }, rear, gable], slates),
        new Roof([{ ...front, out: -deep + 0.12 }, { a: r[1], b: r[2], out: 0 }, rear, { a: [turn + 0.15, 9], b: [turn + 0.15, 0], out: 0, bare: true }], slates),
      ]
      const top = cover(roofs)
      for (const q of roofs) q.paint(k, iron, 'matte:#5b5048')
      const window = (rows = 1) => light({ rows, paint: green, deep: 0.1, jamb: brick, sill: course, glass: pane, stile: 0.07 })
      const show = (q: typeof k, o: Hole) =>
        q.at((o.l + o.r) / 2, o.b, -0.36, 0, () => {
          displayCase(q, o.r - o.l, o.t - o.b, green, 'clear', 0)
          for (const s of sides) q.box((s * (o.r - o.l - 0.06)) / 2, (o.t - o.b) / 2, 0.3, 0.06, o.t - o.b, 0.12, green)
        })

      // Burleigh Street: shop window below, two windows above, and the parapet of the terrace.
      const y = grade(5)
      const shop: Hole = { l: 3.2, r: 7.2, b: y + 0.12, t: 2.72 }
      const over = [3.7, 5.35].map((x) => opening(x, 0.72, 4.28, 5.72, window()))
      masonry(k, [[b[0], base], [w, base], [w, tray], [turn, tray], [turn, eaves + 0.02], [b[0], eaves + 0.02]], [shop, ...over].map((o) => rect(o.l, o.b, o.r, o.t)), brick)
      show(k, shop)
      const foot = y + 0.074
      k.at(0, foot, 0, 0, () => furniture(k, [a, b, [7.702, 0], [7.221, 9.183], toward(c, r[3], 9.119)], head - foot))
      for (const o of over) {
        o.paint!(k, o)
        k.box((o.l + o.r) / 2, o.t + 0.12, 0.002, o.r - o.l + 0.3, 0.23, 0.012, course)
      }
      k.box(5.2, 3.14, 0.02, 4.1, 0.86, 0.1, pearl)
      letters(k, 5.55, 3.14, 0.078, 2.1, 0.36, 'BritishRedCross', '#26282a')
      for (const [u, v] of [[0.42, 0.14], [0.14, 0.42]]) k.box(4.15, 3.14, 0.076, u, v, 0.014, 'enamel:#d8232a')
      hanging(k, 2.85, 3.3, 0.7, 0.4, pearl, 'BritishRedCross', '#26282a')
      wall(k, f, g, 3.7, top, brick)
      wall(k, g, h, 3.7, top, brick, [opening(0.75, 0.8, 3.8, 5.8, window())])
      level(k, [f, [w, 0], h, g], 3.75, 'matte:#8b867e', 1)
      strip(k, [turn, tray, -0.1], [w, tray, -0.1], 0.09, 0.26, course)
      rail(k, [turn, 0.1], [w - 0.02, 0.1], tray + 0.04, 0.42, green, 0.16)

      // Adam and Eve Street: the gable with its box window.
      const long = Math.hypot(...r[3]),
        at = (t: number) => long - t
      const wide: Hole = { l: at(7.3), r: at(2.9), b: y + 0.5, t: 2.66, paint: show },
        small: Hole = { l: at(8.9), r: at(7.75), b: y + 0.6, t: 2.45, paint: show }
      wall(k, r[3], a, base, top, brick, [
        wide,
        small,
        opening(at(4.7), 0.62, 4.25, 5.85, window()),
        opening(at(6.4), 0.42, 4.6, 5.35, window()),
        opening(at(8.4), 0.5, 4.1, 5.6, window()),
      ])
      side(k, r[3], a, () => {
        k.at((wide.l + wide.r) / 2, foot, 0, 0, () => electrical(k))
        k.box((wide.l + wide.r) / 2, 3.06, 0.02, wide.r - wide.l + 0.1, 0.78, 0.1, pearl)
        const x = at(3.6)
        k.box(x, 7.05, 0.06, 0.95, 1.75, 0.3, cream)
        k.box(x, 6.98, 0.2, 0.93, 1.62, 0.06, green)
        k.box(x, 6.98, 0.235, 0.76, 1.44, 0.02, 'glass:#9fb4bc')
        for (const [v, z] of [[6.07, 0.11], [5.99, 0.05]]) k.box(x, v, z, 0.95, 0.1, 0.14 + z, green)
        for (const t of [5.3, 5.7]) k.box(at(t), 5.75, 0.01, 0.14, 0.2, 0.04, cream)
      })
      // Party walls, a little inside the lines that the map shares with the neighbours.
      // The one to no. 48 starts behind the terrace, the rear one has the flats against it.
      const t = (q: Vec2): Vec2 => [q[0] - 0.05, q[1] - 0.05]
      wall(k, [h[0] - 0.02, deep], t(r[2]), base, top, brick)
      wall(k, t(r[2]), [r[3][0], r[3][1] - 0.05], base, top, brick)

      // The recessed walls behind the balcony, with a glazed door in each.
      const door = light({ paint: green, deep: 0.12, jamb: brick, sill: course, glass: pane, stile: 0.1 })
      wall(k, a, inner, 3.7, top, brick, [opening(1.45, 0.95, 3.8, 5.8, (q, o) => { door(q, o); q.box((o.l + o.r) / 2, 4.8, -0.06, 0.09, 1.9, 0.08, green) })])
      wall(k, inner, b, 3.7, top, brick, [opening(0.85, 0.85, 3.8, 5.8, door)])
      facing(k, [a, c, b, inner].map(([s, d]) => [s, eaves - 0.02 + Math.max(0, d) * 0.01, -d]), 'matte:#5b5048', -1)
      level(k, [a, c, b, inner], 3.75, 'matte:#8b867e', 1)
      level(k, [a, c, b], head, 'stone:#b9ae9a', -1)
      // Brick tray on the line of the map, its coping and the green board under it.
      const path = [a, c, b],
        inside = outside(path, -0.2)
      for (let i = 1; i < 3; i++) {
        wall(k, path[i - 1], path[i], 3.55, tray, brick)
        wall(k, inside[i], inside[i - 1], 3.7, tray, brick)
        const [u, v] = [path[i - 1], path[i]].map((q, j) => [(q[0] + inside[i - 1 + j][0]) / 2, (q[1] + inside[i - 1 + j][1]) / 2])
        strip(k, [u[0], tray, -u[1]], [v[0], tray, -v[1]], 0.09, 0.28, course)
        const [m, n] = [outside(path, 0.05)[i - 1], outside(path, 0.05)[i]]
        side(k, m, n, (q) => {
          k.box(q / 2, 3.13, -0.05, q, 0.84, 0.1, teal)
          k.box(q / 2, 3.52, 0.01, q + 0.02, 0.05, 0.06, green)
        })
        rail(k, outside(path, -0.1)[i - 1], outside(path, -0.1)[i], tray + 0.04, 0.5, green, 0.3)
      }

      // Door in the cut corner between two brick piers.
      side(k, a, b, (q) => {
        const [l, s] = [q / 2 - 1.02, q / 2 + 1.02],
          foot = grade(1.2),
          z = -0.24
        pier(k, 0, l, base, head, 0, -0.4, brick)
        pier(k, s, q, base, head, 0, -0.4, brick)
        k.box(q / 2, (foot + head) / 2, z - 0.051, s - l, head - foot, 0.008, 'plateGlass:#a4bec1')
        k.box(q / 2, 2.52, z, s - l, 0.4, 0.12, green)
        k.box(q / 2, foot + 0.02, z + 0.12, s - l, 0.1, 0.34, 'pavers:#a8654c')
        for (const [m, n] of [[l, q / 2], [q / 2, s]]) {
          for (const x of [m + 0.06, n - 0.06]) k.box(x, (foot + 2.32) / 2, z, 0.12, 2.32 - foot, 0.09, green)
          for (const [v, t] of [[0.16, 0.24], [1.05, 0.2], [2.22, 0.14]]) k.box((m + n) / 2, foot + v, z, n - m, t, 0.085, green)
        }
        k.box(q / 2 - 0.12, foot + 1.15, z + 0.08, 0.035, 0.5, 0.05, 'metal:#c2c5c4')
        k.box(q / 2 - 0.45, foot + 1.32, z + 0.05, 0.3, 0.08, 0.01, 'enamel:#e8e8e6')
      })
      floor(k, [a, c, b], 'pavers:#b0705a')
      // Slabs of the board meet the piers behind.
      for (const [u, v] of [[a, inner], [inner, b]] as const) side(k, u, v, () => k.box(0.1, 5.9, 0.03, 0.12, 0.16, 0.14, 'metal:#3a3733'))

      // Glazed gable on the front slope.
      const [x, half, d, apex] = [4.35, 1.95, 0.75, 8.5],
        y0 = eaves + slope * d,
        rise = apex - y0,
        lip = 0.28,
        depth = (v: number) => (v - eaves) / slope
      for (const s of sides) {
        const foot = [x + s * half, y0, -d] as [number, number, number]
        pitch(k, [[foot[0], y0, -(d - lip)], [x, apex, -(d - lip)], [x, apex, -depth(apex)], foot], slates)
        strip(k, [foot[0], y0 + 0.02, -(d - lip)], [x, apex - 0.12, -(d - lip)], 0.3, 0.06, cream)
        strip(k, [x + s * (half - 0.45), y0 + 0.2, -d + 0.03], [x, apex - 0.44, -d + 0.03], 0.09, 0.08, green)
      }
      k.tri([x - half, y0, -d], [x + half, y0, -d], [x, apex - 0.05, -d], cream)
      k.tri([x - half + 0.5, y0 + 0.17, -d + 0.015], [x + half - 0.5, y0 + 0.17, -d + 0.015], [x, apex - 0.45, -d + 0.015], 'glass:#8fa9b6')
      k.box(x, y0 + 0.15, -d + 0.03, 2 * half - 0.8, 0.09, 0.08, green)
      k.box(x, y0 + 0.1 + (rise - 0.5) / 2, -d + 0.035, 0.09, rise - 0.5, 0.08, green)
      k.box(x, apex + 0.03, -(d - lip + depth(apex)) / 2, 0.2, 0.09, depth(apex) - d + lip, slates)

      // Black pipes that rake back under the eaves, and the bracket of the light.
      for (const u of [0.25, turn - 0.12]) {
        const low = u < 1 ? tray : tray + 0.02,
          z = u < 1 ? -a[1] + 0.12 : 0.09
        k.cyl(u, (low + 5.6) / 2, z, 0.05, 0.05, 5.6 - low, iron, 7)
        k.rod(u, 5.6, z, u, 6.02, u < 1 ? -0.1 : 0.42, 0.05, iron, 7)
      }
      panes(k, 0.95, 5.35, -a[1] + 0.1, 0.16, 0.22, 1, 1, iron, { stile: 0.03 })
      pipe(k, w - 0.06, tray, 5.7, -deep + 0.08, iron)
    })
    return true
  },
}
export default model
