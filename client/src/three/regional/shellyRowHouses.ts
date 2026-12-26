import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { brickRun, brownTiles, buff, casement, edgeBrick, lead, oriel, roofOf } from './castleRowParts'
import { bush, cobble, kerbside, pave } from './castleEndGround'
import { downpipe, onLine, side, type Item } from './catharineParts'
import { lights, meet, onFront, stack, type Site } from './gwydirParts'
import type { Point } from './homeFinish'
import { stand } from './parkerFurniture'
import {
  bedHigh,
  beds,
  handrail,
  houses,
  leanFive,
  leanRing,
  long,
  railHigh,
  rails,
  type House,
} from './shellyPlan'
import { brick, feet, french, gable, lit, passage, pierBay, plum, porch, red, saddle, saddleRoof, upper, type Saddle } from './shellyParts' // prettier-ignore
import { yawOf } from '../streetPlan'

// 1 to 7 and 26 to 29 Shelly Row, 1 and 2 Albion Row and Albion Yard, brick houses and
// flats of the early 1990s round a yard, with their planting beds.
// Seen: https://www.rightmove.co.uk/properties/165352316 (No. 6, reduced 19 May 2026: the
// fronts of 5, 6 and 7, the rear of 6, and a plan of the row with its bays and beds), and
// https://www.guildproperty.co.uk/properties/3595062 (2 Albion Row: both fronts on Albion
// Row and the yard side of the flats; no date on the page).
// Measured: ridges in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the windows of 1 to 4, after 5 to 7 in mirror pairs as the plan has them; the
// street front of 26 to 29; the doors and windows on the yard below the galleries.

/** One house of the terrace, or 2 Albion Row. */
export function rowHouse(k: Kit, b: Feature) {
  const h = houses[b.id]
  onLine(k, b, ...h.front, (s) => paint(k, s, b.id, h))
}
function paint(k: Kit, s: Site, id: string, h: House) {
  const w = s.width,
    y = s.grade(w / 2, 0.8),
    C = s.local(h.rear[0]),
    D = s.local(h.rear[1]),
    o: Saddle = { ring: [[0, 0], [w, 0], C, D], top: h.ridge - foundationLevel(s.site), cope: h.cope }, // prettier-ignore
    { eaves: e, height, left, right } = saddle(o),
    at = (d: number) => (h.left ? d : w - d),
    six = id === 'w130065911',
    five = id === 'w130065918',
    albion = id === 'w192260764'
  const front: Item[] = [
    casement(at(5.35), albion ? 1.1 : 1.0, y + 0.95, y + 2.12, 2),
    casement(at(2.85), 0.52, y + 1.5, y + 2.12, 1),
    porch(at(3.95), 0.95, y + 2.22, h.door),
    five ? upper(at(1.35), 1.5, e - 1.6, e - 0.32, 2) : upper(at(1.7), 1.2, e - 1.6, e - 0.32, 2),
    six || albion ? upper(at(5.4), 0.95, e - 1.2, e - 0.38, 2) : upper(at(5.3), 0.95, e - 1.45, e - 0.32, 2),
  ]
  if (h.passage) front.push(passage(w - 0.85, 0.95, y + 2.22))
  side(k, s, [0, 0], [w, 0], { tops: e, bands: brick, items: front }, () => {
    feet(k, [[0.12, e], [w - 0.12, e]]) // prettier-ignore
    pierBay(k, at(0), h.left ? 1 : -1, s.grade(at(1), 0.4) - 0.12, y + 0.78, y + 2.2, { out: h.out, free: h.free })
    if (h.cope && !h.free) downpipe(k, h.cope.includes('right') ? w - 0.1 : 0.1, y - 0.2, e - 0.3)
    if (albion) downpipe(k, w - 0.1, y - 0.2, e - 0.3)
    if (id === 'w130065920') for (const t of [-1, 1]) {
      // Handrail beside the step of No. 7.
      const x = at(handrail.x) + t * handrail.half,
        g = s.grade(x, 0.4)
      for (const z of [0.05, handrail.out]) k.rod(x, g - 0.05, z, x, g + 0.92, z, 0.02, '#34393c', 6)
      k.rod(x, g + 0.92, 0.02, x, g + 0.88, handrail.out + 0.03, 0.022, '#34393c', 6)
    }
    // Lamp or bell beside the door.
    k.box(at(3.95 - 0.66), y + 1.55, 0.02, 0.08, 0.14, 0.05, '#e4e1d8')
  }) // prettier-ignore
  gable(k, s, [w, 0], C, right, !!h.cope?.includes('right'))
  gable(k, s, D, [0, 0], left, !!h.cope?.includes('left'))
  // Garden side. The kitchen wing takes one half, and glazed doors the other.
  const n = Math.hypot(D[0] - C[0], D[1] - C[1]),
    r = s.grade((C[0] + D[0]) / 2, (C[1] + D[1]) / 2 - 0.8),
    first = h.left,
    rear = (d: number) => (first ? n - d : d),
    tops: Vec2[] = [[0, height(C[1])], [n, height(D[1])]], // prettier-ignore
    q = Math.min(tops[0][1], tops[1][1])
  side(k, s, C, D, {
    tops,
    bands: brick,
    items: [
      french(rear(1.7), 1.7, r + 2.1),
      ...(albion ? [] : [upper(rear(1.6), 1.25, q - 1.5, q - 0.35, 2)]),
      upper(rear(albion ? 3.0 : 3.5), 0.55, q - 1.5, q - 0.35, 1),
      upper(rear(n - 1.6), albion ? 1.2 : 0.95, q - (albion ? 1.55 : 1.2), q - 0.35, 2),
    ],
  }, () => {
    feet(k, tops)
    downpipe(k, rear(0.15), r - 0.2, q - 0.3)
    if (albion) oriel(k, rear(1.5), q - 1.55, q - 0.35, 1.1, 0.34)
  }) // prettier-ignore
  const ring = five ? leanFive : leanRing(h)
  if (ring) leanTo(k, s, ring.map(s.local), r, albion)
  saddleRoof(k, s, o)
  if (h.stack) {
    const x = (h.stack === 'left' ? 0 : w) + (h.free ? (h.stack === 'left' ? 0.36 : -0.36) : 0)
    stack(k, { x: x + (h.stack === 'left' ? D[0] : C[0] - w) * 0.47, z: -3.85, wide: 0.6, long: 0.92, low: o.top - 0.8, top: o.top + 0.95, pots: 2, brick: buff, clay: red }) // prettier-ignore
  }
  if (six || albion) k.cyl(w * (six ? 0.18 : 0.42), o.top - 0.35, -3.2, 0.06, 0.07, 0.75, '#3a3634', 8)
}
/** Tiled room behind a kitchen, or the garage of 2 Albion Row. */
function leanTo(k: Kit, s: Site, [a, b, c, d]: Vec2[], y: number, garage: boolean) {
  const eave = y + 2.3,
    join = y + 3.55,
    n = Math.hypot(c[0] - b[0], c[1] - b[1])
  const items: Item[] = garage
    ? [{
        from: 0.42,
        to: n - 0.36,
        top: y + 2.05,
        deep: 0.1,
        paint: (kit, o) => {
          kit.box(o.x, (o.low + o.top) / 2, -0.07, o.w, o.top - o.low, 0.05, '#1f1d1d')
          for (let i = 1; i < 5; i++) kit.box(o.x - o.w / 2 + (i * o.w) / 5, (o.low + o.top) / 2, -0.042, 0.025, o.top - o.low, 0.01, '#0f0e0e') // prettier-ignore
          kit.box(o.x + 0.1, o.low + 0.95, -0.02, 0.14, 0.05, 0.05, '#c9c7c0')
        },
      }]
    : [french(n / 2, 1.9, y + 2.08, 3)] // prettier-ignore
  side(k, s, b, c, { tops: eave, bands: brick, items }, () => feet(k, [[0, eave], [n, eave]], 0.22, 0.5)) // prettier-ignore
  const cheek = (p: Vec2, q: Vec2, up: boolean) => {
    const m = Math.hypot(q[0] - p[0], q[1] - p[1])
    side(k, s, p, q, { tops: up ? [[0, join], [m, eave]] : [[0, eave], [m, join]], bands: brick }) // prettier-ignore
  }
  cheek(a, b, true)
  cheek(c, d, false)
  // Tiles run a little past the walls.
  const grow = (p: Vec2, q: Vec2, by: number): Vec2 => {
    const m = Math.hypot(q[0] - p[0], q[1] - p[1])
    return [q[0] + ((q[0] - p[0]) * by) / m, q[1] + ((q[1] - p[1]) * by) / m]
  }
  const lay = roofOf(k, s, brownTiles, eave),
    deep = Math.hypot(b[0] - a[0], b[1] - a[1]),
    low = eave - ((join - eave) * 0.22) / deep + 0.03,
    B = grow(a, grow(c, b, 0.06), 0.22),
    C = grow(d, grow(b, c, 0.06), 0.22),
    A = grow(d, a, 0.06),
    E = grow(a, d, 0.06)
  const p = (v: Vec2, h: number): Point => [v[0], h, v[1]]
  lay(p(B, low), p(C, low), p(E, join + 0.03), p(A, join + 0.03))
  const yaw = Math.atan2(a[1] - d[1], d[0] - a[0])
  k.at((a[0] + d[0]) / 2, 0, (a[1] + d[1]) / 2, yaw, () => k.box(0, join + 0.07, 0.03, Math.hypot(d[0] - a[0], d[1] - a[1]) + 0.1, 0.12, 0.06, lead)) // prettier-ignore
}

/** First-floor way behind a railing, under the edge of the roof. XL to XR along the front, seen from behind. */
function gallery(
  k: Kit,
  s: Site,
  xl: number,
  xr: number,
  line: number,
  y: number,
  o: Saddle,
  shift: [number, number] = [0, 0]
) {
  // prettier-ignore
  const { height } = saddle(o),
    deck = y + 2.6,
    back = line + 1.2,
    w = xr - xl,
    n = Math.max(1, Math.round(w / 4.3))
  const low: Item[] = [],
    high: Item[] = []
  for (let i = 0; i < n; i++) {
    const c = ((i + 0.5) * w) / n
    low.push(french(c - 0.95, 1.5, y + 2.08), casement(c + 1.0, 1.0, y + 0.95, y + 2.08, 2))
    high.push(
      { ...french(c - 1.2, 0.95, deck + 2.02, 1), low: deck + 0.05 },
      casement(c + 0.75, 1.3, deck + 0.75, deck + 1.98, 2)
    )
  }
  side(k, s, [xr, line], [xl, line], { tops: deck - 0.1, bands: brick, items: low })
  side(k, s, [xr + shift[1], back], [xl + shift[0], back], {
    tops: height(back),
    base: deck,
    bands: brick,
    items: high,
  })
  const under = height(line) - 0.12
  k.at(xr, 0, line, Math.PI, () => {
    k.box(w / 2, deck - 0.02, -0.59, w - 0.03, 0.18, 1.26, plum)
    k.box(w / 2, under, 0, w - 0.03, 0.16, 0.12, plum)
    const posts = Math.max(2, Math.round(w / 2.5))
    for (let i = 0; i <= posts; i++) k.box(0.08 + ((w - 0.16) * i) / posts, (deck + under) / 2, -0.03, 0.12, under - deck, 0.12, plum) // prettier-ignore
    for (const h of [0.14, 1.02]) k.box(w / 2, deck + h, 0, w, 0.05, 0.06, plum)
    const bars = Math.round(w / 0.125)
    for (let i = 1; i < bars; i++) k.box((i * w) / bars, deck + 0.58, 0, 0.022, 0.86, 0.022, plum)
    feet(k, [[0.05, height(line)], [w - 0.05, height(line)]], 0.24, o.rear) // prettier-ignore
    // Boards below the tiles over the way.
    const a: Point = [0, height(line) - 0.1, 0.05],
      b: Point = [w, height(line) - 0.1, 0.05],
      c: Point = [w - shift[0], height(back) - 0.1, -1.2],
      d: Point = [-shift[1], height(back) - 0.1, -1.2]
    k.tri(a, c, b, '#5a4a43')
    k.tri(a, d, c, '#5a4a43')
  })
}

const yard = 0.6
/** 1 Albion Row and 10 Albion Yard. Its right end meets the houses round the corner. */
export function albionOne(k: Kit, b: Feature) {
  onFront(k, b, 0, (s) => {
    const w = s.width,
      y = s.grade(7, 0.8),
      [, , c, d] = s.ring,
      o: Saddle = { ring: [[0, 0], [w, 0], c, d], top: 20.1 - foundationLevel(s.site), rear: yard, cope: ['left'] }, // prettier-ignore
      { eaves: e, left } = saddle(o),
      g = (x: number) => s.grade(x, 0.6)
    side(k, s, [0, 0], [w, 0], {
      tops: e,
      bands: brick,
      items: [
        casement(1.6, 1.15, y + 0.75, y + 2.15, 2),
        casement(3.85, 1.0, y + 0.72, y + 2.15, 2),
        porch(6.3, 1.0, g(6.3) + 2.3, '#e9e6dd'),
        casement(7.45, 0.55, y + 1.6, y + 2.15, 1),
        passage(9.5, 1.05, g(9.5) + 2.3),
        casement(13.1, 0.8, y + 0.95, y + 2.2, 2),
        upper(1.4, 1.1, e - 1.65, e - 0.32, 2),
        upper(4.95, 0.95, e - 0.9, e - 0.36, 2),
        upper(6.15, 0.5, e - 0.9, e - 0.36, 1),
        upper(9.0, 0.95, e - 1.3, e - 0.32, 2),
        upper(12.8, 1.0, e - 1.65, e - 0.32, 2),
      ],
    }, () => {
      feet(k, [[0.12, e], [w - 0.1, e]])
      for (const x of [0.12, 8.65]) downpipe(k, x, g(x) - 0.1, e - 0.3)
      k.box(3.2, y + 2.65, 0.12, 0.05, 0.3, 0.2, '#3a3c3e')
      k.cyl(3.2, y + 2.75, 0.34, 0.3, 0.24, 0.06, '#34373a', 14, Math.PI / 2.4)
      k.box(6.3, g(6.3) + 0.03, 0.2, 1.25, 0.1, 0.4, '#a7a196')
    }) // prettier-ignore
    gable(k, s, d, [0, 0], left, true)
    side(k, s, [w, 0], c, { tops: saddle(o).right, bands: brick })
    const slant = (c[0] - w) / c[1]
    gallery(k, s, d[0], c[0], c[1], s.grade(4, c[1] - 0.8), o, [0, slant * 1.2])
    saddleRoof(k, s, o)
    stack(k, { x: 7.4, z: -3.85, wide: 0.6, long: 0.92, low: o.top - 0.8, top: o.top + 0.95, pots: 2, brick: buff, clay: red }) // prettier-ignore
  })
}

/** 26 to 29 Shelly Row, with the first-floor ways of 7 to 9 Albion Yard behind. */
export function shellyLong(k: Kit, b: Feature) {
  onFront(k, b, 1, (s) => {
    const [d0, , p2, p3, p4] = s.ring,
      level = foundationLevel(s.site),
      line = -8.3,
      end = p2[0] + 3.15
    long.parts.forEach(({ from, to, ridge }, i) => {
      const first = i === 0,
        last = i === 3,
        mid = (from + to) / 2,
        w = to - from,
        y = s.grade(mid, 0.8),
        A: Vec2 = [from, 0],
        B: Vec2 = last ? [end, 0] : [to, 0],
        C: Vec2 = last ? p4 : [to, line],
        D: Vec2 = first ? d0 : [from, line]
      const o: Saddle = { ring: [A, B, C, D], top: ridge - level, rear: yard, cope: last ? ['left', 'right'] : first ? [] : ['left'], cut: last ? [p2, p3] : undefined } // prettier-ignore
      const { eaves: e, left, height } = saddle(o),
        g = (x: number) => s.grade(from + x, 0.6)
      // Each part has a bay, a small window, a door and a kitchen, counted from the party line of its bay.
      const at = (d: number) => (i === 1 || last ? d : w - d)
      const items: Item[] = [
        casement(at(2.85), 0.52, y + 1.5, y + 2.12, 1),
        porch(at(3.95), 0.95, g(at(3.95)) + 2.22, ['#4c3a30', '#e9e6dd', '#31473c', '#6d2230'][i]),
        casement(at(5.35), 1.0, y + 0.95, y + 2.12, 2),
        upper(at(1.7), 1.2, e - 1.6, e - 0.32, 2),
        upper(at(5.3), 0.95, e - 1.45, e - 0.32, 2),
      ]
      if (first) items.push(casement(1.6, 1.0, y + 0.85, y + 2.12, 2), casement(4.2, 1.0, y + 0.9, y + 2.12, 2), upper(1.6, 1.0, e - 1.6, e - 0.32, 2), upper(4.2, 0.95, e - 1.6, e - 0.32, 2)) // prettier-ignore
      if (i === 2) items.push(passage(0.75, 1.05, g(0.75) + 2.25), casement(3.4, 1.0, y + 0.92, y + 2.12, 2), upper(1.9, 0.95, e - 1.45, e - 0.32, 2)) // prettier-ignore
      if (last) items.push(casement(8.6, 1.2, y + 0.95, y + 2.12, 2), upper(8.6, 1.2, e - 1.6, e - 0.32, 2))
      side(k, s, A, [last ? p2[0] : to, 0], { tops: e, bands: brick, items }, (n) => {
        feet(k, [[0.12, e], [n - 0.05, e]]) // prettier-ignore
        pierBay(k, at(0), at(1) > at(0) ? 1 : -1, g(at(1)) - 0.12, y + 0.78, y + 2.2)
        downpipe(k, i === 1 || last ? 0.1 + 6.3 : 0.12, y - 0.3, e - 0.3)
      })
      if (!first) gable(k, s, D, A, left, true)
      else side(k, s, D, A, { tops: left, bands: brick })
      if (last) {
        const n = Math.hypot(p3[0] - p2[0], p3[1] - p2[1]),
          m = Math.hypot(p4[0] - p3[0], p4[1] - p3[1]),
          ridgeAt = ((-3.85 - p3[1]) / (p4[1] - p3[1])) * m
        side(k, s, p2, p3, { tops: [[0, e], [n, height(p3[1])]], bands: brick }) // prettier-ignore
        gable(k, s, p3, p4, [[0, height(p3[1])], [ridgeAt, o.top], [m, height(p4[1])]], true) // prettier-ignore
      } else side(k, s, B, C, { tops: saddle(o).right, bands: brick })
      gallery(k, s, D[0], C[0], line, s.grade((C[0] + D[0]) / 2, line - 0.8), o, [
        first ? -0.85 : 0,
        last ? 1.28 : 0,
      ])
      saddleRoof(k, s, o)
      if (i % 2) stack(k, { x: from + 0.36, z: -3.85, wide: 0.6, long: 0.92, low: o.top - 0.8, top: o.top + 0.95, pots: 2, brick: buff, clay: red }) // prettier-ignore
    })
  })
}

/** Gravel of Albion Yard and the flags before 26 to 29 Shelly Row. */
export function yardGround(k: Kit) {
  if (k.scope === 'building') return
  pave(k, [[-386.8, -870.6], [-389.2, -876.3], [-394.8, -882.1], [-389.5, -887.2], [-383, -893.3], [-395.5, -919.4], [-400.3, -914.8], [-398.6, -913.2], [-402, -908.4], [-403.7, -901.7], [-408.1, -897.1], [-411, -893.4], [-406.3, -888.3], [-403.6, -884.6], [-391.4, -872]], -0.06, 'aggregate:#b7a07a') // prettier-ignore
  kerbside(k, long.front, ['w1587152501'])
}

/** 5 Albion Yard, lower and between the flats. */
export function yardFive(k: Kit, b: Feature) {
  onFront(k, b, 0, (s) => {
    const w = s.width,
      y = s.grade(3, 0.8),
      [, , p2, p3, p4] = s.ring,
      o: Saddle = { ring: [[0, 0], [w, 0], meet([w, 0], p2, p4, p3), p4], top: y + 6.9, fall: 1.95, run: 2.5, cope: ['left'], cut: [p2, p3] }, // prettier-ignore
      { eaves: e, left, height } = saddle(o)
    side(k, s, [0, 0], [w, 0], {
      tops: e,
      bands: brick,
      items: [porch(1.2, 0.95, y + 2.22, '#4c3a30'), casement(3.2, 1.2, y + 0.95, y + 2.12, 2), casement(5.4, 1.2, y + 0.95, y + 2.12, 2), upper(1.4, 1.0, e - 1.5, e - 0.32, 2), upper(4.4, 1.2, e - 1.5, e - 0.32, 2)],
    }, () => feet(k, [[0.12, e], [w, e]])) // prettier-ignore
    side(k, s, [w, 0], p2, { tops: [[0, e], [Math.hypot(p2[0] - w, p2[1]) * (2.5 / -p2[1]), o.top], [Math.hypot(p2[0] - w, p2[1]), height(p2[1])]], bands: brick }) // prettier-ignore
    side(k, s, p2, p3, {
      tops: [
        [0, height(p2[1])],
        [Math.hypot(p3[0] - p2[0], p3[1] - p2[1]), height(p3[1])],
      ],
      bands: brick,
    })
    const n = p3[0] - p4[0]
    side(k, s, p3, p4, {
      tops: [[0, height(p3[1])], [n, height(p4[1])]],
      bands: brick,
      items: [2.4, 6.4, 10.6].flatMap((x) => [casement(x, 1.1, y + 0.95, y + 2.1, 2), upper(x + 0.6, 1.0, e - 1.5, e - 0.42, 2)]),
    }, () => feet(k, [[0.05, height(p3[1])], [n, height(p4[1])]])) // prettier-ignore
    gable(k, s, p4, [0, 0], left, true)
    saddleRoof(k, s, o)
  })
}

/** 4 and 6 Albion Yard: three storeys, glazed boxes over a tiled skirt, and a small balcony. */
export function yardFour(k: Kit, b: Feature) {
  onFront(k, b, 0, (s) => {
    const w = s.width,
      y = s.grade(3, 0.8),
      [, , c, d] = s.ring,
      o: Saddle = { ring: [[0, 0], [w, 0], c, d], top: y + 9.95, fall: 2.35, run: 4.48, cope: ['left', 'right'] }, // prettier-ignore
      { eaves: e, left, right, height } = saddle(o)
    side(k, s, [0, 0], [w, 0], {
      tops: e,
      bands: brick,
      items: [
        upper(0.85, 0.7, e - 1.35, e - 0.32, 1),
        upper(2.55, 0.65, e - 1.35, e - 0.32, 1),
        upper(3.7, 0.65, e - 1.35, e - 0.32, 1),
        upper(5.2, 0.7, e - 1.35, e - 0.32, 1),
        { ...french(3.42, 1.05, y + 4.75, 2), low: y + 2.75 },
        upper(2.3, 0.6, y + 3.55, y + 4.7, 1),
        porch(2.35, 0.9, y + 2.2, '#4c3a30'),
        porch(3.55, 0.9, y + 2.2, '#4c3a30'),
        casement(0.95, 1.1, y + 0.9, y + 2.1, 2),
        casement(5.0, 1.1, y + 0.9, y + 2.1, 2),
      ],
    }, () => {
      feet(k, [[0.12, e], [w - 0.12, e]])
      for (const x of [0.12, w - 0.12]) downpipe(k, x, y - 0.2, e - 0.3)
      for (const x of [1.0, w - 0.95]) glassBox(k, x, y + 3.35, y + 4.55)
      // Balcony between them.
      k.box(3.42, y + 2.67, 0.3, 1.3, 0.12, 0.62, plum)
      for (const h of [0.14, 1.0]) k.box(3.42, y + 2.74 + h, 0.6, 1.3, 0.05, 0.05, plum)
      for (let i = 0; i <= 10; i++) k.box(2.79 + i * 0.126, y + 3.3, 0.6, 0.022, 0.9, 0.022, plum)
      for (const x of [2.79, 4.05]) k.box(x, y + 3.74, 0.3, 0.05, 0.05, 0.6, plum)
    }) // prettier-ignore
    const n = -c[1]
    gable(k, s, [w, 0], c, right, true, [upper(n * 0.4, 0.4, y + 5.6, y + 6.8, 1)])
    side(k, s, c, d, {
      tops: height(c[1]),
      bands: brick,
      items: [1.4, 4.4].flatMap((x) => [casement(x, 1.2, y + 0.95, y + 2.1, 2), upper(x, 1.2, y + 3.5, y + 4.65, 2), upper(x, 1.0, e - 1.35, e - 0.32, 2)]),
    }, (m) => feet(k, [[0.12, height(c[1])], [m - 0.12, height(c[1])]])) // prettier-ignore
    gable(k, s, d, [0, 0], left, true, [upper(n * 0.55, 0.4, y + 5.6, y + 6.8, 1)])
    saddleRoof(k, s, o)
    for (const x of [0.4, w - 0.4]) stack(k, { x, z: -4.48, wide: 0.6, long: 0.92, low: o.top - 0.6, top: o.top + 0.9, pots: 2, brick: buff, clay: red }) // prettier-ignore
  })
}
/** White glazed box with a glass top, on tiles, before a first-floor room. */
function glassBox(k: Kit, x: number, low: number, top: number) {
  const w = 1.5,
    out = 0.55,
    white = '#eceae4'
  k.at(x, 0, 0, 0, () => {
    k.at(0, 0, out, 0, () => lights(k, { x: 0, w, low, top, deep: 0.02 }, { frame: white, parts: 3 }))
    for (const t of [-1, 1]) k.at((t * w) / 2, 0, out / 2, (t * Math.PI) / 2, () => lights(k, { x: 0, w: out, low, top, deep: 0.02 }, { frame: white, parts: 1 })) // prettier-ignore
    k.box(0, low - 0.06, out / 2, w + 0.1, 0.12, out + 0.08, white)
    const tile = '#54463c'
    lit(
      k,
      tile,
      [-w / 2 - 0.15, low - 0.55, 0.02],
      [w / 2 + 0.15, low - 0.55, 0.02],
      [w / 2 + 0.1, low - 0.12, out]
    )
    k.box(0, low - 0.32, out / 2 - 0.04, w, 0.4, out - 0.1, tile)
    const a: Point = [-w / 2 - 0.05, top + 0.02, out + 0.06],
      b: Point = [w / 2 + 0.05, top + 0.02, out + 0.06],
      c: Point = [w / 2 + 0.05, top + 0.55, 0.01],
      d: Point = [-w / 2 - 0.05, top + 0.55, 0.01]
    lit(k, 'glass:#8fa0a8', a, b, c)
    lit(k, 'glass:#8fa0a8', a, c, d)
    for (let i = 0; i <= 3; i++) {
      const u = -w / 2 + (i * w) / 3
      k.rod(u, top + 0.04, out + 0.06, u, top + 0.57, 0.01, 0.022, white, 5)
    }
    k.box(0, top, out / 2, w, 0.05, out, white)
  })
}

const terrace = Object.keys(houses).slice(0, 7)
const iron = '#5b4438'
/** Paving, beds with low walls and shrubs, and the railing before 1 to 7. */
export function shellyGround(k: Kit) {
  if (k.scope === 'building') return
  const line = terrace.map((id) => houses[id].front).reverse()
  // Pebbles between the flags and the kerb.
  pave(k, [line[0][0], ...line.map((f) => f[1]), [-345, -884.3], [-349.2, -876.3], [-366.2, -890.7], [-367, -897.3], [-377.3, -918.7], [-380.2, -925.7]], -0.06, cobble) // prettier-ignore
  const [three, four] = [line.slice(0, 3), line.slice(3)]
  for (const row of [three, four])
    kerbside(k, [row[0][0], ...row.map((f) => f[1])], ['w1587154165', 'w1587308404'])
  beds.forEach(({ inner, outer }, i) => {
    pave(k, [...inner, ...outer.slice().reverse()], bedHigh - 0.07, 'soil:#77604c')
    const edge = [inner[0], ...outer, inner[inner.length - 1]]
    for (let j = 1; j < edge.length; j++) brickRun(k, edge[j - 1], edge[j], bedHigh, 0.2, buff, j % 2 ? '#8a5140' : edgeBrick) // prettier-ignore
    outer.slice(1).forEach((p, j) => {
      if (j % 2) return
      const at = (t: number, u: number): Vec2 => {
        const [a, b, c] = [inner[j], inner[j + 1], outer[j]]
        const x: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
          z: Vec2 = [c[0] + (p[0] - c[0]) * t, c[1] + (p[1] - c[1]) * t]
        return [x[0] + (z[0] - x[0]) * u, x[1] + (z[1] - x[1]) * u]
      }
      const n = i * 7 + j / 2,
        deep = Math.hypot(outer[j][0] - inner[j][0], outer[j][1] - inner[j][1]),
        r = Math.min(0.46, deep * 0.36)
      bush(k, ...at(0.9, 0.6), r, 0.62 + (n % 3) * 0.12, 40 + n)
      if (j % 4) bush(k, ...at(0, 0.5), r * 0.75, 0.6, 90 + n, ['#8a8f4a', '#7d8a4e', '#a39a52'])
    })
  })
  for (const line of rails) railing(k, line)
}
/** Iron posts with two round rails. */
export function railing(k: Kit, line: Vec2[]) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(d / 1.75))
    for (let j = 0; j <= n; j++) {
      if (i > 1 && !j) continue
      stand(k, [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n], yawOf(a, b), () => {
        k.box(0, railHigh / 2 - 0.05, 0, 0.055, railHigh + 0.1, 0.055, iron)
        k.ball(0, railHigh + 0.03, 0, 0.045, 0.045, 0.045, iron)
      })
    }
    terrain(k, () => {
      for (let j = 0; j < n; j++) {
        const at = (t: number): Vec2 => [a[0] + ((b[0] - a[0]) * t) / n, a[1] + ((b[1] - a[1]) * t) / n]
        const [p, q] = [at(j), at(j + 1)]
        for (const y of [railHigh - 0.08, railHigh * 0.5]) k.rod(p[0], y, p[1], q[0], y, q[1], 0.017, iron, 6)
      }
    })
  }
}
