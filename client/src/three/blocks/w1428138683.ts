import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flags, kerbside } from '../regional/castleEndGround'
import { gutter, slates, darkSlates } from '../regional/castleStreetHouses'
import { plane, side, soldiers, type Item } from '../regional/catharineParts'
import { eavesBoard, lights, onFront, sill, type Opening, type Site } from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 34a and 34b Castle Street, a small block of flats between nos 26 to 32 and the
// Castle Inn. Darker gault with red bricks on end, a dark timber window round the
// corner of a brick bay over the entrance, and an attic hung with slates.
// Seen: https://www.geograph.org.uk/photo/3969303 (15 March 2014) and
// https://www.geograph.org.uk/photo/2838483 (March 2012).
// Measured: roof in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the width of the bay and of the attic, and the back.
const brick = coat('gault:#a8946c'),
  red = coat('brick:#a4553c'),
  frame = '#2f2925'
const dark = (at: number, w: number, low: number, top: number, head = true): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.08,
  paint: (k: Kit, o: Opening) => {
    lights(k, o, { frame, parts: 1, transom: low + (top - low) * 0.45 })
    if (head) soldiers(k, o.x - w / 2 - 0.1, o.x + w / 2 + 0.1, top, red, { high: 0.24 })
    sill(k, o, '#b9ad94', 0.06)
  },
})

function flats(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(w / 2, 0.5),
    eaves = y + 8,
    ridge = y + 10.65,
    deep = 9,
    rear = y + 6.4,
    crown = -3.9,
    split = 3.3,
    out = 0.62,
    bands: [number, typeof brick][] = [[99, brick]]
  // The ground floor under the bay stands back behind the entrance.
  side(k, s, [0, 0], [w, 0], {
    tops: eaves,
    bands,
    items: [
      dark(1.5, 1.05, y + 0.95, y + 2.5),
      dark(1.5, 1.05, y + 3.6, y + 5.1),
      dark(1.5, 1.0, y + 6.15, y + 7.45),
      {
        from: split + 0.1,
        to: w - 0.12,
        top: y + 2.72,
        deep: 0.75,
        paint: (kit, o) => lights(kit, o, { frame, parts: 3, transom: y + 2.2 }),
      },
    ],
  })
  // Bay of two floors with the window wrapped round its corner.
  const corners: [Vec2, Vec2][] = [
    [
      [split, 0],
      [split, out],
    ],
    [
      [split, out],
      [w, out],
    ],
    [
      [w, out],
      [w, 0],
    ],
  ]
  const foot = y + 2.75
  for (const [i, [a, b]] of corners.entries()) {
    const n = Math.hypot(b[0] - a[0], b[1] - a[1])
    side(k, s, a, b, { tops: eaves, bands, base: foot }, () => {
      soldiers(k, 0, n, foot, red, { high: 0.24 })
      soldiers(k, 0, n, y + 5.55, red, { high: 0.24 })
      if (i === 2) return
      k.box(n / 2, y + 4.7, 0.03, n, 1.68, 0.06, 'glass:#354153')
      for (const v of [3.88, 4.62, 5.5])
        k.box(n / 2, y + v, 0.06, n + 0.08, v === 4.62 ? 0.08 : 0.13, 0.12, frame)
      const posts = i === 1 ? 3 : 1
      for (let j = 0; j <= posts; j++) k.box((j * n) / posts, y + 4.7, 0.06, 0.14, 1.7, 0.12, frame)
    })
  }
  plane(k, s, brick, foot, [split, foot, 0], [split, foot, out], [w, foot, out], [w, foot, 0])
  // Side walls and back.
  side(k, s, [0, -deep], [0, 0], { tops: [[0, rear], [deep + crown, ridge], [deep, eaves]], bands }) // prettier-ignore
  side(k, s, [w, 0], [w, -deep], { tops: [[0, eaves], [-crown, ridge], [deep, rear]], bands }) // prettier-ignore
  side(k, s, [w, -deep], [0, -deep], {
    tops: rear,
    bands,
    items: [1.6, 4.3].flatMap((x) => [dark(x, 1, y + 1, y + 2.4), dark(x, 1, y + 3.7, y + 5.1)]),
  })
  const e = eaves - 0.12
  plane(k, s, slates, e, [-0.08, e, 0.2], [split, e, 0.2], [split, ridge, crown], [-0.08, ridge, crown])
  plane(k, s, slates, e, [split, e, out + 0.2], [w + 0.05, e, out + 0.2], [w + 0.05, ridge, crown], [split, ridge, crown]) // prettier-ignore
  // Cheek between the two slopes, a little inside the plane of the bay
  const cheek = split + 0.012
  k.tri([cheek, e, 0.2], [cheek, e, out + 0.2], [cheek, ridge, crown], '#5b5f62')
  k.tri([cheek, e, out + 0.2], [cheek, e, 0.2], [cheek, ridge, crown], '#5b5f62')
  plane(k, s, slates, rear, [w + 0.05, rear - 0.1, -deep - 0.2], [-0.08, rear - 0.1, -deep - 0.2], [-0.08, ridge, crown], [w + 0.05, ridge, crown]) // prettier-ignore
  k.rod(-0.05, ridge + 0.03, crown, w, ridge + 0.03, crown, 0.09, '#5b5f62', 6)
  eavesBoard(k, [0, 0], [split, 0], eaves, { trim: gutter, out: 0.2, drop: 0.06 })
  eavesBoard(k, [split, out], [w, out], eaves, { trim: gutter, out: 0.2, drop: 0.06 })
  // Attic with one slope, hung with slates and glazed towards the street.
  const [l, r, z0, z1] = [2.5, w - 0.35, -0.75, crown - 1.6],
    low = y + 8.3,
    [front, high] = [y + 10.1, y + 11.75]
  const hung = (...p: Point[]) => plane(k, s, darkSlates, low, ...p)
  side(k, s, [l, z0], [r, z0], { tops: [[0, front], [r - l, high]], bands: [[99, darkSlates]], base: low, items: [dark(1.3, 1.5, y + 8.75, y + 9.95, false)] }) // prettier-ignore
  side(k, s, [l, z1], [l, z0], { tops: front, bands: [[99, darkSlates]], base: low })
  side(k, s, [r, z0], [r, z1], { tops: high, bands: [[99, darkSlates]], base: low })
  side(k, s, [r, z1], [l, z1], { tops: [[0, high], [r - l, front]], bands: [[99, darkSlates]], base: low }) // prettier-ignore
  hung([l - 0.15, front - 0.04, z0 + 0.2], [r + 0.1, high + 0.05, z0 + 0.2], [r + 0.1, high + 0.05, z1 - 0.15], [l - 0.15, front - 0.04, z1 - 0.15]) // prettier-ignore
  // Lean-to over the rest of the outline.
  const [q1, q2] = [s.ring[1], s.ring[2]],
    h = y + 2.8
  side(k, s, [w, -deep], q1, { tops: h, bands })
  side(k, s, q1, q2, { tops: h, bands })
  side(k, s, q2, [0, -deep], { tops: h, bands })
  plane(k, s, slates, h, [q1[0] + 0.1, h, q1[1] - 0.15], [q2[0] - 0.1, h, q2[1] - 0.15], [0, h + 0.8, -deep], [w, h + 0.8, -deep]) // prettier-ignore
  k.cyl(0.1, y + 4, 0.07, 0.05, 0.05, 8, gutter, 7)
}

export default {
  id: 'w1428138683',
  name: '34a and 34b Castle Street',
  partOf: 'w146204615',
  view: [-269.4, -868.4, -264.1, -873.7, 5],
  mass: (k, b) => {
    onFront(k, b, 3, (s) => flats(k, s))
    if (k.scope === 'district') kerbside(k, [b.points[3], b.points[0]], ['w1426200051'], flags, 7)
    return true
  },
} satisfies BuildingDetail
