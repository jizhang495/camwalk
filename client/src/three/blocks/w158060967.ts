import type { Kit } from '../kit'
import { pipe } from '../regional/parsonageParts'
import { stack } from '../regional/parkerParts'
import { elevation, masonry, opening, panel, type Opening } from './botolphMasonry'
import { bay, cill, entrance, garden, gault, gutter, light, pitch } from './brunswickCommon'
import type { BuildingDetail } from './types'

// The high stacks, box dormers and pierced friezes are clear from both ends
// in the 2012 conservation appraisal and the Friends' history (2024).
// https://www.greatercambridgeplanning.org/media/eryhzohw/riverside-and-stourbridge-common-conservation-area-appraisal.pdf#page=16
const h = 7.1,
  rise = 2.5,
  slate = 'slate:#73747a',
  stone = 'stone:#d5c29c'
const plots = [
  { side: -1, paint: '#202e48', dormer: 1.36, wall: 'stock:#beb69d' },
  { side: 1, paint: '#2a3538', dormer: 1.26, wall: 'stock:#cdc3a6' },
  { side: -1, paint: '#374741', dormer: 1.32, wall: gault },
  { side: -1, paint: '#656051', dormer: 1.29, wall: 'stock:#c1bba4' },
  { side: 1, paint: '#303033', dormer: 1.31, wall: 'stock:#c8bfa6' },
  { side: -1, paint: '#42484c', dormer: 1.44, wall: gault },
  { side: 1, paint: '#243043', dormer: 1.34, wall: 'stock:#c4baa2' },
]

// Box on the front slope. The cheek triangles carry their own upright courses.
function dormer(k: Kit, x: number, w: number, seed: number) {
  const y = 9.33
  k.at(x, 0, -0.94, 0, () => {
    const low = h + (0.94 * rise) / 4
    const o = opening(0, w - 0.23, low + 0.08, y - 0.13, 0.085)
    masonry(k, w, low - 0.06, y, '#d7d7d4', [o])
    light(k, o, seed, 2)
    for (const s of [-1, 1]) {
      const u = (s * w) / 2
      k.tri([u, low - 0.07, 0], [u, y, 0], [u, y, -2.76], slate, [
        [0, 0],
        [0, y - low],
        [2.76, y - low],
      ])
    }
    k.box(0, y, -1.36, w + 0.13, 0.105, 2.9, 'metal:#828488')
  })
}

export default {
  id: 'w158060967',
  name: 'North Terrace from Midsummer Common',
  view: [836, -585, 852, -577, 4.1],
  eaves: h,
  roofRise: rise,
  wall: gault,
  roof: slate,
  mass(k, b) {
    pitch(k, b, h, rise, gault, gault, slate)
    garden(k, b, h, 7, false)
    elevation(k, b, b.points[2], b.points[3], (w, base, grade) => {
      const span = w / plots.length
      for (const [i, p] of plots.entries()) {
        const centre = span * (i - 3)
        k.at(centre, 0, 0, 0, () => {
          const x = -0.92 * p.side,
            side = 1.65 * p.side
          const foot = grade(centre + side) + 0.16
          const entry = opening(side, 1.09, foot, 2.85, 0.215)
          const upper: Opening[] = [opening(x, 1.18, 4.03, 6.38), opening(side, 1.04, 4.03, 6.38)]
          masonry(k, span, base, h, p.wall, [...upper, entry])
          for (const o of upper) {
            light(k, o, i, i === 0 ? 2 : 1)
            cill(k, o)
            k.box(o.x, o.head + 0.104, 0.018, o.w + 0.17, 0.208, 0.085, i === 5 ? '#b99874' : stone)
          }
          entrance(k, entry, p.paint, base, 0.44)
          k.box(side, 2.995, 0.04, 1.37, 0.29, 0.112, stone)
          // The inset spandrel above the door and the row of small pierced
          // mouldings over the canted part.
          panel(k, side, 2.976, 0.105, 0.97, 0.071, '#a69374')
          bay(
            k,
            x,
            i === 6 ? 3.34 : 3.17,
            base,
            3.53,
            [[0.92, 2.89]],
            i === 3 ? 'stone:#ccc09f' : stone,
            i,
            true
          )
          dormer(k, i === 0 ? -0.13 : x * 0.45, p.dormer, i)
        })
      }
      gutter(k, 0, w, h)
      k.box(0, h - 0.3, 0.021, w, 0.175, 0.07, 'brick:#ab7c60')
      for (const u of [1, 3, 5, 6.95]) {
        const x = (u - 3.5) * span
        pipe(k, x, h - 0.06, base)
        stack(
          k,
          [x, -3.56],
          [0.81, 2.24],
          8.12,
          10.86,
          gault,
          ['#b28762', '#bd8967', '#d0ab86', '#9a694c', '#b58960'],
          0.41
        )
      }
    })
    return true
  },
} satisfies BuildingDetail
