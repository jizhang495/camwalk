import type { Vec2 } from '../../geo'
import { plot, rect, shop, side } from '../regional/fitzroyParts'
import { brick, cover, deck, facing, glazing, light, otherWalls, piers, Roof, row, soffit, tile, wall, type Deck } from '../regional/fitzroySouthParts'
import { pitch, plate } from '../regional/magdaleneRiver'
import { strip } from '../regional/wallFrame'
import { each, itech } from './fitzSouthRetail'
import type { BuildingDetail } from './types'

// 32 and 34 Fitzroy Street, 1980s: a tiled pent roof over two shop fronts, a
// band of dark timber windows with two glazed boxes, and a tiled roof with
// pale gutters.
// https://www.geograph.org.uk/photo/1681986 (28 January 2010, whole front)
// The divisions of the front follow that view. The shops have changed since,
// so the boards are blank. Heights follow the 2019 survey, the rear is an estimate.
const eave = 6.3,
  slope = 0.85,
  back = 1,
  flat = 7.05,
  head = 3.35,
  low = 3.72
const timber = 'enamel:#3b2a22',
  gutter = 'metal:#c9cdce',
  plum = 'enamel:#594b66',
  black = 'enamel:#22262a'

const model: BuildingDetail = {
  id: 'w1037979574',
  name: '32–34 Fitzroy Street',
  view: [926.5, -309, 928.3, -300.1, 4.4],
  wall: brick,
  roof: tile,
  eaves: eave,
  roofRise: 3.2,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 1, (p) => {
      const { w, ring: r, base, grade } = p
      const at = (i: number, j: number, d: number): Vec2 => {
        const t = d / r[j][1]
        return [r[i][0] + (r[j][0] - r[i][0]) * t, d]
      }
      const [el, er] = [at(0, 3, back), at(1, 2, back)]
      const roof = new Roof([
        { a: el, b: er, h: eave, slope, out: 0.42 },
        { a: r[1], b: r[2], out: 0.01 },
        { a: [20, 8.6], b: [0, 8.6], h: eave, slope, out: -0.05, bare: true },
        { a: r[3], b: r[0], out: 0.01 },
      ])
      const decks: Deck[] = [{ h: flat, ring: [at(0, 3, 4.8), at(1, 2, 4.8), r[2], r[3]] }]
      const top = cover([roof], decks)
      roof.paint(k, gutter)
      pitch(k, decks[0].ring.map(([s, d]) => [s, flat, -d]), deck)
      strip(k, [el[0], eave - 0.36, 0.42 - back], [er[0], eave - 0.36, 0.42 - back], 0.16, 0.14, gutter)

      // Pent roof over the shops, closed below and at both ends.
      const [f, h] = [-0.4, low - 0.4 * slope]
      pitch(k, [[0, h, -f], [w, h, -f], [er[0], low + back * slope, -back], [el[0], low + back * slope, -back]], tile)
      facing(k, [[0, h - 0.14, -f], [w, h - 0.14, -f], [w, h - 0.14, 0.3], [0, h - 0.14, 0.3]], soffit, -1)
      strip(k, [0, h - 0.03, -f], [w, h - 0.03, -f], 0.2, 0.12, gutter)
      for (const [x, y] of [[0, el[0]], [w, er[0]]])
        for (const flip of [false, true]) {
          const end: Vec2[] = flip ? [[x, f], [y, back]] : [[y, back], [x, f]]
          side(k, end[0], end[1], (q) => plate(k, flip ? [[0, h - 0.15], [q, h - 0.15], [q, low + back * slope], [0, h]] : [[0, h - 0.15], [q, h - 0.15], [q, h], [0, low + back * slope]], [], timber))
        }

      // Shop fronts between brick piers, the east one in dark painted timber.
      piers(k, [[0, 0.6], [4.9, 5.5], [11.55, w]], base, head + 0.1, brick, 0.5)
      k.box(w / 2, head + 0.12, -0.26, w, 0.3, 0.5, timber)
      shop(k, { l: 0.6, r: 4.9, goods: 'clear', clearDoor: true, trim: plum, door: [2.75, 1.1] }, grade, head - 0.02, 4)
      shop(k, { l: 5.5, r: 11.55, goods: 'clear', clearDoor: true, trim: black, door: [7, 1.6] }, grade, head - 0.02, 9)
      each(k, p)
      itech(k, p)
      k.box(2.75, 3.03, -0.06, 4.3, 0.55, 0.12, plum)
      k.box(8.52, 3.03, -0.06, 6.05, 0.55, 0.12, black)

      // Upper floor of timber lights, with two glazed boxes standing forward.
      const [y0, y1] = [4.52, 6.08]
      side(k, el, er, (q) => {
        plate(k, rect(0, y0 - 0.15, q, eave), [], timber)
        const bands: [number, number, number][] = [
          [0.25, 1.35, 3],
          [2.75, 5.5, 7],
          [6.3, 7.9, 4],
          [10.05, q - 0.2, 4],
        ]
        for (const [a, b, n] of bands)
          k.at(a, 0, 0.07, 0, () => glazing(k, b - a, [y0, y1], n, timber, { glass: 'glass:#65747b', bar: 0.09 }))
        for (let x = 5.6; x < 6.3; x += 0.14) k.box(x, (y0 + y1) / 2, 0.02, 0.11, y1 - y0, 0.05, 'matte:#4c3326')
        for (const [a, b] of [[1.4, 2.65], [8, 9.95]]) {
          k.box((a + b) / 2, (y0 + y1) / 2 + 0.03, 0.2, b - a, y1 - y0, 0.4, 'glass:#6f858d')
          for (const x of [a, b]) k.box(x, (y0 + y1) / 2 + 0.03, 0.38, 0.05, y1 - y0 + 0.06, 0.05, timber)
          for (const y of [y0, y1 + 0.06]) k.box((a + b) / 2, y, 0.21, b - a + 0.06, 0.07, 0.44, timber)
        }
        k.box(q / 2, y0 - 0.08, 0.09, q, 0.08, 0.2, timber)
      })

      otherWalls(k, p, [0], (q) => (q[1] < back + 0.02 ? head + 0.2 : top(q)), brick, undefined, {
        2: [
          ...row(2.4, 3.2, 3, 1.5, 4.6, 1.3, light({ cols: 2, paint: timber })),
          { l: 1.2, r: 3.4, b: base + 0.25, t: 2.7, paint: light({ paint: 'grate:#7d8182', deep: 0.12, glass: 'enamel:#6b6f70' }) },
        ],
      })
      k.box(6, flat + 0.37, -12.5, 1.8, 0.8, 1.4, 'metal:#a7abab')
    })
    return true
  },
}
export default model
