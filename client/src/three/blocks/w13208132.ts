import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plate, tileSlope } from '../regional/bodleyMasonry'
import {
  archHoles,
  archStone,
  balcony,
  buff,
  casement,
  cheek,
  face,
  flat,
  frame,
  jamb,
  label,
  parapet,
  roofing,
  sheet,
  side,
  stitch,
  stone,
  string,
  trained,
  white,
  windowHoles,
  windowStone,
  worn,
  type Arched,
  type Hole,
  type Point,
  type Window,
} from '../regional/evansShalev'
import { libraryGate, libraryPorch } from '../regional/jesusRingsPlan'
import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// Quincentenary Library, Jesus College, by Eldred Evans and David Shalev,
// built from 1994 and opened in March 1996. The front to Library Court has
// four round-headed windows, a deep loggia and climbers on wires between them.
// https://cambridge2000.com/cambridge2000/html/0008/P8292227.html (August 2000, the court front)
// https://www.jesus.cam.ac.uk/articles/archive-month-opening-quincentenary-library
// https://thomasguignard.photo/2026/05/21/jesus-college-quincentenary-library-cambridge/ (the skylight over the reading room)
// Positions on the front come from the perspective of the first view. Heights
// and the plan of the roofs follow the public laser survey: ridge 13.1 m, flat
// strip 10.5 m behind the southern half of the front, low terraces at both
// northern corners, garden pavilion 3.4 m. It also shows an open way, about
// 3 m wide, between the library and Library Court, inside the mapped outline.
// No photograph of the west, north or south sides or of the roofs was found.
// Their windows, the pavilion, the slates and the gate are estimates in the
// language of the front.
const top = 10.6,
  cornice = 9.72,
  west = 10,
  spring = 6.35,
  eave = 8,
  terrace = 3.35
/** Ends of the main front along the court side, from the south. */
export const front: Vec2 = [3.1, 33.3]
const corner = 3.9
/** North and south ends of the slate roof. */
const gables = [-515.3, -490.5]

const mix = (a: Vec2, b: Vec2, by: number): Vec2 => {
  const t = by / length(a, b)
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
const line = (k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) =>
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b)))
const pair = (x: number, sill = 1.2, h = 1.75, rows = 5, more: Partial<Window> = {}): Window => ({
  x,
  sill,
  h,
  rows,
  ...more,
})
const arch = (x: number): Arched => ({ x, spring, sill: 4 })

/** The two mouths of the covered way, with their centres along each front. */
const mouths = { east: { x: 34.85, w: 2.05, high: 2.7 }, north: { x: 8.8, w: 2.1, high: 2.7 } }
type Mouth = (typeof mouths)['east']
const mouthHole = ({ x, w, high }: Mouth, base: number): Hole => ({
  x,
  w: w + 2 * jamb,
  low: base,
  high: high + jamb,
})
function mouthStone(k: Kit, { x, w, high }: Mouth, base: number) {
  frame(k, x, w, base, high, 0.2)
  label(k, x, w + 2 * jamb, high + jamb)
}
/** The way turns once, from the court to the garden path in the north. It is
 * drawn from the north front, with the court at the left-hand end. */
function coveredWay(k: Kit, run: number, base: number, floor: Vec2) {
  const { east, north } = mouths,
    tint = 'paintedStock:#a69372'
  const [near, far] = [run - east.x - east.w / 2, run - east.x + east.w / 2],
    [l, r] = [north.x - north.w / 2, north.x + north.w / 2],
    high = east.high,
    x0 = 0.12
  face(k, x0, r, base, high, [], tint, -far)
  sheet(k, [l, base, -near], [x0, base, -near], [x0, high, -near], [l, high, -near], tint)
  cheek(k, l, -0.18, -near, base, high, 1, tint)
  cheek(k, r, -0.18, -far, base, high, -1, tint)
  sheet(k, [r, high, -near], [x0, high, -near], [x0, high, -far], [r, high, -far], '#cfc8b6')
  sheet(k, [r, high, -0.18], [l, high, -0.18], [l, high, -near], [r, high, -near], '#cfc8b6')
  const [a, b] = floor,
    flags = 'flags:#cfc6b5'
  sheet(k, [-0.02, a, -far], [l, b, -far], [l, b, -near], [-0.02, a, -near], flags)
  sheet(k, [l, b, 0.02], [r, b, 0.02], [r, b, -far], [l, b, -far], flags)
}

function loggia(k: Kit, x: number, w: number, base: number, step: number) {
  const high = 6,
    deep = 2,
    floor = 3.55,
    [l, r] = [x - w / 2, x + w / 2]
  frame(k, x, w, base, high, 0.16)
  label(k, x, w + 2 * jamb, high + jamb)
  cheek(k, l, -0.16, -deep, base, high, 1)
  cheek(k, r, -0.16, -deep, base, high, -1)
  sheet(k, [r, high, -0.16], [l, high, -0.16], [l, high, -deep], [r, high, -deep], '#ece8dc')
  // Upper floor: a brick pier on the left, the white rail beside it.
  const back = -deep
  sheet(k, [l, floor, back], [r, floor, back], [r, high, back], [l, high, back], '#e0dccf')
  casement(k, x + 0.75, floor + 0.02, 1.5, 2.15, 6, 2, 2, back + 0.05)
  k.box(l + 0.79, (floor + high) / 2, -1.05, 1.58, high - floor, 0.34, buff)
  balcony(k, l + 1.6, r - 0.02, floor, -0.95)
  k.box(x, floor - 0.02, -1.4, w, 0.05, 1.2, 'flags:#cfc6b5')
  k.box(x, floor - 0.18, -0.92, w, 0.3, 0.3, '#7a7e7d')
  // The library door stands in a glazed screen under the balcony.
  const z = -libraryPorch.deep,
    head = floor - 0.33,
    n = 3,
    bay = (w - 0.12) / n
  for (let i = 0; i <= n; i++)
    k.box(l + 0.06 + i * bay, (step + head) / 2, z + 0.03, 0.12, head - step, 0.14, white)
  for (let i = 0; i < n; i++)
    casement(k, l + 0.06 + (i + 0.5) * bay, step + 0.1, bay - 0.12, head - step - 0.1, 7, 2, 2, z)
  k.box(x, step + 0.05, z, w, 0.1, 0.12, stone)
  flat(k, l, r, 0.02, z, step, 'flags:#cfc6b5')
}

function courtFront(k: Kit, w: number, base: number, step: (x: number) => number) {
  const [s, n] = front
  const arches = [7.6, 20.75, 24.4, 28.1].map(arch)
  const lights = [...arches.map(({ x }) => pair(x)), pair(15.55, 7.85, 1, 3, { small: true })]
  const porch = libraryPorch
  face(k, s, n, base, top - 0.1, [
    ...arches.flatMap(archHoles),
    ...lights.flatMap(windowHoles),
    { x: porch.x, w: porch.w + 2 * jamb, low: base, high: 6 + jamb },
  ])
  for (const o of arches) archStone(k, o)
  for (const o of lights) windowStone(k, o)
  loggia(k, porch.x, porch.w, base, step(porch.x))
  string(k, s, n, cornice)
  string(k, s, 12.4, spring - 0.03, [], 0.05)
  string(k, 12.4, 18.75, 7.45, [], 0.05)
  string(k, 18.75, 29.7, spring - 0.03, [], 0.05)
  string(k, 29.7, n, 7.5, [], 0.05)
  for (const x of [12.4, 18.75, 29.7]) stitch(k, x, spring, cornice - 0.05)
  parapet(k, s, n, top, eave)
  if (k.scope === 'district') [12.1, 18.5, 22.55, 26.3, 29.8].forEach((x, i) => trained(k, x, spring, i + 3))
  // Passage from the chapel side, under a terrace with a white rail.
  face(k, n, w, base, terrace, [mouthHole(mouths.east, base)])
  mouthStone(k, mouths.east, base)
  stitch(k, n + 0.2, mouths.east.high + 0.35, terrace)
  k.box((n + w) / 2, terrace + 0.03, -0.12, w - n, 0.12, 0.34, worn)
  balcony(k, n + 0.05, w - 0.05, terrace + 0.08, -0.14)
}

function northEnd(k: Kit, w: number, base: number, run: number, floor: Vec2) {
  const [l, r] = [3.7, w - 3.7],
    x = (l + r) / 2,
    high = 9.2
  const lights = [x - 3.15, x + 3.15].flatMap((u) => [pair(u, 1, 1.78), pair(u, 4.15, 2.07, 6)]),
    middle: Arched = { x, spring: 6.1, sill: 3.95 }
  face(k, l, r, base, high - 0.1, [
    ...lights.flatMap(windowHoles),
    ...archHoles(middle),
    mouthHole(mouths.north, base),
  ])
  for (const o of lights) windowStone(k, o)
  archStone(k, middle)
  mouthStone(k, mouths.north, base)
  coveredWay(k, run, base, floor)
  string(k, l, r, high - 0.88)
  parapet(k, l, r, high, 8.7)
  face(k, 0, l, base, terrace, [])
  k.box(l / 2, terrace + 0.03, -0.12, l, 0.12, 0.34, worn)
  balcony(k, 0.1, l - 0.02, terrace + 0.08, -0.14)
  const o = pair((r + w) / 2, 1, 1.5)
  face(k, r, w, base, terrace, windowHoles(o))
  windowStone(k, o)
  k.box((r + w) / 2, terrace + 0.03, -0.12, w - r, 0.12, 0.34, worn)
}

function gardenSide(k: Kit, from: number, to: number, base: number, xs: number[]) {
  const arches = xs.map(arch),
    lights = xs.map((x) => pair(x))
  face(k, from, to, base, west - 0.1, [...arches.flatMap(archHoles), ...lights.flatMap(windowHoles)])
  for (const o of arches) archStone(k, o)
  for (const o of lights) windowStone(k, o)
  string(k, from, to, west - 0.88)
  string(k, from, to, spring - 0.03, [], 0.05)
  parapet(k, from, to, west, eave)
}

function pavilion(k: Kit, site: Feature) {
  const p = site.points,
    high = 3.5
  const wall = (i: number, lights: (w: number, step: number) => Window[]) =>
    side(k, site, p[i], p[(i + 1) % p.length], (w, base, step) => {
      const list = lights(w, step(w / 2))
      face(k, 0, w, base, high - 0.05, list.flatMap(windowHoles))
      for (const o of list) windowStone(k, o)
      string(k, 0, w, 3, [], 0.06)
      parapet(k, 0, w, high, 3.2, 0.3)
    })
  const mid = (triple: boolean) => (w: number) => [{ ...pair(w / 2, 0.6, 1.9, 6), triple }]
  for (const i of [13, 14, 2, 3]) wall(i, () => [])
  for (const i of [15, 1]) wall(i, mid(true))
  for (const i of [16, 0, 17, 19]) wall(i, (w) => [{ ...pair(w / 2, 0.6, 1.9, 6), small: w < 1.9 }])
  wall(18, (w, step) => [{ ...pair(w / 2, 0.6, 1.9, 6), triple: true, door: step + 0.1 }])
  const roof = (l: number, r: number, n: number, s: number) =>
    k.box((l + r) / 2, 3.15, (n + s) / 2, r - l, 0.1, s - n, roofing)
  roof(447.9, 454.1, -502.6, -494.8)
  roof(446, 448, -501.1, -498.3)
  roof(454, 455.8, -500.9, -498.1)
}

/** The open way between the two buildings. */
function gap(k: Kit, site: Feature, inner: Vec2, outer: Vec2) {
  const p = site.points
  // The brick return of the front stands above the lower southern roof.
  line(k, inner, outer, (w) => {
    face(k, 0, w, -0.3, 8.3, windowHoles(pair(2.6, 1.2)))
    windowStone(k, pair(2.6, 1.2))
    face(k, w - 1.3, w, 8.3, top - 0.1)
    string(k, 0, w, 7.5)
    string(k, w - 1.3, w, cornice)
    parapet(k, 0, w - 1.3, 8.4, eave - 0.1)
    parapet(k, w - 1.3, w, top, eave - 0.1)
    cheek(k, w - 1.3, -0.34, 0, 8.4, top - 0.1, -1)
  })
  // The path runs on to the yard behind the library, so the plain iron gate at
  // the court end stands open against both walls.
  line(k, p[10], outer, (w) => {
    const iron = 'enamel:#24282a',
      { from: hinge, in: back, lean } = libraryGate,
      half = w / 2 - hinge
    for (const s of [-1, 1])
      k.at(s < 0 ? hinge : w - hinge, 0, -back, (s * Math.PI) / 2 - s * lean, () => {
        const at = (u: number) => -s * u
        for (const u of [0.02, half]) k.box(at(u), 0.98, 0, 0.05, 2.1, 0.05, iron)
        for (const y of [0.12, 1.15, 1.95]) k.box(at(half / 2), y, 0, half, 0.035, 0.035, iron)
        const n = Math.round(half / 0.13)
        for (let i = 1; i < n; i++) k.box(at((half * i) / n), 1.03, 0, 0.018, 1.86, 0.018, iron)
      })
    flat(k, 0, w, 0.02, -5.9, 0.015, 'flags:#cbc2b1')
  })
}

export default {
  id: 'w13208132',
  name: 'Quincentenary Library, Jesus College',
  partOf: 'w161063724',
  view: [490, -487.6, 473.4, -500, 5],
  wall: buff,
  mass(k, site) {
    const p = site.points
    const [south, north] = front.map((t) => mix(p[10], p[11], t)),
      nw = mix(p[12], p[13], corner),
      ne: Vec2 = [mix(p[11], p[12], 3.7)[0], north[1]],
      nm: Vec2 = [mix(p[12], p[11], 3.7)[0], nw[1]],
      inner: Vec2 = [p[8][0], south[1]]
    side(k, site, p[10], p[11], (w, base, step) => courtFront(k, w, base, step))
    const run = length(p[10], p[11])
    let court = 0
    side(k, site, p[10], p[11], (_w, _base, step) => (court = step(mouths.east.x)))
    side(k, site, p[11], p[12], (w, base, step) => northEnd(k, w, base, run, [court, step(mouths.north.x)]))
    side(k, site, p[12], p[13], (w, base) => {
      face(k, 0, corner, base, terrace)
      k.box(corner / 2, terrace + 0.03, -0.12, corner, 0.12, 0.34, worn)
      gardenSide(k, corner, w, base, [9.1, 12.8, 16.45])
    })
    // Above the pavilion the garden wall runs on.
    line(k, p[13], p[4], (w) => {
      face(k, 0, w, 3, west - 0.1)
      string(k, 0, w, west - 0.88)
      string(k, 0, w, spring - 0.03, [], 0.05)
      parapet(k, 0, w, west, eave)
    })
    side(k, site, p[4], p[5], (w, base) => {
      const end = 7.4,
        high = 8.4
      gardenSide(k, 0, end, base, [3.7])
      cheek(k, end, 0, -0.34, high, west - 0.1, 1)
      const lights = [pair(11.05, 1.1, 1.78), pair(11.05, 4.2, 2.07, 6)].map((o) => ({ ...o, triple: true }))
      face(k, end, w, base, high - 0.1, lights.flatMap(windowHoles))
      for (const o of lights) windowStone(k, o)
      string(k, end, w, 7.5)
      parapet(k, end, w, high, 7.9)
    })
    const plain = (i: number, lights: (w: number, step: number) => Window[]) =>
      side(k, site, p[i], p[i + 1], (w, base, step) => {
        const list = lights(w, step(w / 2))
        face(k, 0, w, base, 8.3, list.flatMap(windowHoles))
        for (const o of list) windowStone(k, o)
        string(k, 0, w, 7.5)
        parapet(k, 0, w, 8.4, 7.9)
      })
    plain(5, (w) => [pair(w / 2, 1.1, 1.78), pair(w / 2, 4.2, 2.07, 6)].map((o) => ({ ...o, triple: true })))
    plain(6, (w) => [pair(w / 2, 4.2, 2.07, 6)])
    plain(7, (w, step) => [
      { ...pair(3.4, 0.87, 1.78), triple: true, door: step + 0.12 },
      pair(3.4, 4.2, 2.07, 6),
    ])
    line(k, p[8], inner, (w) => face(k, 0, w, -0.3, 8.3))
    gap(k, site, inner, south)
    pavilion(k, site)

    // Walls that rise behind the two northern terraces.
    line(k, north, ne, (w) => {
      face(k, 0, w, terrace, top - 0.1)
      string(k, 0, w, cornice)
      parapet(k, 0, w, top, 8.7)
      cheek(k, w, 0, -0.34, 8.7, top - 0.1, 1)
    })
    line(k, nm, nw, (w) => {
      face(k, 0, w, terrace, west - 0.1)
      string(k, 0, w, west - 0.88)
      parapet(k, 0, w, west, 8.7)
      cheek(k, 0, -0.34, 0, 8.7, west - 0.1, -1)
    })
    const over = (a: Vec2, b: Vec2, door: boolean) =>
      line(k, a, b, (w) => {
        const o: Hole = { x: w / 2, w: 2.5, low: terrace, high: 5.75 }
        face(k, 0, w, terrace, 9.1, door ? [o] : [])
        string(k, 0, w, 9.2 - 0.88)
        parapet(k, 0, w, 9.2, 8.7)
        if (!door) return
        const [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
        cheek(k, l, 0, -1.1, o.low, o.high, 1)
        cheek(k, r, 0, -1.1, o.low, o.high, -1)
        sheet(k, [r, o.high, 0], [l, o.high, 0], [l, o.high, -1.1], [r, o.high, -1.1], '#ece8dc')
        sheet(k, [l, o.low, -1.1], [r, o.low, -1.1], [r, o.high, -1.1], [l, o.high, -1.1], '#dedacd')
        casement(k, o.x + 0.3, o.low + 0.1, 1.3, 2.1, 6, 2, 2, -1.05)
        k.box(o.x, o.high + 0.06, 0.02, o.w + 0.2, 0.12, 0.12, stone)
      })
    const [ec, wc] = [mix(p[11], p[12], 3.7), mix(p[12], p[11], 3.7)]
    over(ne, ec, true)
    over(wc, nm, false)

    // Flat roofs, a little inside the walls.
    const top3 = terrace - 0.02
    const level = (ring: Vec2[], y: number, tint = roofing) => {
      const at = ([x, z]: Vec2): Point => [x, y, z]
      for (let i = 2; i < ring.length; i++) k.tri(at(ring[0]), at(ring[i - 1]), at(ring[i]), tint)
    }
    level([north, p[11], ec, ne], top3, 'flags:#c9c1b1')
    level([nm, wc, p[12], nw], top3)
    const E = (z: number): Vec2 => mix(p[10], p[11], p[10][1] - z),
      W = (z: number): Vec2 => [z < p[13][1] ? mix(p[12], p[13], z - p[12][1])[0] : p[4][0], z]
    const [zn, zs] = gables
    level([E(zn), north, nw, W(zn)], 8.7)
    level([ne, ec, wc, nm], 8.7)
    const mid: Vec2 = [p[4][0], inner[1]]
    level([south, E(zs), W(zs), mid, inner], 7.9)
    level([mid, [p[4][0], p[7][1]], p[7], p[8], inner], 7.9)
    level([[p[4][0], p[7][1]], p[5], p[6], p[7]], 7.9)
    roofs(k, E, W, zn, zs)
    return true
  },
} satisfies BuildingDetail

/** Slates on both sides of a glazed ridge, between two brick gables. */
function roofs(k: Kit, E: (z: number) => Vec2, W: (z: number) => Vec2, zn: number, zs: number) {
  const slate = 'slate:#8d959b',
    pitch = 0.625,
    lamp = 1.25
  const at = (z: number) => {
    const [e, w] = [E(z)[0] - 0.33, W(z)[0] + 0.33],
      x = (e + w) / 2,
      high = eave + ((e - w) / 2) * pitch
    return { e, w, x, high, side: high - lamp * pitch }
  }
  const [n, s] = [at(zn), at(zs)]
  tileSlope(k, [n.w, eave, zn], [s.w, eave, zs], [s.x - lamp, s.side, zs], [n.x - lamp, n.side, zn], slate)
  tileSlope(k, [s.e, eave, zs], [n.e, eave, zn], [n.x + lamp, n.side, zn], [s.x + lamp, s.side, zs], slate)
  // Raised patent glazing with grey bars.
  const glass = 'glass:#8c9da5',
    up = 0.14
  sheet(
    k,
    [n.x - lamp, n.side + up, zn],
    [s.x - lamp, s.side + up, zs],
    [s.x, s.high + up, zs],
    [n.x, n.high + up, zn],
    glass
  )
  sheet(
    k,
    [s.x + lamp, s.side + up, zs],
    [n.x + lamp, n.side + up, zn],
    [n.x, n.high + up, zn],
    [s.x, s.high + up, zs],
    glass
  )
  const count = 20,
    tilt = Math.atan(pitch)
  for (let i = 0; i <= count; i++) {
    const o = at(zn + ((zs - zn) * i) / count),
      z = zn + ((zs - zn) * i) / count
    for (const d of [-1, 1])
      k.box(
        o.x + (d * lamp) / 2,
        (o.side + o.high) / 2 + up,
        z,
        lamp / Math.cos(tilt),
        0.09,
        0.07,
        '#a3a9aa',
        0,
        0,
        -d * tilt
      )
  }
  for (const d of [-1, 0, 1])
    k.rod(
      n.x + d * lamp,
      (d ? n.side : n.high) + up,
      zn,
      s.x + d * lamp,
      (d ? s.side : s.high) + up,
      zs,
      0.07,
      '#a3a9aa',
      4
    )
  // The gables, with a stone verge on each slope.
  for (const [z, o, facing, low] of [
    [zn, n, -1, 8.6],
    [zs, s, 1, 7.8],
  ] as const) {
    k.at(o.x, 0, z, facing < 0 ? Math.PI : 0, () => {
      const half = (o.e - o.w) / 2
      plate(
        k,
        [
          [-half, low],
          [half, low],
          [half, eave],
          [lamp, o.side + up],
          [0, o.high + up],
          [-lamp, o.side + up],
          [-half, eave],
        ],
        [],
        0.02,
        buff
      )
      for (const d of [-1, 1])
        k.box(
          (d * half) / 2,
          (eave + o.high) / 2 + 0.1,
          -0.12,
          half / Math.cos(tilt),
          0.12,
          0.4,
          worn,
          0,
          0,
          -d * tilt
        )
    })
  }
  // Flat roof over the upper gallery, behind the southern half of the front.
  const z0 = -502.85,
    lead = 10.42,
    inset = (lead - eave) / pitch
  const [a, b] = [at(z0), at(zs)]
  sheet(k, [b.e, lead, zs], [a.e, lead, z0], [a.e - inset, lead, z0], [b.e - inset, lead, zs], roofing)
  k.tri([a.e, eave, z0], [a.e - inset, lead, z0], [a.e, lead, z0], buff, [
    [0, eave],
    [inset, lead],
    [0, lead],
  ])
  k.tri([b.e, eave, zs + 0.03], [b.e, lead, zs + 0.03], [b.e - inset, lead, zs + 0.03], buff, [
    [0, eave],
    [0, lead],
    [inset, lead],
  ])
}
