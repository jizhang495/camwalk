import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { above, both, brickwork, type Hole } from '../regional/wesleyRanges'
import {
  bed,
  deck,
  flights,
  gardenAt,
  gardenYaw,
  posts,
  sunk,
  tables,
  terrace,
  type Flight,
} from '../regional/wesleyRangesPlan'
import { panel, sheet, type Point } from './botolphMasonry'
import { roost } from './jesusWestCourt'
import type { BuildingDetail } from './types'

// The café of West Court by Níall McLaughlin Architects, on a terrace in front
// of the library of 1930. Oak posts carry a deep pergola of pale slats around
// a room of glass. Below the terrace, eight low windows light the bar.
// https://produzione.divisare.com/projects/379119-niall-mclaughlin-nick-kane-jesus-college (Nick Kane, 2017)
// https://cambridge2000.com/cambridge2000/html/2018/P60314529m.html (June 2018)
// Local X runs west along the front, Z out into the garden, heights count from the deck.
const brick = 'brick:#e6d2cb',
  coping = 'portland:#d9ceb8',
  slat = '#b8ae9b',
  beam = '#6d594a',
  beamPale = '#8b7a6a',
  post = '#aa9f8f',
  postHead = '#b9ae9d',
  bar = '#857b6b',
  steel = 'metal:#c9ccca',
  step = 'brick:#cdb6ab',
  paver = 'pavers:#a88f84',
  glass = 'plateGlass:#9caeb5',
  frame = '#4b4640',
  chair = '#d2c6b3'
const top = 0.1,
  under = 2.62,
  roofLevel = 3.2,
  glazed = 2.86
const t = terrace

/** Level of the lawn below a point of the deck. */
const lawn = (u: number, v: number) => terrainHeight(...gardenAt(u, v)) - deck
const lowest = (u: number, w: number, v: number) =>
  Math.min(...[0, 0.25, 0.5, 0.75, 1].map((f) => lawn(u + (w - u) * f, v)))

/** Flat upright bars under a thin rail, from one point of the plan to another. */
function balustrade(k: Kit, a: Vec2, b: Vec2, foot = top) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.round(w / 0.135)
  k.at((a[0] + b[0]) / 2, foot, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * w, 0.54, 0, 0.012, 1.04, 0.055, bar)
    k.box(0, 1.07, 0, w + 0.03, 0.014, 0.07, bar)
    k.box(0, 0.07, 0, w, 0.012, 0.05, bar)
  })
}
/** Free-standing brick wall with a stone coping, faced on both sides. */
function parapet(k: Kit, a: Vec2, b: Vec2) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    yaw = Math.atan2(a[1] - b[1], b[0] - a[0]),
    foot = Math.min(...[0, 0.5, 1].map((f) => lawn(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f))) - 0.15
  for (const [p, turn] of [
    [a, 0],
    [b, Math.PI],
  ] as const)
    k.at(p[0], 0, p[1], yaw + turn, () =>
      k.at(0, 0, t.wall / 2, 0, () =>
        brickwork(k, 0, long, foot, 0.02, [], { tint: brick, mixed: 1, foot: true })
      )
    )
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
    k.box(0, 0.06, 0, long + 0.3, 0.09, 0.3, coping)
    for (const s of both) k.box((s * long) / 2, (foot + 0.02) / 2, 0, t.wall, 0.02 - foot, t.wall, brick)
  })
}

function floor(k: Kit) {
  const flat = (u: number, w: number, v: number, z: number) => {
    const y = 0.012
    k.tri([u, y, v], [u, y, z], [w, y, z], paver, [
      [u, -v],
      [u, -z],
      [w, -z],
    ])
    k.tri([u, y, v], [w, y, z], [w, y, v], paver, [
      [u, -v],
      [w, -z],
      [w, -v],
    ])
  }
  const { east: e, west: w } = flights,
    edge = t.north - t.wall
  flat(t.east, e.to, 0, e.head)
  flat(e.to, w.from, 0, edge)
  flat(w.from, w.to, 0, w.head)
  flat(w.to, t.west, 0, edge)
}

function steps(k: Kit, f: Flight, ends: Vec2) {
  const rise = (deck - f.ground) / f.risers,
    going = (f.foot - f.head) / (f.risers - 1),
    foot = -(deck - f.ground) - 0.25,
    x = (f.from + f.to) / 2,
    w = f.to - f.from
  // The top riser belongs to the deck.
  k.box(x, -rise / 2 - 0.03, f.head - 0.03, w, rise + 0.06, 0.06, step)
  for (let i = 1; i < f.risers; i++) {
    const y = -i * rise,
      v = f.head + (i - 0.5) * going
    k.box(x, (y + foot) / 2, v, w, y - foot, going, step)
    // Bricks on edge along each nosing.
    k.box(x, y - 0.052, v + going / 2 - 0.05, w, 0.108, 0.12, 'brick:#b39d93')
  }
  for (const [i, u] of ends.entries()) {
    const s = i ? -1 : 1,
      x = u + s * 0.14
    const at = (v: number, y: number): Point => [x, y, v]
    const line = [
      at(f.head - 0.5, 0.95),
      at(f.head - 0.05, 0.95),
      at(f.foot - going * 0.4, -(deck - f.ground) + 0.98),
      at(f.foot + 0.2, -(deck - f.ground) + 0.98),
    ]
    for (let j = 1; j < line.length; j++) k.rod(...line[j - 1], ...line[j], 0.021, steel, 6)
    for (const p of [line[0], line[3]])
      k.rod(...p, p[0], p === line[0] ? 0 : -(deck - f.ground) - 0.05, p[2], 0.021, steel, 6)
  }
}

// Green daylight in the eight low panes. The dusk photographs show a shallow
// vault behind each rectangular frame. Only its head is above the lawn.
function breweryLight(k: Kit, u: number, low: number, high: number) {
  const mid = (low + high) / 2
  panel(k, u, mid, -0.072, 0.94, high - low - 0.04, 'plateGlass:#9ab2a9')
  panel(k, u, mid, -0.42, 0.98, high - low, 'glass:#497254', 0.7, 1)
  const curve = (j: number, z: number): Point => {
    const a = (Math.PI * j) / 10
    return [u - 0.47 * Math.cos(a), low + 0.027 + 0.314 * Math.sin(a), z]
  }
  for (let j = 0; j < 10; j++) {
    const a = curve(j, -0.09),
      b = curve(j + 1, -0.09)
    sheet(k, a, b, [b[0], high, -0.09], [a[0], high, -0.09], '#2e3736')
    sheet(k, a, curve(j, -0.42), curve(j + 1, -0.42), b, '#637658', 1, 0.55)
  }
  k.box(u, low + 0.021, -0.246, 0.94, 0.034, 0.34, '#41463e')
}

/** Retaining walls of the terrace with the low windows of the bar. */
function walls(k: Kit) {
  const { east: e, west: w } = flights,
    [l, r] = [e.to, w.from]
  const base = lowest(l, r, t.north + 0.1) - 0.2
  k.at(0, 0, t.north, 0, () => {
    const vents: Hole[] = Array.from({ length: 8 }, (_, i) => {
      const u = 6.4 + 1.2 * i,
        low = lawn(u, t.north + 0.2) + 0.06
      return { l: u - 0.49, r: u + 0.49, low, high: low + 0.4 }
    })
    brickwork(k, l, r, base, 0.02, vents, { tint: brick, mixed: 1, foot: true })
    for (const { l, r, low, high } of vents) {
      const u = (l + r) / 2,
        y = (low + high) / 2
      breweryLight(k, u, low, high)
      for (const s of both) {
        k.box(u + s * 0.47, y, -0.045, 0.04, high - low, 0.09, '#31463a')
        k.box(u, y + s * (high - low - 0.04) * 0.5, -0.045, 0.98, 0.04, 0.09, '#31463a')
      }
    }
    // Lead at the foot of the brickwork, in lengths that follow the lawn.
    for (let i = 0; i < 8; i++) {
      const a = l + ((r - l) * i) / 8,
        b = a + (r - l) / 8,
        y = lowest(a, b, t.north + 0.2)
      k.box((a + b) / 2, y - 0.08, 0.006, b - a, 0.25, 0.03, '#6d757c')
    }
    k.box((l + r) / 2, 0.055, -t.wall / 2 + 0.02, r - l + 0.04, 0.1, t.wall + 0.08, coping)
    for (const [a, b] of [
      [t.east - 0.12, e.from],
      [w.to, t.west + 0.12],
    ]) {
      const foot = lowest(a, b, t.north + 0.1) - 0.2
      brickwork(k, a, b, foot, 0.02, [], { tint: brick })
      k.box((a + b) / 2, 0.055, -0.12, b - a + 0.02, 0.1, 0.32, coping)
    }
  })
  // Cheeks beside both flights.
  const cheek = (u: number, from: number, faces: 1 | -1) => {
    const long = t.north - from,
      foot = lawn(u, t.north) - 0.2
    k.at(u, 0, faces > 0 ? t.north : from, (faces * Math.PI) / 2, () =>
      brickwork(k, 0, long, foot, 0.02, [], { tint: brick })
    )
    k.box(u - faces * 0.1, 0.055, (from + t.north - t.wall) / 2, 0.26, 0.1, long - t.wall + 0.02, coping)
  }
  cheek(e.to, e.head, -1)
  cheek(w.from, w.head, 1)
  cheek(w.to, w.head, -1)
  cheek(e.from, e.head, 1)
  // East side towards the garden and west side towards the sunk garden.
  for (const [u, faces] of [
    [t.east - 0.12, -1],
    [t.west + 0.12, 1],
  ] as const) {
    const foot = Math.min(...[0, 4, 8, 11.9].map((v) => lawn(u, v))) - 0.2
    k.at(u, 0, faces > 0 ? t.north : 0, (faces * Math.PI) / 2, () =>
      brickwork(k, 0, t.north, foot, 0.02, [], { tint: brick, mixed: 1, foot: true })
    )
    k.box(u - faces * 0.12, 0.055, t.north / 2, 0.3, 0.1, t.north, coping)
  }
}

function railings(k: Kit) {
  const { east: e, west: w } = flights,
    v = t.north - t.wall / 2
  balustrade(k, [e.to + 0.06, v], [w.from - 0.06, v])
  balustrade(k, [e.to + 0.06, e.head], [e.to + 0.06, v - 0.1])
  balustrade(k, [w.from - 0.06, w.head], [w.from - 0.06, v - 0.1])
  balustrade(k, [w.to + 0.06, v], [t.west, v])
  balustrade(k, [w.to + 0.06, w.head], [w.to + 0.06, v - 0.1])
  balustrade(k, [t.west, 0.15], [t.west, v - 0.1])
  balustrade(k, [t.east, 0.15], [t.east, v])
}

/** Room of tall panes between oak posts, with a strip of rooflights along the library. */
function room(k: Kit) {
  const { east: l, west: r, south, north } = t.room
  const side = (w: number, joints: number[]) => {
    panel(k, w / 2, glazed / 2, 0, w, glazed, glass)
    // Two rows of small safety marks, visible from both sides of the room.
    const n = Math.round(w / 0.17)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * w) / n
      if (joints.some((u) => Math.abs(x - u) < 0.08)) continue
      for (const y of [0.88, 1.55]) {
        const tint = '#ece7d8'
        panel(k, x, y, 0.005, 0.017, 0.03, tint)
        for (const s of both) {
          const u = x + s * 0.0085
          k.tri([u, y - 0.015, 0.005], [x + s * 0.017, y, 0.005], [u, y + 0.015, 0.005], tint)
        }
      }
    }
    k.box(w / 2, 0.05, 0.02, w, 0.1, 0.09, frame)
    k.box(w / 2, glazed + 0.12, -0.02, w + 0.06, 0.24, 0.16, beamPale)
    joints.forEach((x, i) => {
      // Oak at the posts of the frame and thin metal between two sliding panes.
      if (i % 2) k.box(x, glazed / 2, 0.02, 0.045, glazed, 0.05, frame)
      else k.box(x, glazed / 2, 0.03, 0.13, glazed, 0.14, '#7b6a5b')
    })
  }
  const inner = [l, 5.65, 8.2, 11.85, 14.4, r],
    marks = inner.flatMap((u, i) => (i ? [(u + inner[i - 1]) / 2, u] : [u])).map((u) => u - l)
  k.at(l, 0, north, 0, () => side(r - l, marks))
  const deep = north - south,
    across = [0, deep / 2, deep]
  k.at(r, 0, north, Math.PI / 2, () => side(deep, across))
  k.at(l, 0, south, -Math.PI / 2, () => side(deep, across))
  // Glass sides of the link. The manual door is on the east, the pad on the west.
  const entry = (west: boolean) => {
    side(south, [0, south / 2, south])
    k.box(south / 2, 2.32, 0.01, south, 0.064, 0.08, frame)
    if (west) k.box(south / 2, 0.99, 0.071, 0.094, 0.152, 0.046, steel)
    else k.box(south / 2 - 0.105, 1.08, 0.058, 0.032, 0.48, 0.047, steel)
  }
  k.at(r - 0.4, 0, south, Math.PI / 2, () => entry(true))
  k.at(l + 0.4, 0, 0, -Math.PI / 2, () => entry(false))
  for (const x of [l + 0.2, r - 0.2]) k.box(x, 1.55, south, 0.4, 3.1, 0.12, beamPale)
  const y = 3.12
  sheet(
    k,
    [l + 0.3, y, south],
    [r - 0.3, y, south],
    [r - 0.3, y + 0.12, 0.02],
    [l + 0.3, y + 0.12, 0.02],
    'glass:#59666b'
  )
  for (let i = 0; i <= 12; i++)
    k.box(l + 0.3 + ((r - l - 0.6) * i) / 12, y + 0.08, south / 2, 0.06, 0.06, south, '#6c7173', 0.068)
  // Flat roof over the room, a hand above the slats.
  k.box((l + r) / 2, 3.26, (south + north) / 2, r - l + 0.1, 0.28, deep + 0.1, '#8d9290')
  k.box((l + r) / 2, 3.41, (south + north) / 2, r - l - 0.2, 0.04, deep - 0.2, '#7d827f')
  // Pale coffers above the oak grid. Keep the posts behind the stair.
  k.box((l + r) / 2, 3.08, (south + north) / 2, r - l, 0.08, deep, '#ebe1d1')
  for (const x of inner) {
    const from = x === l || x === r ? south : 1.185
    k.box(x, 2.94, (from + north) / 2, 0.155, 0.204, north - from, '#b48a60')
    if (from < south) {
      k.cyl(x, 0.49, from, 0.077, 0.061, 0.96, '#bf956c', 9)
      k.cyl(x, 1.856, from, 0.056, 0.077, 1.772, '#c29b73', 9)
      k.cyl(x, 2.8, from, 0.031, 0.031, 0.14, steel, 6)
    }
  }
  for (let i = 0; i < 13; i++) {
    const major = i % 3 === 0
    k.box(
      (l + r) / 2,
      major ? 2.965 : 3.003,
      south + (i * deep) / 13,
      r - l,
      major ? 0.155 : 0.079,
      major ? 0.106 : 0.051,
      '#bc976e'
    )
  }
  // The tie rods stay behind the front glass.
  for (const x of [8.2, 11.85]) k.rod(x, glazed, north - 0.09, 20.05 - x, 0.03, north - 0.09, 0.012, steel, 5)
  roost(k)
}

function pergola(k: Kit) {
  const { east: l, west: r, north, south } = t.eaves,
    { east: a, west: b, north: c } = t.room
  // Hips run from the corners of the room to the corners of the eaves.
  const eastAt = (v: number) => a + ((l - a) * (v - c)) / (north - c),
    westAt = (v: number) => b + ((r - b) * (v - c)) / (north - c)
  const y = roofLevel - 0.03,
    pitch = 0.118,
    gap = 0.045
  const joints = [l, ...t.posts.slice(1, 7), r]
  const strip = (from: number, to: number, cuts: number[], paint: (mid: number, long: number) => void) => {
    let last = from
    for (const cut of [...cuts.filter((c) => c > from + 0.1 && c < to - 0.1), to]) {
      if (cut - last > 0.06) paint((last + cut) / 2, cut - last - gap)
      last = cut
    }
  }
  const halves = joints.flatMap((u, i) => (i ? [(u + joints[i - 1]) / 2, u] : [u]))
  for (let v = c + 0.12; v < north - 0.03; v += pitch)
    strip(eastAt(v), westAt(v), halves, (u, w) => k.box(u, y, v, w, 0.045, 0.062, slat))
  const rows = [south, 2.3, 3.85, 5.4, 7.05, 8.7]
  for (let u = l + 0.04; u < a - 0.05; u += pitch)
    strip(south, c + ((north - c) * (a - u)) / (a - l), rows, (v, d) => k.box(u, y, v, 0.062, 0.045, d, slat))
  for (let u = r - 0.04; u > b + 0.05; u -= pitch)
    strip(south, c + ((north - c) * (u - b)) / (r - b), rows, (v, d) => k.box(u, y, v, 0.062, 0.045, d, slat))
  // Thin dark edge around the slats.
  k.box((l + r) / 2, y, north, r - l + 0.05, 0.07, 0.03, '#5b5750')
  for (const u of [l, r]) k.box(u, y, (south + north) / 2, 0.03, 0.07, north - south, '#5b5750')
  k.box((l + a) / 2, y, south, a - l, 0.07, 0.04, '#5b5750')
  k.box((r + b) / 2, y, south, r - b, 0.07, 0.04, '#5b5750')
  // Rafters stop short of the edge. Their ends show from the garden.
  const high = roofLevel - 0.14
  for (let u = l + 0.55; u < r - 0.4; u += 0.52) {
    const from =
      u < a ? c + ((north - c) * (a - u)) / (a - l) : u > b ? c + ((north - c) * (u - b)) / (r - b) : c
    const to = north - 0.42
    if (to - from > 0.15) k.box(u, high, (from + to) / 2, 0.055, 0.16, to - from, beam)
  }
  for (let v = south + 0.2; v < north - 0.3; v += 0.52) {
    const cut = Math.max(0, v - c) / (north - c)
    const e = a - (a - l) * cut,
      w = b + (r - b) * cut
    if (e - l > 0.6) k.box((l + 0.42 + e) / 2, high, v, e - l - 0.42, 0.16, 0.055, beam)
    if (r - w > 0.6) k.box((r - 0.42 + w) / 2, high, v, r - 0.42 - w, 0.16, 0.055, beam)
  }
  for (const [u, v] of [
    [l, a],
    [r, b],
  ]) {
    const long = Math.hypot(u - v, north - c)
    k.box((u + v) / 2, high, (north + c) / 2, long - 0.5, 0.16, 0.07, beam, 0, Math.atan2(-(north - c), u - v))
  }
  // Main beams on the posts, and the ties back to the room.
  const line = t.rows[2],
    mid = (under + roofLevel - 0.22) / 2,
    deep = roofLevel - 0.22 - under
  const [e, w] = [t.posts[0], t.posts[7]]
  k.box((e + w) / 2, mid, line, w - e + 0.2, deep, 0.1, beamPale)
  for (const u of [e, w]) k.box(u, mid, (south + line) / 2, 0.1, deep, line - south, beamPale)
  for (const u of t.posts.slice(1, 7)) k.box(u, mid + 0.02, (c + line) / 2, 0.08, deep - 0.04, line - c, beam)
  for (const v of t.rows.slice(0, 2)) {
    k.box((e + a) / 2, mid + 0.02, v, a - e, deep - 0.04, 0.08, beam)
    k.box((w + b) / 2, mid + 0.02, v, w - b, deep - 0.04, 0.08, beam)
  }
  // Round oak posts, thickest at a third of their height.
  for (const [u, v] of posts) {
    k.cyl(u, 0.46, v, 0.084, 0.07, 0.92, post, 12)
    k.cyl(u, 0.92 + (under - 0.1 - 0.92) / 2, v, 0.056, 0.084, under - 0.1 - 0.92, postHead, 12)
    k.cyl(u, under - 0.05, v, 0.034, 0.034, 0.12, '#5b5750', 8)
    k.cyl(u, 0.015, v, 0.1, 0.1, 0.03, '#5b5750', 10)
  }
}

function furniture(k: Kit) {
  for (const [x, z] of tables)
    k.at(x, 0, z, 0, () => {
      // The college lists a 68 cm table height above the brick paving.
      k.box(0, 0.674, 0, 0.8, 0.036, 0.8, chair)
      for (const s of both) for (const v of both) k.box(s * 0.36, 0.334, v * 0.36, 0.05, 0.644, 0.05, chair)
      for (const s of both)
        k.at(s * 0.66, 0, 0, s < 0 ? 0 : Math.PI, () => {
          k.box(0, 0.44, 0, 0.44, 0.035, 0.46, chair)
          for (const u of both) for (const v of both) k.box(u * 0.2, 0.22, v * 0.2, 0.04, 0.44, 0.04, chair)
          for (const v of both) k.box(-0.21, 0.63, v * 0.2, 0.035, 0.42, 0.04, chair, 0, 0, 0.1)
          for (const y of [0.62, 0.72, 0.82]) k.box(-0.215 - (y - 0.62) * 0.1, y, 0, 0.02, 0.06, 0.38, chair)
        })
    })
}

/** Planted bed east of the terrace behind the same brick. */
function planting(k: Kit) {
  const { from, to, front, back } = bed,
    w = to - from
  const foot = lowest(from, to, front) - 0.2,
    high = -0.17
  const ring: [Vec2, Vec2][] = [
    [
      [from, front],
      [to, front],
    ],
    [
      [to, back],
      [from, back],
    ],
    [
      [from, back],
      [from, front],
    ],
  ]
  for (const [a, b] of ring)
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
      brickwork(k, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), foot, high, [], {
        tint: brick,
        mixed: 1,
        foot: true,
      })
    )
  for (const v of [front - 0.13, back + 0.13]) k.box((from + to) / 2, high + 0.04, v, w, 0.09, 0.3, coping)
  k.box(from + 0.13, high + 0.04, (front + back) / 2, 0.3, 0.09, front - back, coping)
  k.box((from + to) / 2, high - 0.05, (front + back) / 2, w - 0.3, 0.1, front - back - 0.3, '#4d4236')
  const greens = ['#6f8a52', '#87965f', '#5b7650', '#8f9c84'].map(foliage)
  for (let i = 0; i < 12; i++) {
    const u = from + 0.6 + (i * (w - 1.2)) / 11,
      r = Math.abs(Math.sin(i * 2.3))
    leafyShrub(k, [u, high - 0.03, (front + back) / 2], 0.9 + 0.25 * r, 0.42 + 0.3 * r, greens[i % 4], {
      seed: i,
      sides: 5,
      cards: 34,
    })
  }
}

const model: BuildingDetail = {
  id: 'w1211030517',
  name: 'West Court Café',
  aliases: ['Roost Café Bar', 'The Roost'],
  partOf: 'w329732238',
  view: [299.6, -588.3, 294.6, -575.2, 2.6],
  mass(k, site) {
    above(
      k,
      site,
      () =>
        k.at(...gardenOrigin(), () => {
          floor(k)
          room(k)
          pergola(k)
          walls(k)
          railings(k)
          steps(k, flights.east, [flights.east.from, flights.east.to])
          steps(k, flights.west, [flights.west.from, flights.west.to])
          furniture(k)
          planting(k)
          for (let i = 1; i < sunk.length; i++) {
            const [a, b] = [inPlan(sunk[i - 1]), inPlan(sunk[i])]
            parapet(k, a, b)
            balustrade(k, a, b)
          }
        }),
      deck
    )
    if (k.scope === 'district')
      terrain(k, () =>
        k.at(...gardenOrigin(), () => {
          const strip = (u: number, w: number, v: number, z: number, y: number, tint: string) =>
            k.convexGround(
              [
                [u, v],
                [u, z],
                [w, z],
                [w, v],
              ],
              y,
              tint
            )
          // Gravel path in front, and the paving of the sunk garden.
          strip(bed.from, 30.6, t.north, 13.1, 0.024, 'pavement:#c9bfa9')
          strip(t.west, 30.4, 2.6, 11.8, 0.02, 'flags:#a9a294')
          strip(t.west, 32.5, -0.9, 2.5, 0.016, 'pavement:#c9bfa9')
        })
      )
    return true
  },
}
function gardenOrigin(): [number, number, number, number] {
  const [x, z] = gardenAt(0, 0)
  return [x, 0, z, gardenYaw]
}
/** Back from the map to the plan of the terrace. */
function inPlan([x, z]: Vec2): Vec2 {
  const [a, b] = gardenAt(0, 0),
    [c, d] = gardenAt(1, 0)
  return [(x - a) * (c - a) + (z - b) * (d - b), (z - b) * (c - a) - (x - a) * (d - b)]
}
export default model
