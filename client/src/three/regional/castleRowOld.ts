import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, downpipe, side, type Item } from './catharineParts'
import { oldSash, roofOf } from './castleRowParts'
import { door, lights, sash, sill, stack, type Site } from './gwydirParts'
import { coat, dim, sheet, type Coat, type Point } from './homeFinish'

// The older cottages of Castle Row: no. 13 in gault brick with a new top storey, and
// nos 8 and 9, one red brick house on the bend.
// Seen: https://www.rightmove.co.uk/properties/89738928 (June 2026: both fronts to Castle
// Row and all the roofs), https://www.geograph.org.uk/photo/7796879 (27 April 2024).
// Measured: roofs of 8 and 9 in the Environment Agency survey of 11 December 2019. The top
// of no. 13 is newer than that survey, and its height is an estimate from the photographs.
// Estimates: every wall that faces a garden, and the front of no. 8.
const bricks = (c: Coat): [number, Coat][] => [[99, c]]
const old = coat('gault:#a3936f'),
  fresh = coat('gault:#cbb57f'),
  slates = coat('slate:#5d6468'),
  white = '#f1efe8',
  stone = '#e6e2d6'

export function no13(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(2.4, 0.6),
    [p0, p1] = s.ring,
    join = y + 5.72,
    e = y + 7.65,
    top = y + 8.95,
    m = -2.7,
    flat = -3.6,
    walls: [number, Coat][] = [
      [join, old],
      [99, fresh],
    ]
  const box: Item = {
    from: 1.62,
    to: 2.82,
    low: y + 0.86,
    top: y + 2.36,
    deep: 0.1,
    arch: 0.1,
    paint: (kit, o, own) => {
      sash(kit, o, { frame: white, lights: 3, rows: 2 })
      archBricks(kit, o, 0.1, own, 0.215)
      sill(kit, o, stone, 0.1, 0.09, 0.1)
      // Box of flowers on the sill.
      kit.box(o.x, o.low + 0.11, 0.12, 1.02, 0.19, 0.19, '#4d5a50')
      for (let i = 0; i < 9; i++) kit.ball(o.x - 0.44 + i * 0.11, o.low + 0.27 + (i % 3) * 0.03, 0.12 + (i % 2) * 0.04, 0.08, 0.09, 0.08, ['foliage:#5d7a43', '#c4576a', 'foliage:#6f8a4d', '#e2dfe4'][i % 4]) // prettier-ignore
    },
  }
  side(k, s, [0, 0], [w, 0], {
    tops: e,
    bands: walls,
    items: [
      box,
      oldSash(2.22, 1.12, y + 3.55, y + 4.95, { lights: 3, rows: 2, frame: white, sill: stone, rise: 0.1 }),
      {
        from: 3.42,
        to: 4.28,
        top: y + 2.34,
        deep: 0.12,
        arch: 0.09,
        paint: (kit, o, own) => {
          door(kit, { ...o, low: o.low + 0.012 }, { paint: '#a9b5a4', frame: white, over: 0.28, kind: 'glazed', step: '#b7b1a3' })
          archBricks(kit, o, 0.09, own, 0.215)
        },
      },
    ],
  }, (n) => {
    downpipe(k, n - 0.1, y, e - 0.1, 0.07, '#2a2c2e', 0.036)
    k.box(3.12, y + 1.62, 0.02, 0.2, 0.26, 0.03, '#34403a')
    k.box(3.12, y + 2.0, 0.06, 0.12, 0.2, 0.12, '#2b2d2e')
    k.box(n / 2, join, 0.004, n, 0.02, 0.012, '#b9ad8d')
  }) // prettier-ignore
  const end = (deep: number): Vec2[] => [
    [0, e],
    [-m, top],
    [-flat, top],
    [deep, top - 0.12],
  ]
  side(k, s, [w, 0], p0, { tops: end(-p0[1]), bands: walls })
  side(k, s, p0, p1, { tops: top - 0.12, bands: walls, items: [oldSash(1.5, 0.95, y + 3.6, y + 4.9, { frame: white }), oldSash(1.5, 1.0, y + 6.3, y + 7.6, { frame: white }), oldSash(3.3, 0.8, y + 3.6, y + 4.9, { frame: white })] }) // prettier-ignore
  const near = end(-p1[1]).map(([u, v]): Vec2 => [-p1[1] - u, v]).reverse() // prettier-ignore
  side(k, s, p1, [0, 0], { tops: near, bands: walls })
  const lay = roofOf(k, s, slates, e),
    o = 0.24,
    d = e - 0.03
  lay([-0.05, d, o], [w + 0.05, d, o], [w + 0.05, top, m], [-0.05, top, m])
  k.tri([-0.05, top + 0.01, m], [w + 0.05, top + 0.01, m], [w, top - 0.1, p0[1] - 0.08], '#7b7f81')
  k.tri([-0.05, top + 0.01, m], [w, top - 0.1, p0[1] - 0.08], [0, top - 0.1, p1[1] - 0.08], '#7b7f81')
  k.box(w / 2, top + 0.03, m, w + 0.1, 0.07, 0.16, '#8b8f92')
  k.box(w / 2, d + 0.0, o + 0.04, w + 0.1, 0.1, 0.11, '#2a2c2e')
  k.box(w / 2, d - 0.09, o / 2, w, 0.1, o, white)
  // Dormer with a slated gable and dark cheeks, and a rooflight beside it.
  const slope = (top - d) / (o - m),
    f = -0.55,
    base = d + (o - f) * slope,
    wide = 1.5,
    head = base + 0.98,
    tip = head + 0.42,
    x = 1.45
  for (const t of [-1, 1]) k.box(x + t * (wide / 2 - 0.04), (base + head) / 2, f - 0.85, 0.08, head - base + 0.1, 1.7, '#3b4043') // prettier-ignore
  lights(k, { x, w: wide - 0.16, low: base + 0.06, top: head, deep: -f + 0.02 }, { frame: white, parts: 2 })
  k.box(x, base + 0.02, f + 0.05, wide, 0.08, 0.14, '#2f3437')
  k.tri([x - wide / 2, head, f], [x + wide / 2, head, f], [x, tip, f], '#454a4d')
  for (const t of [-1, 1]) {
    const run = Math.hypot(wide / 2 + 0.14, tip - head + 0.08)
    k.box(x + (t * (wide / 2 + 0.12)) / 2, (head + tip) / 2 + 0.03, f - 0.8, run, 0.06, 1.95, '#5b6266', 0, 0, -t * Math.atan2(tip - head, wide / 2)) // prettier-ignore
    k.box(x + (t * (wide / 2 + 0.1)) / 2, (head + tip) / 2 - 0.01, f + 0.17, run, 0.14, 0.05, '#2b3033', 0, 0, -t * Math.atan2(tip - head, wide / 2)) // prettier-ignore
  }
  k.at(3.55, d + (o + 1.25) * slope, -1.25, 0, () => {
    const tilt = Math.atan(slope)
    k.box(0, 0.06, 0, 0.8, 0.09, 1.1, '#44474a', tilt)
    k.box(0, 0.11, 0.01, 0.64, 0.03, 0.92, 'glass:#5c6b78', tilt)
  })
  // Tall stack of the old house on its south-east wall.
  stack(k, { x: 0.25, z: -2.9, wide: 0.58, long: 1.5, low: join, top: y + 10.3, pots: 4, brick: old, clay: '#b3714f' })
}

const red = coat('brick:#a88672'),
  darkRed = coat('brick:#97604c'),
  bluish = '#4a4243'
/** Pale headers among the red bricks, as sheets a little proud of the wall. */
function speckle(k: Kit, w: number, low: number, high: number, holes: [number, number, number, number][], seed: number) {
  const rows = Math.floor((high - low) / 0.075)
  for (let j = 0; j < rows; j++)
    for (let i = 0; i * 0.225 < w - 0.3; i++) {
      const n = Math.sin(i * 12.9898 + j * 78.233 + seed) * 43758.5453,
        r = n - Math.floor(n)
      if (r > 0.22) continue
      const x = 0.12 + i * 0.225 + (j % 2) * 0.112,
        y = low + j * 0.075
      if (holes.some(([a, b, c, d]) => x > a - 0.16 && x < b + 0.05 && y > c - 0.2 && y < d + 0.24)) continue
      sheet(k, x, x + 0.1, y + 0.006, y + 0.067, 0.004, ['#c4ae94', '#8a5a4c', '#cdbb9f', '#7b625a', '#b98f76'][Math.floor(r * 22)])
    }
}
const redSash = (at: number, w: number, low: number, top: number): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.09,
  arch: 0.07,
  paint: (k, o) => {
    lights(k, o, { frame: white, parts: 1, transom: o.top - 0.4 })
    archBricks(k, o, 0.07, darkRed, 0.22, '#c0aa98')
    k.box(o.x, o.low - 0.06, 0.03, o.w + 0.24, 0.12, 0.17, bluish)
    for (let i = 0; i < 7; i++) k.box(o.x + ((i + 0.5) / 7 - 0.5) * (o.w + 0.24), o.low - 0.058, 0.035, (o.w + 0.24) / 7 - 0.012, 0.125, 0.172, dim('#5d5150', i % 2 ? 1 : 0.9)) // prettier-ignore
  },
})
const hole = (o: Item): [number, number, number, number] => [o.from, o.to, o.low ?? -99, o.top]

/** Nos 9 and 8: two halves of one house, parted on the line of its hip and valley. */
export function redHouse(k: Kit, s: Site, nine: boolean) {
  const w = s.width,
    y = s.grade(nine ? 4.5 : 3, 0.6),
    ring = s.ring,
    e = y + 5.6,
    top = y + 7.0,
    slate = coat('slate:#656b70'),
    lay = roofOf(k, s, slate, e),
    d = e - 0.04,
    o = 0.28
  const low = y - 0.4
  if (nine) {
    const items = [1.65, 2.95, 6.25, 7.55].flatMap((x) => [
      redSash(x, 0.64, y + 0.95, y + 2.35),
      redSash(x, 0.64, y + 3.6, y + 5.0),
    ])
    side(k, s, [0, 0], [w, 0], { tops: e, bands: bricks(red), items }, () => {
      speckle(k, w, low, e - 0.1, items.map(hole), 3)
      downpipe(k, 4.6, y, e - 0.1, 0.07, '#2a2c2e')
      for (const [x, up] of [[0.7, 2.7], [5.4, 0.35], [8.5, 0.35]]) k.box(x, y + up, 0.008, 0.22, 0.15, 0.02, '#7b5a4d') // prettier-ignore
    })
    const [p0, p1] = ring,
      m = -2.62
    side(k, s, p0, p1, { tops: e, bands: bricks(red), items: [redSash(1.1, 0.8, y + 3.6, y + 4.9), redSash(2.5, 0.8, y + 3.6, y + 4.9), { from: 1.0, to: 2.6, top: y + 2.2, deep: 0.1, paint: (kit, q) => lights(kit, q, { frame: white, parts: 2 }) }] }) // prettier-ignore
    side(k, s, p1, [0, 0], { tops: [[0, e], [-p1[1] + m, top], [-p1[1], e]], bands: bricks(red) }) // prettier-ignore
    const hip: Point = [6.46, top, m]
    lay([0, d, o], [w + o, d, o], hip, [0, top, m])
    lay([p0[0], d, p0[1] - o * 0.4], [p1[0] - 0.1, d, p1[1] - o], [0, top, m], hip)
    k.rod(0.1, top + 0.03, m, hip[0], top + 0.03, m, 0.085, '#7a5a4c', 6)
    k.rod(w + o, d + 0.04, o, hip[0], top + 0.03, m, 0.075, '#7a5a4c', 6)
    k.box(w / 2, d, o + 0.04, w + 0.5, 0.1, 0.11, '#2a2c2e')
    k.box(w / 2, d - 0.1, o / 2, w + 0.3, 0.1, o, white)
    stack(k, { x: 4.6, z: m, wide: 0.58, long: 1.1, low: top - 0.7, top: top + 1.15, pots: 3, brick: darkRed, across: true }) // prettier-ignore
  } else {
    const items = [1.75, 3.05].flatMap((x) => [
      redSash(x, 0.64, y + 0.95, y + 2.35),
      redSash(x, 0.64, y + 3.6, y + 5.0),
    ])
    const more = [redSash(6.9, 0.64, y + 0.95, y + 2.35), redSash(5.0, 0.64, y + 3.6, y + 5.0), redSash(6.9, 0.64, y + 3.6, y + 5.0)] // prettier-ignore
    const entry: Item = {
      from: 4.55,
      to: 5.45,
      top: y + 2.3,
      deep: 0.14,
      arch: 0.07,
      paint: (kit, q) => {
        door(kit, { ...q, low: q.low + 0.012 }, { paint: '#34463f', frame: white, over: 0.26, kind: 'panels', step: '#a9a397' })
        archBricks(kit, q, 0.07, darkRed, 0.22, '#c0aa98')
      },
    }
    const all = [...items, ...more, entry]
    side(k, s, [0, 0], [w, 0], { tops: e, bands: bricks(red), items: all }, () => {
      speckle(k, w, low, e - 0.1, all.map(hole), 7)
      downpipe(k, 5.95, y, e - 0.1, 0.07, '#2a2c2e')
    })
    const [p0, p1, p2] = ring,
      m = -2.85
    const n = Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
    side(k, s, p0, p1, { tops: [[0, e], [-m, top], [n, e]], bands: bricks(red), items: [redSash(2.9, 0.7, y + 3.6, y + 4.8)] }) // prettier-ignore
    side(k, s, p1, p2, { tops: e, bands: bricks(red), items: [redSash(1.0, 0.7, y + 3.6, y + 4.9), redSash(2.6, 0.7, y + 3.6, y + 4.9), redSash(2.6, 0.9, y + 0.95, y + 2.3)] }) // prettier-ignore
    const hip: Point = [2.61, top, m]
    lay([-o, d, o], [w + 0.1, d, o], [w + 0.1, top, m], hip)
    lay([p1[0] + 0.1, d, p1[1] - o], [p2[0], d, p2[1] - o * 0.4], hip, [w + 0.3, top, m])
    k.tri([w + 0.1, top, m], [w + 0.1, top - 0.02, m], [w + 0.3, top, m], '#5b6063')
    k.rod(hip[0], top + 0.03, m, w + 0.1, top + 0.03, m, 0.085, '#7a5a4c', 6)
    k.box(w / 2, d, o + 0.04, w + 0.4, 0.1, 0.11, '#2a2c2e')
    k.box(w / 2, d - 0.1, o / 2, w + 0.2, 0.1, o, white)
    stack(k, { x: 4.5, z: m, wide: 0.58, long: 1.1, low: top - 0.7, top: top + 1.15, pots: 3, brick: darkRed, across: true }) // prettier-ignore
  }
}
