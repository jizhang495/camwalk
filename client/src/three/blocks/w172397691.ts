import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  black,
  box,
  door,
  gault,
  gutter,
  hung,
  joinery,
  pierced,
  pipe,
  stack,
  type Face,
  type Hole,
} from '../regional/kingStreetSouth'
import { coat } from '../regional/homeFinish'
import { cover, strip } from '../regional/wallFrame'
import { elevation, mix, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Milton House, behind Jakenett's Almshouses on the edge of Christ's Pieces. A view along
// Pike's Walk of 22 February 2008 shows gault brick, a hipped slate roof and white sashes at
// the east end, and the bare north wall over the gate.
// https://www.geograph.org.uk/photo/709765
// No photograph shows the long front to the park. Its four bays are an estimate, and heights
// follow the 2022 surface.
const brick = 'stock:#dcd9c8',
  roof = coat('slate:#75787a'),
  eaves = 6.3,
  ridge = 8.05,
  over = 0.24
// Corners as seen from the park.
const a: Vec2 = [540.2, -347.2],
  b: Vec2 = [555, -345.6],
  c: Vec2 = [555.6, -351],
  d: Vec2 = [540.8, -352.6]

const lintel = (k: Kit, { x, sill, w, h }: Hole) =>
  k.box(x, sill + h + 0.13, 0.004, w + 0.3, 0.26, 0.016, 'stock:#ece6d2')

function front(k: Kit, { w, base, grade }: Face) {
  const xs = [-5.4, -1.8, 1.8, 5.4],
    entry = 1.8,
    holes = xs.flatMap((x): Hole[] => [
      ...(x === entry ? [] : [{ x, sill: 0.95, w: 0.96, h: 1.62 }]),
      { x, sill: 3.95, w: 0.96, h: 1.5 },
    ]),
    way: Hole = { x: entry, sill: base + 0.01, w: 0.96, h: grade(entry) + 2.2 - base }
  pierced(k, box(w, base, eaves), [...holes, way], brick)
  for (const o of holes) {
    hung(k, o, 3, 2)
    lintel(k, o)
  }
  lintel(k, way)
  door(k, entry, grade(entry), 0.96, grade(entry) + 2.2, black)
  gutter(k, w, eaves + 0.06)
  pipe(k, -w / 2 + 0.15, 0.06, eaves - 0.1)
  pipe(k, w / 2 - 0.15, 0.06, eaves - 0.1)
}
function east(k: Kit, { w, base }: Face) {
  const holes: Hole[] = [
    { x: 0.5, sill: 0.95, w: 0.94, h: 1.62 },
    { x: 0.5, sill: 3.95, w: 0.94, h: 1.5 },
  ]
  pierced(k, box(w, base, eaves), holes, brick)
  for (const o of holes) {
    hung(k, o, 2, 2)
    lintel(k, o)
  }
  gutter(k, w, eaves + 0.06)
}

export default {
  id: 'w172397691',
  name: 'Milton House',
  aliases: ['Milton House, Christ’s Pieces', "Milton House, Christ's Pieces"],
  view: [551.2, -335.4, 549.6, -346.3, 4],
  wall: brick,
  roof: 'slate:#75787a',
  mass(k, site) {
    elevation(k, site, a, b, (w, base, grade) => front(k, { w, base, grade }))
    elevation(k, site, b, c, (w, base, grade) => east(k, { w, base, grade }))
    elevation(k, site, c, d, (w, base) => {
      // Bare towards the yard, one stair window over the link.
      const o: Hole = { x: -w / 2 + 2.2, sill: 3.95, w: 0.8, h: 1.4 }
      pierced(k, box(w, base, eaves), [o], gault)
      hung(k, o, 2, 2)
      gutter(k, w, eaves + 0.06)
    })
    elevation(k, site, d, a, (w, base) =>
      pierced(
        k,
        [
          [-w / 2, base],
          [w / 2, base],
          [w / 2, eaves],
          [0, ridge],
          [-w / 2, eaves],
        ],
        [],
        gault
      )
    )
    // Gable to the west, hip to Pike's Walk.
    const long = 14.9,
      wide = 5.43,
      out = (p: Vec2, q: Vec2, n: number): Vec2 => {
        const l = Math.hypot(q[0] - p[0], q[1] - p[1])
        return [p[0] + ((p[0] - q[0]) * n) / l, p[1] + ((p[1] - q[1]) * n) / l]
      },
      put = ([x, z]: Vec2, y: number): Point => [x, y, z],
      drop = eaves - 0.05
    const [wa, wd] = [out(a, d, over), out(d, a, over)],
      [eb, ec] = [out(b, c, over), out(c, b, over)],
      [sb, nc] = [out(eb, a, over), out(ec, d, over)],
      west = put(mix(a, d, 0.5), ridge),
      hip = put(mix(mix(a, b, 1 - 2.7 / long), mix(d, c, 1 - 2.7 / long), 0.5), ridge)
    cover(k, [put(wa, drop), put(sb, drop), hip, west], roof)
    cover(k, [put(sb, drop), put(nc, drop), hip], roof)
    cover(k, [put(nc, drop), put(wd, drop), west, hip], roof)
    strip(k, west, hip, 0.1, 0.2, '#6b4f45')
    for (const p of [sb, nc]) strip(k, [p[0], drop + 0.03, p[1]], hip, 0.08, 0.16, 'metal:#7d858b')
    // Closed eaves.
    for (const [p, q, r, s] of [
      [a, b, sb, wa],
      [b, c, nc, sb],
      [c, d, wd, nc],
    ]) {
      k.tri(put(p, drop), put(s, drop), put(r, drop), joinery)
      k.tri(put(p, drop), put(r, drop), put(q, drop), joinery)
    }
    elevation(k, site, a, b, () => {
      stack(k, -long / 2 + 0.5, -wide / 2, 7.4, 9.5, 0.7, 1.2, 3, 'stock:#c2bfb0')
      stack(k, 1.2, -wide / 2, 7.6, 9.3, 1.1, 0.7, 3, 'stock:#c2bfb0')
    })
    return true
  },
} satisfies BuildingDetail
