import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { bush, flags, kerbside } from '../regional/castleEndGround'
import { brownTile, gutter } from '../regional/castleStreetHouses'
import { giles } from '../regional/castleStreetPlan'
import { plane, side, type Item } from '../regional/catharineParts'
import { lights, onFront, sill, verge, type Opening, type Site } from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// St Giles Court, 24 Castle Street, offices by Barber Casanovas Ruffles, 1987.
// Seen: the front with orange-brown frames on 6 April 2000 at
// http://www.cambridge2000.com/cambridge2000/html/0004/P4060544.html , the same
// front with red frames in 2016, https://www.geograph.org.uk/photo/5223147 , the
// frames in dark grey on 30 June 2021, https://www.geograph.org.uk/photo/6884111 , and
// the back from Castle Mound in May 2015, https://www.geograph.org.uk/photo/4502360
// Measured: the roof in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the lengths of wall between the bays, from the perspective of the
// front view, the rear wing beyond its glazed gable, dark frames at the back, which
// were red in 2015, and the depth of the planter, which is narrower here because the
// mapped pavement runs close to the wall.
const buff = coat('gault:#c7a878'),
  redBrick = coat('brick:#a05a44'),
  frame = '#3c4043',
  timber = '#41433f',
  sillStone = '#c9c0ad'
const { mid, set } = giles,
  half = 28.36,
  wing = { at: 10.5, half: 3.75, bay: 10.25 }

const pane = (at: number, w: number, low: number, top: number, split = 0.42): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.09,
  paint: (k: Kit, o: Opening) => {
    lights(k, o, { frame, parts: Math.max(1, Math.round(w / 1.05)), transom: low + (top - low) * split })
    sill(k, o, sillStone, 0.06, 0.09, 0.05)
  },
})

/** Canted timber windows on a brick bay, one above the other under a small glazed gable. */
function bays(k: Kit, s: Site, x: number, y: number) {
  const w = 3.6,
    d = 0.72,
    c = 0.7,
    ring: Vec2[] = [
      [x - w / 2, 0],
      [x - w / 2 + c, d],
      [x + w / 2 - c, d],
      [x + w / 2, 0],
    ]
  const foot = y + 0.35,
    top = y + 8.05
  const glazed = [
    [y + 1.0, y + 3.05],
    [y + 4.55, y + 6.6],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, b] = [ring[i], ring[i + 1]],
      n = Math.hypot(b[0] - a[0], b[1] - a[1])
    side(k, s, a, b, {
      tops: top,
      bands: [[99, buff]],
      base: foot,
      items: glazed.map(([low, high]) => ({
        from: 0.06,
        to: n - 0.06,
        low,
        top: high,
        deep: 0.07,
        paint: (kit: Kit, o: Opening) =>
          lights(kit, o, { frame, parts: i === 1 ? 2 : 1, transom: low + (high - low) * 0.42 }),
      })),
    })
    // Stone sills run round all three sides.
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      for (const [low, high] of glazed) {
        k.box(n / 2, low - 0.07, 0.03, n + 0.12, 0.13, 0.2, sillStone)
        k.box(n / 2, high + 0.05, 0.02, n + 0.04, 0.12, 0.1, frame)
      }
    })
  }
  // The bay corbels back to the wall over the planter.
  plane(k, s, buff, foot, ...ring.map(([u, v]): Point => [u, foot, v]))
  // Glazing up into the point: two tall lights in front and one on each cant.
  const front = d - 0.04,
    e = w / 2 - c,
    peak = top + 2.55,
    g = 'glass:#354153'
  const under = (u: number) => top + 0.22 + (2.15 - Math.abs(u)) * 1.08
  k.tri([x - e, top, front], [x + e, top, front], [x + e, under(e), front], g)
  k.tri([x - e, top, front], [x + e, under(e), front], [x - e, under(e), front], g)
  k.tri([x - e, under(e), front], [x + e, under(e), front], [x, under(0), front], g)
  for (const u of [-e + 0.05, 0, e - 0.05]) {
    const h = under(u) - top
    k.box(x + u, top + h / 2, front + 0.04, 0.1, h, 0.1, frame)
  }
  for (const v of [0.05, 1.02]) k.box(x, top + v, front + 0.04, 2 * e, 0.1, 0.1, frame)
  for (const t of [-1, 1]) {
    k.box(x + (t * e) / 2, (under(e) + under(0)) / 2, front + 0.05, 1.6, 0.11, 0.1, frame, 0, 0, -t * 0.824)
    const edge = x + t * 2.15,
      low = top + 0.35
    plane(k, s, brownTile, low, [edge, low, d + 0.35], [edge, low, -0.1], [x, peak + 0.12, -0.1], [x, peak + 0.12, d + 0.35]) // prettier-ignore
    // Light on the cant, seen from both sides through the glass.
    const p: Point = [x + t * e, top, front],
      q: Point = [x + (t * w) / 2, top, 0],
      r: Point = [q[0], under(w / 2), 0],
      v: Point = [p[0], under(e), front]
    if (t > 0) {
      k.tri(p, q, r, g)
      k.tri(p, r, v, g)
    } else {
      k.tri(q, p, v, g)
      k.tri(q, v, r, g)
    }
    k.rod(p[0], top + 0.05, front, q[0], top + 0.05, 0.02, 0.05, frame, 4)
    k.rod(v[0], v[1], v[2], r[0], r[1], 0.02, 0.05, frame, 4)
  }
  verge(k, [[x - 2.15, top + 0.36], [x, peak + 0.14], [x + 2.15, top + 0.36]], d + 0.36, timber, 0.24, 0.07) // prettier-ignore
}

function front(k: Kit, s: Site, y: number) {
  const eaves = y + 8.05,
    w = s.width
  const windows = [-5.3, -3.15, 3.15, 5.3].flatMap((d) => [
    pane(mid + d, 1.12, y + 1.0, y + 2.95),
    pane(mid + d, 1.12, y + 4.6, y + 6.6),
  ])
  const porch: Item = {
    from: mid - 0.85,
    to: mid + 0.85,
    low: y,
    top: y + 2.65,
    deep: 1.5,
    paint: (kit, o) => {
      lights(kit, { ...o, w: 1.7 }, { frame, parts: 2, transom: y + 2.2 })
      kit.box(mid + 0.35, y + 1.1, -1.42, 0.05, 0.5, 0.05, '#b9bcbc')
    },
  }
  side(k, s, [0, 0], [w, 0], { tops: eaves, bands: [[99, buff]], items: [...windows, porch] })
  for (const t of [-1, 1]) bays(k, s, mid + t * wing.bay, y)
  // Pilasters beside the entrance and at the inner edge of each wing.
  for (const t of [-1, 1]) {
    k.box(mid + t * 1.55, (y - 2 + y + 9) / 2, 0.12, 0.62, 11, 0.26, buff.tint)
    k.box(mid + t * (wing.at - wing.half + 0.15), (y - 2 + eaves + 0.6) / 2, 0.08, 0.42, 10.6, 0.18, buff.tint)
    k.cyl(mid + t * (wing.at - wing.half - 0.2), y + 3, 0.08, 0.05, 0.05, 10, gutter, 7)
  }
  // Round window, the number and the tall light in the gable of the entrance.
  k.cyl(mid, y + 5.3, 0.02, 0.55, 0.55, 0.04, 'glass:#354153', 20, Math.PI / 2)
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * 2 * Math.PI
    k.box(
      mid + 0.57 * Math.cos(a),
      y + 5.3 + 0.57 * Math.sin(a),
      0.06,
      0.2,
      0.09,
      0.1,
      frame,
      0,
      0,
      a + Math.PI / 2
    )
  }
  k.box(mid, y + 5.3, 0.06, 0.06, 1.1, 0.06, frame)
  k.box(mid, y + 5.3, 0.06, 1.1, 0.06, 0.06, frame)
  k.sign(mid, y + 3.15, 0.03, 0.6, 0.36, '24', 'transparent', '#f2f1ec', 0, { height: 0.9, border: false })
}

/** A tiled gable that runs back from a wall into the main slope. */
function crossGable(
  k: Kit,
  s: Site,
  x: number,
  half: number,
  eaves: number,
  peak: number,
  into: number,
  out: number,
  z: number,
  foot: number
) {
  // prettier-ignore
  const pitch = (peak - eaves) / half
  side(
    k,
    s,
    [x - half, z],
    [x + half, z],
    { tops: [[0, eaves], [half, peak], [2 * half, eaves]], bands: [[99, buff]], base: foot } // prettier-ignore
  )
  const over = 0.5,
    low = eaves - over * pitch
  for (const t of [-1, 1])
    plane(k, s, brownTile, low, [x + t * (half + over), low + 0.12, z + out], [x + t * (half + over), low + 0.12, z - 0.4], [x, peak + 0.12, z - into], [x, peak + 0.12, z + out]) // prettier-ignore
  verge(k, [[x - half - over, low + 0.12], [x, peak + 0.14], [x + half + over, low + 0.12]], z + out, timber, 0.32, 0.08) // prettier-ignore
  k.rod(x, peak + 0.14, z + out, x, peak + 0.14, z - into, 0.09, '#4c3a33', 6)
}

/** The tall light over the entrance, up into the point of its gable. */
function gableLight(k: Kit, y: number, g: string) {
  k.tri([mid - 0.75, y + 7.1, 0.03], [mid + 0.75, y + 7.1, 0.03], [mid + 0.75, y + 9.2, 0.03], g)
  k.tri([mid - 0.75, y + 7.1, 0.03], [mid + 0.75, y + 9.2, 0.03], [mid - 0.75, y + 9.2, 0.03], g)
  k.tri([mid - 0.75, y + 9.2, 0.03], [mid + 0.75, y + 9.2, 0.03], [mid, y + 10.1, 0.03], g)
  for (const u of [-0.75, 0, 0.75])
    k.box(mid + u, y + 8.15 + (u ? 0 : 0.4), 0.06, 0.09, u ? 2.1 : 2.95, 0.1, frame)
  for (const v of [7.12, 8.3]) k.box(mid, y + v, 0.06, 1.5, 0.09, 0.1, frame)
  for (const t of [-1, 1]) k.box(mid + t * 0.38, y + 9.65, 0.06, 1.18, 0.09, 0.1, frame, 0, 0, -t * 0.87)
}

function roofs(k: Kit, s: Site, y: number) {
  const eaves = y + 8.05,
    ridge = y + 12.5,
    dip = y + 10.7,
    w = s.width,
    deep = 14.6
  // Two ranges side by side, with a valley between them.
  const line: [z: number, h: number][] = [
    [set + 0.45, eaves - 0.42],
    [-4.6, ridge],
    [-7.35, dip],
    [-10.1, ridge],
    [-deep - 0.4, eaves - 0.42],
  ]
  const step = 1.95,
    inner = wing.at - wing.half
  const pitch = (ridge - line[0][1]) / (line[0][0] - line[1][0])
  // The eaves overhang only between the gables. Behind them the slope starts at the wall.
  for (const [from, to, out] of [
    [-0.2, mid - inner, -0.02],
    [mid - inner, mid - step, 0.45],
    [mid - step, mid + step, -0.02],
    [mid + step, mid + inner, 0.45],
    [mid + inner, w + 0.2, -0.02],
  ]) {
    const h = line[0][1] + (0.45 - out) * pitch
    plane(k, s, brownTile, h, [from, h, set + out], [to, h, set + out], [to, ridge, -4.6], [from, ridge, -4.6])
    if (out > 0) k.box((from + to) / 2, h, set + 0.52, to - from, 0.11, 0.12, gutter)
  }
  for (let i = 2; i < line.length; i++) {
    const [z, h] = line[i - 1],
      [v, g] = line[i]
    plane(k, s, brownTile, Math.min(h, g), [-0.2, h, z], [w + 0.2, h, z], [w + 0.2, g, v], [-0.2, g, v])
  }
  for (const z of [-4.6, -10.1]) k.rod(-0.2, ridge + 0.04, z, w + 0.2, ridge + 0.04, z, 0.09, '#4c3a33', 6)
  for (const t of [-1, 1])
    crossGable(k, s, mid + t * wing.at, wing.half, eaves + 0.5, y + 12.35, 4.1, 0.75, set, eaves - 0.02)
  crossGable(k, s, mid, 1.9, y + 8.6, y + 11, 3.2, 0.9, set, eaves - 0.02)
  const g = 'glass:#354153'
  k.at(0, 0, set, 0, () => gableLight(k, y, g))
  // Rooflights over the pairs of windows.
  const lean = Math.atan2(ridge - eaves + 0.42, 4.5)
  for (const d of [-5.1, -3.5, 3.5, 5.1])
    k.at(mid + d, eaves + 1.25, -1.72, 0, () => {
      k.box(0, 0.05, 0, 0.92, 0.08, 1.5, frame, lean)
      k.box(0, 0.1, 0.02, 0.76, 0.04, 1.32, 'glass:#52667a', lean)
    })
  // End walls under both ranges.
  const [, p1, , , , , p6] = s.ring
  const ends: [Vec2, Vec2][] = [
    [p6, [0, set]],
    [[w, set], p1],
  ]
  for (const [i, [a, b]] of ends.entries()) {
    const n = Math.hypot(b[0] - a[0], b[1] - a[1]),
      f = (z: number) => (i ? set - z : n + z - set)
    side(k, s, a, b, {
      tops: eaves,
      bands: [[99, buff]],
      items: [3, 6.2, 9.4, 12.4].flatMap((x) => [
        pane(f(-x), 1.1, y + 1.0, y + 2.9),
        pane(f(-x), 1.1, y + 4.6, y + 6.5),
      ]),
    })
    for (const [from, to] of [
      [0, -7.35],
      [-7.35, -deep],
    ]) {
      // prettier-ignore
      const m = from < -1 ? -10.1 : -4.6
      const [l, r] = i ? [f(from), f(to)] : [f(to), f(from)]
      const tops: Vec2[] = [
        [0, (i ? from : to) === -7.35 ? dip : eaves],
        [Math.abs(f(m) - l), ridge],
        [r - l, (i ? to : from) === -7.35 ? dip : eaves],
      ]
      const point = (u: number): Vec2 => [a[0] + ((b[0] - a[0]) * u) / n, a[1] + ((b[1] - a[1]) * u) / n]
      side(k, s, point(l), point(Math.min(n, r)), { tops, bands: [[99, buff]], base: eaves - 0.02 })
    }
  }
}

function rear(k: Kit, s: Site, y: number) {
  const [, p1, p2, p3, p4, p5, p6] = s.ring,
    eaves = y + 8.05
  const row = (n: number, w: number) => Array.from({ length: n }, (_, i) => ((i + 0.5) * w) / n)
  const long = (a: Vec2, b: Vec2, n: number, tops: number | Vec2[] = eaves) =>
    side(k, s, a, b, {
      tops,
      bands: [[99, buff]],
      items: row(n, Math.hypot(b[0] - a[0], b[1] - a[1])).flatMap((x) => [
        pane(x, 1.1, y + 1.4, y + 2.9),
        pane(x, 1.1, y + 4.7, y + 6.2),
      ]),
    })
  long(p1, p2, 2)
  long(p2, p3, 4)
  long(p4, p5, 3)
  long(p5, p6, 2)
  // Wing with a glazed gable towards the Mound and a longer roof beside it.
  const wide = p3[0] - p4[0],
    split = p4[0] + 7.4,
    z = p3[1],
    ridge = y + 12.2,
    m = (p4[0] + split) / 2,
    n = (split + p3[0]) / 2
  long(p3, p4, 5)
  k.at(p3[0], 0, z, Math.PI, () => {
    // Seen from behind, the glazed bay stands towards the right.
    const u = p3[0] - m
    k.box(u, y + 5.2, 0.2, 2.5, 8.6, 0.5, '#e9e6de')
    for (const v of [1.9, 4.1, 6.3]) {
      k.box(u, y + v + 0.6, 0.47, 2.3, 1.25, 0.06, 'glass:#354153')
      for (const t of [-1.15, -0.4, 0.4, 1.15]) k.box(u + t, y + v + 0.6, 0.5, 0.1, 1.4, 0.1, frame)
      for (const h of [0, 1.25]) k.box(u, y + v + h, 0.5, 2.4, 0.1, 0.1, frame)
    }
    k.tri([u - 1.25, y + 9.5, 0.44], [u + 1.25, y + 9.5, 0.44], [u, y + 11.1, 0.44], 'glass:#354153')
    for (const t of [-1, 1]) k.box(u + t * 0.62, y + 10.3, 0.48, 2.05, 0.1, 0.1, frame, 0, 0, -t * 0.91)
    for (const [from, to, top] of [[p3[0] - split, wide, ridge], [0, p3[0] - split, ridge - 0.6]]) // prettier-ignore
      side(k, s, [from, 0], [to, 0], { tops: [[0, eaves], [(to - from) / 2, top], [to - from, eaves]], bands: [[99, buff]], base: eaves - 0.02 }) // prettier-ignore
  })
  for (const [l, c, r, top] of [
    [p4[0], m, split, ridge],
    [split, n, p3[0], ridge - 0.6],
  ]) {
    const back = -11.2,
      e = eaves - 0.3
    plane(k, s, brownTile, e, [l - (l === split ? 0 : 0.35), e, z - 0.4], [l - (l === split ? 0 : 0.35), e, back], [c, top, back], [c, top, z - 0.4]) // prettier-ignore
    plane(k, s, brownTile, e, [r + (r === split ? 0 : 0.35), e, back], [r + (r === split ? 0 : 0.35), e, z - 0.4], [c, top, z - 0.4], [c, top, back]) // prettier-ignore
    k.rod(c, top + 0.04, z - 0.4, c, top + 0.04, back, 0.09, '#4c3a33', 6)
  }
}

/** Red brick planter, railings and the steps at the door. */
function forecourt(k: Kit, s: Site, y: number) {
  const depth = giles.out,
    w = s.width
  const iron = 'enamel:#20231f'
  for (const [from, to] of [
    [mid - 11.95, mid - 1.95],
    [mid + 1.95, mid + 11.95],
  ]) {
    const n = Math.round((to - from) / 1.6)
    for (let i = 0; i < n; i++) {
      const x = from + ((i + 0.5) * (to - from)) / n,
        g = s.grade(x, 0.5),
        top = Math.max(g + 0.35, y - 0.3)
      k.box(x, (top + g - 0.4) / 2, depth - 0.12, (to - from) / n + 0.02, top - g + 0.4, 0.24, redBrick.tint)
      k.box(x, top + 0.03, depth - 0.12, (to - from) / n + 0.02, 0.07, 0.28, '#7e4636')
      k.box(x, top - 0.08, (set + depth) / 2 - 0.1, (to - from) / n, 0.1, depth - set - 0.2, '#4c4034')
    }
  }
  for (const [from, to] of [
    [mid - 6.4, mid - 2],
    [mid + 2, mid + 6.4],
  ]) {
    const n = Math.round((to - from) / 0.13),
      base = y - 0.24
    for (let i = 0; i <= n; i++)
      k.box(from + ((to - from) * i) / n, base + 0.5, depth - 0.12, 0.018, 0.95, 0.018, iron)
    for (const v of [0.08, 0.96]) k.box((from + to) / 2, base + v, depth - 0.12, to - from, 0.045, 0.04, iron)
  }
  const g = s.grade(mid, 0.6),
    risers = Math.max(2, Math.round((y - g) / 0.17))
  for (let i = 0; i < risers; i++) {
    const top = g + ((i + 1) * (y - g)) / risers + 0.012, // clear of the threshold
      z = giles.steps - i * 0.24
    k.box(mid, (top + g - 0.3) / 2, z - 0.8, 1.7 + (z > -0.3 ? 1.37 : -0.03), top - g + 0.3, 1.6, '#9a978f')
  }
  for (const t of [-1, 1])
    k.rod(mid + t * 0.8, g + 1.0, 0.3, mid + t * 0.8, y + 0.95, -0.9, 0.022, '#5b5f60', 6)
}

export default {
  id: 'w127761108',
  name: 'St Giles Court',
  aliases: ['24 Castle Street'],
  view: [-255.4, -846.6, -248.4, -851.9, 5.5],
  wall: buff.tint,
  roof: brownTile.tint,
  mass: (k, b) => {
    if (b.points.length !== 8) return false
    onFront(k, b, 7, (s) => {
      // The ground floor is level. The street climbs three metres past it.
      const y = s.grade(mid, 0.6) + 1.0
      k.at(0, 0, set, 0, () => front(k, s, y))
      roofs(k, s, y)
      rear(k, s, y)
      forecourt(k, s, y)
    })
    if (k.scope === 'district') {
      kerbside(k, [b.points[7], b.points[0]], ['w148815865', 'w1426200051'], flags, 7)
      const [a, c] = [b.points[7], b.points[0]]
      terrain(k, () => {
        for (const [i, d] of [2.8, 5.4, 7.2, 20.8, 23.2, 25.6].entries()) {
          const t = d / half
          bush(k, a[0] + (c[0] - a[0]) * t + 0.05, a[1] + (c[1] - a[1]) * t, 0.3, d < 14 ? 0.7 : 1.7, 700 + i)
        }
      })
    }
    return true
  },
} satisfies BuildingDetail
