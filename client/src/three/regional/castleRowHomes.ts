import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { bands, brownTiles, buff, cantedBay, casement, coped, coping, flatDoor, flatRoof, garage, lead, rafterFeet, roofOf } from './castleRowParts' // prettier-ignore
import { downpipe, side, type Item } from './catharineParts'
import { onEdge, stack, type Site } from './gwydirParts'
import { type Point } from './homeFinish'

// Brick houses of about 1980 round the court of Castle Row, with those at 14 and 15
// St Peter's Street, in the manner of the flats at the corner.
// Seen: https://www.rightmove.co.uk/properties/150797357 (September 2024, no. 4 and the
// garden side of 14 to 17), https://www.rightmove.co.uk/properties/89738928 (June 2026,
// the roofs of all of them and the front of 15 St Peter's Street in part).
// Measured: ridges and eaves in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the south-west front of 14 to 17, the whole of no. 18 below its roof, and
// the street fronts of 14 and 15 St Peter's Street.
const brick = bands(buff),
  clay = '#b08a5c',
  cap = '#6b5648',
  brown = '#5b4031'
const peak = (span: number, eaves: number, ridge: number, at = span / 2): Vec2[] => [
  [0, eaves],
  [at, ridge],
  [span, eaves],
]
/** Peak line drawn past the wall, for its coping. */
const past = (line: Vec2[], by = 0.1): Vec2[] => line.map(([x, y], i) => [x + (i === 0 ? -by : i === line.length - 1 ? by : 0), y]) // prettier-ignore
const rod = (k: Kit, a: Point, b: Point) => k.rod(a[0], a[1] + 0.03, a[2], b[0], b[1] + 0.03, b[2], 0.085, cap, 6)

/** No. 4: a gable to the court beside a garage under a low link. */
export function no4(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(4, 0.6),
    [, , p2, p3] = s.ring,
    e = y + 5.0,
    top = y + 7.9,
    ridge = y + 7.65,
    g = 5.4,
    z = p2[1]
  side(k, s, [0, 0], [g, 0], {
    tops: peak(g, e, top),
    bands: brick,
    items: [
      casement(3.95, 1.25, y + 0.95, y + 2.12, 2),
      flatDoor(1.35, 0.95, y + 2.1, brown),
      casement(2.7, 1.3, y + 3.45, y + 4.6, 2),
    ],
  }, () => {
    coped(k, past(peak(g, e, top)))
    k.box(1.35, y + 2.36, 0.32, 1.5, 0.07, 0.7, lead, 0.18)
    k.box(2.2, y + 1.7, 0.03, 0.16, 0.22, 0.05, '#e9e5d8')
  }) // prettier-ignore
  side(k, s, [g, 0], [w, 0], {
    tops: e,
    bands: brick,
    items: [
      garage((w - g) / 2, 2.55, y + 2.35),
      casement(0.55, 0.5, y + 3.5, y + 4.5, 1),
      casement(2.05, 1.15, y + 3.5, y + 4.5, 2),
    ],
  }, (n) => {
    rafterFeet(k, 0.15, n - 0.1, e + 0.02)
    downpipe(k, 0.13, y, e - 0.1)
  }) // prettier-ignore
  const deep = -z,
    line = peak(deep, e, ridge)
  side(k, s, [w, 0], p2, { tops: line, bands: brick, items: [casement(5.4, 0.9, y + 3.4, y + 4.5, 2)] }, () => coped(k, past(line))) // prettier-ignore
  side(k, s, p2, [g, z], {
    tops: e,
    bands: brick,
    items: [casement(1.6, 1.5, y + 3.45, y + 4.5, 3), casement(1.6, 1.8, y + 0.95, y + 2.15, 3)],
  }, (n) => rafterFeet(k, 0.1, n - 0.1, e + 0.02)) // prettier-ignore
  const back = peak(g - p3[0], e, top)
  side(k, s, [g, z], p3, {
    tops: back,
    bands: brick,
    items: [casement(2.66, 1.4, y + 3.4, y + 4.55, 2), flatDoor(1.4, 1.0, y + 2.1, brown), casement(3.8, 1.3, y + 0.95, y + 2.15, 2)],
  }, () => coped(k, past(back))) // prettier-ignore
  side(k, s, p3, [0, 0], { tops: e, bands: brick, items: [casement(2.1, 0.9, y + 3.5, y + 4.5, 2)] }, (n) => rafterFeet(k, 0.2, n - 0.2, e + 0.02)) // prettier-ignore
  const lay = roofOf(k, s, brownTiles, e),
    o = 0.3,
    c = g / 2,
    m = z / 2,
    d = e - 0.05
  lay([-o, d, z + 0.12], [-o, d, -0.12], [c, top, -0.12], [c, top, z + 0.12])
  lay([g + 0.05, d, -0.12], [g + 0.05, d, z + 0.12], [c, top, z + 0.12], [c, top, -0.12])
  const v: Point = [c + 0.24, ridge, m]
  lay([g, d, o], [w - 0.12, d, o], [w - 0.12, ridge, m], v)
  lay([w - 0.12, d, z - o], [g, d, z - o], v, [w - 0.12, ridge, m])
  rod(k, [c, top, -0.2], [c, top, z + 0.2])
  rod(k, v, [w - 0.2, ridge, m])
  stack(k, { x: c, z: z + 0.42, wide: 0.6, long: 0.9, low: top - 1.1, top: top + 1.0, pots: 2, brick: buff, clay, across: true }) // prettier-ignore
}

/** Nos 14 to 17: a terrace across the court with a wing behind its right end. */
export function terrace14(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(9, 0.6),
    [, p1, p2, p3, p4, p5, p6, p7, p8] = s.ring,
    e = y + 5.15,
    top = y + 7.9,
    m = -3.9,
    rear = -7.5,
    wing = 13.95,
    walls = [4.9, 9.6, 14.2]
  // Front, a door, a garage and two bedrooms to each house. An estimate.
  const front = [0, ...walls].flatMap((l, i): Item[] => {
    const r = [...walls, w][i],
      n = r - l,
      far = i === 3
    return [
      flatDoor(l + 0.95, 0.95, y + 2.12, ['#5b4031', '#2f4238', '#5b4031', '#6e2f2b'][i]),
      far ? casement(l + 3.0, 1.5, y + 0.95, y + 2.15, 3) : garage(l + n - 1.65, 2.35, y + 2.3),
      casement(l + 1.15, 1.0, y + 3.5, y + 4.6, 2),
      casement(l + n - (far ? 4.4 : 1.6), 1.45, y + 3.5, y + 4.6, 3),
      ...(far ? [casement(l + 6.0, 1.5, y + 0.95, y + 2.15, 3), casement(l + 6.3, 1.0, y + 3.5, y + 4.6, 2)] : []),
    ]
  })
  side(k, s, [0, 0], [w, 0], { tops: e, bands: brick, items: front }, () => {
    rafterFeet(k, 0.2, w, e + 0.02)
    for (const x of [0.12, ...walls]) downpipe(k, x, y - 0.3, e - 0.1)
    for (const l of [0, ...walls]) k.box(l + 0.95, y + 2.36, 0.3, 1.4, 0.07, 0.66, lead, 0.18)
  })
  side(k, s, [w, 0], p1, { tops: e, bands: brick })
  side(k, s, p1, p2, { tops: e, bands: brick })
  side(k, s, p2, p3, { tops: e, bands: brick, items: [casement(3.2, 1.3, y + 3.45, y + 4.55, 2), casement(3.2, 1.3, y + 0.9, y + 2.1, 2)] }, (n) => rafterFeet(k, 0.1, n - 0.1, e + 0.02)) // prettier-ignore
  const turn = (x: number): Vec2 => [x, p3[1] + ((p3[0] - x) * (p4[1] - p3[1])) / (p3[0] - p4[0])],
    a = turn(wing),
    span = p3[0] - wing,
    gable = peak(span, e, top + 0.05)
  side(k, s, p3, a, {
    tops: gable,
    bands: brick,
    items: [
      casement(1.5, 1.1, y + 0.9, y + 2.1, 2),
      casement(1.5, 1.1, y + 3.4, y + 4.5, 2),
      flatDoor(3.7, 0.9, y + 2.1, '#5e2b27'),
      casement(6.8, 1.1, y + 0.9, y + 2.1, 2),
      casement(6.8, 1.1, y + 3.4, y + 4.5, 2),
    ],
  }, () => coped(k, past(gable))) // prettier-ignore
  side(k, s, a, [wing, rear], { tops: e, bands: brick })
  side(k, s, [wing, rear], [2.2, rear], {
    tops: e,
    bands: brick,
    base: y + 2.4,
    items: [1.4, 3.4, 5.6, 7.7, 9.9].map((x) => casement(x, 0.75, y + 4.05, y + 4.85, 1)),
  }, (n) => {
    rafterFeet(k, 0.1, n - 0.1, e + 0.02)
    for (const x of [2.4, 6.9]) downpipe(k, x, y + 3.6, e - 0.1)
  }) // prettier-ignore
  side(k, s, [2.24, p7[1]], p8, { tops: e, bands: brick, items: [casement(1.1, 1.0, y + 3.45, y + 4.55, 2), casement(1.1, 1.0, y + 0.95, y + 2.1, 2)] }, (n) => rafterFeet(k, 0.1, n - 0.1, e + 0.02)) // prettier-ignore
  side(k, s, [2.24, rear], [2.24, p7[1]], { tops: e, bands: brick, base: y + 2.4 })
  // Tiled lean-tos run along the garden side.
  const eave = y + 2.55,
    join = y + 3.9
  side(k, s, a, p4, {
    tops: eave,
    bands: brick,
    items: [flatDoor(1.0, 0.9, y + 2.1, '#5e2b27'), casement(2.7, 1.3, y + 0.95, y + 2.1, 2), casement(5.0, 1.3, y + 0.95, y + 2.1, 2)],
  }, (n) => rafterFeet(k, 0.1, n, eave + 0.02, 0.22)) // prettier-ignore
  const step = y + 3.08
  side(k, s, p4, p5, { tops: [[0, step], [Math.hypot(p5[0] - p4[0], p5[1] - p4[1]), eave]], bands: brick }) // prettier-ignore
  side(k, s, p5, p6, {
    tops: eave,
    bands: brick,
    items: [casement(1.2, 1.3, y + 0.95, y + 2.1, 2), flatDoor(2.6, 0.9, y + 2.1, '#5b4031'), casement(3.9, 1.3, y + 0.95, y + 2.1, 2)],
  }, (n) => rafterFeet(k, 0.1, n - 0.1, eave + 0.02, 0.22)) // prettier-ignore
  side(k, s, p6, p7, { tops: [[0, eave], [Math.hypot(p7[0] - p6[0], p7[1] - p6[1]), y + 3.62]], bands: brick }) // prettier-ignore

  const lay = roofOf(k, s, brownTiles, e),
    leans = roofOf(k, s, brownTiles, eave),
    o = 0.3,
    d = e - 0.05
  const apex: Point = [18.45, top, m],
    end: Point = [18.45, top + 0.02, p3[1] + 0.12],
    corner: Point = [p2[0] + o, d, o]
  lay([0.12, d, o], corner, apex, [0.12, top, m])
  lay(corner, [p2[0] + o, d, p3[1] + 0.12], end, apex)
  // Boards below the eaves where they run past the set-back corner.
  const soffit: Point[] = [[w - 0.1, d - 0.03, o - 0.04], [corner[0] - 0.04, d - 0.03, o - 0.04], [corner[0] - 0.04, d - 0.03, p2[1] - 0.1], [w - 0.1, d - 0.03, p2[1] - 0.1]] // prettier-ignore
  k.tri(soffit[0], soffit[2], soffit[1], '#4b4038')
  k.tri(soffit[0], soffit[3], soffit[2], '#4b4038')
  k.box(corner[0], d - 0.03, (o + p3[1]) / 2, 0.1, 0.12, o - p3[1], '#26282a')
  // Valley between the terrace and the wing.
  const low: Point = [wing - 0.05, d, rear + 0.05]
  lay([wing - 0.05, d, a[1] + 0.12], low, apex, end)
  lay(low, [2.3, d, rear - o], [2.3, top, m], apex)
  // The end house is a little deeper, so its slope runs on lower.
  const on = d - ((top - d) * 0.42) / (m - rear + o)
  lay([2.3, on, rear - o - 0.42], [0.12, on, rear - o - 0.42], [0.12, top, m], [2.3, top, m])
  leans([wing, eave - 0.05, a[1] - 0.22], [p4[0], eave - 0.05, p4[1] - 0.22], [p4[0], join, rear], [wing, join, rear])
  leans([p5[0] + 0.12, eave - 0.05, p5[1] - 0.22], [p6[0] - 0.12, eave - 0.05, p6[1] - 0.22], [p6[0] - 0.12, join, rear], [p5[0] + 0.12, join, rear]) // prettier-ignore
  for (const [y0, x0, x1] of [[join, p6[0], wing]]) k.box((x0 + x1) / 2, y0 + 0.03, rear - 0.03, x1 - x0, 0.12, 0.05, lead) // prettier-ignore
  rod(k, [0.2, top, m], apex)
  rod(k, apex, end)
  rod(k, corner, apex)
  const across = peak(-rear, e, top, -m)
  for (const x of walls.slice(0, 2)) onEdge(k, [x + 0.12, 0], [x + 0.12, rear], () => coped(k, past(across, 0.16), -0.12)) // prettier-ignore
  const left = peak(-p8[1], e, top, -p8[1] + m)
  side(k, s, p8, [0, 0], { tops: left, bands: brick }, () => coped(k, past(left)))
  for (const x of [0.5, 9.72]) stack(k, { x, z: m - 0.2, wide: 0.6, long: 1.1, low: top - 0.8, top: top + 0.95, pots: 2, brick: buff, clay }) // prettier-ignore
}

/** No. 18: a low house of one storey and an attic. Only its roof has been seen. */
export function no18(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(5, 0.6),
    [, p1, p2, p3, p4, p5, p6, p7] = s.ring,
    e = y + 3.15,
    top = y + 5.65,
    m = -3.63,
    r = 11.2,
    z = p4[1]
  side(k, s, [0, 0], [r, 0], {
    tops: e,
    bands: brick,
    items: [
      casement(1.6, 1.4, y + 0.95, y + 2.2, 3),
      casement(3.9, 1.4, y + 0.95, y + 2.2, 3),
      flatDoor(5.8, 0.95, y + 2.15, '#35463c'),
      casement(7.5, 1.2, y + 0.95, y + 2.2, 2),
      casement(9.7, 1.6, y + 0.95, y + 2.2, 3),
    ],
  }, (n) => {
    rafterFeet(k, 0.2, n - 0.1, e + 0.02)
    downpipe(k, 6.7, y, e - 0.1)
    k.box(5.8, y + 2.4, 0.3, 1.4, 0.07, 0.66, lead, 0.18)
  }) // prettier-ignore
  const low = y + 2.45
  side(k, s, [r, 0], p1, { tops: low, bands: brick, items: [flatDoor(1.1, 0.9, y + 2.05, brown)] })
  side(k, s, p1, p2, { tops: low, bands: brick })
  side(k, s, p2, p3, { tops: low, bands: brick })
  flatRoof(k, [[r, 0], p1, p2, p3], low, coping) // prettier-ignore
  const end = peak(-z, e, top)
  side(k, s, [r, 0], p4, { tops: end, bands: brick, items: [casement(3.6, 0.95, y + 3.6, y + 4.6, 2)] }, () => coped(k, past(end))) // prettier-ignore
  side(k, s, p4, p5, { tops: e, bands: brick, items: [casement(1.6, 1.5, y + 0.9, y + 2.2, 3), flatDoor(4.2, 1.4, y + 2.15, '#e6e3da')] }, (n) => rafterFeet(k, 0.1, n - 0.1, e + 0.02)) // prettier-ignore
  side(k, s, p5, p6, { tops: e, bands: brick, items: [casement(2.0, 1.4, y + 0.95, y + 2.2, 3)] }, (n) => rafterFeet(k, 0.1, n - 0.1, e + 0.02)) // prettier-ignore
  const wingEnd = peak(p6[0] - p7[0], e, y + 5.3)
  side(k, s, p6, p7, { tops: wingEnd, bands: brick, items: [casement(2.3, 1.6, y + 0.95, y + 2.2, 3), casement(2.34, 1.0, y + 3.3, y + 4.2, 2)] }, () => coped(k, past(wingEnd))) // prettier-ignore
  const side0: Vec2[] = [[0, e], [-p7[1] + z, e], [-p7[1] + m, top], [-p7[1], e]] // prettier-ignore
  side(k, s, p7, [0, 0], { tops: side0, bands: brick }, () => coped(k, past(side0.slice(1))))
  const lay = roofOf(k, s, brownTiles, e),
    o = 0.28,
    d = e - 0.05,
    c = 2.33,
    t = y + 5.3
  lay([0.12, d, o], [r - 0.12, d, o], [r - 0.12, top, m], [0.12, top, m])
  lay([r - 0.12, d, z - o], [p5[0], d, z - o], [c, top - 0.02, m - 0.02], [r - 0.12, top, m])
  lay([p5[0], d, z - 0.05], [0.12, d, z - 0.05], [0.12, top, m], [c, top, m])
  const hub: Point = [c, t, m - 0.5]
  lay([p5[0] + o, d, p6[1] + 0.12], [p5[0] + o, d, z], hub, [c, t, p6[1] + 0.12])
  lay([-0.05 - o * 0.4, d, z], [-0.05 - o * 0.4, d, p7[1] + 0.12], [c, t, p6[1] + 0.12], hub)
  rod(k, [0.2, top, m], [r - 0.2, top, m])
  rod(k, hub, [c, t, p6[1] + 0.2])
  stack(k, { x: 6.6, z: m, wide: 0.6, long: 0.95, low: top - 0.6, top: top + 0.95, pots: 2, brick: buff, clay, across: true }) // prettier-ignore
  k.at(8.9, (e + top) / 2 + 0.05, m / 2 + 0.13, 0, () => {
    const tilt = Math.atan2(top - d, -m + o)
    k.box(0, 0.07, 0, 0.8, 0.09, 1.0, '#44474a', tilt)
    k.box(0, 0.12, 0.01, 0.64, 0.03, 0.82, 'glass:#5c6b78', tilt)
  })
}

/** Half of the pair at 14 and 15 St Peter's Street. RIGHT is no. 14, at the lower end. */
export function stPeters14(k: Kit, s: Site, right: boolean) {
  const w = s.width,
    y = s.grade(right ? 2 : 5, 0.6),
    [, p1, p2, p3, p4] = s.ring,
    e = y + 5.25,
    top = y + 7.1,
    m = -3.0,
    t = '#e6e3da'
  const item = (x: number, wide: number, low: number, high: number, n: number) => casement(right ? w - x : x, wide, low, high, n) // prettier-ignore
  // Street front, an estimate in the manner of the flats.
  side(k, s, [0, 0], [w, 0], {
    tops: e,
    bands: brick,
    items: [
      flatDoor(right ? 1.1 : w - 1.1, 0.95, y + 2.15, right ? '#33463d' : '#6b2f2c'),
      garage(right ? w - 2.0 : 2.0, 2.4, y + 2.3),
      item(4.6, 1.2, y + 1.0, y + 2.15, 2),
      item(1.9, 1.5, y + 3.5, y + 4.6, 3),
      item(4.6, 1.2, y + 3.5, y + 4.6, 2),
    ],
  }, (n) => {
    rafterFeet(k, 0.2, n - 0.2, e + 0.02)
    downpipe(k, right ? 0.12 : n - 0.12, y, e - 0.1)
    k.box(right ? 1.1 : w - 1.1, y + 2.4, 0.3, 1.4, 0.07, 0.66, lead, 0.18)
  }) // prettier-ignore
  const lay = roofOf(k, s, brownTiles, e),
    o = 0.3,
    d = e - 0.05,
    outer = (a: Vec2, b: Vec2) => {
      const n = Math.hypot(b[0] - a[0], b[1] - a[1]),
        line = peak(n, e, top, right ? -m : n + m)
      side(k, s, a, b, {
        tops: line,
        bands: brick,
        items: right ? [casement(1.7, 0.8, y + 1.0, y + 2.1, 1)] : [],
      }, () => {
        coped(k, past(line))
        if (!right) cantedBay(k, n - 2.2, y + 3.4, y + 4.6, { w: 1.7, out: 0.45, hood: 0.7 })
      }) // prettier-ignore
    }
  /** Rear wing against the party wall: its ridge lies on that wall. */
  const hi = y + 6.85
  if (right) {
    outer([w, 0], p1)
    side(k, s, p1, p2, { tops: e, bands: brick, items: [casement(2.2, 2.2, y + 3.75, y + 4.7, 4), casement(2.2, 1.6, y + 0.9, y + 2.1, 3)] }, (n) => rafterFeet(k, 0.1, n - 0.1, e + 0.02)) // prettier-ignore
    side(k, s, p2, p3, { tops: e, bands: brick, items: [casement(1.3, 0.9, y + 3.5, y + 4.6, 2)] }, (n) => rafterFeet(k, 0.1, n - 0.1, e + 0.02)) // prettier-ignore
    const n = Math.hypot(p4[0] - p3[0], p4[1] - p3[1])
    side(k, s, p3, p4, { tops: [[0, e], [n, hi]], bands: brick, items: [casement(1.5, 1.3, y + 3.5, y + 4.6, 2), flatDoor(1.5, 1.5, y + 2.1, t)] }) // prettier-ignore
    side(k, s, p4, [0, 0], { tops: [[0, hi], [-p4[1] + m, hi], [-p4[1] + m, top], [-p4[1], e]], bands: brick, base: y + 4.8 }) // prettier-ignore
    lay([0, d, o], [w - 0.12, d, o], [w - 0.12, top, m], [0, top, m])
    lay([p1[0] - 0.12, d, p1[1] - o], [p2[0], d, p2[1] - o], [0, top, m], [w - 0.12, top, m])
    lay([p3[0] + o, d, p3[1] + 0.12], [p2[0] + o, d, p2[1]], [0, hi, m - 0.35], [0, hi, p4[1] + 0.12])
    stack(k, { x: w - 0.45, z: m, wide: 0.6, long: 0.95, low: top - 0.9, top: top + 1.0, pots: 2, brick: buff, clay }) // prettier-ignore
  } else {
    const n = Math.hypot(p2[0] - p1[0], p2[1] - p1[1])
    side(k, s, [w, 0], p1, { tops: [[0, e], [-m, top], [-m, hi], [-p1[1], hi]], bands: brick, base: y + 4.8 }) // prettier-ignore
    side(k, s, p1, p2, { tops: [[0, hi], [n, e]], bands: brick, items: [casement(1.4, 1.3, y + 3.5, y + 4.6, 2), casement(1.4, 1.5, y + 0.9, y + 2.1, 3)] }) // prettier-ignore
    side(k, s, p2, p3, { tops: e, bands: brick, items: [flatDoor(1.3, 0.9, y + 2.1, t)] }, (q) => rafterFeet(k, 0.1, q - 0.1, e + 0.02)) // prettier-ignore
    side(k, s, p3, p4, { tops: e, bands: brick, items: [casement(2.3, 2.6, y + 3.75, y + 4.7, 4), casement(2.6, 1.9, y + 0.5, y + 2.2, 3)] }, (q) => rafterFeet(k, 0.1, q - 0.1, e + 0.02)) // prettier-ignore
    outer(p4, [0, 0])
    lay([0.12, d, o], [w, d, o], [w, top, m], [0.12, top, m])
    lay([p3[0], d, p3[1] - o], [p4[0] + 0.12, d, p4[1] - o], [0.12, top, m], [w, top, m])
    lay([p3[0] - o, d, p3[1]], [p2[0] - o, d, p2[1] + 0.12], [w, hi, p1[1] + 0.12], [w, hi, m - 0.35])
    rod(k, [w, hi, m - 0.35], [w, hi, p1[1] + 0.15])
    stack(k, { x: 1.4, z: m, wide: 0.6, long: 0.95, low: top - 0.6, top: top + 1.0, pots: 2, brick: buff, clay, across: true }) // prettier-ignore
    k.at(w - 1.3, y + 6.2, -6.6, 0, () => {
      const tilt = Math.atan2(hi - e, w - p3[0] + o)
      k.box(0, 0.08, 0, 1.0, 0.09, 0.8, '#44474a', 0, 0, tilt)
      k.box(0, 0.13, 0, 0.82, 0.03, 0.64, 'glass:#5c6b78', 0, 0, tilt)
    })
  }
  rod(k, [right ? 0 : 0.2, top, m], [right ? w - 0.2 : w, top, m])
}
