import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, rect, side, sides } from '../regional/fitzroyParts'
import { type Hole } from '../regional/fitzroySouthParts'
import { at, black, cover, door, front, hips, lean, main, masonry, otherWalls, painted, returns, sash, small, stack, wall, welsh } from '../regional/paradiseParts'
import { kiteGlass } from '../regional/kiteJoinery'
import { james } from '../regional/kiteSalons'
import { area } from '../regional/paradisePlan'
import type { BuildingDetail } from './types'

// The houses next to the Co-operative works on James Street, from the north: a
// low white house behind railings, a gault corner shop of about 1860 under a
// hipped roof with broad eaves, and a pair of cottages in chequered brick.
// https://www.geograph.org.uk/photo/4829535 (16 February 2016, from the south)
// https://www.rightmove.co.uk/properties/89608272 (2025, from the north)
// Both photographs look along the street. The fronts are read from them at a
// sharp angle, so widths are estimates, and so is the rear. Heights follow the
// 2019 survey. The sign of the shop cannot be read and stays blank.
const gault = 'gault:#cdb887',
  chequer = 'gault:#94826a',
  white = 'enamel:#f0eee7',
  green = 'enamel:#2f4a3f',
  teal = 'enamel:#3f7f95',
  iron = 'metal:#26292b'
const [shop0, shop1, pair0, end] = [area.w, 10.9, 13.5, 22.68]
const tall = (jamb: string) => sash({ cols: 2, rows: 2, jamb, sill: white, paint: white, lintel: { kind: 'flat', tint: white, h: 0.2 } })

/** Shop window between dark pilasters, with a blind box and brackets. */
const shopFront = (l: number, r: number, y: number, base: number): Hole => ({
  l, r, b: base, t: y + 3.05,
  paint(k) {
    const x = (l + r) / 2,
      w = r - l
    returns(k, rect(l, base, r, y + 3.05), 0.2, green)
    k.box(x, y + 0.3, -0.06, w, 0.62, 0.12, green)
    panes(k, x, y + 1.45, -0.1, w - 0.3, 1.7, 3, 1, green, { glass: kiteGlass, stile: 0.07, bar: 0.05 })
    for (const s of sides) {
      k.box(x + s * (w / 2 - 0.08), y + 1.3, 0.02, 0.2, 2.6, 0.16, green)
      k.box(x + s * (w / 2 - 0.08), y + 2.78, 0.09, 0.24, 0.5, 0.3, iron)
    }
    k.box(x, y + 2.7, 0.03, w - 0.36, 0.5, 0.14, 'enamel:#36413c')
    k.box(x, y + 3.03, 0.12, w + 0.2, 0.09, 0.34, green)
    k.box(x, y + 2.377, -0.06, w - 0.34, 0.154, 0.08, green)
    // Folded awning.
    k.box(x, y + 2.42, 0.13, w - 0.34, 0.12, 0.16, 'matte:#d6d4cb')
  },
})

const model: BuildingDetail = {
  id: 'w171900536',
  name: '35–37 James Street',
  view: [994, -388.5, 1001.3, -397, 3.2],
  wall: gault,
  roof: welsh,
  eaves: 6.6,
  roofRise: 1.2,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 3, (p) => {
      const { ring: r, base, w, grade } = p,
        back = r[2][1],
        set = area.set
      const low = main({ s: [-0.14, shop0], d: [set, 8.3], e: 5.6, ridge: 7.35, at: 4.7, rear: 5.2, ends: [0.03, 0] }),
        shop = hips([[shop0, 0], [shop1, 0], [shop1, 7.9], [shop0, 7.9]], 6.7, 0.42, welsh, 0.42),
        pair = main({ s: [pair0, w], d: [0, 8.4], e: 5.85, ridge: 7.1, at: 3.4, rear: 5.3, ends: [0.05, 0] }),
        rear = [lean([-0.16, shop0], [8.2, 9.85], 4, 2.6), lean([shop0, 8], [7.8, 9.9], 5.7, 5.3), lean([8, shop1], [7.8, 9.9], 4.2, 2.6), lean([pair0, w], [8.3, 10.1], 4.8, 2.4)],
        roofs = [low, shop, pair, ...rear],
        top = cover(roofs)
      for (const q of roofs) q.paint(k, q === shop ? 'enamel:#51685c' : black, q === shop ? 'matte:#e9e6dc' : 'matte:#b7ac98', q === shop ? 0.2 : 0.1)
      // White house with two doors, behind iron railings.
      const y0 = grade(2.5),
        whiteWall = painted
      front(k, p, 0, shop0, (q) => low.height([Math.min(shop0 - 0.05, q[0]), q[1] + 0.05]) ?? 5.6, whiteWall, [
        door(1.45, y0, 0.86, 2.06, { leaf: teal, face: 'four', light: 0.26, jamb: painted }),
        door(4.55, y0, 0.86, 2.06, { leaf: teal, face: 'four', light: 0.26, jamb: painted }),
        at(3, y0 + 0.95, 0.95, 1.4, sash({ cols: 2, rows: 2, jamb: painted, paint: 'enamel:#7ea7b3', sill: white })),
        ...[1.6, 4.1].map((x) => at(x, 3.6, 0.9, 1.45, sash({ cols: 2, rows: 2, jamb: painted, paint: 'enamel:#7ea7b3', sill: white }))),
      ], set)
      for (const [a, b] of area.rails) {
        k.box((a + b) / 2, y0 + 1, -0.1, b - a, 0.04, 0.04, iron)
        k.box((a + b) / 2, y0 + 0.16, -0.1, b - a, 0.04, 0.04, iron)
        const n = Math.round((b - a) / 0.13)
        for (let i = 0; i <= n; i++) k.box(a + ((b - a) * i) / n, y0 + 0.55, -0.1, 0.022, 1.12, 0.022, iron)
      }
      // The corner shop.
      const y1 = grade(8)
      k.at(0, y1 + 0.04, 0, 0, () => james(k))
      front(k, p, shop0, shop1, 6.7, gault, [
        shopFront(5.95, 9.05, y1, base),
        door(9.95, y1, 0.92, 2.2, { leaf: green, face: 'four', rise: 0.46, fill: kiteGlass, jamb: gault, frame: green }),
        ...[6.95, 9.55].map((x) => at(x, 3.95, 0.8, 1.75, tall(gault))),
      ])
      k.box(9.95, y1 + 2.2, -0.11, 0.92, 0.07, 0.07, green)
      for (const x of [shop0 + 0.2, 8.25, shop1 - 0.2]) k.box(x, (3.3 + 6.55) / 2, 0.02, 0.4, 3.25, 0.09, small(gault))
      k.box((shop0 + shop1) / 2, 6.42, 0.03, shop1 - shop0, 0.24, 0.12, small(gault))
      k.box((shop0 + shop1) / 2, 3.32, 0.04, shop1 - shop0, 0.12, 0.12, 'stone:#c9bfa8')
      k.rod(10.55, 3.7, 0, 10.55, 3.7, 0.75, 0.02, iron, 6)
      k.box(10.55, 3.4, 0.45, 0.05, 0.42, 0.56, 'enamel:#36413c')
      wall(k, [shop0, 7.9], [shop0, 0], base, 6.68, gault)
      wall(k, [shop1, 0], [shop1, back], base, (q) => (q[1] < 7.8 ? 6.68 : top([shop1 - 0.1, q[1]])), gault, [at(5.6, 3.9, 0.9, 1.4, tall(gault))])
      // Yard gate between the shop and the pair.
      const y2 = grade(12.2)
      side(k, [shop1, 0.3], [pair0, 0.3], (g) => {
        masonry(k, rect(0, base, g, y2 + 2.2), [rect(0.5, base + 0.03, g - 0.5, y2 + 1.95)], chequer)
        k.box(g / 2, y2 + 0.98, -0.08, g - 1, 1.95, 0.06, iron)
        for (let i = 1; i < 9; i++) k.box(0.5 + ((g - 1) * i) / 9, y2 + 0.98, -0.045, 0.015, 1.85, 0.012, 'metal:#3b4042')
        k.box(g / 2, y2 + 2.24, -0.08, g, 0.09, 0.3, 'stone:#aaa396')
      })
      wall(k, [pair0, back], [shop1, back], base, 1.8, chequer)
      wall(k, [shop1, back], [pair0, back], base, 1.8, chequer)
      // Chequered pair: two doors between two sashes.
      const y3 = grade(18)
      front(k, p, pair0, end, top, chequer, [
        ...[15.1, 21.2].flatMap((x) => [at(x, y3 + 0.85, 0.95, 1.6, tall(chequer)), at(x, 3.55, 0.9, 1.5, tall(chequer))]),
        door(17.6, y3, 0.86, 2.06, { leaf: 'enamel:#5d3d2e', face: 'boards', light: 0.24, jamb: chequer }),
        door(18.75, y3, 0.86, 2.06, { leaf: 'enamel:#d2a845', face: 'four', light: 0.24, jamb: chequer }),
      ])
      // Pale headers in every second place between the upper windows.
      for (let v = 0; v < 15; v++)
        for (let u = 0; u < 11; u++) {
          const x = 16.2 + u * 0.4 + (v % 2 ? 0.2 : 0),
            y = 3.35 + v * 0.152
          if (x < 20.3) k.box(x, y, 0.002, 0.11, 0.068, 0.014, (u * 7 + v * 3) % 5 ? 'matte:#c9b993' : 'matte:#b3a27f')
        }
      wall(k, [pair0, back], [pair0, 0], base, (q) => top([pair0 + 0.1, q[1]]), chequer)
      pipe(k, pair0 + 0.12, base, 5.7, 0.08, black)
      const rough = 'gault:#bfae8a',
        window = sash({ cols: 2, rows: 2, jamb: rough }),
        glass = sash({ rows: 1, glass: 'enamel:#cfd4d2', jamb: rough })
      const over = (a: number, b: number, d: number, high: (q: Vec2) => number, xs: number[]) => wall(k, [b, d], [a, d], 2.2, high, rough, xs.map((x) => at(x, 3.8, 0.85, 1.15, window)))
      over(0, shop0, 8.28, () => 5.2, [1.6, 4.2])
      over(shop0, shop1, 7.88, () => 6.68, [1.3])
      // Sides of the higher lean-to behind the shop.
      const high = (q: Vec2) => rear[1].height([6.8, q[1]]) ?? 5.4
      wall(k, [shop0 + 0.02, 9.86], [shop0 + 0.02, 7.85], 2.5, high, rough)
      wall(k, [7.98, 7.85], [7.98, 9.86], 2.5, high, rough)
      over(pair0, w, 8.38, () => 5.3, [2.2, 6.8])
      otherWalls(k, p, [0, 2], top, rough)
      const [, , a, b] = r
      const range = (l: number, q: number, holes: Hole[]) => wall(k, [q, a[1] + ((b[1] - a[1]) * (w - q)) / w], [l, a[1] + ((b[1] - a[1]) * (w - l)) / w], base, (u) => Math.max(2, top([Math.min(q - 0.05, Math.max(l + 0.05, u[0])), u[1] - 0.05])), rough, holes)
      range(pair0, w, [1.2, 5.8].flatMap((x) => [at(x, base, 0.9, 2.02 - base, glass), at(x + 1.7, 0.95, 1.1, 1.05, window)]))
      range(shop0, shop1, [at(1.1, base, 0.9, 2.02 - base, glass)])
      range(-0.15, shop0, [at(1.4, base, 0.9, 2.02 - base, glass), at(3.4, 0.95, 1.1, 1.05, window)])
      stack(k, shop0 + 0.4, 4, 6.4, 8.7, 0.62, 1.7, 0, gault)
      stack(k, shop1 - 0.6, 4, 7, 9, 0.6, 1.1, 3, gault)
      stack(k, w - 0.45, 3.4, 6.2, 8.6, 0.6, 1, 2, chequer)
      stack(k, pair0 + 0.45, 3.4, 6.2, 8.3, 0.6, 1, 2, chequer)
    })
    return true
  },
}
export default model
