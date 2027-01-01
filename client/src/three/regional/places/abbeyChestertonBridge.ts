import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Floor } from '../placeFloors'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import {
  at,
  banks,
  bays,
  bearing,
  beds,
  bulge,
  edge,
  flights,
  length,
  north,
  rise,
  seats,
  soffit,
  south,
} from './plans/abbeyChestertonBridge'

// Abbey–Chesterton Bridge. The 2026 view from Ditton Meadows sets the
// repeating rhythm, taper and camber. The 2025 view on the bridge shows
// the running surfaces and internal folds. John Sutton, Geograph.
// https://www.geograph.org.uk/photo/8344613
// https://www.geograph.org.uk/photo/7989823
// https://www.knightarchitects.co.uk/bridges/abbey-chesterton-footbridge
// The steel is painted duck egg on the river side and pearl grey inside.
// Bare steel is reserved for handrails, reveals and fixings.
const blue = 'enamel:#b9dcd7'
const pearl = 'enamel:#d4dddc'
const steel = 'metal:#a9b5b9'
const shadow = 'metal:#4c6869'
const concrete = 'castConcrete:#a49d8d'
const white = 'marking:#ede8d7'
const asphalt = 'asphalt:#686668'
const oak = 'weatheredOak:#796844'
const rake = 0.23
const line = (k: Kit, a: P3, b: P3, r: number, tint: string) => k.rod(...a, ...b, r, tint, 6)
const lift = ([x, y, z]: P3, d: number): P3 => [x, y + d, z]
const mix = (a: P3, b: P3, t: number): P3 => [
  a[0] + t * (b[0] - a[0]),
  a[1] + t * (b[1] - a[1]),
  a[2] + t * (b[2] - a[2]),
]

// A flat strip following the slope between two posts.
function beam(k: Kit, a: P3, b: P3, height: number, width: number, tint: string) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    dz = b[2] - a[2]
  k.box(
    ...mix(a, b, 0.5),
    Math.hypot(dx, dy, dz),
    height,
    width,
    tint,
    0,
    Math.atan2(-dz, dx),
    Math.atan2(dy, Math.hypot(dx, dz))
  )
}

// The lattice is part of the U beam. Both faces turn through the openings
// into the web. Leave the inverted triangular windows open to the Cam.
function panel(k: Kit, i: number, side: number) {
  const u = i / bays,
    v = (i + 1) / bays,
    mid = (u + v) / 2
  const top = (t: number) => 2 - (side < 0 ? 0.6 : 0.9) * (1 - bulge(t))
  function point(t: number, h: number, out: number): P3 {
    return at(t * length, side * (edge(t) + rake * h + out), rise(t) + h)
  }
  const downstream = side > 0
  const face = (points: P3[], tint: string, outer = true) =>
    sheet(k, downstream === outer ? points : points.reverse(), tint)
  function skin(out: number, outer: boolean) {
    const a = point(u, -0.06, out),
      b = point(v, -0.06, out)
    const c = point(u, top(u), out),
      d = point(v, top(v), out)
    // Recess the foot of each opening to fold the web. Even the short
    // panels next to the bearings keep a clear triangular opening.
    const m = point(mid, 0.82, out - 0.028)
    const l = point(u + 0.09 / bays, top(u + 0.09 / bays) - 0.105, out)
    const r = point(v - 0.09 / bays, top(v - 0.09 / bays) - 0.105, out)
    const finish = outer ? blue : pearl
    face([a, b, m], finish, outer)
    face([a, m, l], finish, outer)
    face([a, l, c], finish, outer)
    face([m, b, r], finish, outer)
    face([r, b, d], finish, outer)
    face([l, r, d, c], finish, outer)
    if (outer) {
      const base = (t: number) => at(t * length, side * (edge(t) - 0.19), soffit)
      face([base(u), base(v), b, a], blue)
      const knee = point(mid, -0.06, out)
      beam(k, base(mid), knee, 0.051, 0.051, shadow)
      beam(k, knee, m, 0.051, 0.051, shadow)
    }
    return [c, d, r, m, l]
  }
  const inside = skin(0, false),
    outside = skin(0.16, true)
  for (const [j, h] of [
    [0, 1],
    [2, 3],
    [3, 4],
    [4, 2],
  ]) {
    face([inside[j], inside[h], outside[h], outside[j]], steel, j !== 0)
    beam(k, outside[j], outside[h], 0.061, 0.061, pearl)
  }
  if (i === 0) face([point(u, -0.06, 0), point(u, -0.06, 0.16), outside[0], inside[0]], blue)
  if (i === bays - 1) face([point(v, -0.06, 0.16), point(v, -0.06, 0), inside[1], outside[1]], blue)
  const hold = (t: number) => point(t, 0.99, -0.1)
  line(k, hold(u), hold(v), 0.042, steel)
  line(k, point(u, 0.91, 0.05), hold(u), 0.028, shadow)
  if (i === bays - 1) line(k, point(v, 0.91, 0.05), hold(v), 0.028, shadow)
}

function span(k: Kit, i: number) {
  const u = i / bays,
    v = (i + 1) / bays
  function band(left: number, right: number, tint: string, y = 0) {
    const p = (t: number, r: number) => at(length * t, edge(t) * r, rise(t) + y)
    sheet(k, [p(u, left), p(u, right), p(v, right), p(v, left)], tint)
  }
  band(-1, 0.095, 'aggregate:#c2a66e')
  band(0.095, 1, 'aggregate:#cdb987')
  band(0.074, 0.116, white, 0.006)
  const below = (t: number, side: number) => at(length * t, side * (edge(t) - 0.19), soffit)
  sheet(k, [below(u, 1), below(u, -1), below(v, -1), below(v, 1)], shadow)
  for (const side of [-1, 1]) panel(k, i, side)
}

function abutments(k: Kit) {
  k.at(2676.4, 0, -1783.3, Math.atan2(43.2, 15), () => {
    for (const [s, dir] of [
      [bearing, 1],
      [length - bearing, -1],
    ]) {
      const x = s - (dir * (bearing + 0.65)) / 2
      k.box(x, 2.04, 0, bearing + 0.65, 3.38, 5.32, concrete)
      k.box(x, 3.4, 0, bearing + 0.72, 0.19, 5.45, 'castConcrete:#716e63')
      for (const side of [-1, 1]) {
        k.box(x, 3.515, side * 1.96, 0.64, 0.15, 0.5, shadow)
      }
    }
  })
}

// Graded earthworks and low concrete upstands. Leave the two openings
// where the steps join the asphalt above the towpath and jetty.
function sideWall(k: Kit, a: P3, b: P3) {
  function base([x, , z]: P3): P3 {
    return [x, k.ground(x, z) - 0.13, z]
  }
  sheet(k, [base(a), base(b), b, a], concrete)
}

function timber(k: Kit, a: P3, b: P3) {
  const count = Math.ceil(Math.hypot(a[0] - b[0], a[2] - b[2]) / 2.44)
  for (let j = 0; j <= count; j++) k.box(...lift(mix(a, b, j / count), 0.63), 0.106, 1.29, 0.106, oak)
  for (const h of [0.29, 0.58, 0.88, 1.18]) beam(k, lift(a, h), lift(b, h), 0.109, 0.056, oak)
}

// February 2022, north landing. The metal screens finish just short of
// the tactile paving. An open handrail continues up to the timber posts.
// https://www.geograph.org.uk/photo/7104335
function screen(k: Kit, a: P3, b: P3, side: number, first: boolean) {
  const run = Math.hypot(a[0] - b[0], a[2] - b[2])
  const off = (t: number, y: number, width: number): P3 => {
    const [x, h, z] = mix(a, b, t)
    return [x - (side * (b[2] - a[2]) * width) / run, h + y, z + (side * (b[0] - a[0]) * width) / run]
  }
  const top = (t: number) => (first ? 1.32 - 0.17 * t : 1.15 - 0.055 * t)
  beam(k, off(0, 0.21, 0.045), off(1, 0.21, 0.045), 0.46, 0.25, 'castConcrete:#c6c4b9')
  // The last perforated sheet is cut on the diagonal. Continue the
  // tubular rail past it on freestanding raking posts.
  const end = first ? 1 : 0.385
  const toe = first ? 1 : 0.735
  const face = [off(0, 0.435, 0), off(toe, 0.435, 0), off(end, top(end), 0.12), off(0, top(0), 0.12)]
  sheet(k, face, 'perforated:#98a1a4')
  sheet(k, face.reverse(), 'perforated:#98a1a4')
  if (first) {
    // The west lattice leans farther out than the screen. Close the
    // change in rake over the bearing at each end (Geograph 7056787).
    const t = side > 0 ? 0 : 1
    const lip = (h: number) => at(t * length, -edge(t) - rake * h, rise(t) + h)
    const plate = [off(0, 0.435, 0), lip(0.435), lip(1.4), off(0, top(0), 0.12)]
    sheet(k, plate, steel)
    sheet(k, plate.reverse(), steel)
    beam(k, off(0, top(0), 0.12), lip(1.4), 0.056, 0.081, steel)
  }
  const cap = (t: number) => off(t, top(t), 0.031)
  beam(k, cap(0), cap(end), 0.056, 0.316, 'metal:#b8afa7')
  beam(k, off(0, top(0) - 0.05, -0.17), off(end, top(end) - 0.05, -0.17), 0.036, 0.096, steel)
  const count = Math.round((run * end) / 1.82)
  for (let j = 0; j <= count; j++) {
    const t = (end * j) / count
    beam(k, off(t, 0.405, -0.022), off(t, top(t), 0.064), 0.067, 0.064, steel)
    if (j === count) break
    for (let n = 0; n < 8; n++) {
      const u = ((j + n / 8) * end) / count
      k.cyl(...off(u, top(u) - 0.03, -0.169), 0.007, 0.009, 0.015, steel, 6)
    }
  }
  if (!first) {
    line(k, off(end, top(end), 0.1), off(1, top(1), 0.1), 0.032, steel)
    for (let i = 0; i <= 4; i++) {
      const t = toe + ((1 - toe) * i) / 4
      beam(k, off(t, 0.435, -0.025), off(t, top(t), 0.1), 0.064, 0.058, steel)
    }
  }
}

// From the north steps the downstream cheek is solid. The concrete
// parapet falls away to meet the timber railing on the landing.
// https://www.geograph.org.uk/photo/7056787
// https://www.geograph.org.uk/photo/7824587
function wing(k: Kit, a: P3, b: P3, side: number, first: boolean) {
  const dx = b[0] - a[0],
    dz = b[2] - a[2],
    d = Math.hypot(dx, dz)
  const point = (t: number, offset: number, height: number): P3 => {
    const [x, y, z] = mix(a, b, t)
    return [x - (side * offset * dz) / d, y + height, z + (side * offset * dx) / d]
  }
  const high = (t: number) => (first ? 1.1 - 0.12 * t : 0.98 - 0.56 * t)
  const crown = (t: number) => point(t, 0.32, high(t))
  const low = (t: number): P3 => {
    const [x, , z] = point(t, 0.05, 0)
    return [x, k.ground(x, z) - 0.08, z]
  }
  const outer = (t: number, h: number) => mix(low(t), crown(t), h)
  const inner = (t: number) => point(t, -0.052, high(t))
  const face = (points: P3[], tint: string) => sheet(k, side > 0 ? points : points.reverse(), tint)
  face([low(0), low(1), crown(1), crown(0)], 'castConcrete:#ada797')
  face([point(1, -0.052, -0.05), point(0, -0.052, -0.05), inner(0), inner(1)], 'castConcrete:#c1b7a4')
  face([crown(0), crown(1), inner(1), inner(0)], 'castConcrete:#d0c6b0')
  face([low(0), crown(0), inner(0), point(0, -0.052, -0.05)], concrete)
  face([low(1), point(1, -0.052, -0.05), inner(1), crown(1)], concrete)
  beam(k, crown(0), crown(1), 0.045, 0.058, steel)
  beam(k, outer(0.49, 0.08), outer(0.49, 0.99), 0.022, 0.022, 'castConcrete:#746c61')
  // Broad areas of colour on the outside walls by June 2026. Keep the
  // concrete margins. The small marks are indistinct from this bank.
  const stripe = (
    lo: number,
    hi: number,
    bottom: number,
    top: number,
    width: number,
    tint: string,
    lift: number
  ) => {
    const p = (t: number, y: number): P3 => {
      const [x, h, z] = outer(t, y)
      return [x - (side * lift * dz) / d, h, z + (side * lift * dx) / d]
    }
    face([p(bottom, lo), p(bottom + width, lo), p(top + width, hi), p(top, hi)], 'castConcrete:' + tint)
  }
  stripe(0.09, 0.927, 0.012, 0.012, 0.976, '#18272a', 0.014)
  if (first) {
    stripe(0.22, 0.77, 0.08, 0.52, 0.18, '#316b89', 0.021)
    stripe(0.12, 0.68, 0.23, 0.48, 0.15, side > 0 ? '#8c3024' : '#234454', 0.028)
    stripe(0.63, 0.72, 0.29, 0.23, 0.37, '#b8c3b9', 0.033)
    stripe(0.29, 0.52, 0.86, 0.74, 0.065, '#d0c9b3', 0.026)
  } else {
    stripe(0.28, 0.77, 0.29, 0.43, 0.132, '#9ca7ac', 0.022)
    stripe(0.57, 0.68, 0.05, 0.24, 0.3, side > 0 ? '#a44523' : '#5b7346', 0.028)
    stripe(0.33, 0.726, 0.55, 0.74, 0.13, '#ad6a20', 0.027)
  }
  if (!first) {
    for (const t of [0.19, 0.59, 1])
      beam(k, point(t, -0.109, high(t) - 0.06), point(t, 0.032, 1.16), 0.091, 0.111, oak)
    beam(k, point(0.19, 0, 1.13), point(1, 0, 1.13), 0.108, 0.056, oak)
    beam(k, point(0.59, -0.06, 0.85), point(1, -0.06, 0.85), 0.105, 0.056, oak)
  }
}

// The symbols face traffic coming onto the span. Keep all of the
// strokes in the two sloping triangles of the landing.
function symbols(k: Kit, [a, b, c, d]: Floor['corners'], south: boolean) {
  function at([x, z]: Vec2): P3 {
    const u = 0.5 + (south ? -x : x) / 4.15
    const t = 0.77 - z / 5
    return lift(t < u ? mix(a, mix(b, c, t / u), u) : mix(a, mix(d, c, u / t), t), 0.009)
  }
  function mark([x, z]: Vec2, [u, v]: Vec2, width = 0.075) {
    const r = width / (2 * Math.hypot(u - x, v - z))
    const dx = (v - z) * r,
      dz = (x - u) * r
    const face: Vec2[] = [
      [x + dx, z + dz],
      [u + dx, v + dz],
      [u - dx, v - dz],
      [x - dx, z - dz],
    ]
    sheet(k, (south ? face : face.reverse()).map(at), white)
  }
  for (const x of [-1.36, -0.48]) {
    const tyre = (n: number): Vec2 => [
      x + 0.273 * Math.cos((n * Math.PI) / 6),
      -0.3 + 0.395 * Math.sin((n * Math.PI) / 6),
    ]
    for (let i = 0; i < 12; i++) mark(tyre(i), tyre(i + 1))
  }
  const crank: Vec2 = [-0.94, -0.32],
    seat: Vec2 = [-0.73, 0.39],
    fork: Vec2 = [-1.23, 0.38]
  mark(crank, seat)
  mark(seat, [-0.48, -0.3])
  mark([-0.48, -0.3], crank)
  mark(fork, crank)
  mark(fork, seat)
  mark([-1.36, -0.3], [-1.17, 0.57])
  mark([-1.17, 0.56], [-1.01, 0.64])
  mark([-0.86, 0.46], [-0.59, 0.46])
  const hip: Vec2 = [1.1, -0.07],
    shoulder: Vec2 = [1.05, 0.31]
  mark(hip, shoulder, 0.22)
  for (const dir of [-1, 1]) {
    mark(hip, [1.1 + dir * 0.31, -0.69], 0.145)
    mark(shoulder, [1.05 + dir * 0.38, 0.31 - dir * 0.23], 0.12)
  }
  k.cyl(...at([1, 0.56]), 0.133, 0.133, 0.01, white, 10)
}

// The seat caps the low concrete cheek. Its rails run along the rear
// edge so the timber surface remains clear. The 2021 north-landing
// photograph shows the plank and the post beside it.
function bench(k: Kit, { strip }: (typeof seats)[number]) {
  const [a, b] = strip(0.135)
  beam(k, lift(a, 0.195), lift(b, 0.195), 0.44, 0.44, concrete)
  for (const offset of [-0.033, 0.076, 0.185, 0.294]) {
    const [p, q] = strip(offset)
    beam(k, lift(p, 0.44), lift(q, 0.44), 0.056, 0.104, 'weatheredOak:#b29057')
  }
  // Three boards sit against the raking posts on the planter side.
  // Keep the projecting top edge away from the usable path.
  const rear = (y: number) => strip(0.337 + 0.191 * y).map((p) => lift(p, y))
  const foot = rear(0.015),
    head = rear(1.303)
  for (let i = 0; i < 2; i++) beam(k, foot[i], head[i], 0.096, 0.096, oak)
  for (const y of [0.645, 0.921, 1.194]) {
    const [p, q] = rear(y)
    beam(k, p, q, 0.096, 0.048, oak)
    beam(k, q, lift(strip(0)[1], y), 0.096, 0.048, oak)
  }
}

function ramp(k: Kit, f: Floor, i: number, south: boolean) {
  const {
    corners: [a, b, c, d],
    rails,
  } = f
  // Paler surfacing beyond the turn down the Ditton Meadows approach,
  // as in Geograph 8074346 before the bend was eased (8107642).
  sheet(k, f.corners, south && i > 4 ? 'asphalt:#c6c1b7' : asphalt)
  if (i < 4) {
    const t = south ? 0.45 : 0.55
    const pa = (u: number) => lift(mix(a, b, t + u), 0.008)
    const pb = (u: number) => lift(mix(d, c, t + u), 0.008)
    sheet(k, [pa(-0.012), pa(0.012), pb(0.012), pb(-0.012)], white)
  }
  if (i === 1) symbols(k, f.corners, south)
  if (i === 2) {
    // The cycle half has ribs along the path and the footway has the
    // same ribs across it. Keep the slabs aligned to that change.
    function strip(left: number, right: number, start: number, end: number, y: number, tint: string) {
      const p = (u: number, t: number) => lift(mix(mix(a, b, u), mix(d, c, u), t), y)
      sheet(k, [p(left, start), p(right, start), p(right, end), p(left, end)], tint)
    }
    const tint = 'castConcrete:#ad9056'
    const offset = south ? 0.065 : 0.055
    for (let j = 0; j < 9; j++) {
      const left = offset + j * 0.098,
        right = left + 0.097
      for (let row = 0; row < 4; row++) strip(left, right, row * 0.25, row * 0.25 + 0.246, 0.014, tint)
    }
    for (let i = 0; i < 20; i++) {
      const u = offset + 0.0245 * (i + 0.5) + (south ? 0.392 : 0)
      strip(u - 0.0035, u + 0.0035, 0, 1, 0.02, 'castConcrete:#bda371')
    }
    for (let i = 0; i < 16; i++) {
      const t = (i + 0.5) / 16
      const u = offset + (south ? 0 : 0.49)
      strip(u, u + 0.392, t - 0.009, t + 0.009, 0.02, 'castConcrete:#bda371')
    }
  }
  const side = (p: P3, q: P3, dir: number) => {
    if (dir > 0) sideWall(k, p, q)
    else sideWall(k, q, p)
    if (i < 4 && dir === (south ? -1 : 1)) {
      if (i < 2) wing(k, p, q, dir, i === 0)
      if (i === 2) bench(k, seats[south ? 0 : 1])
      return
    }
    if (i < 2) screen(k, p, q, dir, i === 0)
    else timber(k, p, q)
  }
  if (rails & 1) side(a, d, -1)
  if (rails & 2) side(b, c, 1)
}

function stair(k: Kit, link: Floor, flight: Floor) {
  sheet(k, link.corners, asphalt)
  // Ribbed paving on the landing and ochre nosings on the treads.
  // The square north-bank view shows the end of the inset (7056787).
  const [u, v, w, x] = link.corners
  const inset = (s: number, t: number, y: number) => lift(mix(mix(u, v, s), mix(x, w, s), t), y)
  sheet(
    k,
    [
      inset(0.035, 0.72, 0.006),
      inset(0.965, 0.72, 0.006),
      inset(0.965, 0.96, 0.006),
      inset(0.035, 0.96, 0.006),
    ],
    'castConcrete:#777671'
  )
  for (let i = 0; i < 9; i++) {
    const t = 0.735 + i * 0.026
    beam(k, inset(0.045, t, 0.008), inset(0.955, t, 0.008), 0.009, 0.032, 'castConcrete:#545451')
  }
  const [a, b, c, d] = flight.corners
  // OSM step_count. Keep the smooth physical ramp through the treads.
  const n = flight.way === 'w1013754912' ? 18 : 12
  let p = a,
    q = b
  for (let i = 0; i < n; i++) {
    const t = i / n,
      u = (i + 1) / n,
      mid = (t + u) / 2
    const left = mix(a, d, t),
      right = mix(b, c, t),
      next = mix(a, d, u),
      far = mix(b, c, u)
    left[1] = next[1] = mix(a, d, mid)[1]
    right[1] = far[1] = mix(b, c, mid)[1]
    sheet(k, [p, q, right, left], 'castConcrete:#8c8a7f')
    sheet(k, [left, right, far, next], 'castConcrete:#bab6a7')
    beam(k, lift(left, 0.003), lift(right, 0.003), 0.009, 0.067, 'marking:#d7a135')
    p = next
    q = far
  }
  sheet(k, [p, q, c, d], concrete)
  for (const section of [link, flight]) {
    const [a, b, c, d] = section.corners
    for (const [p, q] of [
      [b, c],
      [d, a],
    ]) {
      sideWall(k, p, q)
      if (section === link) {
        // The rail on the west side of the north landing turns across
        // the planter. The raised concrete lip closes the stair edge.
        if (flight.way === 'w1013754914' && p === b)
          beam(k, lift(p, 0.037), lift(q, 0.037), 0.148, 0.116, concrete)
        else timber(k, p, q)
        continue
      }
      // The five raised beds form the western edge of the north flight.
      // Its rail is on the open side. The south detail in Geograph
      // 7844169 shows thin cables below the stainless handrail.
      if (flight.way === 'w1013754914' && p === b) continue
      const posts = Math.ceil(Math.hypot(q[0] - p[0], q[2] - p[2]) / 1.75)
      for (let i = 0; i <= posts; i++) {
        const base = mix(p, q, i / posts)
        line(k, base, lift(base, 1.04), 0.034, steel)
      }
      line(k, lift(p, 1.04), lift(q, 1.04), 0.038, steel)
      for (let i = 1; i <= 5; i++) line(k, lift(p, i * 0.17), lift(q, i * 0.17), 0.006, steel)
    }
  }
}

// January 2022 shows the five stepped concrete beds before the plants
// filled out. The June 2026 downstream view sets the scrub height.
// https://www.geograph.org.uk/photo/7064995
function* stepGarden(k: Kit) {
  for (const [i, { points, y }] of beds.entries()) {
    const [a, b, c, d] = points.map(([x, z]): P3 => [x, y, z])
    const tier = (u: number, v: number) => mix(mix(a, d, v), mix(b, c, v), u)
    absolute(k, () => {
      const corners = [a, d, c, b]
      sheet(k, corners, 'grass:#828343')
      if (!i) {
        sideWall(k, b, a)
        // Short three-board return over the first bed. Fit the two post
        // feet against the stair and the seat in Geograph 7056787.
        const start = lift(tier(0.35, 0.73), 0.07)
        const end = lift(tier(0.182, 0.76), 0.07)
        beam(k, start, end, 0.143, 0.29, concrete)
        beam(k, lift(b, 0.07), start, 0.14, 0.175, concrete)
        for (const p of [start, end]) k.box(...lift(p, 0.657), 0.094, 1.39, 0.094, oak)
        const stop = mix(start, end, 1.119)
        for (const h of [0.535, 0.888, 1.268]) beam(k, lift(start, h), lift(stop, h), 0.103, 0.053, oak)
      }
      for (let j = 0; j < 3; j++) {
        const p = corners[j],
          q = corners[j + 1]
        sideWall(k, p, q)
        beam(k, p, q, 0.14, j === 2 ? 0.24 : 0.148, 'castConcrete:#c8bfa8')
      }
      for (let j = 0; j < 9 + 4 * i; j++) {
        const p = tier(0.12 + ((j * 0.618) % 0.76), 0.49 + 0.32 * Math.sin(23 * j + 3 * i))
        clump(k, lift(p, -0.05), 0.22 + 0.12 * Math.sin(j), 0.29, '#89984f', { cards: 3, seed: j })
      }
      if (i >= 2) {
        const p = tier(0.22, 0.55)
        leafyShrub(k, lift(p, -0.09), 1.64 + 0.23 * i, 0.91 + 0.18 * i, foliage('#607742'), {
          seed: p[0],
          cards: 72,
        })
      }
    })
    yield
  }
}

function* paint(k: Kit) {
  absolute(k, () => abutments(k))
  for (let i = 0; i < bays; i++) {
    absolute(k, () => span(k, i))
    if (i % 5 === 4) yield
  }
  for (const run of [south, north]) {
    for (let i = 0; i < run.length; i++) {
      absolute(k, () => ramp(k, run[i], i, run === south))
      if (i % 3 === 2) yield
    }
  }
  for (const [link, flight] of flights) {
    absolute(k, () => stair(k, link, flight))
    yield
  }
  yield* stepGarden(k)
  for (const { corners } of banks) {
    absolute(k, () => {
      sheet(k, corners, 'grass:#9f9e6b')
      const [a, b, c, d] = corners
      const count = Math.hypot(d[0] - a[0], d[2] - a[2])
      for (let i = 1; i < count; i++) {
        const t = i / count
        const seed = Math.sin(a[0] + i * 12.32)
        const u = 0.5 + 0.22 * seed
        const p = t < u ? mix(a, mix(b, c, t / u), u) : mix(a, mix(d, c, u / t), t)
        clump(k, lift(p, -0.06), 0.36 + 0.12 * seed, 0.28, '#93a160', { cards: 3, seed })
      }
    })
    yield
  }
  absolute(k, () => {
    const leaves = foliage('#607742')
    for (const [x, z, w, h] of [
      [2678.55, -1780.7, 2.3, 1.4],
      [2677.8, -1778.5, 2.1, 1.55],
    ])
      leafyShrub(k, [x, k.ground(x, z) - 0.14, z], w, h, leaves, { seed: x, cards: 72 })
  })
}

export default { paint } satisfies Place
