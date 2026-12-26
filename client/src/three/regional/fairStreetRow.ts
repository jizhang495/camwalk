import type { Feature } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { chalk, chimney, lead, plainLight, red, slates } from './earlStreetParts'
import { flatArch, houseSash } from './jesusLaneHouses'
import { brick, door, downpipe, onFront, wall } from './parkerParts'
import { slope } from './wesleyCourt'

// The modern terrace between Fair Street and Willow Walk, two storeys under one
// slate roof with hips. It stands on the ground of a garage of 1975.
// https://www.geograph.org.uk/photo/6815448 (23 April 2021) shows the front on
// Fair Street from the north: seven windows in a row, the fifth of them blind,
// and two white doors under flat lead hoods. It also shows the blank north wall
// at the corner, with the first window about seven metres along.
// The rest of the north front and the yard side are estimates. Eaves, ridges
// and three small stacks follow the 2022 height survey.
const gault = 'stock:#e3d6b6',
  arches = 'stock:#e8dcc0',
  sill = 'stone:#c9c0b0',
  dark = '#26272a'
const top = 5.75,
  high = 7.3
type Hole = Opening & { kind: 'sash' | 'blind' | 'door' }
const sash = (x: number, y: number, h = 1.55): Hole => ({ ...opening(x, 0.92, y, y + h, 0.11), kind: 'sash' })

/** Flat lead hood on shaped brackets, over a white frame. */
function hood(k: Kit, x: number, head: number) {
  k.box(x, head + 0.2, 0.36, 1.62, 0.07, 0.74, '#e9e7de')
  k.box(x, head + 0.25, 0.37, 1.7, 0.05, 0.8, 'matte:#8f9496')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.68, head + 0.02, 0.09, 0.09, 0.34, 0.18, '#f1efe8')
    k.box(x + s * 0.68, head + 0.09, 0.3, 0.08, 0.12, 0.36, '#f1efe8', 0.5)
    k.box(x + s * 0.6, (head - 2.1 + head) / 2 + 0.06, 0.035, 0.14, 2.2, 0.07, '#f1efe8')
  }
  k.box(x, head + 0.1, 0.03, 1.34, 0.14, 0.06, '#f1efe8')
}

export function fairStreetRow(k: Kit, site: Feature) {
  onFront(k, site, 4, (w, base, grade) => {
    const deep = 9.83,
      wide = 8.9,
      south = -20.29
    const paint = (o: Opening) => {
      const { kind } = o as Hole,
        blind = kind === 'blind'
      if (kind === 'door') {
        door(k, o, tint(o), { light: 0.32, bars: 1 })
        hood(k, o.x, o.head)
        k.box(o.x, o.sill - 0.09, 0.14, 1.2, 0.18, 0.32, sill)
        return
      }
      if (blind) k.box(o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, 0.02, 'stock:#d3c5a4')
      else houseSash(k, o, { columns: 3, rows: 2, sill, glass: 'glass:#3a4552' })
      if (blind) k.box(o.x, o.sill - 0.05, 0.03 - o.depth / 2, o.w + 0.16, 0.1, 0.14 + o.depth, sill)
      flatArch(k, o, 0.24, 0.1, arches, 0.008)
    }
    const colours = ['enamel:#e9e7de', 'enamel:#dfe2e0', 'enamel:#2d3b52', 'enamel:#33463b', 'enamel:#5a2f2e']
    let n = 0
    const tint = (o: Opening) => (o.sill < 0.9 ? colours[n++ % colours.length] : colours[0])

    // Fair Street, from its south end. The ground rises by 40 cm to the south.
    const bay = 2.9,
      at = (i: number) => 1.45 + bay * i
    const foot = (x: number, z: number) => grade(x, z) + 0.15
    const east: Hole[] = Array.from({ length: 7 }, (_, i): Hole[] => {
      const u = at(i),
        ground = foot(-0.4, south + u)
      const upper: Hole = i === 4 ? { ...sash(u, 3.6), kind: 'blind', depth: 0.09 } : sash(u, 3.6)
      const lower: Hole =
        i === 2 || i === 4 ? { ...opening(u, 1.02, ground, ground + 2.4, 0.14), kind: 'door' } : sash(u, 0.95, 1.65)
      return [upper, lower]
    }).flat()
    brick(k, [0, south], [0, 0], base, top, gault, east, paint)
    // Willow Walk: blank by the corner, then windows and paired doors.
    const north: Hole[] = [
      ...[7.2, 10.1, 13.1, 16.1, 19.1, 22.1, 25.1, 27.9].map((x) => sash(x, 3.6)),
      ...[7.2, 13.1, 16.1, 22.1, 27.9].map((x) => sash(x, 0.85, 1.65)),
      ...[10.1, 19.1, 25.1].map((x): Hole => {
        const ground = foot(x, 0.35)
        return { ...opening(x, 1.02, ground, ground + 2.4, 0.14), kind: 'door' }
      }),
    ]
    brick(k, [0, 0], [w, 0], base, top, gault, north, paint)
    const rear = (l: number, r: number) =>
      [l + (r - l) * 0.2, l + (r - l) * 0.5, l + (r - l) * 0.8].flatMap((x) => [
        opening(x, 0.9, 3.65, 5.05, 0.1),
        opening(x, 1, 1, 2.45, 0.1),
      ])
    const plain = (o: Opening) => plainLight(k, o)
    brick(k, [w, 0], [w, -deep], base, top, gault)
    brick(k, [w, -deep], [wide, -deep], base, top, gault, rear(0, w - wide), plain)
    brick(k, [wide, -deep], [wide, south], base, top, gault, rear(0, -south - deep), plain)
    brick(k, [wide, south], [0, south], base, top, gault, [opening(6.6, 0.9, 3.65, 5.05, 0.1)], plain)

    // One roof with hips at both ends and at the corner, and a valley in the yard.
    const o = 0.24,
      y = top - 0.02,
      e = wide / 2,
      m = -deep / 2
    const a: Point = [e, high, m],
      b: Point = [w - e, high, m],
      c: Point = [e, high, south + e]
    const ne: Point = [-o, y, o],
      nw: Point = [w + o, y, o],
      sw: Point = [w + o, y, -deep - o],
      inner: Point = [wide + o, y, -deep - o],
      se: Point = [wide + o, y, south - o],
      s: Point = [-o, y, south - o]
    slope(k, slates, ne, nw, b, a)
    slope(k, slates, nw, sw, b)
    slope(k, slates, sw, inner, a, b)
    slope(k, slates, inner, se, c, a)
    slope(k, slates, se, s, c)
    slope(k, slates, s, ne, a, c)
    for (const [p, q] of [
      [ne, a],
      [nw, b],
      [sw, b],
      [inner, a],
      [se, c],
      [s, c],
      [a, b],
      [a, c],
    ])
      k.rod(...p, ...q, 0.055, lead, 5)
    const ring: [number, number][] = [
      [0, 0],
      [w, 0],
      [w, -deep],
      [wide, -deep],
      [wide, south],
      [0, south],
    ]
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % 6]
      wall(k, p, q, (long) => {
        k.box(0, top - 0.09, 0.09, long + 0.2, 0.08, 0.2, '#e6e2d6')
        k.box(0, top - 0.04, 0.22, long + 0.3, 0.11, 0.11, dark)
      })
    })
    wall(k, [0, south], [0, 0], (long) => {
      for (const x of [0.25, 11.6]) downpipe(k, x - long / 2, 0, grade(-0.3, south + x), top - 0.1, dark)
    })
    wall(k, [0, 0], [w, 0], (long) => {
      for (const x of [0.3, 14.6, 28.9]) downpipe(k, x - long / 2, 0, grade(x, 0.3), top - 0.1, dark)
    })
    for (const x of [12.2, 20.2]) k.at(x, 0, m - 0.35, 0, () => chimney(k, 0, 0, [0.95, 0.5], 6.8, 8.1, [red, red], gault, 0.35))
    k.at(e + 0.35, 0, -7.6, 0, () => chimney(k, 0, 0, [0.5, 0.95], 6.8, 8.1, [red, red], gault, 0.35))
  })
  return true
}
