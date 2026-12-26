import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge, opening, type Opening, type Site } from './gwydirParts'
import { dim, sheet, type Point } from './homeFinish'
import { clip } from './homePlan'
import { deck } from './hillsVillas'
import {
  brickWall,
  chords,
  darkWindow,
  felt,
  frame,
  glassWall,
  lift,
  mapSite,
  plate,
  quad,
  roofEdge,
  slab,
  zinc,
} from './youngCampusParts'
import { annexe, inset, inWall, link, range, stores, theatre as plan } from './youngCampusPlan'

// The lecture theatre between Young Street and the range: a bow of green copper over a floor
// of brick on columns, with black fins under a roof that falls in waves to the east.

const copper = ['#8fdccc', '#86d5c4', '#97e2d2', '#80cebe']
const floor = 2.6,
  sill = 5.35,
  /** Lower edges of the second and the third band of copper, and the foot of the fins. */
  second = 7.1,
  third = 9.3,
  crown = 12.58
type Theatre = NonNullable<typeof plan>
/** Metres east of the bow along Young Street, and the top of the roof there. */
const waves: Vec2[] = [
  [-9, 15.6],
  [0, 15.6],
  [2.4, 14.9],
  [4.2, 14.55],
  [6.4, 14.45],
  [8.6, 13.45],
  [17.6, 13.35],
  [21, 11.75],
  [24, 10.35],
  [31, 10.15],
]
const roofAt = (s: number) => {
  const i = Math.max(
      1,
      waves.findIndex(([x]) => x >= s)
    ),
    [a, b] = [waves[i - 1], waves[i]]
  return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
}

/** Copper sheets with standing seams, a little proud of the band below. */
function band(k: Kit, w: number, low: number, top: number, out: number, phase: number) {
  const n = Math.max(1, Math.round(w / 0.55))
  for (let i = 0; i < n; i++) {
    const [l, r] = [(w * i) / n, (w * (i + 1)) / n]
    sheet(k, l, r, low, top, out, copper[(i * 3 + phase) % 4])
    k.box(l + 0.012, (low + top) / 2, out + 0.02, 0.024, top - low, 0.04, '#6fbfae')
  }
  k.box(w / 2, low - 0.02, out / 2, w, 0.05, out + 0.05, '#62b0a0')
}
/** Black panel with upright fins under the roof. */
function fins(k: Kit, w: number, low: number, top: (x: number) => number, glazed: boolean) {
  const [y, Y] = [top(0), top(w)]
  quad(k, glazed ? 'glass:#39444f' : '#26282b', [0, low, -0.1], [w, low, -0.1], [w, Y, -0.1], [0, y, -0.1])
  const n = Math.max(1, Math.round(w / 0.42))
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n,
      t = y + ((Y - y) * x) / w
    k.box(x, (low + t) / 2, 0.02, 0.05, t - low, 0.26, '#33363b', 0, 0.35)
  }
  k.box(w / 2, low, 0.02, w + 0.02, 0.16, 0.34, slab)
}

export function paintTheatre(k: Kit, site: Feature) {
  if (!plan) return false
  const s = mapSite(k, site),
    { p, bow } = plan
  const [S, E, N] = [p[2], p[3], p[4]]
  const long = Math.hypot(E[0] - S[0], E[1] - S[1])
  /** Metres east of the bow for a point of the map. */
  const east = ([x, z]: Vec2) => ((x - S[0]) * (E[0] - S[0]) + (z - S[1]) * (E[1] - S[1])) / long
  const under = (q: Vec2) => roofAt(east(q)) - 0.5

  bowFront(k, s, plan, under)
  youngStreet(k, s, plan, under, long)
  lane(k, s, plan, under)
  annex(k, s, plan)
  ground(k, s, plan)
  if (range) bridge(k, plan)

  // Roof: pieces between the crests and troughs, over the walls and half a metre beyond.
  const outline: Vec2[] = [...bow, E, N]
  const rim = inset([...outline, outline[0], outline[1]], -0.5).slice(1, -1)
  const ring = rim.slice(0, outline.length)
  const [u, v] = [(E[0] - S[0]) / long, (E[1] - S[1]) / long]
  const local = ring.map(([x, z]): Vec2 => [(x - S[0]) * u + (z - S[1]) * v, (x - S[0]) * v - (z - S[1]) * u])
  const map = ([a, b]: Vec2): Vec2 => [S[0] + a * u + b * v, S[1] + a * v - b * u]
  for (let i = 1; i < waves.length; i++) {
    const piece = clip(clip(local, [1, 0, -waves[i - 1][0]]), [-1, 0, waves[i][0]])
    const top = piece.map((q): Point => lift(map(q), roofAt(q[0])))
    for (let j = 2; j < top.length; j++) k.tri(top[0], top[j - 1], top[j], i % 2 ? felt : dim(felt, 0.95))
  }
  ring.forEach((q, i) => {
    const r = ring[(i + 1) % ring.length]
    // Break each edge at the crests, so that it follows the roof.
    const [a, b] = [local[i][0], local[(i + 1) % ring.length][0]]
    const cuts = [0, 1, ...waves.map(([x]) => (x - a) / (b - a)).filter((t) => t > 0.001 && t < 0.999)].sort(
      (m, n) => m - n
    )
    const from = outline[(i + 1) % outline.length],
      to = outline[(i + 2) % outline.length]
    for (let j = 1; j < cuts.length; j++) {
      const at = (m: Vec2, n: Vec2, t: number): Vec2 => [m[0] + (n[0] - m[0]) * t, m[1] + (n[1] - m[1]) * t]
      const [m, n] = [at(q, r, cuts[j - 1]), at(q, r, cuts[j])],
        [y, Y] = [roofAt(a + (b - a) * cuts[j - 1]), roofAt(a + (b - a) * cuts[j])]
      quad(k, slab, lift(m, y - 0.24), lift(n, Y - 0.24), lift(n, Y), lift(m, y))
      const [g, h] = [at(from, to, cuts[j - 1]), at(from, to, cuts[j])]
      // A thinner step under the edge, then the soffit.
      const mid = (t: Vec2, o: Vec2): Vec2 => [(t[0] + o[0] * 2) / 3, (t[1] + o[1] * 2) / 3]
      quad(
        k,
        '#2f3135',
        lift(mid(g, m), y - 0.24),
        lift(mid(h, n), Y - 0.24),
        lift(n, Y - 0.24),
        lift(m, y - 0.24)
      )
      quad(
        k,
        zinc,
        lift(mid(g, m), y - 0.5),
        lift(mid(h, n), Y - 0.5),
        lift(mid(h, n), Y - 0.24),
        lift(mid(g, m), y - 0.24)
      )
      quad(k, '#2f3135', lift(g, y - 0.5), lift(h, Y - 0.5), lift(mid(h, n), Y - 0.5), lift(mid(g, m), y - 0.5))
    }
  })
  return true
}

/** Round west end: brick, three copper bands and the tall window in the middle. */
function bowFront(k: Kit, s: Site, { bow }: Theatre, under: (q: Vec2) => number) {
  const mid = Math.floor(bow.length * 0.56)
  chords(k, bow, (w, i) => {
    const [a, b] = [bow[i - 1], bow[i]]
    // The window is four chords wide below and three above.
    const low = i >= mid - 1 && i <= mid + 2,
      tall = i >= mid - 1 && i <= mid + 1
    if (low) {
      glassWall(k, 0, w, 3.2, sill, { bay: w, z: -0.12 })
      k.box(w / 2, sill, 0, w, 0.12, 0.2, slab)
    }
    for (const [n, [y, Y]] of (
      [
        [sill, second + 0.05],
        [second - 0.05, third + 0.05],
        [third - 0.05, crown - 0.07],
      ] as Vec2[]
    ).entries()) {
      if (tall && n < 2) continue
      band(k, w, y, Y, 0.06 + n * 0.09, i + n)
    }
    if (tall) glassWall(k, 0, w, sill, third, { bay: w, rails: [second], z: -0.12, glass: 'glass:#5c6874' })
    fins(k, w, crown, (x) => under(a) + ((under(b) - under(a)) * x) / w, i > mid - 5 && i < mid + 4)
  })
  // Brick below: single windows in every other chord.
  let phase = 0
  for (let i = 1; i < bow.length; i++) {
    const [a, b] = [bow[i - 1], bow[i]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const big = i >= mid - 1 && i <= mid + 2,
      single = !big && Math.abs(i - mid) % 3 === 0
    const o = big
      ? opening(w / 2, w, 3.2, sill, 0.12)
      : opening(w / 2, Math.min(0.8, w - 0.06), 3.55, 5.1, 0.16)
    brickWall(k, s, a, b, { top: sill, base: floor, ops: big || single ? [o] : [], phase, seed: i + 7 }, () => {
      if (single) darkWindow(k, o, { transom: 3.95 })
    })
    phase += w
  }
}

/** Front to Young Street, from the bow to the brick box. */
function youngStreet(k: Kit, s: Site, { p }: Theatre, under: (q: Vec2) => number, long: number) {
  const [a, b] = [p[2], p[3]],
    start = 0.93
  const high = (x: number) => under(inWall(a, b, x))
  const ops: Opening[] = [2.6, 5, 7.4, 9.8, 12.4, 15.2, 18.4, 21.4].map((x) =>
    opening(x - start, x > 14 ? 1.25 : 0.95, 3.4, 5.1, 0.18)
  )
  const last = opening(26.4 - start, 2.9, 3.2, 5.9, 0.25, slab)
  // The brick runs up behind the copper, which ends in steps.
  brickWall(
    k,
    s,
    inWall(a, b, start),
    inWall(a, b, 14.6),
    { top: 9.95, base: floor, ops: ops.filter((o) => o.x < 13.4), seed: 71 },
    () =>
      ops
        .filter((o) => o.x < 13.4)
        .forEach((o) => darkWindow(k, o, { transom: 3.9, blind: o.x % 3 > 1.6 ? 0.8 : 0 }))
  )
  const shift = 14.6 - start
  const east = [...ops.filter((o) => o.x > 13.4), last].map((o) => ({ ...o, x: o.x - shift }))
  brickWall(k, s, inWall(a, b, 14.6), b, { top: 8, base: floor, ops: east, seed: 73 }, (w) => {
    east.forEach((o, i) => darkWindow(k, o, { transom: o.low + 0.55, parts: i === east.length - 1 ? 2 : 1 }))
    // Ribbon of glass, grey beam and black mesh.
    k.box(w / 2, 8.03, 0.02, w, 0.09, 0.32, '#c9c4b8')
    glassWall(k, 0.35, w, 8.06, 9.85, { bay: 1.9, z: -0.1, glass: 'glass:#61707e' })
    k.box(0.17, 8.95, -0.02, 0.36, 1.8, 0.2, '#85888b')
  })
  onEdge(k, a, b, () => {
    // Copper with stepped ends.
    k.at(start, 0, 0, 0, () => {
      band(k, 14.2 - start, sill, second + 0.05, 0.06, 1)
      band(k, 9.3 - start, second - 0.05, third + 0.05, 0.15, 2)
      band(k, 7.3 - start, third - 0.05, crown - 0.07, 0.24, 3)
    })
    k.at(10.4, 0, 0, 0, () => band(k, 5.2, second - 0.05, 9.95, 0.15, 0))
    // Slit window between the two sheets.
    glassWall(k, 9.3, 10.4, second, 9.95, { bay: 1.1, z: 0.02 })
    // Fins above, lower beyond the grey frame.
    const stops = [start, 2.4, 4.2, 6.4, 7.3]
    for (let i = 1; i < stops.length; i++)
      k.at(stops[i - 1], 0, 0, 0, () =>
        fins(k, stops[i] - stops[i - 1], crown, (x) => high(stops[i - 1] + x), i < 3)
      )
    k.box(7.42, 11, 0.12, 0.3, 2.8, 0.42, zinc)
    const more = [7.55, 8.6, 14.6]
    for (let i = 1; i < more.length; i++)
      k.at(more[i - 1], 0, 0, 0, () =>
        fins(k, more[i] - more[i - 1], 10.05, (x) => high(more[i - 1] + x), true)
      )
    const mesh = [14.6, 17.6, 21, 24, long]
    for (let i = 1; i < mesh.length; i++) {
      const [l, r] = [mesh[i - 1], mesh[i]],
        [y, Y] = [high(l), high(r)]
      if (Math.max(y, Y) < 9.95) continue
      quad(k, '#2a2c30', [l, 9.85, 0.01], [r, 9.85, 0.01], [r, Math.max(9.86, Y), 0.01], [l, y, 0.01])
      const n = Math.round((r - l) / 1.7)
      for (let j = 0; j <= n; j++) {
        const x = l + ((r - l) * j) / n,
          t = y + ((Y - y) * j) / n
        if (t > 10) k.box(x, (9.85 + t) / 2, 0.05, 0.08, t - 9.85, 0.1, '#7b7f83')
      }
    }
    k.box((14.6 + long) / 2, 9.97, 0.08, long - 14.6, 0.24, 0.3, zinc)
  })
}

/** North wall along the lane between the two buildings. */
function lane(k: Kit, s: Site, { p, bow }: Theatre, under: (q: Vec2) => number) {
  const [a, b] = [p[4], bow[0]],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const high = (x: number) => under(inWall(a, b, x))
  const ops = [1.1, 9.6, 12.4, 15.2, 18]
    .filter((x) => x < w - 0.8)
    .map((x) => opening(x, 1.2, 3.45, 5.15, 0.18))
  const step = 11.6
  brickWall(
    k,
    s,
    a,
    inWall(a, b, step),
    { top: 9.85, base: floor, ops: ops.filter((o) => o.x < step - 1), seed: 81 },
    () => ops.filter((o) => o.x < step - 1).forEach((o) => darkWindow(k, o, { transom: 4 }))
  )
  brickWall(
    k,
    s,
    inWall(a, b, step),
    b,
    {
      top: 9.95,
      base: floor,
      ops: ops.filter((o) => o.x > step).map((o) => ({ ...o, x: o.x - step })),
      seed: 83,
    },
    (rest) => {
      ops.filter((o) => o.x > step).forEach((o) => darkWindow(k, { ...o, x: o.x - step }, { transom: 4 }))
      band(k, rest, sill, second + 0.05, 0.06, 0)
      band(k, rest - 1.4, second - 0.05, third + 0.05, 0.15, 1)
      k.at(rest - 7, 0, 0, 0, () => band(k, 7, third - 0.05, crown - 0.07, 0.24, 2))
    }
  )
  onEdge(k, a, b, () => {
    const stops = [0, 5.7, 9, 12, 21, w]
    for (let i = 1; i < stops.length; i++) {
      const [l, r] = [Math.min(stops[i - 1], w), Math.min(stops[i], w)]
      if (r - l < 0.1) continue
      k.at(l, 0, 0, 0, () =>
        fins(k, r - l, i < 5 ? 9.95 : crown, (x) => Math.max(i < 5 ? 10 : crown + 0.1, high(l + x)), i > 3)
      )
    }
  })
}

/** Brick box on columns beyond the east end, with a planted terrace. */
function annex(k: Kit, s: Site, { p, back, joint }: Theatre) {
  const top = 6.25,
    [a, b] = [p[3], p[4]]
  const win = (x: number, w = 1.05) => opening(x, w, 3.7, 5.5, 0.2)
  const wall = (from: Vec2, to: Vec2, ops: Opening[], seed: number) =>
    brickWall(k, s, from, to, { top, base: 2.75, ops, seed }, (w) => {
      ops.forEach((o) => darkWindow(k, o, { transom: o.low + 0.4 }))
      k.box(w / 2, top + 0.04, -0.14, w + 0.06, 0.08, 0.36, '#bdb9ae')
    })
  wall(a, back[0], [win(2.6, 1.3)], 91)
  wall(
    back[0],
    back[1],
    [2.2, 5.2, 8.4, 11].map((x) => win(x)),
    93
  )
  wall(back[1], joint, [win(1.6), win(3.7, 0.9)], 95)
  deck(k, [a, back[0], back[1], joint], top - 0.1, '#8d8c86')
  deck(k, [a, back[0], back[1], joint], 2.76, '#a19e97', true)
  // Glass rail behind the parapet and a strip of planting to Young Street.
  const rail = [
    inWall(a, b, 1.5, -0.2),
    inWall(a, b, 1.5, -annexe.wide + 0.35),
    inWall(a, b, annexe.back - 0.4, -annexe.wide + 0.35),
  ]
  chords(k, rail, (w) => {
    sheet(k, 0, w, top + 0.05, top + 0.85, 0, 'plateGlass:#b9cbcf')
    k.box(w / 2, top + 0.87, 0, w, 0.04, 0.05, '#9aa0a3')
  })
  for (let i = 0; i < 9; i++) {
    const [x, z] = inWall(a, b, 0.75, -0.5 - i * 0.46)
    k.ball(x, top + 0.2, z, 0.34, 0.3 + (i % 3) * 0.12, 0.34, ['#5f7a45', '#74884d', '#4f6c42'][i % 3])
  }
  brickWall(k, s, joint, b, { top: top, base: floor, seed: 99 })
  // End wall of the theatre above the terrace.
  onEdge(k, a, b, (w) => {
    plate(k, 0, w, top - 0.1, 7.1, 0, zinc)
    glassWall(k, 0.2, w - 0.2, 7.05, 8.7, { bay: 1.6, z: 0.02, glass: 'glass:#61707e' })
    plate(k, 0, w, 8.7, 9.75, 0.005, zinc, 1.2)
  })
}

/** Glass and stores behind the columns, and the columns. */
function ground(k: Kit, s: Site, { p, bow, under, columns }: Theatre) {
  const bowEnd = inset(bow, 1.25).length
  // Glass round the bow and along Young Street, on a low kerb.
  const glazed = under.slice(0, bowEnd + 1)
  chords(k, glazed, (w, i) => {
    const foot = s.foot(glazed[i - 1], glazed[i])
    k.box(w / 2, (foot + 0.18) / 2, 0.01, w + 0.02, 0.18 - foot, 0.12, '#a39f96')
    glassWall(k, 0, w, 0.18, floor - 0.05, { bay: 1.5, z: 0, glass: i % 4 ? 'glass:#70807a' : 'glass:#46535a' })
  })
  // Stores with louvred doors.
  const [a, b, c, d] = under.slice(bowEnd, bowEnd + 4)
  onEdge(k, a, b, (w) => plate(k, 0, w, s.foot(a, b), floor, 0, '#3f4247'))
  onEdge(k, b, c, (w) => {
    const foot = s.foot(b, c)
    plate(k, 0, w, foot, floor - 0.02, 0, '#35383d')
    for (let y = 0.1; y < floor - 0.1; y += 0.14) k.box(w / 2, y, 0.015, w, 0.05, 0.05, '#454a50', 0.5)
    const n = Math.round(w / 1.3)
    for (let i = 0; i <= n; i++) k.box((w * i) / n, (foot + floor) / 2, 0.02, 0.09, floor - foot, 0.09, frame)
    for (const x of [2.2, 5.4]) {
      const step = s.grade(...inWall(b, c, x, -0.4))
      k.box(x, step + 1.08, 0.05, 1.8, 2.1, 0.05, '#3a3e43')
      k.box(x, step + 1.08, 0.08, 0.03, 2.1, 0.02, '#202327')
      for (const t of [-0.1, 0.1]) k.box(x + t, step + 1.05, 0.1, 0.03, 0.22, 0.05, '#b3b7b9')
    }
  })
  onEdge(k, c, d, (w) => plate(k, 0, w, s.foot(c, d), floor, 0, '#3f4247'))
  // Glazed rooms under the box.
  const rest = under.slice(bowEnd + 3)
  chords(k, rest, (w, i) => {
    const foot = s.foot(rest[i - 1], rest[i])
    glassWall(k, 0, w, foot, 2.76, { bay: 1.3, z: 0, rails: [foot + 2.35], glass: 'glass:#4d5a5f' })
    if (i === 2)
      for (const x of [w * 0.42, w * 0.58]) {
        const step = s.grade(...inWall(rest[1], rest[2], x, -0.4))
        k.box(x + 0.2, step + 1.05, 0.12, 0.03, 0.5, 0.05, '#c2c6c7')
      }
  })
  // Lane side of the ground floor: brick.
  const north = under[under.length - 1]
  brickWall(k, s, north, glazed[0], { top: floor, seed: 97 })
  for (const [i, at] of columns.entries()) {
    // The last five carry the brick box.
    const foot = s.grade(...at) - 0.1,
      top = i > 9 ? 2.78 : floor
    k.cyl(at[0], (foot + top) / 2, at[1], 0.17, 0.17, top - foot, 'stone:#cdc4b4', 14)
  }
  // Ceiling between the glass and the walls above.
  const rim: Vec2[] = [...bow, p[3], p[4]]
  deck(k, rim, floor - 0.005, '#a19e97', true)
}

/** Glazed link to the range over the lane. */
function bridge(k: Kit, { p }: Theatre) {
  const { p: q } = range!
  const w = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1])
  const end = (s: number): [Vec2, Vec2] => {
    const at = inWall(p[4], p[5], s),
      t = ((at[0] - q[0][0]) * (q[1][0] - q[0][0]) + (at[1] - q[0][1]) * (q[1][1] - q[0][1])) / w
    return [at, inWall(q[0], q[1], t, 0.1)]
  }
  const [near, wide] = [end(link.from), end(link.to)],
    low = 3.25,
    top = 9.75
  const sides: [Vec2, Vec2][] = [
    [near[0], near[1]],
    [wide[1], wide[0]],
  ]
  for (const [a, b] of sides)
    onEdge(k, a, b, (l) =>
      glassWall(k, 0, l, low, top, {
        bay: 1.1,
        rails: [4.3, 6, 6.7, 8.2],
        bands: [[6.05, 6.65, '#33363b']],
        z: 0,
        glass: 'glass:#7d9196',
      })
    )
  const ring: Vec2[] = [near[0], near[1], wide[1], wide[0]]
  deck(k, ring, low, '#7e8184', true)
  deck(k, ring, top + 0.2, felt)
  for (const [a, b] of sides) roofEdge(k, [a, b], top - 0.05, top + 0.22, 0.2, zinc)
}
