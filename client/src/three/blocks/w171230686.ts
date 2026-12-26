import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pipe, plot, type Plot } from '../regional/fitzroyParts'
import { cover, level, light, Roof, wall, type Hole } from '../regional/fitzroySouthParts'
import { strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 50 to 52 Eden Street: a plain gault house of two storeys whose front bends with the
// street, and a narrow one of three storeys before its line. Only outlines and heights are
// known, from the map and the 1 m survey. No photograph of these fronts was found, so doors,
// windows, sills and colours are estimates in the manner of the street.
const brick = 'gault:#9c8c6d',
  tall = 'gault:#a99870',
  white = 'enamel:#eeebe2',
  slate = 'slate:#8b8c90',
  soot = 'metal:#2b2d2e'

/** Sash of two panes over two in a white reveal, under a flat brick arch. */
const sash = (jamb: string) => (k: Kit, h: Hole) => {
  light({ cols: 2, rows: 2, paint: white, deep: 0.1, jamb: 'gault:#eae6da', sill: white, glass: 'glass:#38444d' })(k, h)
  const x = (h.l + h.r) / 2,
    y = (h.b + h.t) / 2
  k.box(x, y, -0.05, h.r - h.l - 0.1, 0.07, 0.07, white)
  k.box(x, h.b - 0.04, 0.03, h.r - h.l + 0.2, 0.08, 0.14, white)
  void jamb
}
const door = (paint: string) => (k: Kit, h: Hole) => {
  const x = (h.l + h.r) / 2,
    w = h.r - h.l
  light({ paint: white, deep: 0.14, jamb: 'gault:#eae6da', sill: 'stone:#a9a498', glass: paint })(k, { ...h, paint: undefined })
  k.box(x, h.b + 1, -0.09, w - 0.14, 2, 0.05, paint)
  for (const s of [-1, 1]) for (const [y, t] of [[0.5, 0.62], [1.38, 0.8]]) k.box(x + s * w * 0.2, h.b + y, -0.06, w * 0.27, t, 0.02, paint)
  k.box(x, h.b + 2.06, -0.06, w - 0.1, 0.08, 0.08, white)
  k.box(x, h.b + 2.26, -0.085, w - 0.16, 0.28, 0.03, 'glass:#4a565c')
  k.box(x, h.b - 0.05, 0.06, w + 0.2, 0.12, 0.36, 'stone:#a9a498')
}
const window = (x: number, b: number, h: number, w = 0.98): Hole => ({ l: x - w / 2, r: x + w / 2, b, t: b + h, paint: sash(brick) })

function stack(k: Kit, [s, d]: Vec2, from: number, top: number, pots: number) {
  k.box(s, (from + top) / 2, -d, 0.5, top - from, 0.45 + pots * 0.27, 'stock:#c5b898')
  k.box(s, top - 0.1, -d, 0.6, 0.16, 0.55 + pots * 0.27, 'stock:#b9ab8a')
  for (let i = 0; i < pots; i++) k.cyl(s, top + 0.2, -d + (i - (pots - 1) / 2) * 0.29, 0.09, 0.11, 0.44, 'matte:#b5623f', 8)
}

function paint(k: Kit, { ring, base, grade }: Plot) {
  // Corners from the south end of the tall front: 50 has 13 to 11 as its front.
  const n = ring.length,
    p = (i: number) => ring[(i - 13 + n) % n]
  const [a, b, c] = [p(10), p(11), p(12)]
  // 50, under one ridge along its bent front.
  const g = grade(-4)
  const rearLeft: Vec2 = [-8.6, 10.3],
    inside: Vec2 = [0.1, 9]
  const house = new Roof(
    [
      { a, b, h: 5.45, slope: 0.42, out: 0.14 },
      { a: b, b: c, h: 5.45, slope: 0.42, out: 0.14 },
      { a: c, b: inside, out: 0.02 },
      { a: inside, b: rearLeft, h: 5.35, slope: 0.42, out: 0.14 },
      { a: rearLeft, b: a, out: 0.06 },
    ],
    slate
  )
  const top = cover([house])
  const [w1, w2] = [Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(c[0] - b[0], c[1] - b[1])]
  wall(k, a, b, base, top, brick, [
    window(1.15, g + 0.75, 1.6),
    { l: 2.35, r: 3.27, b: g + 0.05, t: g + 2.45, paint: door('enamel:#33483f') },
    window(4.4, g + 0.75, 1.6),
    window(1.15, g + 3.35, 1.45),
    window(4.4, g + 3.35, 1.45),
  ])
  wall(k, b, c, base, top, brick, [window(w2 / 2, g + 0.75, 1.6), window(w2 / 2, g + 3.35, 1.45)])
  wall(k, rearLeft, a, base, top, brick)
  wall(k, inside, rearLeft, base, top, brick, [window(2, g + 3.3, 1.3), window(6, g + 3.3, 1.3), window(4, g + 0.9, 1.4, 1.3)])
  house.paint(k, soot, 'matte:#b5a999', 0.1)
  void w1
  // Low room in the corner behind it.
  const shed: [Vec2, Vec2, Vec2, Vec2] = [p(9), p(8), p(7), [-2.2, 10.1]]
  void shed
  const yard: Vec2[] = [[-2.5, 9.7], [0.85, 9.7], [0.92, 13.2], [-2.2, 13.6]]
  wall(k, yard[1], yard[2], base, 2.7, brick)
  wall(k, yard[2], yard[3], base, 2.7, brick, [window(1.6, 0.9, 1.2)])
  wall(k, yard[3], yard[0], base, 2.7, brick)
  level(k, yard, 2.7, 'metal:#83878a', 1)

  // 51 and 52: three storeys with their ridge along the street.
  const h = grade(2.5),
    w = 5.1,
    deep = 8.6
  const high = new Roof(
    [
      { a: [0, 0], b: [w, 0], h: 9.25, slope: 0.48, out: 0.16 },
      { a: [w, 0], b: [w, deep], out: 0.08 },
      { a: [w, deep], b: [0, deep], h: 9.25, slope: 0.48, out: 0.16 },
      { a: [0, deep], b: [0, 0], out: 0.08 },
    ],
    slate
  )
  const upper = cover([high])
  wall(k, [0, 0], [w, 0], base, upper, tall, [
    { l: 0.42, r: 1.36, b: h + 0.05, t: h + 2.5, paint: door('enamel:#5b2430') },
    window(3.4, h + 0.75, 1.7, 1.25),
    ...[1.25, 3.7].flatMap((x) => [window(x, h + 3.7, 1.65), window(x, h + 6.65, 1.45)]),
  ])
  wall(k, [w, 0], [w, deep], base, upper, tall, [window(4.3, h + 6.7, 1.3, 0.8)])
  wall(k, [w, deep], [0, deep], base, upper, tall, [window(1.3, h + 6.6, 1.35), window(3.7, h + 6.6, 1.35), window(3.7, h + 3.7, 1.5)])
  wall(k, [0, deep], [0, 0], base, upper, tall)
  high.paint(k, soot, 'matte:#b5a999', 0.1)
  for (const y of [3.35, 6.35]) k.box(w / 2, h + y, 0.03, w + 0.02, 0.14, 0.08, 'stone:#cfc6b2')
  stack(k, [0.28, 4.3], 10.4, 12.4, 4)
  stack(k, [-8.4, 6.4], 6.1, 7.9, 4)
  pipe(k, w - 0.12, base, 9.2)
  pipe(k, 0.12, base, 9.2)

  // The passage beside it: a wall with a boarded gate, and a low lean-to behind.
  const e = p(14)
  const m = grade(6.3)
  wall(k, [w, 0.25], [e[0], 0.25], base, m + 2.15, brick, [
    {
      l: 0.65,
      r: 1.6,
      b: m,
      t: m + 2,
      paint: (kit, q) => {
        kit.box((q.l + q.r) / 2, (q.b + q.t) / 2, -0.08, q.r - q.l, q.t - q.b, 0.05, 'plank:#4a5a50')
        for (const y of [0.4, 1.6]) kit.box((q.l + q.r) / 2, q.b + y, -0.045, q.r - q.l - 0.06, 0.1, 0.03, 'plank:#43524a')
      },
    },
  ])
  wall(k, [e[0], 0.45], [w, 0.45], base, m + 2.15, brick)
  strip(k, [w, m + 2.18, -0.35], [e[0], m + 2.18, -0.35], 0.08, 0.3, 'stone:#bdb5a5')
  const lean: Vec2[] = [[w, 4.2], [e[0] + 0.4, 4.2], [e[0] + 0.75, 8.4], [w, 8.4]]
  wall(k, lean[0], lean[1], base, 3, brick, [{ l: 0.5, r: 1.4, b: m + 0.05, t: m + 2.1, paint: door('enamel:#6a7a72') }])
  wall(k, lean[1], lean[2], base, 3, brick)
  wall(k, lean[2], lean[3], base, 3, brick)
  level(k, lean, 3, 'metal:#83878a', 1)
  // Rooms behind the tall house.
  const wing: Vec2[] = [[1.9, deep], [w, deep], [w, 11.7], [2.2, 11.7]]
  wall(k, wing[1], wing[2], base, 5.6, tall)
  wall(k, wing[2], wing[3], base, 5.6, tall, [window(1.4, h + 3.4, 1.3), window(1.4, h + 0.9, 1.4)])
  wall(k, wing[3], wing[0], base, 5.6, tall)
  level(k, wing, 5.6, 'metal:#83878a', 1)
}

const model: BuildingDetail = {
  id: 'w171230686',
  name: '50–52 Eden Street',
  view: [880.6, -231.5, 891.6, -237, 4.6],
  wall: 'stock:#c5b898',
  roof: 'slate:#8b8c90',
  eaves: 5.45,
  mass(k, site) {
    plot(k, site, 13, (p) => paint(k, p))
    return true
  },
}
export default model
