import { brown, dark, fill, front, rail, site } from '../regional/graftonParts'
import { flat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// Open parking on the roof of the former department store in the Grafton Centre.
// The shops below hide it from the street, where only the parapet and the lamps
// show, so the marking of the bays, the lamps and the stair are estimates.
// Outline from the map, level from the national survey. Its ramp side appears in
// https://www.geograph.org.uk/photo/6978349 (September 2021).
const deck = 11.75

export default {
  id: 'w93900112',
  name: 'Grafton Centre roof parking',
  partOf: 'w172147515',
  view: [1118, -199, 1118.5, -221.8, 12],
  mass(k, b) {
    const p = b.points
    if (p.length !== 21) return false
    const s = site(k, b)
    p.forEach((a, i) => {
      const c = p[(i + 1) % p.length]
      front(s, a, c, { brick: brown, base: 5, top: 12.85 }, (w) => {
        k.box(w / 2, 12.9, -0.12, w + 0.2, 0.12, 0.36, '#a79a84')
      })
      front(s, c, a, { brick: brown, base: deck, top: 12.85 })
    })
    fill(k, p, deck, flat('#5a5954'))
    k.at(1129, deck + 0.012, -272, 0.06, () => {
      for (const x of [-19, -8.2, 2.6, 15.6])
        for (let i = 0; i < 15; i++) k.box(x, 0.004, -34 + i * 2.5, 4.7, 0.012, 0.1, '#dcdcd6')
      k.at(-24, 0, -12, 0, () => rail(k, 6, 0, 0, 1))
    })
    for (const [x, z] of [
      [1115, -300],
      [1138, -302],
      [1118, -262],
      [1142, -262],
    ]) {
      k.cyl(x, deck + 2.6, z, 0.06, 0.09, 5.2, '#a9afb0', 8)
      k.box(x, deck + 5.2, z, 1.9, 0.07, 0.07, '#a9afb0')
      for (const e of [-1, 1]) k.box(x + e * 0.95, deck + 5.17, z, 0.5, 0.1, 0.24, '#c6cacb')
    }
    k.at(1147, 0, -318, 0.06, () => {
      k.box(0, deck + 1.4, 0, 3.6, 2.8, 5, brown.tint)
      k.box(0, deck + 2.86, 0, 3.9, 0.12, 5.3, dark)
      k.box(-1.83, deck + 1.1, 0, 0.06, 2.1, 1, '#5d302b')
    })
    return true
  },
} satisfies BuildingDetail
