import type { Kit } from '../kit'
import { guard } from '../regional/accordiaParts'
import { flight, railing } from '../regional/boathouseParts'
import { panel } from '../wallPanel'
import { clear, silver, charcoal } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { glazing } from './trinityCentreParts'

const plaster = '#efece2',
  oak = '#c49a70',
  steel = 'metal:#30343a'

// Hundven-Clements, February 2018, looking in both directions along the
// atrium. The cantilevered landings have dark strings and clear fronts.
// https://assets.scottbrownrigg.com/media/2897/159630000_n7.jpg?width=960
// https://assets.scottbrownrigg.com/media/2900/159630000_n14.jpg?width=960
function stair(k: Kit, x: number, low: number, high: number) {
  const mid = (low + high) / 2
  // Flight coordinates use positive depth into the building.
  flight(k, [x + 0.86, low, 17.74], [x + 0.86, mid, 14.33], 1.55, steel, plaster)
  flight(k, [x - 0.86, mid, 14.33], [x - 0.86, high, 17.74], 1.55, steel, plaster)
  for (const dir of [-1, 1]) {
    const u = x + dir * 1.623
    railing(k, [u, dir === 1 ? low : high, 17.74], [u, mid, 14.33], { tint: silver, bay: 1.76 })
  }
  k.box(x, mid - 0.113, -13.536, 3.32, 0.226, 1.99, steel)
  guard(k, x, mid, -12.58, 3.23, true)
  for (const dx of [-1.66, 1.66]) k.at(x + dx, mid, -13.51, Math.PI / 2, () => guard(k, 0, 0, 0, 1.88, true))
  for (const dx of [-1.21, 0, 1.21]) k.box(x + dx, mid - 0.231, -13.55, 0.051, 0.014, 1.526, 'light:#faefcf')
}

function reception(k: Kit, l: number, r: number, base: number, first: number, second: number) {
  const w = r - l,
    x = (l + r) / 2,
    floor = 1.181
  // The game compresses the podium. Keep the entry landing just above
  // it, then step down to the lower desk and the timber seating.
  k.box(x, base - 0.235, -3.774, w, 0.47, 8.074, 'castConcrete:#d6d2c5')
  k.box(x, floor - 0.263, -14.832, w, 0.526, 14.29, plaster)
  for (let i = 0; i < 3; i++) k.box(x, base - 0.147 - i * 0.098, -7.964 - i * 0.331, w, 0.098, 0.355, oak)
  for (let i = 0; i < 4; i++)
    k.box(r - 1.41, base - 0.099 - i * 0.074, -8.18 - i * 0.881, 2.807, 0.197, 0.898, oak)
  for (const dx of [-1.58, 0.978])
    railing(k, [x + dx, base, 7.293], [x + dx, floor, 9.19], { tint: silver, bay: 1.92 })
  k.box(l + 0.837, floor + 0.474, -11.23, 1.36, 0.948, 3.96, '#635345')
  k.box(l + 0.637, floor + 0.832, -11.23, 1.18, 0.462, 3.822, '#c4bfb5')
  k.box(l + 0.857, floor + 0.965, -9.22, 1.64, 0.13, 0.348, charcoal)
  k.box(x, 6.45, -22.03, w, 11.9, 0.132, plaster)
  for (const h of [floor, first, second]) {
    if (h > floor) k.box(x, h - 0.239, -19.721, w, 0.478, 4.53, steel)
    for (const dx of [-2.787, 2.787]) {
      k.box(x + dx, h + 1.147, -21.942, 1.087, 2.294, 0.122, 'metal:#97968e')
      k.box(x + dx, h + 1.341, -21.874, 0.14, 0.94, 0.021, charcoal)
      guard(k, x + dx, h, -17.485, w / 2 - 1.704, true)
    }
    stair(k, x, h, h === floor ? first : h === first ? second : 12.04)
  }
  k.box(x, 11.82, -19.721, w, 0.44, 4.53, steel)
  // Office partitions flank the stair. Opaque backing prevents any view
  // beyond the reception and its galleries.
  for (const side of [-1, 1]) {
    k.at(x + (side * w) / 2, 0, -12.173, (-side * Math.PI) / 2, () => {
      for (const [lo, hi] of [
        [floor, first],
        [first, second],
        [second, 12.21],
      ]) {
        k.at(-9.8, lo, 0, 0, () => glazing(k, 19.6, hi - lo, 12, 'glass:#57707b', charcoal))
        k.box(0, lo + 0.23, 0.05, 19.62, 0.46, 0.131, steel)
      }
    })
  }
  k.box(x, 12.244, -14.84, w, 0.17, 14.33, plaster)
  k.box(x, 12.249, -5.038, w, 0.16, 5.31, 'glass:#acc5d3')
  for (let i = 0; i < 5; i++) k.box(l + 0.747 + 1.62 * i, 12.124, -5.038, 0.09, 0.11, 5.31, silver)
  for (const dx of [-2.36, 0, 2.36])
    for (let i = 0; i < 4; i++) {
      const z = -5.672 - i * 2.491,
        drop = 1.105 + i * 0.43
      k.box(x + dx, 12.155 - drop / 2, z, 0.018, drop, 0.018, silver)
      k.cyl(x + dx, 11.66 - drop, z, 0.089, 0.089, 1.02, 'light:#fff2ce', 7)
    }
}

// Doorways remain shut. Only the recessed front and the atrium beyond
// the principal pair of doors have clear panes.
export function atrium(k: Kit, l: number, r: number, end: number, base: number, first: number, second: number) {
  const w = r - l,
    x = (l + r) / 2
  reception(k, l, r, base, first, second)
  k.at(x, base, -2.43, 0, () => {
    k.at(0, 0, -0.08, 0, () => glazedEntrance(k, 2.144, 2.453, silver, true, true))
    for (const s of [-1, 1]) {
      const wide = w / 2 - 1.072
      k.at(s === 1 ? 1.072 : -w / 2, 0, 0, 0, () => glazing(k, wide, 2.453, 2, clear, charcoal))
      k.at((s * w) / 2, 0, 1.215, (-s * Math.PI) / 2, () => {
        k.at(-1.215, 0, 0, 0, () => glazing(k, 2.43, second - base, 2, 'glass:#405363', charcoal))
      })
    }
    k.at(-w / 2, 2.453, 0, 0, () => glazing(k, w, second - base - 2.453, 5, clear, charcoal))
    k.box(0, first - base - 0.319, 0.025, w, 0.597, 0.185, steel)
    k.box(0, second - base - 0.103, 1.341, w, 0.207, 2.75, plaster)
  })
  const side = end - r
  k.at(r, base, -0.87, 0, () => {
    for (const u of [0, side / 2 + 1.146])
      k.at(u, 0, 0, 0, () => glazing(k, side / 2 - 1.146, first - base, 2, 'glass:#465961', charcoal))
    k.at(side / 2, 0, -0.08, 0, () => glazedEntrance(k, 2.292, first - base, silver, true))
    k.box(side / 2, first - base - 0.071, 0.484, side, 0.142, 1.176, plaster)
    k.box(side / 2, -0.514, 0.472, side, 1.028, 1.221, 'castConcrete:#d6d2c5')
    for (const u of [0, side]) k.box(u, (first - base) / 2, 0.427, 0.132, first - base, 0.903, charcoal)
  })
}
