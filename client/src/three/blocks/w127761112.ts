import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onLine, plane, side, type Item } from '../regional/catharineParts'
import { door } from '../regional/clareDoor'
import { lights, onFront, wall, type Bands, type Site } from '../regional/gwydirParts'
import { coat, dim, face, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// Castle House, 22 Castle Street, two long ranges of rooms of Clare College by Furness
// Associates, about 1990.
// Seen: the front to the passage behind 14 to 20 Castle Street on 22 April 2005,
// http://www.cambridge2000.com/cambridge2000/html/2005/P4224933e.html : slates swept down
// over two storeys, cut open for balconies with white rails, buff brick, brown frames and
// a glazed box on the ridge.
// Measured: ridges, slopes and the low parts in the Environment Agency 1 m survey of
// 11 December 2019.
// Estimates: the south-east side, drawn like the front, and the sides to the court.
const brick = coat('gault:#b39668'),
  slates = coat('slate:#474a4f'),
  timber = '#4c2a1e',
  rail = '#eceae4',
  bands: Bands = [[99, brick]],
  cheek: Bands = [[99, slates]]

/** Lines of the section: distance in front of the line of the outline, and height above the floor. */
const gutter: Vec2 = [-2.15, 5.05],
  ridge: Vec2 = [-6.65, 9.85],
  low = 2.5,
  out = 0.34

/** Ribbon of brown casements with curtains. */
const ribbon = (
  at: number,
  w: number,
  base: number,
  top: number,
  parts = Math.max(1, Math.round(w / 0.62))
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low: base,
  top,
  deep: 0.1,
  paint: (k, o) => {
    lights(k, o, { frame: timber, parts, bars: 1 })
    for (let i = 0; i < parts; i += 2) k.box(o.x - o.w / 2 + ((i + 0.3) * o.w) / parts, (o.low + o.top) / 2, -0.085, 0.16, o.top - o.low - 0.16, 0.01, '#b9b5aa') // prettier-ignore
    k.box(o.x, o.low - 0.04, 0.02, o.w + 0.08, 0.07, 0.12, timber)
  },
})

type Slope = {
  /** Foot and head of the slope. */
  foot: Vec2
  head: Vec2
  /** Both ends, at the foot and at the head. */
  left: Vec2
  right: Vec2
  /** Balconies cut into the slates. */
  cuts: { at: number; w: number; panel: boolean }[]
  floor: number
  top: number
  apron: number
}
function slope(k: Kit, s: Site, { foot, head, left, right, cuts, floor, top, apron }: Slope) {
  const pitch = (head[1] - foot[1]) / (foot[0] - head[0]),
    level = (v: number) => foot[1] + (foot[0] - v) * pitch,
    behind = (y: number) => foot[0] - (y - foot[1]) / pitch
  const p = (u: number, v: number): Point => [u, level(v), v],
    skin = (...q: Point[]) => plane(k, s, slates, foot[1], ...q)
  let [a, b] = left
  const [f, h] = [foot[0], head[0]],
    [lip, back] = [behind(apron), behind(top)]
  for (const { at, w, panel } of cuts) {
    const [l, r] = [at - w / 2, at + w / 2]
    skin(p(a, f), p(l, f), p(l, h), p(b, h))
    skin(p(l, f), p(r, f), p(r, lip), p(l, lip))
    if (back > h + 0.02) skin(p(l, back), p(r, back), p(r, h), p(l, h))
    a = b = r
    // Floor, slated cheeks, the window behind and the head over it.
    k.box(at, floor - 0.05, (lip + back) / 2, w, 0.1, lip - back, '#8d8b86')
    side(k, s, [l, lip], [l, back], { tops: [[0, apron], [lip - back, top]], bands: cheek, base: floor })
    side(k, s, [r, back], [r, lip], { tops: [[0, top], [lip - back, apron]], bands: cheek, base: floor })
    side(k, s, [l, back], [r, back], { tops: top, bands: [[99, coat('render:#5a3426')]], base: floor, items: [ribbon(w / 2, w - 0.16, floor + (panel ? 0.06 : 0.5), top - 0.12)] }) // prettier-ignore
    k.box(at, top + 0.02, back + 0.12, w, 0.07, 0.3, timber)
    k.box(at, floor + 0.12, lip - 0.06, w - 0.1, 0.36, 0.05, rail)
  } // prettier-ignore
  skin(p(a, f), p(right[0], f), p(right[1], h), p(b, h))
  // Grey gutter, and two rows of snow guards above it.
  const n = right[0] - left[0]
  k.box((left[0] + right[0]) / 2, foot[1] - 0.05, f + 0.06, n, 0.11, 0.13, '#8c9093')
  k.box((left[0] + right[0]) / 2, foot[1] - 0.14, f - 0.12, n, 0.1, 0.3, timber)
}
/** White rail on posts along a balcony or a gutter. */
function rails(k: Kit, from: number, to: number, y: number, v: number, slats = false) {
  const n = Math.max(1, Math.round((to - from) / 1.9))
  for (let i = 0; i <= n; i++) k.box(from + (i * (to - from)) / n, y + 0.5, v, 0.045, 1.0, 0.045, rail)
  for (const h of slats ? [0.12, 0.26, 0.4, 0.54, 0.68, 0.82, 0.98] : [0.55, 0.98])
    k.box((from + to) / 2, y + h, v, to - from, slats && h < 0.9 ? 0.09 : 0.05, 0.04, rail)
}

type Part = { l: number; r: number; v: number; open?: boolean }
/** One long front. `turn` is the end where the roof runs round the corner into the other range. */
function front(k: Kit, s: Site, y: number, parts: Part[], [from, to]: Vec2, turn: 'left' | 'right', tip: Vec2) {
  const up = ([v, h]: Vec2): Vec2 => [v, y + h],
    [g, top] = [up(gutter), up(ridge)]
  const corner = turn === 'left' ? from : to,
    sign = turn === 'left' ? 1 : -1
  for (const { l, r, v, open } of parts) {
    const n = r - l,
      bays = Math.max(1, Math.round(n / 3.1)),
      unit = n / bays,
      mitred = Math.abs((turn === 'left' ? l : r) - corner) < 0.01
    side(k, s, [l, v], [r, v], {
      tops: y + low,
      bands,
      items: Array.from({ length: bays }, (_, i) => ribbon((i + 0.5) * unit, unit - 0.75, y + 0.55, y + low - 0.12)),
    }) // prettier-ignore
    if (open) {
      // The first floor stands back behind a balcony with white slats.
      const wallAt = gutter[0] - 0.25
      side(k, s, [l, wallAt], [r, wallAt], {
        tops: y + gutter[1] - 0.02,
        bands,
        base: y + low,
        items: Array.from({ length: bays }, (_, i) => ribbon((i + 0.5) * unit, unit - 0.9, y + low + 0.3, y + 4.9)),
      }) // prettier-ignore
      k.box((l + r) / 2, y + low + 0.1, (wallAt + v + 0.3) / 2, n, 0.22, v + 0.3 - wallAt, '#8d8b86')
      k.box((l + r) / 2, y + low + 0.08, v + 0.32, n, 0.28, 0.06, timber)
      rails(k, l + 0.05, r - 0.05, y + low + 0.2, v + 0.26, true)
      continue
    }
    const foot: Vec2 = [v + out, y + low]
    const cuts = Array.from({ length: bays }, (_, i) => ({ at: l + (i + 0.5) * unit, w: unit - 0.85, panel: i % 2 === 0 })) // prettier-ignore
    const lean: Vec2 = mitred ? [corner - sign * out, corner - sign * gutter[0]] : [0, 0]
    slope(k, s, {
      foot,
      head: g,
      left: mitred && turn === 'left' ? lean : [l, l],
      right: mitred && turn === 'right' ? lean : [r, r],
      cuts: cuts.filter((c) => !mitred || Math.abs(c.at - corner) > 2.4 + c.w / 2),
      floor: y + 2.75,
      top: y + 4.92,
      apron: y + 3.05,
    })
    rails(
      k,
      mitred && turn === 'left' ? l + 0.5 : l + 0.1,
      mitred && turn === 'right' ? r - 0.5 : r - 0.1,
      y + 2.9,
      foot[0] - 0.62
    )
    // Brick flanks where this part stands in front of its neighbour.
    const flank = (u: number, left: boolean) => {
      const a: Vec2 = [u, gutter[0] - 0.25],
        b: Vec2 = [u, v],
        d = v - gutter[0] + 0.25,
        line: Vec2[] = [[0, y + gutter[1]], [0.25, y + gutter[1]], [d, y + low + 0.2]] // prettier-ignore
      side(k, s, left ? a : b, left ? b : a, {
        tops: left ? line : line.map(([x, h]): Vec2 => [d - x, h]).reverse(),
        bands,
      })
    }
    if (!(mitred && turn === 'left')) flank(l, true)
    else side(k, s, [l, -0.3], [l, v], { tops: y + low, bands })
    if (!(mitred && turn === 'right')) flank(r, false)
  }
  const cuts: Slope['cuts'] = []
  const [a, b] = turn === 'right' ? [from + 2.6, corner - 7.1] : [corner + 7.1, to - 0.6]
  const n = Math.round((b - a) / 3)
  for (let i = 0; i < n; i++) cuts.push({ at: a + ((i + 0.5) * (b - a)) / n, w: i % 3 === 1 ? 2.3 : 1.75, panel: i % 3 === 1 }) // prettier-ignore
  slope(k, s, {
    foot: g,
    head: top,
    left: turn === 'left' ? [corner - gutter[0], corner - ridge[0]] : [from, tip[0]],
    right: turn === 'right' ? [corner + gutter[0], corner + ridge[0]] : [to, tip[1]],
    cuts,
    floor: y + 5.45,
    top: y + 7.4,
    apron: y + 5.72,
  })
  rails(
    k,
    turn === 'left' ? from + 2.6 : from + 0.3,
    turn === 'right' ? to - 2.6 : to - 0.3,
    y + 5.3,
    gutter[0] - 0.35
  )
}

const backOne = (y: number, z: number) => y + ridge[1] - (ridge[0] - z) * 1.0
function court(k: Kit, s: Site, y: number) {
  const p = s.ring,
    lid = y + 4.45,
    two = y + 6.14
  const window = (n: number): Item[] => {
    const m = Math.floor((n - 0.4) / 2.6)
    return Array.from({ length: m }, (_, i) => ribbon(((i + 0.5) * n) / m, 1.5, y + 2.75, y + 4.4))
  }
  const long = (i: number) => Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1])
  // Walls of both ranges.
  for (const i of [16, 20, 25]) side(k, s, p[i], p[i + 1], { tops: two, bands, items: window(long(i)) })
  for (const i of [28, 32, 34, 36, 40, 42])
    side(k, s, p[i], p[i + 1], { tops: backOne(y, p[i][1]), bands, items: window(long(i)) })
  for (const i of [33, 35, 41])
    side(k, s, p[i], p[i + 1], { tops: [[0, backOne(y, p[i][1])], [long(i), backOne(y, p[i + 1][1])]], bands }) // prettier-ignore
  // Low entrances with flat lead roofs.
  const porch = (ids: number[], face: number) => {
    const ring = [...ids.map((i) => p[i]), p[ids.at(-1)! + 1]]
    for (const i of ids) {
      const n = long(i)
      side(k, s, p[i], p[i + 1], {
        tops: lid,
        bands,
        items: i === face ? [{ from: n / 2 - 0.55, to: n / 2 + 0.55, top: y + 4.1, deep: 0.16, paint: (kit, o) => door(kit, o, { paint: timber, frame: timber, kind: 'glazed', over: 0 }) }] : [], // prettier-ignore
      })
    }
    const [xs, zs] = [ring.map((q) => q[0]), ring.map((q) => q[1])]
    const [l, r, a, b] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]
    k.box((l + r) / 2, lid + 0.06, (a + b) / 2, r - l + 0.24, 0.16, b - a + 0.24, 'metal:#7d8286')
  }
  porch([17, 18, 19], 18)
  porch([21, 22, 23, 24], 22)
  porch([26, 27], 26)
  porch([29, 30, 31], 30)
  porch([37, 38, 39], 38)
  // Behind the entrance in the corner of the two ranges.
  const nook: Vec2 = [p[26][0], p[28][1]]
  wall(k, s, p[26], nook, { tops: two, bands, base: lid })
  wall(k, s, nook, p[28], { tops: backOne(y, p[28][1]), bands, base: lid })
  for (const [a, b] of [[17, 20], [21, 25]]) wall(k, s, p[a], p[b], { tops: two, bands, base: lid }) // prettier-ignore
  for (const [a, b] of [[29, 32], [37, 40]]) wall(k, s, p[a], p[b], { tops: backOne(y, p[a][1]), bands, base: lid }) // prettier-ignore
}

function roofs(k: Kit, s: Site, y: number) {
  const p = s.ring,
    top = y + ridge[1],
    x1 = p[8][0] + ridge[0],
    west = p[44][0] - 0.2,
    tip = west + 2.7,
    north = p[16][1] - 0.15
  const skin = (eaves: number, ...q: Point[]) => plane(k, s, slates, eaves, ...q)
  // North-east slope of the first range, in steps where the wall behind it steps.
  const steps: [number, number, number][] = [
    [west, p[41][0], p[42][1] - 0.3],
    [p[41][0], p[35][0], p[40][1] - 0.3],
    [p[35][0], p[33][0], p[34][1] - 0.3],
    [p[33][0], x1, p[28][1] - 0.3],
  ]
  steps.forEach(([l, r, z], i) => {
    const h = backOne(y, z)
    skin(h, [r, h, z], [l, h, z], [i ? l : tip, top, ridge[0]], [r, top, ridge[0]])
    k.box((l + r) / 2, h - 0.04, z - 0.05, r - l, 0.11, 0.12, '#8c9093')
  })
  // Hip at the north-west end.
  const z0 = p[42][1] - 0.3
  skin(y + gutter[1], [west, backOne(y, z0), z0], [west, y + gutter[1], gutter[0]], [tip, top, ridge[0]])
  // This wall runs askew, so its top follows the hip above it.
  const far: Vec2 = [p[44][0], gutter[0] - 0.2],
    run = far[1] - p[43][1],
    base = (z: number) => gutter[1] + ((z - gutter[0]) * (backOne(0, z0) - gutter[1])) / (z0 - gutter[0]),
    steep = (ridge[1] - base(ridge[0])) / (tip - west)
  const crown = [0, 0.25, 0.5, 0.75, 1].map((u): Vec2 => {
    const [x, z] = [p[43][0] + (far[0] - p[43][0]) * u, p[43][1] + run * u]
    return [
      Math.hypot(far[0] - p[43][0], run) * u,
      Math.min(y + base(z) + (x - west) * steep, backOne(y, z)) - 0.02,
    ]
  })
  // Brick under the eaves closes the wedge between this wall and the edge of the slates.
  for (let i = 0; i < 4; i++) {
    const at = (u: number): [number, number] => [p[43][0] + (far[0] - p[43][0]) * u, p[43][1] + run * u]
    const [x, z] = at(i / 4),
      [q, w] = at((i + 1) / 4)
    const under = (v: number): Point => [west, y + base(v) - 0.03, v]
    face(k, [[x, crown[i][1], z], [q, crown[i + 1][1], w], under(w), under(z)], brick, [[0, 0], [1, 0], [1, 1], [0, 1]]) // prettier-ignore
  }
  side(k, s, p[43], far, { tops: crown, bands, items: [ribbon(3.6, 1.6, y + 3.1, y + 4.6)] })
  side(k, s, [p[44][0], gutter[0] - 0.2], p[44], { tops: y + low, bands })
  // Inner slope and gable of the second range.
  const x2 = 4.12 - 0.3,
    fall = (x: number) => top - ((x1 - x) * (ridge[1] - 6.3)) / (x1 - 4.12)
  skin(fall(x2), [x2, fall(x2), ridge[0]], [x2, fall(x2), north], [x1, top, north], [x1, top, ridge[0]])
  k.box(x2 - 0.05, fall(x2) - 0.04, (north + p[28][1]) / 2, 0.12, 0.11, p[28][1] - north, '#8c9093')
  const n = p[15][0] - p[16][0],
    at = (x: number) => p[15][0] - x
  side(k, s, p[15], p[16], {
    tops: [[0, y + low + 0.2], [at(p[8][0] + gutter[0]), y + gutter[1]], [at(x1), top - 0.03], [n, y + 6.3]],
    bands,
    items: [ribbon(4.6, 1.3, y + 3.1, y + 4.7), ribbon(8.2, 1.3, y + 3.1, y + 4.7), ribbon(7.6, 1.3, y + 5.8, y + 7.4)],
  }) // prettier-ignore
  k.rod(tip, top + 0.03, ridge[0], x1, top + 0.03, ridge[0], 0.09, '#4a4c50', 6)
  k.rod(x1, top + 0.03, ridge[0], x1, top + 0.03, north, 0.09, '#4a4c50', 6)
  k.rod(x1, top + 0.03, ridge[0], p[8][0] + 0.3, y + low, out, 0.08, '#4a4c50', 6)
  // Glazed box on the ridge at the corner, with a slated back.
  k.at(x1 - 1.4, y + 9.0, ridge[0] + 0.4, 0, () => {
    k.box(0, 1.25, -0.2, 3.0, 2.5, 2.2, '#4b5158')
    k.box(0, 2.56, -0.15, 3.2, 0.12, 2.45, '#33373b')
    k.box(0, 1.35, 0.92, 2.7, 2.1, 0.06, 'glass:#7d94a6')
    for (let i = 0; i <= 5; i++) k.box(-1.35 + i * 0.54, 1.35, 0.97, 0.05, 2.1, 0.05, '#26292c')
    for (const v of [0.32, 1.35, 2.38]) k.box(0, v, 0.97, 2.75, 0.05, 0.05, '#26292c')
    k.box(1.52, 1.35, -0.1, 0.04, 2.1, 1.8, 'glass:#7d94a6')
    for (const v of [-1, -0.4, 0.2, 0.8]) k.box(1.55, 1.35, v, 0.05, 2.1, 0.05, '#26292c')
  })
  for (const [x, z] of [[-18, -9], [-11.5, -8.8], [-3, -9.2]]) // prettier-ignore
    k.box(x, backOne(y, z) + 0.05, z, 0.9, 0.08, 1.2, 'glass:#5a6f80', -Math.PI / 4)
}

export default {
  id: 'w127761112',
  name: 'Castle House',
  partOf: 'w137995633',
  aliases: ['22 Castle Street'],
  view: [-214.5, -829.2, -202.9, -828, 4.6],
  wall: brick.tint,
  roof: dim(slates.tint, 1),
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 45) return false
    let y = 0,
      a: Vec2 = [0, 0],
      c: Vec2 = [0, 0]
    onFront(k, b, 7, (s) => {
      const p = s.ring
      y = s.grade(-6, 3) + 0.55
      a = s.map(p[8][0], 0)
      c = s.map(p[8][0], -40)
      front(k, s, y, [
        { l: p[44][0], r: p[1][0], v: -1.1, open: true },
        { l: p[1][0], r: p[2][0], v: p[1][1] },
        { l: p[2][0], r: p[5][0], v: -0.65, open: true },
        { l: p[5][0], r: p[6][0], v: 1.6 },
        { l: p[6][0], r: p[8][0], v: 0 },
      ], [p[44][0] - 0.2, p[8][0]], 'right', [p[44][0] + 2.5, 0]) // prettier-ignore
      court(k, s, y)
      roofs(k, s, y)
    })
    onLine(k, b, a, c, (s) => {
      const p = s.ring,
        end = p[15][0] + 0.15
      front(k, s, y, [
        { l: 0, r: p[9][0], v: 0.1 },
        { l: p[9][0], r: p[11][0], v: p[10][1] },
        { l: p[11][0], r: p[14][0], v: 0, open: true },
        { l: p[14][0], r: p[15][0], v: p[14][1] },
      ], [0, end], 'left', [0, end]) // prettier-ignore
    })
    return true
  },
} satisfies BuildingDetail
