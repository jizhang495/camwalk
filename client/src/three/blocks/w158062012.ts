import type { Kit } from '../kit'
import { pipe, skylight } from '../regional/parsonageParts'
import { stack } from '../regional/parkerParts'
import { slope } from '../regional/wesleyCourt'
import { elevation, masonry, opening, sheet, type Opening, type Point } from './botolphMasonry'
import { bay, cill, entrance, garden, gault, gutter, light, pale, pitch } from './brunswickCommon'
import type { BuildingDetail } from './types'

// The second, taller terrace north of the passage on Brunswick Walk.
// Proportions from the west front in The History of Midsummer Common, p. 20.
// https://midsummercommon.org.uk/wp-content/uploads/2024/02/Midsummer-Common.pdf#page=20
const h = 11.7,
  rise = 2,
  slate = 'slate:#827f7d'
const fronts = [
  { bay: -10.65, door: -7.55, paint: '#eeeee6', stone: 'plaster:#ecebe2', arch: '#d5d1bd' },
  { bay: -2.72, door: -5.99, paint: '#171f24', stone: 'plaster:#ecece6', arch: '#d8d5c5' },
  { bay: 2.18, door: 5.46, paint: '#1c2529', stone: 'stone:#c3b89e', arch: '#817764' },
  { bay: 10.61, door: 7.07, paint: '#29382e', stone: 'stone:#cabea1', arch: '#827967' },
]

function crossGable(k: Kit, x: number, paint: string, edge: string) {
  const peak: Point = [x, h + rise, 0],
    inside: Point = [x, h + rise - 0.04, -4.55]
  k.tri([x - 2.6, h, 0], [x + 2.6, h, 0], peak, paint)
  for (const s of [-1, 1]) {
    slope(k, slate, peak, inside, [x + s * 2.6, h, 0])
    k.rod(x + s * 2.64, h - 0.04, 0.041, x, h + rise, 0.041, 0.092, edge, 5)
  }
}

// Dark wedge-shaped heads above the paired southern doors and end sash.
function arch(k: Kit, x: number, y: number, w: number) {
  const point = (i: number, high: number): Point => [
    x + (i / 7 - 0.5) * (w + 0.24 * high),
    y + 0.28 * high,
    0.136,
  ]
  for (let i = 0; i < 7; i++) {
    sheet(
      k,
      point(i, 0),
      point(i + 1, 0),
      point(i + 1, 1),
      point(i, 1),
      i === 3 ? '#776b57' : i % 2 ? '#514d45' : '#635e53'
    )
  }
}

export default {
  id: 'w158062012',
  name: 'Brunswick Walk gables from Butt Green',
  view: [797.915, -556.736, 821.809, -553.592, 5.8],
  wall: gault,
  roof: slate,
  eaves: h,
  roofRise: rise,
  mass(k, b) {
    pitch(k, b, h, rise, pale, gault, slate)
    garden(k, b, h, 4, true)
    elevation(k, b, b.points[2], b.points[3], (w, base, grade) => {
      fronts.forEach((p, i) => {
        const end = i === 0 || i === 3,
          dress = i < 2,
          x = p.bay
        const ground = grade(p.door)
        const entry = opening(p.door, 1.06, 1.28, 4.15, 0.235)
        const upper = opening(x, 1.15, end ? 9.1 : 8.88, end ? 11.38 : 10.5)
        const over = opening(p.door, 1.06, 8.88, 10.47)
        const stair = opening(p.door, 1.11, 5.06, 7.71)
        const sash = [upper, over, stair]
        const centre = w * ((i + 0.5) / 4 - 0.5)
        const openings: Opening[] = [{ ...entry, sill: ground }, ...sash].map((o) => ({
          ...o,
          x: o.x - centre,
        }))
        k.at(centre, 0, 0, 0, () => masonry(k, w / 4, base, h, i === 0 ? pale : gault, openings))
        for (const o of sash) {
          light(k, o, i, o === stair ? 1 : 2)
          cill(k, o)
          k.box(o.x, o.head + 0.11, 0.024, o.w + 0.29, 0.225, 0.092, p.arch)
        }
        if (end) {
          crossGable(k, x, i === 0 ? pale : gault, i === 0 ? '#e6e3d5' : '#584739')
          k.box(x, 12.47, 0.041, 0.38, 0.38, 0.102, p.arch, 0, 0, Math.PI / 4)
          if (!dress) arch(k, x, upper.head, upper.w)
        }
        entrance(k, entry, p.paint, base, 0.61, ground)
        k.box(p.door, 4.305, 0.055, 1.34, 0.31, 0.14, p.arch)
        if (!dress) arch(k, p.door, 4.16, entry.w)
        bay(
          k,
          x,
          3.18,
          base,
          8.51,
          [
            [0.29, 0.96],
            [1.84, 4.14],
            [5.07, 7.79],
          ],
          p.stone,
          i,
          dress
        )
      })
      gutter(k, 0, w - 10.4, h)
      for (const x of [-6.71, -0.2, 6.29]) pipe(k, x, h - 0.1, base)
      for (const x of [-11.91, -0.19, 11.92])
        stack(
          k,
          [x, -4.44],
          [0.79, 1.48],
          12.34,
          x === -0.19 ? 15.13 : 14.63,
          x < -10 ? pale : gault,
          ['#99785e', '#79583f', '#86634e'],
          0.48
        )
      for (const x of [2.82, 7.14]) skylight(k, x, 2.65, [0, h], [4.55, h + rise], 1.02, 0.76)
    })
    return true
  },
} satisfies BuildingDetail
