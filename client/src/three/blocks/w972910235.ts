import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { backFront, black, over, plot, profile, rect, shop, side, sides } from '../regional/fitzroyParts'
import { pitch, plate } from '../regional/magdaleneRiver'
import { devices, exchange } from './fitzroyDisplays'
import { angel, behindFitzroy, specsavers } from './fitzroyNorthShops'
import type { BuildingDetail } from './types'

// 9 to 15 Fitzroy Street: two storeys of shops in a pale concrete frame.
// https://www.geograph.org.uk/photo/8159979 (25 August 2020, whole row)
// https://www.geograph.org.uk/photo/4825722 (8 December 2015, eastern bays)
// https://www.geograph.org.uk/photo/4512671 (6 June 2015, western bay)
// The board at No. 9 appears in both 2015 and 2020. No. 13 follows the
// 2020 photograph. Nos. 11 and 15 keep the board colours only.
// https://towncentre.app/cambridge/cex
const frame = 'plaster:#d6d1c6',
  shade = 'plaster:#c3bdb1',
  steel = 'metal:#596670'
const top = 8.2,
  band: Vec2 = [3.92, 4.72],
  coping = 7.42

/** Seven panes across and three high, with opening lights in the middle row. */
function curtain(k: Kit, l: number, r: number, seed: number) {
  const [low, high, n] = [band[1], coping, 7],
    each = (r - l) / n,
    rows = [low, low + 0.86, low + 1.84, high]
  if (seed === 0) k.box((l + r) / 2, (low + high) / 2, -0.19, r - l, high - low, 0.008, 'plateGlass:#a1b7be')
  else k.box((l + r) / 2, (low + high) / 2, -0.2, r - l, high - low, 0.04, 'glass:#5a7078')
  for (let i = 0; i <= n; i++)
    k.box(l + i * each, (low + high) / 2, -0.13, i % n ? 0.055 : 0.09, high - low, 0.12, steel)
  for (const y of rows) k.box((l + r) / 2, y, -0.13, r - l, 0.075, 0.13, steel)
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * each
    // Blinds behind a few of the upper panes.
    if ((i * 3 + seed) % 5 === 0)
      k.box(
        x,
        (rows[2] + high) / 2,
        seed === 0 ? -0.245 : -0.172,
        each - 0.06,
        high - rows[2] - 0.08,
        0.02,
        'glass:#a9b5b6'
      )
    if (i < 1 || i > 4) continue
    const [a, b] = [rows[1], rows[2]]
    for (const s of sides) {
      k.box(x + s * (each / 2 - 0.07), (a + b) / 2, -0.09, 0.06, b - a - 0.08, 0.08, steel)
      k.box(x, (a + b) / 2 + s * ((b - a) / 2 - 0.07), -0.09, each - 0.1, 0.06, 0.08, steel)
    }
  }
}

const model: BuildingDetail = {
  id: 'w972910235',
  name: '9–15 Fitzroy Street',
  view: [856.5, -299.2, 865.5, -310.2, 4.4],
  wall: frame,
  roof: 'metal:#8d8f8d',
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 6) return false
    plot(k, site, 0, ({ w, ring, base, grade }) => {
      const n = 4,
        u = w / n,
        pier = 0.29
      for (let i = 0; i <= n; i++) {
        const x = Math.min(w - pier, Math.max(pier, i * u))
        k.box(x, (base + top) / 2, -0.24, pier * 2, top - base, 0.56, frame)
      }
      k.box(w / 2, (band[0] + band[1]) / 2, -0.25, w - 0.1, band[1] - band[0], 0.5, frame)
      k.box(w / 2, band[1] + 0.03, -0.02, w - 0.1, 0.07, 0.14, shade)
      k.box(w / 2, (coping + top) / 2, -0.25, w - 0.1, top - coping, 0.5, frame)
      k.box(w / 2, top + 0.03, -0.2, w, 0.08, 0.56, shade)
      const boards = ['enamel:#b1282c', 'enamel:#26292d', 'enamel:#2c8a5b', 'enamel:#2a3036'],
        goods = [devices, 'clear', 'clear', 'home'] as const
      for (let i = 0; i < n; i++) {
        const [l, r] = [i * u + (i ? pier : pier * 2), (i + 1) * u - (i === n - 1 ? pier * 2 : pier)]
        curtain(k, l, r, i)
        const door = i === 3 ? l + 2.9 : i === 0 ? r - 1.2 : (l + r) / 2 + 0.6
        shop(
          k,
          { l, r, goods: goods[i], trim: i === 3 ? black : boards[i], door: [door, 1.9], clearDoor: i < 3 },
          grade,
          3.12,
          i * 3
        )
        if (i === 0) exchange(k, l, r, grade(door), 3.12, coping)
        if (i === 1 || i === 2) behindFitzroy(k, l, r, grade(door), 3.12, i === 1 ? angel : specsavers)
        k.box((l + r) / 2, 3.52, -0.12, r - l, 0.8, 0.22, boards[i])
        k.box((l + r) / 2, 3.14, 0, r - l, 0.05, 0.05, 'metal:#c3c7c6')
        for (const s of sides)
          k.rod((l + r) / 2 + s * 1.6, 3.95, 0.02, (l + r) / 2 + s * 1.6, 3.92, 0.34, 0.018, black, 5)
      }
      const lettering = { font: 'Arial, sans-serif', border: false, weight: 800, height: 0.84 }
      k.sign(2.56, 3.52, 0.002, 3.42, 0.369, 'ENTERTAINMENT', 'transparent', '#fff6ed', 0, lettering)
      k.sign(4.85, 3.52, 0.002, 0.88, 0.55, 'CeX', 'transparent', '#fff6ed', 0, lettering)
      k.sign(6.246, 3.52, 0.002, 1.69, 0.369, 'EXCHANGE', 'transparent', '#fff6ed', 0, lettering)
      // Raised paired green discs on the fascia between the two services.
      const optical = u * 2.5
      for (const s of sides)
        k.cyl(
          optical + s * 0.253,
          3.52,
          0.065 + s * 0.002,
          0.373,
          0.373,
          0.163,
          'enamel:#0c4630',
          20,
          Math.PI / 2
        )
      k.sign(optical, 3.52, 0.155, 1.131, 0.251, 'Specsavers', 'transparent', '#f5f3eb', 0, {
        ...lettering,
        weight: 500,
      })
      k.sign(optical - 2.199, 3.52, 0.009, 1.646, 0.234, 'Audiologists', 'transparent', '#f5f3eb', 0, {
        ...lettering,
        weight: 500,
      })
      k.sign(optical + 2.199, 3.52, 0.009, 1.646, 0.234, 'Opticians', 'transparent', '#f5f3eb', 0, {
        ...lettering,
        weight: 500,
      })
      pitch(
        k,
        ring.map((q) => over(q, top - 0.18)),
        'metal:#8d8f8d'
      )
      for (const [x, d, a, b, h] of [
        [7, 9, 3.4, 2.2, 1.3],
        [15, 12, 2.2, 1.6, 0.9],
        [23, 8, 2.6, 2.6, 1.1],
      ])
        k.box(x, top - 0.22 + h / 2, -d, a, h, b, 'metal:#a7abab')
      const len = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
      const brick = 'stock:#dccfb8'
      for (const i of [1, 2, 3, 4, 5]) {
        const [a, b] = [ring[i], ring[(i + 1) % 6]]
        profile(
          k,
          a,
          b,
          base,
          [
            [0, top],
            [len(a, b), top],
          ],
          brick,
          shade
        )
      }
      side(k, ring[4], ring[5], (l) => {
        backFront(k, l, base + 0.3, top, { storey: 3, paint: steel, every: 3.6 })
        plate(k, rect(0, base, l, base + 0.55), [], 'stone:#a9a294', 0.012)
      })
    })
    return true
  },
}
export default model
