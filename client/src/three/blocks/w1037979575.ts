import type { Vec2 } from '../../geo'
import { plot, shop } from '../regional/fitzroyParts'
import { band, brick, cover, deck, light, otherWalls, pier, piers, Roof, row, tile, wall, type Deck } from '../regional/fitzroySouthParts'
import { pitch } from '../regional/magdaleneRiver'
import { grapeTree } from './fitzSouthGrocers'
import type { BuildingDetail } from './types'

// 36 Fitzroy Street, 1980s: a plain brick front with a level top, small
// upright windows in pale surrounds and one wide shop. A tiled roof stands
// behind the flat part.
// https://www.geograph.org.uk/photo/1681986 (28 January 2010, west half)
// The east half repeats the west one as an estimate. The shop board is blank.
// Heights follow the 2019 survey, the rear is an estimate.
const topOut = 8.05,
  flat = 7.8,
  head = 3.4
const white = 'enamel:#e9e8e2',
  grey = 'enamel:#c3c6c4',
  dark = 'enamel:#33383c'

const model: BuildingDetail = {
  id: 'w1037979575',
  name: '36 Fitzroy Street',
  view: [937.5, -309.5, 938.1, -300.4, 4.4],
  wall: brick,
  roof: tile,
  eaves: topOut,
  roofRise: 1.6,
  mass(k, site) {
    if (site.points.length !== 5) return false
    plot(k, site, 1, (p) => {
      const { w, ring: r, base, grade } = p
      const roof = new Roof([
        { a: [0, 3.7], b: [14, 3.7], h: 7.75, slope: 0.74, out: 0.02, bare: true },
        { a: r[1], b: r[2], out: 0.02 },
        { a: [14, 8.7], b: [0, 8.7], h: 7.75, slope: 0.74, out: 0.02, bare: true },
        { a: r[4], b: r[0], out: 0.02 },
      ])
      const decks: Deck[] = [{ h: flat, ring: r }],
        top = cover([roof], decks)
      roof.paint(k)
      pitch(k, r.map(([s, d]) => [s, flat, -d]), deck)
      // Parapet on the front and back along both sides to the slope.
      const edge = (q: Vec2) => (q[1] < 3.9 ? topOut : top(q))
      const small = light({ paint: white, deep: 0.08, sill: band, rows: 2, stile: 0.055, bar: 0.04, glass: 'glass:#5a6a74' })
      const windows = [1.15, 2.15, 5.75, 6.75].map((x) => ({ l: x - 0.31, r: x + 0.31, b: 4.95, t: 6.2, paint: small }))
      wall(k, r[0], r[1], head, topOut, brick, windows, 'stone:#b9ad97')
      for (const h of windows) {
        k.box((h.l + h.r) / 2, h.t + 0.07, 0.015, 0.82, 0.13, 0.05, band)
        for (const s of [-1, 1]) k.box((h.l + h.r) / 2 + s * 0.36, (h.b + h.t) / 2, 0.012, 0.09, h.t - h.b, 0.045, band)
      }
      piers(k, [[0, 0.75], [w - 0.75, w]], base, head, brick, 0.55)
      for (const x of [0.37, w - 0.37]) {
        pier(k, x - 0.3, x + 0.3, base, topOut - 1.5, 0.1, 0, brick)
        k.box(x, topOut - 1.47, 0.06, 0.66, 0.07, 0.14, band)
      }
      shop(k, { l: 0.75, r: w - 0.75, goods: 'clear', clearDoor: true, trim: grey, door: [w / 2, 1.8] }, grade, head - 0.02, 5)
      grapeTree(k, p)
      k.box(w / 2, 3.08, -0.05, w - 1.5, 0.62, 0.14, dark)
      otherWalls(k, p, [0], edge, brick, undefined, {
        3: [
          { l: 2, r: 4.6, b: base + 0.25, t: 2.8, paint: light({ paint: 'grate:#7d8182', deep: 0.12, glass: 'enamel:#6b6f70' }) },
          ...row(2, 3, 2, 1.4, 5, 1.2, light({ cols: 2 })),
        ],
      })
      k.box(6, flat + 0.37, -14.5, 1.8, 0.8, 1.4, 'metal:#a7abab')
    })
    return true
  },
}
export default model
