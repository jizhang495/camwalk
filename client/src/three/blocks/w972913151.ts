import type { Vec2 } from '../../geo'
import { backFront, buff, deck, flatsOverShops, over, plot, profile, ridged, side, tile, type Unit } from '../regional/fitzroyParts'
import { pitch } from '../regional/magdaleneRiver'
import { behindFitzroy, greggs, ryman } from './fitzroyNorthShops'
import type { BuildingDetail } from './types'

// 5 and 7 Fitzroy Street with flats 10 to 13 Fitzroy Lane, early 1980s, the
// same family as 19 to 29.
// https://www.geograph.org.uk/photo/8438685 (19 October 2026, from the west)
// https://www.geograph.org.uk/photo/3820996 (26 October 2013)
// https://www.geograph.org.uk/photo/4512671 (6 June 2015, east end)
// Greggs is on the photograph of 2026. The other fascia is blank. Roofs follow
// the 2022 lidar surface. The side towards Fitzroy Lane is an estimate.
const count = 3,
  eaves = 8.35,
  slope = 0.93,
  ridge: Vec2 = [5.2, 13.18],
  valley: Vec2 = [11, 7.3],
  back: Vec2 = [14.7, 7.3],
  top: Vec2 = [19.9, 12.5]
const blue = 'enamel:#1f4a86',
  red = 'enamel:#b5322c'

const model: BuildingDetail = {
  id: 'w972913151',
  name: '5–7 Fitzroy Street',
  view: [833.5, -298.9, 840, -308.7, 4.6],
  wall: buff,
  roof: tile,
  eaves,
  mass(k, site) {
    if (site.points.length !== 8) return false
    plot(k, site, 0, (p) => {
      const { w, ring, base } = p,
        half = w / 2
      const shops: Unit[] = [
        { l: 0.5, r: half - 0.25, goods: 'clear', trim: blue, clearDoor: true, door: [half - 1.6, 1.8] },
        { l: half + 0.25, r: w - 0.5, goods: 'clear', trim: red, clearDoor: true, door: [half + 1.6, 1.8] },
      ]
      flatsOverShops(k, p, { count, eaves, slope, shops })
      behindFitzroy(k, shops[0].l, shops[0].r, p.grade(half - 1.6), 3.5, greggs)
      behindFitzroy(k, shops[1].l, shops[1].r, p.grade(half + 1.6), 3.5, ryman)
      k.box((0.5 + half - 0.25) / 2, 3.18, -0.08, half - 0.75, 0.66, 0.1, blue)
      k.box((half + 0.25 + w - 0.5) / 2, 3.18, -0.08, half - 0.75, 0.66, 0.1, red)
      k.sign(2.2, 3.18, -0.02, 2.1, 0.42, 'GREGGS', 'transparent', '#f4f5f6', 0, {
        font: 'Arial,Helvetica,sans-serif',
        weight: 700,
        height: 0.78,
        border: false,
        tracking: 0.05,
        pixelsPerMetre: 240,
      })
      const rear = ring[4][1],
        low = 7.9
      ridged(k, 0, w, [0, eaves], ridge, valley, tile, { run: 1.5, at: 11.6 }, { run: 4.4 })
      ridged(k, 0, w - 1, back, top, [rear, low], tile, { run: 1.5, at: 11 }, { run: 4 })
      pitch(k, [over([0, valley[0]], 7.3), over([w, valley[0]], 7.3), over([w - 0.2, back[0]], 7.3), over([0, back[0]], 7.3)], deck)
      k.box(6, 7.76, -12.9, 1.8, 1, 1.4, 'metal:#a3a7a7')
      // West wall over the chapel, drawn from the back to the front.
      const len = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
      const long = len(ring[7], ring[0]),
        from = (d: number, h: number): Vec2 => [long - d, h]
      const cut = (e: Vec2, r: Vec2, h: number) => e[0] + ((r[0] - e[0]) * (h - e[1])) / (r[1] - e[1])
      const f0: Vec2 = [0, eaves],
        r1: Vec2 = [rear, low]
      profile(
        k,
        ring[7],
        ring[0],
        base,
        [
          [0, 5.6],
          from(rear, 5.6),
          from(rear, low),
          from(cut(r1, top, 11), 11),
          from(cut(back, top, 11), 11),
          from(back[0], 7.3),
          from(valley[0], 7.3),
          from(cut(valley, ridge, 11.6), 11.6),
          from(cut(f0, ridge, 11.6), 11.6),
          from(0, eaves),
        ],
        buff
      )
      // East side against the flat roof of the next shops.
      profile(k, ring[1], ring[2], base, [[0, eaves], [valley[0], 7.3], [len(ring[1], ring[2]), 7.3]], buff)
      profile(k, ring[2], ring[3], base, [[0, 7.3], [len(ring[2], ring[3]), low - 0.3]], buff)
      k.tri(over([w - 1, back[0]], 7.25), over([w - 1, rear], 7.25), over([w - 1, rear], low), buff)
      for (const [i, j] of [[3, 4], [4, 5]]) {
        profile(k, ring[i], ring[j], base, [[0, low], [len(ring[i], ring[j]), low]], buff)
        side(k, ring[i], ring[j], (l) => backFront(k, l, base + 0.3, low, { storey: 2.7, every: 3.2 }))
      }
      // Low lean-to at the corner of the lane.
      profile(k, ring[5], ring[6], base, [[0, 5.6], [len(ring[5], ring[6]), 4.2]], buff)
      profile(k, ring[6], ring[7], base, [[0, 4.2], [len(ring[6], ring[7]), 4.2]], buff)
      const c = ring[5],
        o: Vec2 = [ring[7][0], c[1]]
      pitch(k, [over(ring[7], 4.2), over(ring[6], 4.2), over(c, 5.6), over(o, 5.6)], tile)
      // The wall of the flats above it.
      profile(k, c, o, 5.5, [[0, low], [len(c, o), low]], buff)
      k.tri(over(ring[7], 4.1), over(o, 5.6), over(ring[7], 5.6), buff)
    })
    return true
  },
}
export default model
