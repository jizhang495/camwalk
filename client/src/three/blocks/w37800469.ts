import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { coat, dim, face, type Coat, type Point } from '../regional/homeFinish'
import {
  board,
  door,
  eavesBoard,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  stack,
  swanNeck,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { soffit } from '../regional/sturtonParts'
import { bar, breweryMirror, cornerRoom, glass, hearth, pendant, roundTable, settle } from './petersfieldBars'
import type { BuildingDetail } from './types'

// The Petersfield at 2 Sturton Street, on the corner of Hooper Street. White
// painted brick, dark green sashes and a hipped slate roof. The upper floor is
// round at the corner, over the door on the cut below, and carries the crest. Seen on:
// - both fronts and the corner: https://www.geograph.org.uk/photo/5362334 (19 April 2017)
// - the shop window and door to Sturton Street: https://www.geograph.org.uk/photo/5222839 (4 June 2016)
// - the roof and the east end: https://www.geograph.org.uk/photo/798127 (12 May 2008)
// The height survey of 2019 gives eaves of 5.9 m and ridges of 7.4 and 7.2 m.
// Estimated: the yard sides, which no photograph shows, and the depth of the reveals.
const white = coat('painted:#e6e3d7'),
  gault = coat('gault:#8f7f62'),
  slates = coat('slate:#5c6166')
const paint = '#27332f',
  iron = '#1d1f20',
  chalk = '#e8e5d9'
const eaves = 5.9,
  floor = 2.95
/** Legs of the cut corner. The round of the upper floor starts at the same points. */
const cut = 0.95
const band: Bands = [[99, white]]

const violas = ['#4a56b8', '#eceef6', '#7a88dc', '#5a43a0', '#5f6fd0', '#dfe3f5'],
  leaf = foliage('#7d9c55'),
  bank: Coat = { tint: 'foliage:#617d40', gain: 1, scale: 1 }
const scatter = (i: number, step: number) => (i * step) % 1
/** Trough of violas along a front, from one distance to another. The leaves hang over its edge. */
function garland(k: Kit, from: number, to: number, seed: number) {
  const long = to - from
  k.box((from + to) / 2, 3, 0.13, long, 0.16, 0.2, '#30362b')
  // A bank of leaves with an uneven foot, then shoots and flowers over it.
  const n = Math.max(2, Math.round(long / 0.16))
  const row = (i: number): Point[] => {
    const x = from + (i * long) / n,
      sway = Math.sin(i * 1.9 + seed) + 0.6 * Math.sin(i * 0.7 + seed * 2)
    return [
      [x, 2.7 + 0.045 * sway, 0.05],
      [x, 2.66 + 0.045 * sway, 0.2],
      [x, 2.88, 0.31 + 0.02 * sway],
      [x, 3.1 + 0.015 * sway, 0.24],
      [x, 3.13, 0.04],
    ]
  }
  for (let i = 0; i < n; i++) {
    const [p, q] = [row(i), row(i + 1)]
    for (let j = 1; j < p.length; j++)
      face(k, [p[j - 1], q[j - 1], q[j], p[j]], bank, [
        [p[0][0], j * 0.2],
        [q[0][0], j * 0.2],
        [q[0][0], j * 0.2 + 0.2],
        [p[0][0], j * 0.2 + 0.2],
      ])
  }
  const shoots = Math.round(long * 34),
    light = leaf.light ?? 1
  for (let i = 0; i < shoots; i++) {
    const x = from + scatter(i + seed, 0.7549) * long,
      up = scatter(i, 0.5698),
      lean = (scatter(i, 0.3247) - 0.5) * 1.5,
      reach = 0.15 + 0.08 * scatter(i, 0.618)
    const foot: Point = [x, 2.82 + 0.26 * up, 0.27 + 0.04 * Math.sin(up * 3)]
    leafCard(
      k,
      (across, along) => [
        foot[0] + reach * (Math.sin(lean) * along + 0.2 * Math.cos(lean) * across),
        foot[1] - reach * (Math.cos(lean) * along * 0.85 - 0.2 * Math.sin(lean) * across),
        foot[2] + reach * 0.35 * along * (1.2 - along),
      ],
      leaf.tints[i % leaf.tints.length],
      [0.7 * light, 1.1 * light]
    )
  }
  const blooms = Math.round(long * 58)
  for (let i = 0; i < blooms; i++) {
    const x = from + scatter(i + seed * 3, 0.618) * long,
      up = scatter(i, 0.7549),
      r = 0.028 + 0.012 * scatter(i, 0.4142),
      turn = i * 1.3
    // From the front of the trough over its top.
    const [y, z, tilt] = [2.98 + 0.2 * Math.sin(up * 1.7), 0.31 - 0.17 * up * up, 0.25 + 0.9 * up]
    const petal = (j: number): Point => {
      const [c, s] = [r * Math.cos(turn + (j * Math.PI) / 2), r * Math.sin(turn + (j * Math.PI) / 2)]
      return [x + c, y + s * Math.cos(tilt), z + 0.012 - s * Math.sin(tilt)]
    }
    const tint = violas[(i * 5 + (i >> 2)) % violas.length]
    k.tri(petal(0), petal(1), petal(2), tint)
    k.tri(petal(0), petal(2), petal(3), tint)
  }
}
/** Upper or lower sash with its painted sill. */
function hung(k: Kit, o: Opening) {
  sash(k, o, { frame: paint, lights: 2, glass: o.low < floor ? glass : undefined })
  sill(k, o, paint, 0.07, 0.08, 0.05)
}
/** Wide window between two dark posts. */
function shopWindow(k: Kit, o: Opening, foot: number) {
  lights(k, o, { frame: paint, parts: 1, transom: o.low + 0.78, glass })
  k.box(o.x, o.low - 0.05, -0.02, o.w, 0.1, 0.3, paint)
  for (const t of [-1, 1]) {
    const x = o.x + t * (o.w / 2 + 0.11)
    k.box(x, (foot + 2.86) / 2, 0.035, 0.2, 2.86 - foot, 0.07, paint)
    k.box(x, foot + 0.16, 0.05, 0.25, 0.32, 0.1, paint)
    k.box(x, 2.82, 0.05, 0.25, 0.1, 0.1, paint)
  }
  k.box(o.x, o.top + 0.05, 0.03, o.w + 0.1, 0.12, 0.07, paint)
}
/** The name in dark letters on the wall, or in pale ones over the corner door. */
const name = (k: Kit, x: number, y: number, w: number, h: number, ink: string, z: number) =>
  board(
    k,
    x,
    y,
    z,
    w,
    h,
    (c, W, H) => {
      c.fillStyle = ink
      c.font = `400 ${H * 0.86}px Georgia, serif`
      c.fillText('The Petersfield', W / 2, H * 0.52, W)
    },
    { scale: 420, clear: true }
  )

function sturtonFront(k: Kit, s: Site, p: Vec2, q: Vec2) {
  const long = Math.hypot(q[0] - p[0], q[1] - p[1]),
    foot = s.foot(p, q)
  // Distances from the corner.
  const at = (t: number) => long - t
  const step = (t: number) =>
    s.grade(q[0] + ((p[0] - q[0]) * t) / long, q[1] + ((p[1] - q[1]) * t) / long) + 0.07
  const upper = [0.93, 2.93, 6.06, 8].map((t) => opening(at(t), 0.9, 3.68, 5.42, 0.13))
  const shop = opening(at(1.52), 1.86, 0.92, 2.74, 0.14),
    way = opening(at(3.9), 1.22, step(3.9), 2.68, 0.3),
    lower = opening(at(6.5), 0.92, 0.94, 2.5, 0.13),
    side = opening(at(8.98), 0.84, step(8.98), 2.42, 0.2)
  wall(k, s, p, q, { tops: eaves, bands: band, ops: [...upper, shop, way, lower, side] }, () => {
    for (const o of [...upper, lower]) hung(k, o)
    shopWindow(k, shop, foot)
    door(k, way, { paint, frame: paint, over: 0.48, kind: 'glazed', glass, step: '#6c6a64' })
    door(k, side, { paint, frame: paint, over: 0.3, step: '#6c6a64' })
    pipe(k, at(5.2), foot + 0.05, eaves - 0.2, 0.08, iron, 0.05)
    name(k, at(2.02), 3.1, 2.06, 0.34, '#2a2f33', 0.012)
    for (const t of [1.1, 2.05, 3]) swanNeck(k, at(t), 3.42, 0.46, paint)
    garland(k, at(9.9), at(3.7), 1)
    garland(k, at(0.75), at(0), 4)
    // Menu beside the corner.
    k.box(at(0.2), 1.62, 0.03, 0.34, 0.82, 0.05, iron)
    k.box(at(0.2), 1.62, 0.058, 0.25, 0.7, 0.006, '#e9e7dd')
  })
}

function hooperFront(k: Kit, s: Site, p: Vec2, q: Vec2) {
  const foot = s.foot(p, q)
  const step = (t: number) => s.grade(cut + t, 0) + 0.07
  const upper = [0.96, 4.87, 10.2, 12.95].map((t) => opening(t, 0.9, 3.68, 5.42, 0.13))
  const shop = opening(1.2, 1.86, 0.92, 2.74, 0.14),
    lower = [5.15, 7.95, 13.45].map((t, i) => opening(t, i ? 0.84 : 0.94, i > 1 ? 1 : 0.94, 2.5, 0.13)),
    way = opening(10.5, 0.92, step(10.5), 2.62, 0.22)
  wall(k, s, p, q, { tops: eaves, bands: band, ops: [...upper, shop, ...lower, way] }, () => {
    for (const o of [...upper, ...lower]) hung(k, o)
    shopWindow(k, shop, foot)
    door(k, way, { paint, frame: paint, over: 0.42, step: '#6c6a64' })
    for (const t of [6.75, 11.65]) pipe(k, t, foot + 0.05, eaves - 0.2, 0.08, iron, 0.05)
    name(k, 3.3, 3.1, 2.06, 0.34, '#2a2f33', 0.012)
    for (const t of [2.5, 3.4, 4.3]) swanNeck(k, t, 3.42, 0.46, paint)
    garland(k, 0, 1.9, 2)
    garland(k, 4.6, 15.6, 7)
    // Two lanterns over the door, and a second menu.
    for (const t of [9.75, 11.25]) {
      k.rod(t, 2.42, 0.01, t, 2.36, 0.26, 0.016, iron, 5)
      k.cyl(t, 2.56, 0.27, 0.11, 0.07, 0.26, 'glass:#8f8c78', 6)
      k.cyl(t, 2.74, 0.27, 0.02, 0.13, 0.1, iron, 6)
    }
    k.box(9.72, 1.62, 0.03, 0.3, 0.74, 0.05, iron)
    k.box(9.72, 1.62, 0.058, 0.22, 0.62, 0.006, '#e9e7dd')
    k.box(4.1, 2.5, 0.03, 0.28, 0.3, 0.06, '#c9c8c0')
  })
}

/** Shield of the sign: a white cross over four red quarters, under a gold ornament. */
function crest(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#3a3c3c'
  c.font = '400 ' + Math.round(h * 0.082) + 'px Georgia, serif'
  const words = 'The Petersfield'
  // The name follows a flat arch.
  ;[...words].forEach((letter, i) => {
    const t = (i - (words.length - 1) / 2) / words.length
    c.save()
    c.translate(w * (0.5 + t * 0.82), h * (0.13 + 0.16 * t * t))
    c.rotate(t * 0.36)
    c.fillText(letter, 0, 0)
    c.restore()
  })
  c.fillStyle = '#b98a4a'
  c.beginPath()
  c.arc(w / 2, h * 0.34, w * 0.1, 0, Math.PI * 2)
  c.fill()
  c.fillRect(w * 0.33, h * 0.37, w * 0.34, h * 0.05)
  const [l, r, t, b] = [w * 0.27, w * 0.73, h * 0.42, h * 0.82]
  const shield = () => {
    c.beginPath()
    c.moveTo(l, t)
    c.lineTo(r, t)
    c.lineTo(r, t + (b - t) * 0.55)
    c.quadraticCurveTo(r, b - (b - t) * 0.12, w / 2, b)
    c.quadraticCurveTo(l, b - (b - t) * 0.12, l, t + (b - t) * 0.55)
    c.closePath()
  }
  c.fillStyle = '#c2482f'
  shield()
  c.fill()
  c.save()
  shield()
  c.clip()
  c.fillStyle = '#f1ede2'
  c.fillRect(w * 0.455, t, w * 0.09, b - t)
  c.fillRect(l, t + (b - t) * 0.4, r - l, w * 0.09)
  c.restore()
  c.strokeStyle = '#8b6a3c'
  c.lineWidth = w * 0.012
  shield()
  c.stroke()
}

/** The round upper floor between the two fronts, as points of a polygon, and points `out` metres before it. */
function round([a, d]: [Vec2, Vec2]) {
  const n = 6,
    half = Math.acos((a[0] * d[0] + a[1] * d[1]) / cut ** 2) / 2,
    r = cut * Math.tan(half),
    reach = cut / Math.cos(half) / Math.hypot(a[0] + d[0], a[1] + d[1]),
    [x, z] = [(a[0] + d[0]) * reach, (a[1] + d[1]) * reach]
  const from = Math.atan2(a[1] - z, a[0] - x),
    turn = Math.PI - 2 * half
  return (i: number, out = 0): Vec2 => {
    const t = from - (turn * i) / n
    return [x + (r + out) * Math.cos(t), z + (r + out) * Math.sin(t)]
  }
}
const facets = [0, 1, 2, 3, 4, 5]

function corner(k: Kit, s: Site, [a, d]: [Vec2, Vec2]) {
  const foot = s.grade((a[0] + d[0]) / 2, (a[1] + d[1]) / 2)
  const wide = Math.hypot(d[0] - a[0], d[1] - a[1]),
    way = opening(wide / 2, 1.06, foot + 0.05, 2.86, 0.42)
  wall(k, s, a, d, { tops: floor, bands: band, ops: [way] }, () => {
    k.box(way.x, 2.63, -0.3, way.w, 0.46, 0.2, iron)
    name(k, way.x, 2.64, 0.98, 0.22, '#e4e2d8', -0.194)
    door(k, { ...way, top: 2.4 }, { paint: '#1f2826', frame: paint, kind: 'glazed', glass, step: false })
    k.box(way.x, foot + 0.02, -0.15, way.w, 0.07, 0.62, '#a98550')
  })
  const at = round([a, d])
  soffit(
    k,
    [...facets, 6].map((i) => at(i)),
    floor,
    white
  )
  // The crest covers the four middle sides within a raised frame.
  const [low, high] = [3.56, 5.41]
  for (const i of facets)
    wall(k, s, at(i), at(i + 1), { tops: eaves, bands: band, base: floor, phase: i * 0.25 }, (w) => {
      // As long as the outside of the bend.
      garland(k, -0.045, w + 0.045, 11 + i)
      if (i === 3) {
        k.rod(0, 5.72, 0, 0, 5.66, 0.34, 0.014, paint, 5)
        k.cyl(0, 5.58, 0.36, 0.04, 0.14, 0.17, paint, 10)
      }
      if (i < 1 || i > 4) return
      board(
        k,
        w / 2,
        (low + high) / 2,
        0.01,
        w,
        high - low - 0.12,
        (c, W, H) => {
          c.translate((1 - i) * W, 0)
          crest(c, 4 * W, H)
        },
        { scale: 460, clear: true }
      )
      for (const [y, thick] of [
        [low, 0.08],
        [high, 0.1],
      ])
        k.box(w / 2, y, 0.02, w + 0.01, thick, 0.05, chalk)
      if (i === 1 || i === 4)
        k.box(i > 1 ? w - 0.03 : 0.03, (low + high) / 2, 0.02, 0.06, high - low, 0.05, chalk)
    })
}

const model: BuildingDetail = {
  id: 'w37800469',
  // The bare name belongs to the district round it.
  name: 'The Petersfield, Sturton Street',
  view: [1569.6, 313.6, 1580.6, 303.4, 3],
  mass(k, building) {
    onFront(k, building, 5, (s) => {
      const [E, NE, I, IN, NW] = s.ring
      const t = cut / Math.hypot(...NW),
        a: Vec2 = [NW[0] * t, NW[1] * t],
        d: Vec2 = [cut, 0],
        at = round([a, d])
      sturtonFront(k, s, NW, a)
      hooperFront(k, s, d, E)
      corner(k, s, [a, d])
      // A single room behind the two shop windows and the corner
      // door. The rear partition steps back along Sturton Street.
      k.at(0, 0.075, 0, 0, () => {
        cornerRoom(
          k,
          [
            [0.19, -10.48],
            [a[0] + 0.035, a[1]],
            [cut, -0.04],
            [16.42, -0.04],
            [16.42, -4.38],
            [8.45, -4.38],
            [8.45, -10.48],
          ],
          3,
          2.83,
          '#777565',
          '#866c51'
        )
        k.at(5.1, 0, -10.32, 0, () => bar(k, 4.8, paint, 7, 'DRAUGHT'))
        k.box(2.98, 0.456, -9.42, 0.66, 0.91, 1.35, paint)
        k.box(2.98, 0.927, -9.42, 0.7, 0.055, 1.35, '#835334')
        k.at(0.35, 0, -7.1, Math.PI / 2, () => settle(k, 3.96, '#9a6745'))
        k.at(12.44, 0, -4.22, 0, () => settle(k, 4.82, '#456056'))
        k.at(8.394, 1.806, -6.113, -Math.PI / 2, () => breweryMirror(k, 2.431, 'THE PETERSFIELD'))
        // Brass sconces and framed prints follow the long Hooper Street bench.
        for (const [i, tint] of ['#798892', '#a87c4f', '#8d5748'].entries()) {
          const x = 10.79 + i * 1.647
          k.box(x, 1.806, -4.301, 1.133, 0.873, 0.055, paint)
          k.box(x, 1.806, -4.267, 1.037, 0.777, 0.019, '#e0d2b3')
          k.box(x, 1.806, -4.251, 0.85, 0.597, 0.017, tint)
          k.cyl(x + 0.201, 1.904, -4.237, 0.127, 0.127, 0.022, '#eac888', 9, Math.PI / 2)
          k.tri([x - 0.421, 1.517, -4.228], [x + 0.421, 1.517, -4.228], [x - 0.135, 1.867, -4.228], paint)
        }
        for (const x of [9.19, 15.55]) {
          k.box(x, 1.671, -4.176, 0.067, 0.073, 0.337, 'metal:#bc8844')
          k.cyl(x, 1.809, -4.043, 0.105, 0.157, 0.286, 'light:#efcf91', 8)
        }
        k.at(16.25, 0, -2.38, -Math.PI / 2, () => hearth(k, 2.83, '#895742'))
        for (const [x, z, yaw] of [
          [1.83, -2.35, 0.32],
          [1.62, -6.14, 1.57],
          [1.62, -8.32, 1.57],
          [5.86, -1.65, 0.27],
          [8.52, -2.37, 1.57],
          [11.2, -2.9, 0],
          [13.68, -2.9, 0],
        ]) {
          k.at(x, 0, z, yaw, () => roundTable(k, '#6b3f32'))
          pendant(k, x, z, 2.83, 'metal:#bc8844')
        }
      })
      const rear: Bands = [[99, gault]]
      wall(k, s, E, NE, { tops: eaves, bands: rear })
      const back = opening(3.2, 0.9, 3.6, 5.1),
        low = opening(5, 1.1, 1, 2.3)
      wall(k, s, NE, I, { tops: eaves, bands: rear, ops: [back, low] }, () => {
        for (const o of [back, low]) sash(k, o, { frame: chalk })
      })
      wall(k, s, I, IN, { tops: eaves, bands: rear })

      // Two hipped ranges. The low roof of the wide one runs back to No. 4.
      const deep = -IN[1],
        half = I[0] / 2,
        run = -I[1] / 2,
        [r1, r2] = [7.4, 7.2],
        [w1, w2] = [(r1 - eaves) / half, (r2 - eaves) / run]
      /** A point `u` in from Sturton Street and `v` in from Hooper Street, on the slope of either. */
      const west = (u: number, v: number): Point => [u, eaves + w1 * Math.min(u, 2 * half - u), -v],
        south = (u: number, v: number): Point => [u, eaves + w2 * Math.min(v, 2 * run - v), -v]
      const lay = (...points: Point[]) => slope(k, s, points, slates, eaves)
      const hip = (half * w1) / w2,
        [K, L] = [west(-0.24, cut), south(cut, -0.17)]
      const peak = west(half, hip),
        near = west(1.1, (1.1 * w1) / w2),
        cross: Point = [half + (r1 - r2) / w1, r2, -run]
      wall(k, s, IN, NW, {
        tops: [
          [0, eaves],
          [IN[0] - half, r1],
          [IN[0] - NW[0], eaves],
        ],
        bands: rear,
      })
      lay(K, west(-0.24, deep), west(half, deep), peak, near)
      const edge = [...facets, 6].map((i): Point => {
        const [x, z] = at(i, 0.24 - (0.07 * i) / 6)
        return [x, K[1] + ((L[1] - K[1]) * i) / 6, z]
      })
      for (const i of facets) lay(edge[i], edge[i + 1], near)
      lay(K, edge[0], near)
      lay(edge[6], L, near)
      const tip: Point = [E[0] - run, r2, -run],
        [p, q]: Point[] = [south(E[0] + 0.12, -0.17), [E[0] - 0.1, eaves - 0.06, -(2 * run + 0.17)]]
      lay(L, p, tip, cross, near)
      lay(near, cross, peak)
      lay(p, q, tip)
      lay(q, [2 * half + 0.1, eaves - 0.06, -(2 * run + 0.17)], cross, tip)
      lay(peak, west(half, deep), west(2 * half + 0.15, deep), west(2 * half + 0.15, 2 * run), cross)
      const trim = { trim: iron, gutter: '#2b3032' }
      eavesBoard(k, NW, a, eaves, { ...trim, out: 0.24, drop: 0.08 })
      for (const i of facets)
        eavesBoard(k, at(i), at(i + 1), eaves, {
          ...trim,
          out: 0.23 - i * 0.005,
          drop: 0.08 + i * 0.002,
          ends: [0.035, 0.035],
        })
      eavesBoard(k, d, E, eaves, { ...trim, out: 0.2, drop: 0.09 })
      eavesBoard(k, E, NE, eaves, { ...trim, out: 0.14, drop: 0.07 })
      const lead = '#5b5f60'
      ridge(k, peak, west(half, deep), lead)
      ridge(k, near, peak, lead, 0.07)
      ridge(k, edge[3], near, lead, 0.05)
      ridge(k, cross, tip, lead)
      for (const e of [p, q]) ridge(k, tip, e, lead, 0.07)
      stack(k, {
        x: 1.4,
        z: -3.8,
        wide: 0.5,
        long: 0.62,
        low: 5.9,
        top: 8.7,
        pots: 3,
        brick: coat('gault:#b3a06f'),
        clay: '#c2a274',
      })
      stack(k, {
        x: E[0] - 0.35,
        z: -3.3,
        wide: 0.5,
        long: 0.9,
        low: 5.6,
        top: 8,
        pots: 1,
        brick: gault,
        clay: '#a5452f',
      })
      // Low brick front of the way to the yard, between the pub and the next house.
      onEdge(k, E, [E[0] + 4.25, 0.02], (w) => {
        const foot = s.foot(E, [E[0] + 4, 0]),
          [l, r] = [0.15, 1.65]
        const block = (from: number, to: number, low: number, top: number) =>
          k.box((from + to) / 2, (low + top) / 2, -0.12, to - from, top - low, 0.22, white.tint)
        block(0, l, foot, 2.85)
        block(r, w, foot, 2.85)
        block(l, r, 2.35, 2.85)
        k.box(w / 2, 2.89, -0.12, w, 0.08, 0.3, '#77736a')
        // Iron gate over the dark way.
        k.box((l + r) / 2, (foot + 2.35) / 2, -0.21, r - l, 2.35 - foot, 0.03, '#171a1a')
        for (let x = l + 0.1; x < r; x += 0.12) k.rod(x, foot + 0.05, -0.1, x, 2.33, -0.1, 0.012, iron, 5)
      })
    })
    return true
  },
}
export default model
